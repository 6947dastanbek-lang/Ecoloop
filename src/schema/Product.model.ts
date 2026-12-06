import mongoose, { Schema } from "mongoose";
import {
    ProductCategory,
    ProductCondition,
    ProductStatus,
} from "../libs/enums/product.enum";

const productSchema = new Schema(
    {
        productStatus: {
            type: String,
            enum: ProductStatus,
            default: ProductStatus.PAUSE,
        },

        productCategory: {
            type: String,
            enum: ProductCategory,
            required: true,
        },

        productName: {
            type: String,
            required: true,
        },

        productPrice: {
            type: Number,
            required: true,
        },

        productLeftCount: {
            type: Number,
            required: true,
        },

        productCondition: {
            type: String,
            enum: ProductCondition,
            default: ProductCondition.NEW,
        },

        productDesc: {
            type: String,
        },

        productImages: {
            type: [String],
            default: [],
        },

        productViews: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }, // updatedAt, createdAt
);

productSchema.index(
    { productName: 1, productCategory: 1, productCondition: 1 },
    { unique: true },
);

export default mongoose.model("Product", productSchema);
