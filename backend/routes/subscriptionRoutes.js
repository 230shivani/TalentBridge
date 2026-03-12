import express from "express";
import {
  createSubscription,
  getAllSubscriptions,
} from "../controllers/subscriptionController.js";

const router = express.Router();

router.post("/", createSubscription);   // <-- change here
router.get("/", getAllSubscriptions);

export default router;