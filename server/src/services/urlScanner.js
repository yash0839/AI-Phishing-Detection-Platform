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
  let parsedUrl;

  try {
    parsedUrl = new URL(input);
  } catch {
    throw new Error("Please enter a valid URL.");
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    throw new Error("Only HTTP and HTTPS URLs are supported.");
  }

  const hostname = parsedUrl.hostname.toLowerCase();
  const fullUrl = parsedUrl.href.toLowerCase();

  let score = 0;
  const findings = [];

  const addFinding = (points, message) => {
    score += points;
    findings.push(message);
  };

  // 1. Check HTTPS
  if (parsedUrl.protocol !== "https:") {
    addFinding(15, "Website does not use HTTPS.");
  }

  // 2. Check IP address
  const isIP = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname);

  if (isIP || hostname.includes(":")) {
    addFinding(25, "Website uses an IP address instead of a domain name.");
  }

  // 3. Check suspicious keywords
  const matchedKeywords = suspiciousKeywords.filter((word) =>
    fullUrl.includes(word)
  );

  if (matchedKeywords.length > 0) {
    addFinding(
      Math.min(matchedKeywords.length * 5, 25),
      `Suspicious keywords: ${matchedKeywords.join(", ")}.`
    );
  }

  // 4. Check shortened URL
  if (shortenedDomains.includes(hostname)) {
    addFinding(20, "URL uses a URL shortening service.");
  }

  // 5. Check @ symbol or embedded credentials
  if (parsedUrl.username || parsedUrl.password) {
    addFinding(20, "URL contains embedded credentials.");
  }

  // 6. Check URL length
  if (input.length > 100) {
    addFinding(10, "URL is unusually long.");
  }

  // 7. Check subdomains
  const subdomainCount = hostname.split(".").length - 2;

  if (subdomainCount > 2) {
    addFinding(10, "Domain contains multiple subdomains.");
  }

  // 8. Check hyphens
  const hyphenCount = (hostname.match(/-/g) || []).length;

  if (hyphenCount >= 3) {
    addFinding(10, "Domain contains several hyphens.");
  }

  // 9. Check unusual top-level domain
  const suspiciousTlds = [".xyz", ".top", ".click", ".buzz", ".work"];

  if (suspiciousTlds.some((tld) => hostname.endsWith(tld))) {
    addFinding(10, "Domain uses a TLD that deserves additional scrutiny.");
  }

  // 10. Final risk score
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
