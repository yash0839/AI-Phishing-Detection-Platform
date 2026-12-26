const { getScanHistory } = require("../services/historyService");

const getHistory = async (req, res) => {
  try {
    const userId = req.user.userId;

    const history = await getScanHistory(userId);

    return res.status(200).json({
      success: true,
      total: history.length,
      history,
    });
  } catch (error) {
    console.error("History Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to fetch scan history.",
    });
  }
};

module.exports = { getHistory };