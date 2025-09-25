import express from "express";
import Seed from "../models/Seed.js";
import { auth, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// List seeds with optional search and low-stock filter
router.get("/", async (req, res) => {
  try {
    const { q, lowstock } = req.query;
    const filter = {};
    if (q) {
      filter.name = { $regex: q, $options: "i" };
    }
    if (lowstock === "true") {
      filter.$expr = { $lte: ["$quantity", "$threshold"] };
    }
    const seeds = await Seed.find(filter).sort({ createdAt: -1 });
    res.json(seeds);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch seeds", error: err.message });
  }
});

// Create seed (admin)
router.post("/", auth, requireAdmin, async (req, res) => {
  try {
    const { name, description, category, unit, price, quantity, threshold } = req.body;
    if (!name || price == null || quantity == null) {
      return res.status(400).json({ message: "name, price, quantity are required" });
    }
    const existing = await Seed.findOne({ name });
    if (existing) return res.status(409).json({ message: "Seed with this name already exists" });
    const seed = await Seed.create({ name, description, category, unit, price, quantity, threshold });
    res.status(201).json(seed);
  } catch (err) {
    res.status(500).json({ message: "Failed to create seed", error: err.message });
  }
});

// Update seed (admin)
router.put("/:id", auth, requireAdmin, async (req, res) => {
  try {
    const seed = await Seed.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!seed) return res.status(404).json({ message: "Seed not found" });
    res.json(seed);
  } catch (err) {
    res.status(500).json({ message: "Failed to update seed", error: err.message });
  }
});

// Delete seed (admin)
router.delete("/:id", auth, requireAdmin, async (req, res) => {
  try {
    const seed = await Seed.findByIdAndDelete(req.params.id);
    if (!seed) return res.status(404).json({ message: "Seed not found" });
    res.json({ message: "Deleted", id: seed._id });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete seed", error: err.message });
  }
});

// Adjust stock (admin) e.g., { "delta": -5 } or { "delta": 10 }
router.patch("/:id/adjust", auth, requireAdmin, async (req, res) => {
  try {
    const { delta } = req.body;
    if (typeof delta !== "number") {
      return res.status(400).json({ message: "delta (number) required" });
    }
    const seed = await Seed.findById(req.params.id);
    if (!seed) return res.status(404).json({ message: "Seed not found" });
    seed.quantity = Math.max(0, seed.quantity + delta);
    await seed.save();
    res.json(seed);
  } catch (err) {
    res.status(500).json({ message: "Failed to adjust stock", error: err.message });
  }
});

// @route   POST /api/seeds
// @desc    Create a new seed (Admin only)
// @access  Private/Admin
router.post("/", auth, requireAdmin, async (req, res) => {
  try {
    const { name, price, quantity } = req.body;

    if (!name || !price || !quantity) {
      return res.status(400).json({ message: "Name, price, and quantity are required" });
    }

    const seed = new Seed({
      name,
      price,
      quantity,
    });

    await seed.save();
    res.status(201).json(seed);
  } catch (err) {
    console.error("Error creating seed:", err);
    res.status(500).json({ message: "Server error creating seed" });
  }
});


export default router;
