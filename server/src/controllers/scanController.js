
const scanUrl = require("../services/urlScanner");

const {
  scanWithVirusTotal,
  getVirusTotalAnalysis,
} = require("../services/virusTotalService");

const analyzeEmail = require("../services/emailAnalyzer");
const scanEmail = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide an email or message.",
      });
    }

    const result = analyzeEmail(message.trim());

    return res.status(200).json({
      success: true,
      message: "Email analysis completed successfully.",
      result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Unable to analyze email.",
    });
  }
};


const scanWebsite = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url || typeof url !== "string" || !url.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a URL.",
      });
    }

    // Rule-based scanning
    const ruleResult = scanUrl(url.trim());

    // VirusTotal scanning
    const virusTotalResult = await scanWithVirusTotal(ruleResult.url);

    return res.status(200).json({
      success: true,
      message: "URL submitted for scanning.",
      result: {
        ruleBased: ruleResult,
        virusTotal: virusTotalResult,
      },
    });
  } catch (error) {
    console.error("Scan error:", error.message);

    return res.status(500).json({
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

module.exports = {
  scanWebsite,
  getAnalysis,
  scanEmail,
};
