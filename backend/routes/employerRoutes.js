import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getAllEmployers,
  getEmployerById,
  toggleEmployerStatus,
  deleteEmployer
} from "../controllers/employerController.js";

const router = express.Router();

router.get("/", authMiddleware, getAllEmployers);
router.get("/:id", authMiddleware, getEmployerById);
router.put("/:id/toggle-status", authMiddleware, toggleEmployerStatus);
router.delete("/:id", authMiddleware, deleteEmployer);

export default router;