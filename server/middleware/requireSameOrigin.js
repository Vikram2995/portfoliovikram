import process from "node:process";

export function requireSameOrigin(req, res, next) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();
  const origin = req.get("origin");
  const allowedOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
  if (!origin || origin !== allowedOrigin) {
    return res.status(403).json({ message: "Request origin is not allowed." });
  }
  return next();
}
