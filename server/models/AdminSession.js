import mongoose from "mongoose";

const adminSessionSchema = new mongoose.Schema({
  tokenHash: { type: String, required: true, unique: true },
  admin: { type: mongoose.Schema.Types.ObjectId, ref: "AdminUser", required: true, index: true },
  expiresAt: { type: Date, required: true, expires: 0 },
  createdAt: { type: Date, default: Date.now },
});

const AdminSession = mongoose.models.AdminSession || mongoose.model("AdminSession", adminSessionSchema);
export default AdminSession;
