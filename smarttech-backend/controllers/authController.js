import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { body } from "express-validator";
import { getJwtConfig, SESSION_COOKIE, sessionCookieOptions } from "../config/auth.js";
import { createUser, findByEmail, findPublicById } from "../models/userModel.js";

const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const REMEMBER_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export const registerValidation = [
  body("fullName")
    .trim()
    .isLength({ min: 2, max: 120 })
    .withMessage("Full name must be 2 to 120 characters."),
  body("email")
    .trim()
    .isEmail()
    .withMessage("Enter a valid email address.")
    .normalizeEmail(),
  body("password")
    .isString()
    .isLength({ min: 8, max: 128 })
    .withMessage("Password must be at least 8 characters.")
    .matches(/[A-Za-z]/)
    .withMessage("Password must include a letter.")
    .matches(/\d/)
    .withMessage("Password must include a number.")
    .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
    .withMessage("Password must be no more than 72 UTF-8 bytes."),
  body("phoneNumber")
    .optional({ values: "falsy" })
    .trim()
    .custom((value) => {
      const digits = value.replace(/\D/g, "");
      return /^\+?[\d\s().-]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
    })
    .withMessage("Enter a valid phone number or leave it blank."),
];

export const loginValidation = [
  body("email").trim().isEmail().withMessage("Enter a valid email address.").normalizeEmail(),
  body("password").isString().notEmpty().withMessage("Enter your password."),
  body("rememberMe").optional().isBoolean().withMessage("Remember me must be true or false.").toBoolean(),
];

function publicUser(user) {
  if (!user) return null;
  const { passwordHash, password_hash, ...safeUser } = user;
  void passwordHash;
  void password_hash;
  return safeUser;
}

function issueSession(res, user, rememberMe) {
  const maxAge = rememberMe ? REMEMBER_TTL_MS : SESSION_TTL_MS;
  const { secret, issuer, audience } = getJwtConfig();
  const token = jwt.sign({ role: user.role }, secret, {
    subject: String(user.id),
    issuer,
    audience,
    expiresIn: Math.floor(maxAge / 1000),
  });
  res.cookie(SESSION_COOKIE, token, sessionCookieOptions(maxAge));
}

export async function register(req, res, next) {
  try {
    const fullName = req.body.fullName.trim();
    const email = req.body.email.toLowerCase();
    const existingUser = await findByEmail(email);
    if (existingUser) return res.status(409).json({ message: "An account with this email already exists." });

    const passwordHash = await bcrypt.hash(req.body.password, 12);
    const user = await createUser({
      fullName,
      email,
      passwordHash,
      phoneNumber: req.body.phoneNumber?.trim() || null,
    });
    return res.status(201).json({ user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const email = req.body.email.toLowerCase();
    const user = await findByEmail(email);
    const passwordMatches = user?.passwordHash
      ? await bcrypt.compare(req.body.password, user.passwordHash)
      : false;

    if (!passwordMatches) return res.status(401).json({ message: "Invalid email or password." });

    issueSession(res, user, req.body.rememberMe === true);
    return res.json({ user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
}

export async function currentUser(req, res, next) {
  try {
    const user = await findPublicById(req.auth.userId);
    if (!user) return res.status(401).json({ message: "Session is no longer valid." });
    return res.json({ user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
}

export function logout(req, res) {
  res.clearCookie(SESSION_COOKIE, sessionCookieOptions());
  return res.json({ message: "You have been signed out." });
}
