const supabase = require("../config/supabase");

async function saveScanHistory({
  userId,
  scanType,
  inputText,
  result,
}) {
  const { data, error } = await supabase
    .from("scan_history")
    .insert([
      {
        user_id: userId,
        scan_type: scanType,
        input_text: inputText,
        risk_score: result.score,
        risk_level: result.riskLevel,
        result: result,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("Save History Error:", error.message);
    throw new Error("Unable to save scan history.");
  }

  return data;
}

async function getScanHistory(userId) {
  const { data, error } = await supabase
    .from("scan_history")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Get History Error:", error.message);
    throw new Error("Unable to fetch scan history.");
  }

  return data;
}

module.exports = {
  saveScanHistory,
  getScanHistory,
};