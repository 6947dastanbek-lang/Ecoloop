import mongoose, { Schema } from "mongoose";
import {
    ProductCategory,
    ProductCondition,
    ProductStatus,
    ProductUnit,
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

        // ECOLOOP: LITER/KG — narx 1 birlik uchun, kamida 10; SET — kichik/o'rta/katta to'plam
        productUnit: {
            type: String,
            enum: ProductUnit,
            default: ProductUnit.SET,
        },

        // ECOLOOP: mahsulotning o'z minimal miqdori (masalan silos 500 kg); bo'lmasa litr/kg uchun 10
        productMinQty: {
            type: Number,
        },

        productPackages: {
            type: [
                {
                    _id: false,
                    size: { type: String, required: true },
                    label: { type: String, required: true },
                    labelKo: { type: String },
                    price: { type: Number, required: true },
                },
            ],
            default: [],
        },

        productCondition: {
            type: String,
            enum: ProductCondition,
            default: ProductCondition.NEW,
        },

        productDesc: {
            type: String,
        },

        // ECOLOOP: koreyscha nom va tavsif (saytda 한국어 tanlanganda ko'rinadi)
        productNameKo: {
            type: String,
        },

        productDescKo: {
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
