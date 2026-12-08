
import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  createTopic,
  getTopics,
  updateTopic,
  deleteTopic,
} from "../controllers/topicController.js";

const router = express.Router();

// All topic routes require authentication
router.use(protect);

// Create a topic
router.post("/", createTopic);

// Get all topics
router.get("/", getTopics);

// Update topic completion status
router.patch("/:id", updateTopic);

// Delete a topic
router.delete("/:id", deleteTopic);

export default router;
