import express from "express";
import cors from "cors";
import process from "node:process";
import mediaRoutes from "./routes/media.js";
import contentRoutes from "./routes/content.js";
import authRoutes from "./routes/auth.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/content", contentRoutes);
app.use("/api", (_req, res) => res.status(404).json({ message: "API route not found." }));
app.use((error, _req, res, next) => {
  console.error("API request failed:", error.message);
  if (res.headersSent) return next(error);
  res.status(502).json({ message: "Image upload failed. Check server configuration and try again." });
});

export default app;
