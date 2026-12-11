import PartnerRequestModel from "../schema/PartnerRequest.model";
import Errors, { HttpCode, Message } from "../libs/Errors";
import { shapeIntoMongooseObjectId } from "../libs/config";
import { PartnerStatus } from "../libs/enums/partner.enum";
import {
  PartnerRequest,
  PartnerRequestInput,
  PartnerRequestUpdateInput,
} from "../libs/types/partner";

class PartnerService {
  private readonly partnerModel;
  constructor() {
    this.partnerModel = PartnerRequestModel;
  }
  /** SPA  ⬇️ **/
  public async createRequest(
    input: PartnerRequestInput,
  ): Promise<PartnerRequest> {
    try {
      // faqat formadagi maydonlar saqlanadi, holatni mijoz o'zgartira olmaydi
      return (await this.partnerModel.create({
        partnerName: input.partnerName,
        partnerPhone: input.partnerPhone,
        partnerFarm: input.partnerFarm,
        partnerInterest: input.partnerInterest,
        partnerMessage: input.partnerMessage,
      })) as unknown as PartnerRequest;
    } catch (err) {
      console.log("Error, model:createRequest:", err);
      throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
    }
  }
  /** SSR ⬇️ **/
  public async getRequests(): Promise<PartnerRequest[]> {
    return (await this.partnerModel
      .find()
      .sort({ createdAt: -1 })
      .exec()) as unknown as PartnerRequest[];
  }

  public async updateRequest(
    input: PartnerRequestUpdateInput,
  ): Promise<PartnerRequest> {
    if (!Object.values(PartnerStatus).includes(input.partnerStatus))
      throw new Errors(HttpCode.BAD_REQUEST, Message.UPDATE_FAILED);
    const id = shapeIntoMongooseObjectId(input._id);
    const result = await this.partnerModel
      .findByIdAndUpdate(
        id,
        { partnerStatus: input.partnerStatus },
        { new: true },
      )
      .exec();
    if (!result) throw new Errors(HttpCode.NOT_FOUND, Message.UPDATE_FAILED);
    return result as unknown as PartnerRequest;
  }
}

export default PartnerService;
