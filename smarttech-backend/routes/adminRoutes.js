import { Router } from "express";
import { authenticate, requireRole } from "../middleware/authenticate.js";

const router = Router();

router.get("/status", authenticate, requireRole("admin"), (req, res) => {
  res.json({ status: "authorized", userId: req.auth.userId });
});

export default router;
