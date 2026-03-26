import express from "express";
import { runDraw } from "../controllers/drawControllers.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// Admin trigger (for now public)
router.get("/run", runDraw);
router.get("/run", protect, adminOnly, runDraw);

export default router;