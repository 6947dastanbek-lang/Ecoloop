import mongoose, { Schema } from "mongoose";
import { PartnerStatus } from "../libs/enums/partner.enum";

// ECOLOOP: Farm tech bo'yicha hamkorlik arizasi (ariza qoldirish uchun login shart emas)
const partnerRequestSchema = new Schema(
  {
    partnerName: { type: String, required: true, trim: true, maxlength: 80 },

    partnerPhone: { type: String, required: true, trim: true, maxlength: 30 },

    partnerFarm: { type: String, trim: true, maxlength: 200 },

    partnerInterest: { type: String, trim: true, maxlength: 100 },

    partnerMessage: { type: String, trim: true, maxlength: 1000 },

    partnerStatus: {
      type: String,
      enum: PartnerStatus,
      default: PartnerStatus.NEW,
    },
  },
  { timestamps: true, collection: "partnerRequests" },
);

export default mongoose.model("PartnerRequest", partnerRequestSchema);
