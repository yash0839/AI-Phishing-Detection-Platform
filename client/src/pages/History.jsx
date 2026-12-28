
import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/dashboard/Sidebar";

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/history",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setHistory(response.data.history || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load scan history."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const getRiskColor = (level) => {
    if (level === "High") return "text-red-400";
    if (level === "Medium") return "text-yellow-400";
    return "text-green-400";
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold sm:text-3xl">Scan History</h1>
        <p className="mt-2 text-sm text-slate-400">
          Review your previous URL and email scans.
        </p>

        {loading && (
          <p className="mt-6 text-slate-400">Loading scan history...</p>
        )}

        {error && (
          <p role="alert" className="mt-6 text-red-400">{error}</p>
        )}

        {!loading && !error && history.length === 0 && (
          <p className="mt-6 rounded-lg bg-slate-900 p-5 text-slate-400">
            No scan history found. Run your first scan to see it here.
          </p>
        )}

        {!loading && history.length > 0 && (
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full min-w-650px text-left text-sm">
              <thead className="bg-slate-900 text-slate-400">
                <tr>
                  <th className="p-4">Type</th>
                  <th className="p-4">Input</th>
                  <th className="p-4">Risk Score</th>
                  <th className="p-4">Risk Level</th>
                  <th className="p-4">Date</th>
                </tr>
              </thead>

              <tbody>
                {history.map((item) => (
                  <tr key={item.id} className="border-t border-slate-800">
                    <td className="p-4 capitalize">{item.scan_type}</td>
                    <td className="max-w-xs truncate p-4">
                      {item.scan_type === "email"
                        ? item.input_text.slice(0, 70)
                        : item.input_text}
                    </td>
                    <td className="p-4">{item.risk_score}/100</td>
                    <td className={`p-4 font-semibold ${getRiskColor(item.risk_level)}`}>
                      {item.risk_level}
                    </td>
                    <td className="whitespace-nowrap p-4 text-slate-400">
                      {new Date(item.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default History;
