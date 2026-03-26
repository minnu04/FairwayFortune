import express from "express";
import { subscribe, checkSubscription } from "../controllers/subscriptionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/subscribe", protect, subscribe);
router.get("/status", protect, checkSubscription);

export default router;