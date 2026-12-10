import { ObjectId } from "mongoose";
import {
  ProductCategory,
  ProductCondition,
  ProductStatus,
  ProductUnit,
} from "../enums/product.enum";

export interface ProductPackage {
  size: string;
  label: string;
  labelKo?: string;
  price: number;
}

export interface Product {
  _id: ObjectId;
  productStatus: ProductStatus;
  productCategory: ProductCategory;
  productName: string;
  productPrice: number;
  productLeftCount: number;
  productUnit?: ProductUnit;
  productMinQty?: number;
  productPackages?: ProductPackage[];
  productCondition: ProductCondition;
  productDesc?: string;
  productNameKo?: string;
  productDescKo?: string;
  productImages: string[];
  productViews: number;
  createdAt: Date;
  updatedAt: Date;
}
export interface ProductInquiry {
  order: string;
  page: number;
  limit: number;
  productCategory?: ProductCategory;
  search?: string;
}
export interface ProductInput {
  productStatus?: ProductStatus;
  productCategory: ProductCategory;
  productName: string;
  productPrice: number;
  productLeftCount: number;
  productUnit?: ProductUnit;
  productMinQty?: number;
  productCondition?: ProductCondition;
  productDesc?: string;
  productNameKo?: string;
  productDescKo?: string;
  productImages?: string[];
  productViews?: number;
}

export interface ProductUpdateInput {
  _id: ObjectId;
  productStatus?: ProductStatus;
  productCategory?: ProductCategory;
  productName?: string;
  productPrice?: number;
  productLeftCount?: number;
  productUnit?: ProductUnit;
  productMinQty?: number;
  productCondition?: ProductCondition;
  productDesc?: string;
  productNameKo?: string;
  productDescKo?: string;
  productImages?: string[];
  productViews?: number;
}
