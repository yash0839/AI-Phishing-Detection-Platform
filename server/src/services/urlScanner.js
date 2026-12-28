const net = require("net");

const suspiciousKeywords = [
  "login",
  "verify",
  "account",
  "update",
  "secure",
  "banking",
  "password",
  "signin",
  "confirm",
  "wallet",
  "payment",
  "otp",
  "free-gift",
  "claim-prize",
];

const shortenedDomains = [
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "is.gd",
  "shorturl.at",
];

function scanUrl(input) {
  // 1. Validate input
  if (typeof input !== "string" || !input.trim()) {
    const error = new Error("Please provide a URL.");
    error.statusCode = 400;
    throw error;
  }

  const cleanInput = input.trim();

  if (cleanInput.length > 2048) {
    const error = new Error("URL must not exceed 2048 characters.");
    error.statusCode = 400;
    throw error;
  }

  if (/\s/.test(cleanInput)) {
    const error = new Error("URL must not contain spaces.");
    error.statusCode = 400;
    throw error;
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(cleanInput);
  } catch {
    const error = new Error("Please enter a valid URL.");
    error.statusCode = 400;
    throw error;
  }

  // 2. Allow only HTTP and HTTPS
  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    const error = new Error("Only HTTP and HTTPS URLs are supported.");
    error.statusCode = 400;
    throw error;
  }

  // 3. Validate hostname
  if (!parsedUrl.hostname) {
    const error = new Error("URL must contain a valid hostname.");
    error.statusCode = 400;
    throw error;
  }

  const hostname = parsedUrl.hostname.toLowerCase();
  const fullUrl = parsedUrl.href.toLowerCase();

  let score = 0;
  const findings = [];

  const addFinding = (points, message) => {
    score += points;
    findings.push(message);
  };

  // 4. Check HTTPS
  if (parsedUrl.protocol !== "https:") {
    addFinding(15, "Website does not use HTTPS.");
  }

  // 5. Check IP address
  const cleanHostname = hostname.replace(/^\[|\]$/g, "");
  const isIP = net.isIP(cleanHostname) !== 0;

  if (isIP) {
    addFinding(25, "Website uses an IP address instead of a domain name.");
  }

  // 6. Check suspicious keywords
  const matchedKeywords = suspiciousKeywords.filter((word) =>
    fullUrl.includes(word)
  );

  if (matchedKeywords.length > 0) {
    addFinding(
      Math.min(matchedKeywords.length * 5, 25),
      `Suspicious keywords: ${matchedKeywords.join(", ")}.`
    );
  }

  // 7. Check shortened URL
  if (shortenedDomains.includes(hostname)) {
    addFinding(20, "URL uses a URL shortening service.");
  }

  // 8. Check embedded credentials
  if (parsedUrl.username || parsedUrl.password) {
    addFinding(20, "URL contains embedded credentials.");
  }

  // 9. Check URL length
  if (cleanInput.length > 100) {
    addFinding(10, "URL is unusually long.");
  }

  // 10. Check subdomains
  const subdomainCount = hostname.split(".").length - 2;

  if (!isIP && subdomainCount > 2) {
    addFinding(10, "Domain contains multiple subdomains.");
  }

  // 11. Check hyphens
  const hyphenCount = (hostname.match(/-/g) || []).length;

  if (hyphenCount >= 3) {
    addFinding(10, "Domain contains several hyphens.");
  }

  // 12. Check unusual top-level domain
  const suspiciousTlds = [".xyz", ".top", ".click", ".buzz", ".work"];

  if (suspiciousTlds.some((tld) => hostname.endsWith(tld))) {
    addFinding(10, "Domain uses a TLD that deserves additional scrutiny.");
  }

  // 13. Calculate final risk score
  score = Math.min(score, 100);

  let riskLevel = "Low";

  if (score >= 50) {
    riskLevel = "High";
  } else if (score >= 25) {
    riskLevel = "Medium";
  }

  return {
    url: parsedUrl.href,
    score,
    riskLevel,
    findings,
    scannedAt: new Date().toISOString(),
    message:
      findings.length === 0
        ? "No suspicious patterns were detected by these basic checks."
        : "Potentially suspicious URL patterns were detected.",
    disclaimer:
      "This is a heuristic assessment, not a definitive phishing verdict.",
  };
}

module.exports = scanUrl;
