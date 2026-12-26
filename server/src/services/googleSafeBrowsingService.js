
const axios = require("axios");

const API_URL =
  "https://safebrowsing.googleapis.com/v4/threatMatches:find";

async function checkWithGoogleSafeBrowsing(url) {
  const apiKey = process.env.GOOGLE_SAFE_BROWSING_API_KEY;

  if (!apiKey) {
    throw new Error("Google Safe Browsing API key is not configured.");
  }

  // Validate the URL
  try {
    const parsedUrl = new URL(url);

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      throw new Error("Only HTTP and HTTPS URLs are supported.");
    }
  } catch {
    throw new Error("Please provide a valid URL.");
  }

  try {
    const response = await axios.post(
      `${API_URL}?key=${encodeURIComponent(apiKey)}`,
      {
        client: {
          clientId: "phishguard",
          clientVersion: "1.0.0",
        },
        threatInfo: {
          threatTypes: [
            "MALWARE",
            "SOCIAL_ENGINEERING",
            "UNWANTED_SOFTWARE",
            "POTENTIALLY_HARMFUL_APPLICATION",
          ],
          platformTypes: ["ANY_PLATFORM"],
          threatEntryTypes: ["URL"],
          threatEntries: [{ url }],
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 15000,
      }
    );

    const matches = response.data?.matches || [];

    return {
      isThreat: matches.length > 0,
      status: matches.length > 0 ? "unsafe" : "no_threat_found",
      totalThreats: matches.length,
      threats: matches.map((item) => ({
        threatType: item.threatType,
        platformType: item.platformType,
        threatEntryType: item.threatEntryType,
        url: item.threat?.url,
      })),
      message:
        matches.length > 0
          ? "Google Safe Browsing detected a potential threat."
          : "Google Safe Browsing found no matching threats.",
    };
  } catch (error) {
    console.error(
      "Google Safe Browsing Error:",
      error.response?.data || error.message
    );

    if (error.response?.status === 400) {
      throw new Error("Invalid Google Safe Browsing request.");
    }

    if (error.response?.status === 403) {
      throw new Error(
        "Google Safe Browsing API access denied. Check your API key and API settings."
      );
    }

    if (error.response?.status === 429) {
      throw new Error("Google Safe Browsing API quota exceeded.");
    }

    throw new Error(
      error.message || "Unable to check URL with Google Safe Browsing."
    );
  }
}

module.exports = checkWithGoogleSafeBrowsing;
