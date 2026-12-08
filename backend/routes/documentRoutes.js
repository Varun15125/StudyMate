
import express from "express";

import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  uploadDocument,
  getDocuments,
  downloadDocument,
  deleteDocument,
} from "../controllers/documentController.js";

const router = express.Router();

// All document routes require authentication
router.use(protect);

// Upload a document
router.post("/upload", upload.single("document"), uploadDocument);

// Retrieve all user documents
router.get("/", getDocuments);

// Download a document
router.get("/download/:id", downloadDocument);

// Delete a document
router.delete("/:id", deleteDocument);

export default router;
