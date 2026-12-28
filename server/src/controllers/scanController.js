
const scanUrl = require("../services/urlScanner");
const { saveScanHistory } = require("../services/historyService");
const analyzeEmail = require("../services/emailAnalyzer");

const {
  scanWithVirusTotal,
  getVirusTotalAnalysis,
} = require("../services/virusTotalService");

const scanWebsite = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url || typeof url !== "string" || !url.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a URL.",
      });
    }

    const ruleResult = scanUrl(url.trim());

    const virusTotalResult = await scanWithVirusTotal(ruleResult.url);

    // Save scan history
    const savedHistory = await saveScanHistory({
      userId: req.user.userId,
      scanType: "url",
      inputText: ruleResult.url,
      result: {
        ...ruleResult,
        virusTotal: virusTotalResult,
      },
    });

    return res.status(200).json({
      success: true,
      message: "URL submitted and scan history saved.",
      result: {
        ruleBased: ruleResult,
        virusTotal: virusTotalResult,
        historyId: savedHistory.id,
      },
    });
  } catch (error) {
    console.error("Scan error:", error.message);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to scan URL.",
    });
  }
};

const getAnalysis = async (req, res) => {
  try {
    const { analysisId } = req.params;

    if (!analysisId) {
      return res.status(400).json({
        success: false,
        message: "Analysis ID is required.",
      });
    }

    const result = await getVirusTotalAnalysis(analysisId);

    return res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("Analysis error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to retrieve analysis.",
    });
  }
};


const scanEmail = async (req, res) => {
  try {
    const { message } = req.body || {};

    // 1. Check empty input
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide an email or message.",
      });
    }

    const cleanMessage = message.trim();

    // 2. Check minimum length
    if (cleanMessage.length < 10) {
      return res.status(400).json({
        success: false,
        message: "Message must contain at least 10 characters.",
      });
    }

    // 3. Check maximum length
    if (cleanMessage.length > 10000) {
      return res.status(400).json({
        success: false,
        message: "Message must not exceed 10000 characters.",
      });
    }

    // 4. Analyze email
    const result = analyzeEmail(cleanMessage);

    // 5. Save scan history
    const savedHistory = await saveScanHistory({
      userId: req.user.userId,
      scanType: "email",
      inputText: cleanMessage,
      result,
    });

    return res.status(200).json({
      success: true,
      message: "Email analysis completed and history saved.",
      result,
      historyId: savedHistory.id,
    });
  } catch (error) {
    console.error("Email scan error:", error.message);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to analyze email.",
    });
  }
};


module.exports = {
  scanWebsite,
  getAnalysis,
  scanEmail,
};
