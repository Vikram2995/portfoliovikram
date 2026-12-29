import mongoose from "mongoose";

const contentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    imageUrl: { type: String, default: "", trim: true, maxlength: 2048 },
    imagePublicId: { type: String, default: "", trim: true, maxlength: 255 },
    status: {
      type: String,
      enum: ["draft", "published", "unpublished"],
      default: "draft",
      index: true,
    },
  },
  { timestamps: true },
);

const Content = mongoose.models.Content || mongoose.model("Content", contentSchema);
export default Content;
