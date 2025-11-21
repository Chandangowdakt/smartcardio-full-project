import mongoose from "mongoose";

const readingSchema = new mongoose.Schema(
  {
    deviceId: { type: String, required: true },
    hr: Number,
    spo2: Number,
    systolic: Number,
    diastolic: Number,
    ecg: String
  },
  { timestamps: true }
);

export default mongoose.model("Reading", readingSchema);
