import "./config/loadEnv.js";
import process from "node:process";
import mongoose from "mongoose";
import app from "./app.js";

const port = Number(process.env.PORT) || 4000;
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB connected."))
    .catch((error) => console.error("MongoDB connection failed:", error.message));
} else {
  console.warn("MONGODB_URI is not set. CMS content endpoints will be unavailable.");
}

app.listen(port, () => console.log(`CMS API listening on port ${port}`));
