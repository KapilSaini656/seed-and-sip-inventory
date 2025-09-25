import mongoose from "mongoose";

const SeedSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String },
    category: { type: String },
    unit: { type: String, default: "kg" }, // kg, packet, etc.
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 0 },
    threshold: { type: Number, default: 10 } // low-stock warning
  },
  { timestamps: true }
);

export default mongoose.model("Seed", SeedSchema);
