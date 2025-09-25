import express from "express";
import Enquiry from "../models/Enquiry.js";
import { auth, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Public: create enquiry
router.post("/", async (req, res) => {
  try {
    const { name, phone, email, message, seedId } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ message: "name and phone are required" });
    }
    const enquiry = await Enquiry.create({ name, phone, email, message, seedId });
    res.status(201).json(enquiry);
  } catch (err) {
    res.status(500).json({ message: "Failed to create enquiry", error: err.message });
  }
});

// Admin: list all enquiries
router.get("/", auth, requireAdmin, async (req, res) => {
  try {
    const list = await Enquiry.find().sort({ createdAt: -1 }).populate("seedId", "name");
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch enquiries", error: err.message });
  }
});

// Admin: update status or message
router.patch("/:id", auth, requireAdmin, async (req, res) => {
  try {
    const allowed = ["status", "message"];
    const update = {};
    for (const key of allowed) {
      if (key in req.body) update[key] = req.body[key];
    }
    const item = await Enquiry.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!item) return res.status(404).json({ message: "Enquiry not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: "Failed to update enquiry", error: err.message });
  }
});

export default router;
