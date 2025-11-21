import express from "express";
import Device from "../models/Device.js";
const router = express.Router();

// GET /api/device
router.get("/", async (req, res) => {
  const devices = await Device.find().sort({ createdAt: -1 });
  res.json(devices);
});

export default router;
