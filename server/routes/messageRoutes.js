import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { Message } from "../models/Message.js";

const router = express.Router();

// get last 50 messages (global room)
router.get("/", protect, async (req, res) => {
  try {
    const messages = await Message.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    res.json(messages.reverse()); // oldest → newest
  } catch (err) {
    res.status(500).json({ message: "Failed to load messages" });
  }
});

export default router;
