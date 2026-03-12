import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createJob,
  getAllJobs,
  getJobById,
  deleteJob
} from "../controllers/jobController.js";

const router = express.Router();

/* Public */
router.get("/", getAllJobs);
router.get("/:id", getJobById);

/* Employer */
router.post("/", authMiddleware, createJob);

/* Admin */
router.delete("/:id", authMiddleware, deleteJob);

export default router;