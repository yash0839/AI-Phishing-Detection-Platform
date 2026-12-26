const express = require("express");

const {
  scanWebsite,
  getAnalysis,
  scanEmail,
} = require("../controllers/scanController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// URL scanning
router.post("/url", authMiddleware, scanWebsite);

// VirusTotal analysis
router.get("/url/analysis/:analysisId", authMiddleware, getAnalysis);

// Email scanning
router.post("/email", authMiddleware, scanEmail);

module.exports = router;