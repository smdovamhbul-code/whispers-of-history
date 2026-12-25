import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Whispers of History Backend is running!");
});

const allowedOrigins = [
    "http://localhost:5173",
    "https://whispers-of-history-site-2026.vercel.app",
    process.env.CLIENT_URL,
  ].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS siyasəti bu ünvana icazə vermir"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    status: "OK",
    message: "Whispers of History API işləyir",
  });
});

app.use("/api/auth", authRoutes);
app.use((err, req, res, next) => {
    console.error("SERVER XƏTASI:", err.message);
    res.status(500).json({ message: err.message });
  });
app.use("/api/histories", historyRoutes);
app.use("/api/users", userRoutes);

async function startServer() {
  try {
    const mongoUri = (process.env.MONGO_URI || "")
      .trim()
      .replace(/^MONGO_URI\s*=\s*/i, "")
      .replace(/^["']|["']$/g, "");

    if (!mongoUri) {
      throw new Error("MONGO_URI mühit dəyişəni təyin edilməyib");
    }

    await mongoose.connect(mongoUri);
    console.log("MongoDB bağlantısı uğurludur");

    app.listen(PORT, () => {
      console.log(`Server ${PORT} portunda işləyir`);
    });
  } catch (error) {
    console.error("Server başladılarkən xəta:", error.message);
    process.exit(1);
  }
}

startServer();