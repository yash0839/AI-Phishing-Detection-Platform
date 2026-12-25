
const express = require("express");

const {
  scanWebsite,
  getAnalysis,
} = require("../controllers/scanController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/url", authMiddleware, scanWebsite);

router.get("/url/analysis/:analysisId", authMiddleware, getAnalysis);

module.exports = router;
