import { Server } from "socket.io";
import Reading from "./models/Reading.js";
import Alert from "./models/Alert.js";

export function initSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
      credentials: true
    }
  });

  console.log("✅ Socket.IO initialized");

  io.on("connection", (socket) => {
    console.log("📡 Client connected:", socket.id);

    socket.on("device-data", async (payload) => {
      try {
        const reading = await Reading.create({
          deviceId: payload.deviceId || "ESP32",
          hr: payload.heartrate || payload.hr,
          spo2: payload.spo2,
          systolic: payload.bp_sys,
          diastolic: payload.bp_dia,
          ecg: payload.ecg,
        });

        io.emit("reading", reading);

        if ((reading.hr && reading.hr > 120) || (reading.systolic && reading.systolic > 150) || (reading.spo2 && reading.spo2 < 90)) {
          const alert = await Alert.create({
            deviceId: reading.deviceId,
            message: "Abnormal reading detected",
            readingId: reading._id
          });
          io.emit("alert", alert);
        }
      } catch (err) {
        console.error("Socket handler error:", err.message);
      }
    });

    socket.on("disconnect", () => {
      console.log("❎ Client disconnected:", socket.id);
    });
  });

  return io;
}
