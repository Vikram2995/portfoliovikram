import { randomBytes } from "node:crypto";
import { Router } from "express";
import bcrypt from "bcryptjs";
import process from "node:process";
import AdminUser from "../models/AdminUser.js";
import AdminSession from "../models/AdminSession.js";
import { getSessionToken, hashSessionToken, requireAdmin, sessionCookieName } from "../middleware/requireAdmin.js";
import { requireSameOrigin } from "../middleware/requireSameOrigin.js";

const router = Router();
router.use((_req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});
const sessionHours = Math.min(Math.max(Number(process.env.ADMIN_SESSION_HOURS) || 8, 1), 24);
const sessionMs = sessionHours * 60 * 60 * 1000;
const sameSite = ["lax", "strict", "none"].includes((process.env.SESSION_COOKIE_SAME_SITE || "lax").toLowerCase())
  ? (process.env.SESSION_COOKIE_SAME_SITE || "lax").toLowerCase()
  : "lax";
const loginFailures = new Map();
const failureWindowMs = 15 * 60 * 1000;
const maximumFailures = 8;

function rateLimitLogin(req, res, next) {
  const entry = loginFailures.get(req.ip);
  if (!entry || Date.now() - entry.startedAt >= failureWindowMs) {
    loginFailures.delete(req.ip);
    return next();
  }
  if (entry.count >= maximumFailures) {
    res.setHeader("Retry-After", Math.ceil((failureWindowMs - (Date.now() - entry.startedAt)) / 1000));
    return res.status(429).json({ message: "Too many login attempts. Try again later." });
  }
  return next();
}

function recordLoginFailure(ip) {
  const entry = loginFailures.get(ip);
  if (!entry || Date.now() - entry.startedAt >= failureWindowMs) {
    loginFailures.set(ip, { startedAt: Date.now(), count: 1 });
  } else {
    entry.count += 1;
  }
}

function setSessionCookie(res, token) {
  const pieces = [
    `${sessionCookieName()}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    `SameSite=${sameSite[0].toUpperCase()}${sameSite.slice(1)}`,
    `Max-Age=${Math.floor(sessionMs / 1000)}`,
  ];
  if (process.env.NODE_ENV === "production" || sameSite === "none") pieces.push("Secure");
  res.setHeader("Set-Cookie", pieces.join("; "));
}

function clearSessionCookie(res) {
  const pieces = [`${sessionCookieName()}=`, "Path=/", "HttpOnly", `SameSite=${sameSite[0].toUpperCase()}${sameSite.slice(1)}`, "Max-Age=0"];
  if (process.env.NODE_ENV === "production" || sameSite === "none") pieces.push("Secure");
  res.setHeader("Set-Cookie", pieces.join("; "));
}

router.post("/login", requireSameOrigin, rateLimitLogin, async (req, res) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  if (!email || email.length > 254 || !password || password.length > 1024) {
    return res.status(400).json({ message: "Enter a valid email and password." });
  }

  try {
    const admin = await AdminUser.findOne({ email, active: true }).select("+passwordHash");
    const valid = admin ? await bcrypt.compare(password, admin.passwordHash) : false;
    if (!valid) {
      recordLoginFailure(req.ip);
      return res.status(401).json({ message: "Email or password is incorrect." });
    }
    loginFailures.delete(req.ip);

    const rawToken = randomBytes(32).toString("base64url");
    const expiresAt = new Date(Date.now() + sessionMs);
    await AdminSession.create({ tokenHash: hashSessionToken(rawToken), admin: admin._id, expiresAt });
    admin.lastLoginAt = new Date();
    await admin.save();
    setSessionCookie(res, rawToken);
    return res.json({ authenticated: true, admin: { email: admin.email }, expiresAt });
  } catch (error) {
    console.error("Admin login failed:", error.message);
    return res.status(503).json({ message: "Login is temporarily unavailable." });
  }
});

router.get("/session", requireAdmin, (req, res) => {
  return res.json({ authenticated: true, admin: { email: req.admin.email }, expiresAt: req.adminSession.expiresAt });
});

router.post("/logout", requireSameOrigin, async (req, res) => {
  const token = getSessionToken(req);
  try {
    if (token) await AdminSession.deleteOne({ tokenHash: hashSessionToken(token) });
    clearSessionCookie(res);
    return res.json({ authenticated: false });
  } catch (error) {
    console.error("Admin logout failed:", error.message);
    return res.status(503).json({ message: "Logout is temporarily unavailable." });
  }
});

export default router;
