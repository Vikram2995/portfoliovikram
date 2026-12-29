import { createHash } from "node:crypto";
import process from "node:process";
import AdminSession from "../models/AdminSession.js";

export const sessionCookieName = () => process.env.SESSION_COOKIE_NAME || "lawtribe_admin_session";

export function getSessionToken(req) {
  const cookieHeader = req.get("cookie") || "";
  const name = sessionCookieName();
  const pair = cookieHeader.split(";").map((item) => item.trim()).find((item) => item.startsWith(`${name}=`));
  if (!pair) return "";
  try {
    return decodeURIComponent(pair.slice(name.length + 1));
  } catch {
    return "";
  }
}

export const hashSessionToken = (token) => createHash("sha256").update(token).digest("hex");

export async function requireAdmin(req, res, next) {
  res.setHeader("Cache-Control", "no-store");
  const token = getSessionToken(req);
  if (!token) return res.status(401).json({ message: "Admin login required." });

  try {
    const session = await AdminSession.findOne({ tokenHash: hashSessionToken(token), expiresAt: { $gt: new Date() } }).populate("admin");
    if (!session?.admin?.active) return res.status(401).json({ message: "Admin session expired. Sign in again." });
    req.admin = session.admin;
    req.adminSession = session;
    return next();
  } catch (error) {
    console.error("Admin session lookup failed:", error.message);
    return res.status(503).json({ message: "Admin authentication is temporarily unavailable." });
  }
}
