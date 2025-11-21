import mongoose from "mongoose";

const alertSchema = new mongoose.Schema(
  {
    deviceId: { type: String },
    message: { type: String, required: true },
    readingId: { type: mongoose.Schema.Types.ObjectId, ref: "Reading" }
  },
  { timestamps: true }
);

export default mongoose.model("Alert", alertSchema);
