export const SESSION_COOKIE = process.env.COOKIE_NAME || "smarttech_session";

export function sessionCookieOptions(maxAge) {
  const sameSite = (process.env.COOKIE_SAME_SITE || "lax").toLowerCase();
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" || sameSite === "none",
    sameSite,
    path: "/",
    ...(maxAge ? { maxAge } : {}),
  };
}

export function getJwtConfig() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32 || secret.startsWith("replace-with-")) {
    throw new Error("JWT_SECRET must be set to a random value of at least 32 characters.");
  }
  return {
    secret,
    issuer: process.env.JWT_ISSUER || "smarttech-api",
    audience: process.env.JWT_AUDIENCE || "smarttech-web",
  };
}

export function getFrontendOrigins() {
  return (process.env.FRONTEND_ORIGINS || "http://localhost:5173,http://127.0.0.1:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}
