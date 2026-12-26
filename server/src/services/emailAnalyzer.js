const suspiciousPatterns = [
  {
    name: "Urgent language",
    pattern: /\b(urgent|immediately|action required|within 24 hours|account blocked|account suspended)\b/i,
    points: 20,
    message: "The message uses urgent or threatening language.",
  },
  {
    name: "Password or OTP request",
    pattern: /\b(password|otp|one[- ]time password|pin|login credentials|verify your account)\b/i,
    points: 25,
    message: "The message asks for sensitive login information.",
  },
  {
    name: "Financial information request",
    pattern: /\b(bank details|credit card|debit card|cvv|upi pin|account number)\b/i,
    points: 25,
    message: "The message mentions sensitive financial information.",
  },
  {
    name: "Prize or reward offer",
    pattern: /\b(you won|winner|claim your prize|free gift|lottery|cash reward)\b/i,
    points: 15,
    message: "The message contains a suspicious prize or reward offer.",
  },
  {
    name: "Threatening language",
    pattern: /\b(legal action|account will be closed|permanently blocked|arrest|penalty)\b/i,
    points: 15,
    message: "The message uses threatening language.",
  },
  {
    name: "Impersonation",
    pattern: /\b(bank support|customer care|security team|IT department|government official)\b/i,
    points: 10,
    message: "The message may be pretending to represent an organisation.",
  },
];

function analyzeEmail(message) {
  if (!message || typeof message !== "string" || !message.trim()) {
    throw new Error("Please enter an email or message.");
  }

  if (message.length > 10000) {
    throw new Error("Message must be less than 10,000 characters.");
  }

  let score = 0;
  const findings = [];

  // Check suspicious words and phrases
  suspiciousPatterns.forEach((item) => {
    if (item.pattern.test(message)) {
      score += item.points;
      findings.push(item.message);
    }
  });

  // Find links in the message
  const links = message.match(/https?:\/\/[^\s]+/gi) || [];

  if (links.length > 0) {
    findings.push(`${links.length} link(s) found in the message.`);
  }

  const shortenedDomains = [
    "bit.ly",
    "tinyurl.com",
    "t.co",
    "is.gd",
    "shorturl.at",
  ];

  const hasShortenedLink = links.some((link) => {
    try {
      const hostname = new URL(link).hostname.toLowerCase();
      return shortenedDomains.includes(hostname);
    } catch {
      return false;
    }
  });

  if (hasShortenedLink) {
    score += 20;
    findings.push("The message contains a shortened URL.");
  }

  // Calculate final score
  score = Math.min(score, 100);

  let riskLevel = "Low";

  if (score >= 50) {
    riskLevel = "High";
  } else if (score >= 25) {
    riskLevel = "Medium";
  }

  return {
    score,
    riskLevel,
    findings,
    links,
    message:
      findings.length === 0
        ? "No suspicious patterns were detected."
        : "Potentially suspicious content was detected.",
    recommendation:
      score >= 50
        ? "Do not click links or share personal information. Verify the sender independently."
        : score >= 25
        ? "Be careful. Verify the sender before taking action."
        : "No major warning signs were detected by these basic checks. Stay cautious.",
    disclaimer:
      "This is a rule-based assessment, not a definitive phishing verdict.",
    analyzedAt: new Date().toISOString(),
  };
}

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

    const savedHistory = await saveScanHistory({
      userId: req.user.userId,
      scanType: "email",
      inputText: message.trim(),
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

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to analyze email.",
    });
  }
};

module.exports = analyzeEmail;