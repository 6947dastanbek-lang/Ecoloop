import OrderItemModel from "../schema/OrderItem.model";
import OrderModel from "../schema/Order.model";
import {
  Order,
  OrderInquiry,
  OrderItemInput,
  OrderUpdateInput,
} from "../libs/types/order";
import { Member } from "../libs/types/member";
import Errors, { HttpCode, Message } from "../libs/Errors";
import { shapeIntoMongooseObjectId } from "../libs/config";
import { ObjectId } from "mongoose";
import MemberModel from "../schema/Member.model";
import MemberService from "./Member.service";
import { OrderStatus } from "../libs/enums/order.enum";
import { MemberType } from "../libs/enums/member.enum";
import ProductModel from "../schema/Product.model";
import { ProductCategory, ProductUnit } from "../libs/enums/product.enum";

const BULK_MIN = 10; // ECOLOOP: litr va kg mahsulotlar kamida 10 tadan
const MIN_ORDER_TOTAL = 100000; // ECOLOOP: eng kam buyurtma summasi
class OrderService {
  private readonly orderModel;
  private readonly orderItemModel;
  private readonly memberService;
  constructor() {
    this.orderModel = OrderModel;
    this.orderItemModel = OrderItemModel;
    this.memberService = new MemberService();
  }

  public async createOrder(
    member: Member,
    input: OrderItemInput[],
  ): Promise<Order> {
    // ECOLOOP: store (admin) akkaunti saytga kira oladi, lekin buyurtma bera olmaydi
    if (member.memberType === MemberType.STORE) {
      throw new Errors(HttpCode.FORBIDDEN, Message.STORE_CANNOT_ORDER);
    }
    await this.checkOrderItems(input);
    const memberId = shapeIntoMongooseObjectId(member._id);
    const amount = input.reduce((accumulator: number, item: OrderItemInput) => {
      return accumulator + item.itemPrice * item.itemQuantity;
    }, 0);
    // ECOLOOP: ulgurji savdo — eng kam buyurtma ₩100,000, yetkazish bepul
    if (amount < MIN_ORDER_TOTAL)
      throw new Errors(HttpCode.BAD_REQUEST, Message.MIN_ORDER_TOTAL);
    const delivery = 0;

    try {
      const newOrder: Order = await this.orderModel.create({
        orderTotal: amount + delivery,
        orderDelivery: delivery,
        memberId: memberId,
      });
      const orderId = newOrder._id;
      console.log("orderId:", orderId);
      await this.recordOrderItem(orderId, input); //call

      return newOrder;
    } catch (err) {
      console.log("Error, model:createOrder:", err);
      throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
    }
  }
  // ECOLOOP: miqdor va narxni serverda tekshirish (litr/kg kamida 10, narx bazadagidek)
  private async checkOrderItems(input: OrderItemInput[]): Promise<void> {
    const ids = input.map((item) => shapeIntoMongooseObjectId(item.productId));
    const products = await ProductModel.find({ _id: { $in: ids } })
      .lean()
      .exec();

    for (const item of input) {
      const product: any = products.find(
        (ele: any) => String(ele._id) === String(item.productId),
      );
      if (!product) throw new Errors(HttpCode.BAD_REQUEST, Message.NO_DATA_FOUND);
      // ECOLOOP: texnika savatda sotilmaydi, hamkorlik arizasi orqali beriladi
      if (product.productCategory === ProductCategory.FARM_TECH)
        throw new Errors(HttpCode.BAD_REQUEST, Message.PARTNERSHIP_ONLY);

      const isBulk =
        product.productUnit === ProductUnit.LITER ||
        product.productUnit === ProductUnit.KG;
      const minQty = product.productMinQty ?? (isBulk ? BULK_MIN : 1);
      if (item.itemQuantity < minQty)
        throw new Errors(HttpCode.BAD_REQUEST, Message.BULK_MIN_QUANTITY);

      const packages = product.productPackages ?? [];
      const validPrices: number[] =
        packages.length > 0
          ? packages.map((pkg: any) => pkg.price)
          : [product.productPrice];
      if (!validPrices.includes(item.itemPrice))
        throw new Errors(HttpCode.BAD_REQUEST, Message.WRONG_ITEM_PRICE);
    }
  }

  //define
  private async recordOrderItem(
    orderId: ObjectId,
    input: OrderItemInput[],
  ): Promise<void> {
    const promisedList = input.map(async (item: OrderItemInput) => {
      item.orderId = orderId;
      item.productId = shapeIntoMongooseObjectId(item.productId);
      await this.orderItemModel.create(item);
      return "INSERTED";
    });
    console.log("promisedList:", promisedList);
    const orderItemsState = await Promise.all(promisedList);
    console.log("orderItemsState:", orderItemsState);
  }
  public async getMyOrders(
    member: Member,
    inquiry: OrderInquiry,
  ): Promise<Order[]> {
    const memberId = shapeIntoMongooseObjectId(member._id);
    const matches = {
      memberId: memberId,
      orderStatus: inquiry.orderStatus,
    };
    const result = await this.orderModel
      .aggregate([
        { $match: matches },
        { $sort: { updatedAt: -1 } },
        { $skip: (inquiry.page - 1) * inquiry.limit },
        { $limit: inquiry.limit },
        {
          $lookup: {
            localField: "_id",
            from: "orderItems",
            foreignField: "orderId",
            as: "orderItems",
          },
        },
        {
          $lookup: {
            localField: "orderItems.productId",
            from: "products",
            foreignField: "_id",
            as: "productData",
          },
        },
      ])
      .exec();
    return result;
  }
  public async updateOrder(
    member: Member,
    input: OrderUpdateInput,
  ): Promise<Order> {
    const memberId = shapeIntoMongooseObjectId(member._id),
      orderId = shapeIntoMongooseObjectId(input.orderId),
      orderStatus = input.orderStatus;

    const result = await this.orderModel
      .findOneAndUpdate(
        {
          memberId: memberId,
          _id: orderId,
        },
        { orderStatus: orderStatus },
        { new: true },
      )
      .exec();

    if (!result) throw new Errors(HttpCode.NOT_MODIFIED, Message.UPDATE_FAILED);
    //order status pouse =>proccess
    if (orderStatus === OrderStatus.PROCESS) {
      await this.memberService.addUserPoint(member, 1);
    }
    return result;
  }
}

export default OrderService;
