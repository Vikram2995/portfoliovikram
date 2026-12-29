import { Router } from "express";
import mongoose from "mongoose";
import Content from "../models/Content.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { requireSameOrigin } from "../middleware/requireSameOrigin.js";

const router = Router();
const admin = Router();

function contentInput(body) {
  return {
    title: typeof body.title === "string" ? body.title.trim() : "",
    imageUrl: typeof body.imageUrl === "string" ? body.imageUrl.trim() : "",
    imagePublicId: typeof body.imagePublicId === "string" ? body.imagePublicId.trim() : "",
  };
}

function validInput(input) {
  return input.title.length > 0 && input.title.length <= 200 && input.imageUrl.length <= 2048 && input.imagePublicId.length <= 255;
}

function safeError(res, error) {
  if (error?.name === "ValidationError") {
    return res.status(400).json({ message: "Enter a title of 1–200 characters and a valid image URL length." });
  }
  console.error("Content API failed:", error.message);
  return res.status(503).json({ message: "Content storage is unavailable. Check the MongoDB connection." });
}

// Public reads always constrain the database query to published records.
router.get("/", async (_req, res) => {
  try {
    const items = await Content.find({ status: "published" }).sort({ updatedAt: -1 }).lean();
    return res.json(items);
  } catch (error) {
    return safeError(res, error);
  }
});

router.use("/admin", admin);

router.get("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Content not found." });
  try {
    const item = await Content.findOne({ _id: req.params.id, status: "published" }).lean();
    return item ? res.json(item) : res.status(404).json({ message: "Content not found." });
  } catch (error) {
    return safeError(res, error);
  }
});

admin.use(requireAdmin, requireSameOrigin);

admin.get("/", async (_req, res) => {
  try {
    return res.json(await Content.find({}).sort({ updatedAt: -1 }).lean());
  } catch (error) {
    return safeError(res, error);
  }
});

admin.post("/", async (req, res) => {
  const input = contentInput(req.body);
  if (!validInput(input)) return res.status(400).json({ message: "A title is required (up to 200 characters)." });
  try {
    const item = await Content.create({ ...input, status: "draft" });
    return res.status(201).json(item);
  } catch (error) {
    return safeError(res, error);
  }
});

admin.put("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Content not found." });
  const input = contentInput(req.body);
  if (!validInput(input)) return res.status(400).json({ message: "A title is required (up to 200 characters)." });
  try {
    const item = await Content.findByIdAndUpdate(req.params.id, input, { new: true, runValidators: true });
    return item ? res.json(item) : res.status(404).json({ message: "Content not found." });
  } catch (error) {
    return safeError(res, error);
  }
});

admin.delete("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Content not found." });
  try {
    const item = await Content.findByIdAndDelete(req.params.id);
    return item ? res.json({ deleted: true }) : res.status(404).json({ message: "Content not found." });
  } catch (error) {
    return safeError(res, error);
  }
});

admin.patch("/:id/status", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Content not found." });
  const { status } = req.body;
  if (!["draft", "published", "unpublished"].includes(status)) {
    return res.status(400).json({ message: "Status must be draft, published, or unpublished." });
  }
  try {
    const item = await Content.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
    return item ? res.json(item) : res.status(404).json({ message: "Content not found." });
  } catch (error) {
    return safeError(res, error);
  }
});

export default router;
