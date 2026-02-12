const express = require("express");
const multer = require("multer");
const fs = require("fs");

const router = express.Router();

// Ensure tmp_uploads folder exists
const uploadDir = "tmp_uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Upload route
router.post("/", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  res.json({
    success: true,
    filePath: req.file.path,
    originalName: req.file.originalname,
  });
});

module.exports = router;
