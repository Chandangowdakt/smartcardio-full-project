import express from "express";
import Reading from "../models/Reading.js";
import Alert from "../models/Alert.js";

const router = express.Router();

// POST /api/data
router.post("/", async (req, res) => {
  try {
    const payload = req.body;
    const reading = await Reading.create({
      deviceId: payload.deviceId || "ESP32",
      hr: payload.heartrate || payload.hr,
      spo2: payload.spo2,
      systolic: payload.bp_sys,
      diastolic: payload.bp_dia,
      ecg: payload.ecg
    });

    if ((reading.hr && reading.hr > 120) || (reading.systolic && reading.systolic > 150) || (reading.spo2 && reading.spo2 < 90)) {
      await Alert.create({
        deviceId: reading.deviceId,
        message: "Abnormal reading detected",
        readingId: reading._id
      });
    }

    return res.json({ ok: true, reading });
  } catch (err) {
    console.error("Data route error:", err.message);
    return res.status(500).json({ message: "Server error" });
  }
});

// POST /api/data/add  (for ESP32 code compatibility)
router.post("/add", async (req, res) => {
  try {
    const payload = req.body;
    const reading = await Reading.create({
      deviceId: payload.deviceId || "ESP32",
      hr: payload.heartrate || payload.hr,
      spo2: payload.spo2,
      systolic: payload.bp_sys,
      diastolic: payload.bp_dia,
      ecg: payload.ecg
    });

    return res.json({ ok: true, reading });
  } catch (err) {
    console.error("Data add error:", err.message);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
