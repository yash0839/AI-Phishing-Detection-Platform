
const axios = require("axios");

const API_URL = "https://www.virustotal.com/api/v3";

async function scanWithVirusTotal(url) {
  const apiKey = process.env.VIRUSTOTAL_API_KEY;

  console.log("VirusTotal API key exists:", Boolean(apiKey));

  if (!apiKey) {
    throw new Error("VirusTotal API key is not configured.");
  }

  try {
    console.log("Submitting URL:", url);

    const formData = new URLSearchParams();
    formData.append("url", url);

    const response = await axios.post(
      `${API_URL}/urls`,
      formData.toString(),
      {
        headers: {
          "x-apikey": apiKey,
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        timeout: 15000,
      }
    );

    console.log(
      "VirusTotal submission response:",
      JSON.stringify(response.data, null, 2)
    );

    const analysisData = response.data?.data;

    if (!analysisData?.id) {
      throw new Error("VirusTotal did not return an analysis ID.");
    }

    return {
      analysisId: analysisData.id,
      status: analysisData.attributes?.status || "queued",
      message: "URL submitted successfully to VirusTotal.",
    };
  } catch (error) {
    console.log("VirusTotal Error:", error.message);
    console.log("HTTP Status:", error.response?.status);
    console.log("API Response:", error.response?.data);

    if (error.response?.status === 401) {
      throw new Error("Invalid VirusTotal API key.");
    }

    if (error.response?.status === 403) {
      throw new Error("VirusTotal API access forbidden.");
    }

    if (error.response?.status === 429) {
      throw new Error("VirusTotal API rate limit exceeded.");
    }

    throw new Error(
      error.response?.data?.error?.message ||
      error.message ||
      "Unable to submit URL to VirusTotal."
    );
  }
}

async function getVirusTotalAnalysis(analysisId) {
  const apiKey = process.env.VIRUSTOTAL_API_KEY;

  if (!apiKey) {
    throw new Error("VirusTotal API key is not configured.");
  }

  try {
    const response = await axios.get(
      `${API_URL}/analyses/${encodeURIComponent(analysisId)}`,
      {
        headers: {
          "x-apikey": apiKey,
          Accept: "application/json",
        },
        timeout: 15000,
      }
    );

    const attributes = response.data?.data?.attributes;

    if (!attributes) {
      console.log(
        "Unexpected analysis response:",
        JSON.stringify(response.data, null, 2)
      );

      throw new Error("VirusTotal analysis details are not available.");
    }

    return {
      status: attributes.status || "queued",
      stats: attributes.stats || {},
    };
  } catch (error) {
    console.log("VirusTotal Analysis Error:", error.message);

    throw new Error(
      error.response?.data?.error?.message ||
      error.message ||
      "Unable to retrieve analysis."
    );
  }
}

module.exports = {
  scanWithVirusTotal,
  getVirusTotalAnalysis,
};
