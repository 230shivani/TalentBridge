import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";   // 👈 ADD

import {
  registerAdmin,
  loginAdmin,
  getDashboardStats,
  updateAdminProfile,
  changeAdminPassword,
  getSiteSettings,
  updateSiteSettings
} from "../controllers/adminController.js";
const router = express.Router();

/* ===== AUTH ===== */
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);

/* ===== DASHBOARD ===== */
router.get("/dashboard", authMiddleware, getDashboardStats);  

router.get("/settings", authMiddleware, getSiteSettings);
router.put("/settings", authMiddleware, updateSiteSettings);

router.put("/profile", authMiddleware, updateAdminProfile);
router.put("/change-password", authMiddleware, changeAdminPassword);

export default router;