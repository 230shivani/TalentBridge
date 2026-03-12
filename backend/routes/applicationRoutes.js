import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  applyJob,
  getMyApplications,
  getAllApplications
} from "../controllers/applicationController.js";

const router = express.Router();

/* ================= APPLY JOB ================= */
router.post("/", authMiddleware, applyJob);

/* ================= CANDIDATE - MY APPLICATIONS ================= */
router.get("/my", authMiddleware, getMyApplications);

/* ================= ADMIN - ALL APPLICATIONS ================= */
router.get("/", authMiddleware, getAllApplications);

export default router;