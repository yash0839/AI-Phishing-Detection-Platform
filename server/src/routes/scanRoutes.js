
const express = require("express");

const {
  scanWebsite,
  getAnalysis,
  scanEmail,
} = require("../controllers/scanController");

const authMiddleware = require("../middleware/authMiddleware");
const scanRateLimiter = require("../middleware/scanRateLimiter");

const router = express.Router();

// URL scanning
router.post("/url", authMiddleware, scanRateLimiter, scanWebsite);

// VirusTotal analysis
router.get("/url/analysis/:analysisId", authMiddleware, getAnalysis);

// Email scanning
router.post("/email", authMiddleware, scanRateLimiter, scanEmail);

module.exports = router;
