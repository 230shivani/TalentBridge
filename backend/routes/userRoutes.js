import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getAllUsers,
  deleteUser,
  toggleUserStatus,
  getUserById
} from "../controllers/userController.js";

const router = express.Router();

/* ================= ADMIN USER ROUTES ================= */

// Get all users
router.get("/", authMiddleware, getAllUsers);

// Get single user
router.get("/:id", authMiddleware, getUserById);

// Delete user
router.delete("/:id", authMiddleware, deleteUser);

// Block / Unblock
router.put("/:id/toggle-status", authMiddleware, toggleUserStatus);

export default router;