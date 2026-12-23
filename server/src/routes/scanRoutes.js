
const express = require("express");
const { scanWebsite } = require("../controllers/scanController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/url", authMiddleware, scanWebsite);

module.exports = router;
