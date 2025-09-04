import express from "express";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "✅ هذا بروفايلك",
    user: req.user,
  });
});

router.get("/dashboard", authMiddleware, adminMiddleware, (req, res) => {
  res.json({
    message: "🔐 مرحباً أيها الأدمن",
    user: req.user,
  });
});

export default router;
