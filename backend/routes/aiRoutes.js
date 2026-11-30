

import express from "express";
import { askGemini } from "../controllers/aiController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected AI tutor endpoint
router.post("/ask", protect, askGemini);

export default router;

