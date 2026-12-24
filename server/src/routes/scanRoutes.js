const express = require("express");

const {
  scanWebsite,
  getAnalysis,
  scanEmail,
} = require("../controllers/scanController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/url", authMiddleware, scanWebsite);
router.get("/url/analysis/:analysisId", authMiddleware, getAnalysis);
router.post("/email", authMiddleware, scanEmail);

module.exports = router;
