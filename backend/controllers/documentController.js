
import Document from "../models/Document.js";
import fs from "fs/promises";
// Return safe document information
const formatDocument = (document) => ({
  _id: document._id,
  originalName: document.originalName,
  mimeType: document.mimeType,
  size: document.size,
  createdAt: document.createdAt,
  updatedAt: document.updatedAt,
});

// Upload document
export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a file to upload.",
      });
    }

    const document = await Document.create({
      user: req.user.id,
      originalName: req.file.originalname,
      storedName: req.file.filename,
      mimeType: req.file.mimetype,
      size: req.file.size,
      filePath: req.file.path,
    });

    res.status(201).json({
      success: true,
      message: "Document uploaded successfully.",
     document: formatDocument(document),
    });
  } catch (error) {
    // Remove uploaded file if database saving fails
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }

    console.error("Document upload error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to upload document.",
    });
  }
};

// Get all documents of logged-in user
export const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: documents.length,
      documents: documents.map(formatDocument),
    });
  } catch (error) {
    console.error("Get documents error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve documents.",
    });
  }
};

// Download document
export const downloadDocument = async (req, res) => {
  try {
    const document = await Document.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    try {
      await fs.access(document.filePath);
    } catch {
      return res.status(404).json({
        success: false,
        message: "The document file is missing from the server.",
      });
    }

    res.download(document.filePath, document.originalName, (error) => {
      if (error && !res.headersSent) {
        console.error("Document download error:", error);

        res.status(500).json({
          success: false,
          message: "Unable to download document.",
        });
      }
    });
  } catch (error) {
    console.error("Download document error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to download document.",
    });
  }
};

// Delete document
export const deleteDocument = async (req, res) => {
  try {
    const document = await Document.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    // Delete physical file from server
    try {
      await fs.unlink(document.filePath);
    } catch (error) {
      if (error.code !== "ENOENT") {
        console.error("File deletion error:", error);
      }
    }

    res.status(200).json({
      success: true,
      message: "Document deleted successfully.",
    });
  } catch (error) {
    console.error("Delete document error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete document.",
    });
  }
};
