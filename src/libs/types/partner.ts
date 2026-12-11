import { ObjectId } from "mongoose";
import { PartnerStatus } from "../enums/partner.enum";

export interface PartnerRequest {
    _id: ObjectId;
    partnerName: string;
    partnerPhone: string;
    partnerFarm?: string;
    partnerInterest?: string;
    partnerMessage?: string;
    partnerStatus: PartnerStatus;
    createdAt: Date;
    updatedAt: Date;
}

export interface PartnerRequestInput {
    partnerName: string;
    partnerPhone: string;
    partnerFarm?: string;
    partnerInterest?: string;
    partnerMessage?: string;
}

export interface PartnerRequestUpdateInput {
    _id: string;
    partnerStatus: PartnerStatus;
}
