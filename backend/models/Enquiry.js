import mongoose from "mongoose";

const EnquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    message: { type: String },
    seedId: { type: mongoose.Schema.Types.ObjectId, ref: "Seed" },
    status: { type: String, enum: ["new", "in_progress", "closed"], default: "new" }
  },
  { timestamps: true }
);

export default mongoose.model("Enquiry", EnquirySchema);
