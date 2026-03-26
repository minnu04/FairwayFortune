import express from "express";
import { addScore, getScores } from "../controllers/scoreControllers.js";
import { protect } from "../middleware/authMiddleware.js";
import { checkActiveSubscription } from "../middleware/subscriptionMiddleware.js";

const router = express.Router();

// Only subscribed users can use
router.post("/add", protect, checkActiveSubscription, addScore);
router.get("/", protect, checkActiveSubscription, getScores);

export default router;