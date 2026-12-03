import jwt from "jsonwebtoken";
import { getJwtConfig, SESSION_COOKIE } from "../config/auth.js";

export function authenticate(req, res, next) {
  const token = req.cookies?.[SESSION_COOKIE];
  if (!token) return res.status(401).json({ message: "Authentication required." });

  try {
    const { secret, issuer, audience } = getJwtConfig();
    const claims = jwt.verify(token, secret, { issuer, audience });
    if (!claims || typeof claims !== "object" || !claims.sub || !claims.role) {
      return res.status(401).json({ message: "Invalid or expired session." });
    }
    req.auth = { userId: String(claims.sub), role: claims.role };
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired session." });
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.auth) return res.status(401).json({ message: "Authentication required." });
    if (!roles.includes(req.auth.role)) {
      return res.status(403).json({ message: "You do not have permission to access this resource." });
    }
    return next();
  };
}
