import { Router } from "express";
import multer from "multer";
import { configureCloudinary } from "../config/cloudinary.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { requireSameOrigin } from "../middleware/requireSameOrigin.js";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024, files: 1 },
  fileFilter(_req, file, callback) {
    callback(null, ["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.mimetype));
  },
});

router.post("/images", requireAdmin, requireSameOrigin, (req, res, next) => {
  upload.single("image")(req, res, (error) => {
    if (error) {
      return res.status(400).json({ message: error.code === "LIMIT_FILE_SIZE" ? "Image must be 8 MB or smaller." : error.message });
    }
    if (!req.file) return res.status(400).json({ message: "Choose a JPG, PNG, WebP, or GIF image." });

    try {
      const cloudinary = configureCloudinary();
      const stream = cloudinary.uploader.upload_stream(
        { folder: "lawtribe/cms", resource_type: "image" },
        (uploadError, result) => {
          if (uploadError) {
            console.error("Cloudinary upload failed:", uploadError.message);
            return next(uploadError);
          }
          if (!result?.secure_url) return next(new Error("Cloudinary returned no secure image URL."));
          return res.status(201).json({
            url: result.secure_url,
            publicId: result.public_id,
            width: result.width,
            height: result.height,
            format: result.format,
          });
        },
      );
      stream.end(req.file.buffer);
    } catch (error) {
      return next(error);
    }
  });
});

router.delete("/images", requireAdmin, requireSameOrigin, async (req, res) => {
  const publicId = typeof req.body?.publicId === "string" ? req.body.publicId.trim() : "";
  if (!publicId || !publicId.startsWith("lawtribe/cms/")) {
    return res.status(400).json({ message: "A valid CMS image public ID is required." });
  }
  try {
    const cloudinary = configureCloudinary();
    const result = await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
    if (!(["ok", "not found"].includes(result.result))) {
      return res.status(502).json({ message: "Cloudinary could not delete the image." });
    }
    return res.json({ deleted: true, result: result.result });
  } catch (error) {
    console.error("Cloudinary image deletion failed:", error.message);
    return res.status(502).json({ message: "Image deletion failed. Check the backend Cloudinary configuration." });
  }
});

export default router;
