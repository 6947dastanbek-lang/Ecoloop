import mongoose, { Schema } from "mongoose";

const orderItemSchema = new Schema(
    {
        itemQuantity: {
            type: Number,
            required: true,
        },

        itemPrice: {
            type: Number,
            required: true,
        },

        // ECOLOOP: tanlangan to'plam, masalan "Medium · 5 towers"
        itemOption: {
            type: String,
        },

        orderId: {
            type: Schema.Types.ObjectId,
            ref: "Order",
        },

        productId: {
            type: Schema.Types.ObjectId,
            ref: "Product",
        },
    },
    { timestamps: true, collection: "orderItems" },
);

export default mongoose.model("OrderItem", orderItemSchema);
