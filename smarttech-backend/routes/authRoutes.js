import { Router } from "express";
import {
  currentUser,
  login,
  loginValidation,
  logout,
  register,
  registerValidation,
} from "../controllers/authController.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireAllowedOrigin } from "../middleware/requireAllowedOrigin.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();

router.post("/register", requireAllowedOrigin, registerValidation, validateRequest, register);
router.post("/login", requireAllowedOrigin, loginValidation, validateRequest, login);
router.get("/me", authenticate, currentUser);
router.post("/logout", requireAllowedOrigin, logout);

export default router;
