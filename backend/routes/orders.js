// backend/routes/orders.js
import express from "express";
const router = express.Router();

import Order from "../models/Order.js";
import Seed from "../models/Seed.js";
import { auth, requireAdmin } from "../middleware/auth.js";

/**
 * POST /api/orders
 * Create a new order (AUTH REQUIRED)
 * body: { seedId, quantity, address }
 */
router.post("/", auth, async (req, res) => {
  try {
    const { seedId, quantity, address } = req.body;

    if (!seedId || !quantity || !address) {
      return res
        .status(400)
        .json({ message: "seedId, quantity, address required" });
    }

    const qty = Number(quantity);
    if (!Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({ message: "quantity must be >= 1" });
    }

    // find seed
    const seed = await Seed.findById(seedId);
    if (!seed) return res.status(404).json({ message: "Seed not found" });

    // (We DO NOT reduce stock here. We reduce only when delivered.)
    const order = new Order({
      seed: seed._id,
      user: req.user._id, // <-- from auth middleware
      quantity: qty,
      address,
      status: "Not Delivered",
    });

    await order.save();
    return res.status(201).json({ message: "Order created", order });
  } catch (err) {
    console.error("Error creating order:", err);
    return res.status(500).json({ message: "Server error creating order" });
  }
});

/**
 * GET /api/orders
 * List all orders (ADMIN ONLY)
 */
router.get("/", auth, requireAdmin, async (_req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate("seed", "name price quantity category unit")
      .populate("user", "name email");
    return res.json(orders);
  } catch (err) {
    console.error("Error fetching orders:", err);
    return res.status(500).json({ message: "Server error fetching orders" });
  }
});

/**
 * PUT /api/orders/:id/deliver
 * Mark delivered & reduce seed stock (ADMIN ONLY)
 */
router.put("/:id/deliver", auth, requireAdmin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("seed");
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.status === "Delivered") {
      return res.status(400).json({ message: "Order already delivered" });
    }

    // reduce stock safely
    const seed = await Seed.findById(order.seed._id);
    if (!seed) return res.status(404).json({ message: "Seed not found for this order" });

    if (order.quantity > seed.quantity) {
      return res
        .status(400)
        .json({ message: "Insufficient stock to deliver" });
    }

    seed.quantity -= order.quantity;
    await seed.save();

    order.status = "Delivered";
    await order.save();

    return res.json({ message: "Order delivered and stock updated", order });
  } catch (err) {
    console.error("Error delivering order:", err);
    return res.status(500).json({ message: "Server error delivering order" });
  }
});

export default router;
