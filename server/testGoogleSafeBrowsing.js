require("dotenv").config();

const GOOGLE_SAFE_BROWSING_API_KEY = require(
  "./src/services/googleSafeBrowsingService"
);

async function testGoogleSafeBrowsing() {
  try {
    const result = await GOOGLE_SAFE_BROWSING_API_KEY(
      "https://example.com"
    );

    console.log("Google Safe Browsing Result:");
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("Test failed:", error.message);
  }
}

testGoogleSafeBrowsing();