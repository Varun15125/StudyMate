
import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  createStudyPlan,
  getStudyPlans,
  updateStudyPlan,
  deleteStudyPlan,
} from "../controllers/studyPlanController.js";

const router = express.Router();

// All study plan routes require authentication
router.use(protect);

// Create a study plan
router.post("/", createStudyPlan);

// Retrieve all study plans
router.get("/", getStudyPlans);

// Update completion status
router.patch("/:id", updateStudyPlan);

// Delete a study plan
router.delete("/:id", deleteStudyPlan);

export default router;
