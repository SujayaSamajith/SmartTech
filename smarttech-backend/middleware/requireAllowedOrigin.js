import { getFrontendOrigins } from "../config/auth.js";

export function requireAllowedOrigin(req, res, next) {
  const origin = req.get("origin");
  if (!origin || !getFrontendOrigins().includes(origin)) {
    return res.status(403).json({ message: "Request origin is not allowed." });
  }
  return next();
}
