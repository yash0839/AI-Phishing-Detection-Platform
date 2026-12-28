
const scanUrl = require("./src/services/urlScanner");

const testUrls = [
  "https://example.com",
  "http://example.com",
  "invalid-url",
  "ftp://example.com",
  "https://example.com/path with spaces",
  "https://192.168.1.1",
];

testUrls.forEach((url) => {
  console.log("\nTesting:", url);

  try {
    const result = scanUrl(url);
    console.log("Score:", result.score);
    console.log("Risk:", result.riskLevel);
    console.log("Normalized URL:", result.url);
  } catch (error) {
    console.log("Validation Error:", error.message);
  }
});
