import mongoose from "mongoose";

const offerSchema = new mongoose.Schema(
  {
    title: String,
    discount: String,
    validTill: String,
    status: String,
  },
  { timestamps: true }
);

export default mongoose.model("Offer", offerSchema);
