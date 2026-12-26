const supabase = require("../config/supabase");

const getAdminDashboard = async (req, res) => {
  try {
    // Get total registered users
    const { count: totalUsers, error: usersError } = await supabase
      .from("users")
      .select("*", { count: "exact", head: true });

    if (usersError) throw usersError;

    // Get total URL scans
    const { count: totalUrlScans, error: urlError } = await supabase
      .from("scan_history")
      .select("*", { count: "exact", head: true })
      .eq("scan_type", "url");

    if (urlError) throw urlError;

    // Get total email scans
    const { count: totalEmailScans, error: emailError } = await supabase
      .from("scan_history")
      .select("*", { count: "exact", head: true })
      .eq("scan_type", "email");

    if (emailError) throw emailError;

    // Get high-risk scans
    const { count: highRiskScans, error: riskError } = await supabase
      .from("scan_history")
      .select("*", { count: "exact", head: true })
      .eq("risk_level", "High");

    if (riskError) throw riskError;

    // Get recent scan activity
    const { data: recentScans, error: recentError } = await supabase
      .from("scan_history")
      .select("id, scan_type, risk_score, risk_level, created_at")
      .order("created_at", { ascending: false })
      .limit(10);

    if (recentError) throw recentError;

    return res.status(200).json({
      success: true,
      dashboard: {
        totalUsers: totalUsers || 0,
        totalUrlScans: totalUrlScans || 0,
        totalEmailScans: totalEmailScans || 0,
        highRiskScans: highRiskScans || 0,
        recentScans,
      },
    });
  } catch (error) {
    console.error("Admin Dashboard Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to load admin dashboard.",
    });
  }
};

module.exports = { getAdminDashboard };
