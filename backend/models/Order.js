// backend/models/Order.js
import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    seed: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Seed",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // keep required to enforce auth
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["Not Delivered", "Delivered"],
      default: "Not Delivered",
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", OrderSchema);
export default Order;
