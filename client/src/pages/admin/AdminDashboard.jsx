import { useEffect, useState } from "react";
import axios from "axios";
import {
  ShieldCheck,
  Users,
  Link,
  Mail,
  AlertTriangle,
  RefreshCw,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/admin/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDashboard(response.data.dashboard);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const stats = [
    {
      title: "Total Users",
      value: dashboard?.totalUsers ?? 0,
      icon: Users,
    },
    {
      title: "URL Scans",
      value: dashboard?.totalUrlScans ?? 0,
      icon: Link,
    },
    {
      title: "Email Scans",
      value: dashboard?.totalEmailScans ?? 0,
      icon: Mail,
    },
    {
      title: "High Risk Scans",
      value: dashboard?.highRiskScans ?? 0,
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white md:flex">
      <aside className="w-full border-b border-slate-800 bg-slate-900 p-6 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-cyan-400" size={30} />
          <h1 className="text-xl font-bold">
            Phish<span className="text-cyan-400">Guard</span>
          </h1>
        </div>

        <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Administration
        </p>

        <div className="mt-8 flex items-center gap-3 rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
          <LayoutDashboard size={20} />
          <span className="font-medium">Dashboard</span>
        </div>

        <button
          onClick={handleLogout}
          className="mt-8 flex w-full items-center gap-3 rounded-xl p-3 text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      <main className="flex-1 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-cyan-400">Admin Panel</p>
            <h2 className="mt-1 text-3xl font-bold">
              Dashboard Overview
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Monitor users and platform scan activity.
            </p>
          </div>

          <button
            onClick={fetchDashboard}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm hover:bg-slate-800 disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}

        {loading ? (
          <p className="mt-10 text-slate-400">
            Loading dashboard...
          </p>
        ) : dashboard ? (
          <>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-400">
                        {item.title}
                      </p>
                      <Icon className="text-cyan-400" size={23} />
                    </div>

                    <h3 className="mt-5 text-3xl font-bold">
                      {item.value}
                    </h3>
                  </div>
                );
              })}
            </div>

            <section className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
              <div className="border-b border-slate-800 p-6">
                <h3 className="text-xl font-bold">
                  Recent Scan Activity
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Latest platform scan records.
                </p>
              </div>

              {dashboard.recentScans?.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-800/60 text-slate-400">
                      <tr>
                        <th className="p-4">ID</th>
                        <th className="p-4">Scan Type</th>
                        <th className="p-4">Risk Score</th>
                        <th className="p-4">Risk Level</th>
                        <th className="p-4">Date</th>
                      </tr>
                    </thead>

                    <tbody>
                      {dashboard.recentScans.map((scan) => (
                        <tr
                          key={scan.id}
                          className="border-t border-slate-800"
                        >
                          <td className="p-4">#{scan.id}</td>
                          <td className="p-4 capitalize">
                            {scan.scan_type}
                          </td>
                          <td className="p-4">
                            {scan.risk_score}/100
                          </td>
                          <td className="p-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                scan.risk_level === "High"
                                  ? "bg-red-500/10 text-red-400"
                                  : scan.risk_level === "Medium"
                                  ? "bg-yellow-500/10 text-yellow-400"
                                  : "bg-green-500/10 text-green-400"
                              }`}
                            >
                              {scan.risk_level}
                            </span>
                          </td>
                          <td className="whitespace-nowrap p-4 text-slate-400">
                            {new Date(
                              scan.created_at
                            ).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="p-6 text-slate-400">
                  No scan records found.
                </p>
              )}
            </section>
          </>
        ) : null}
      </main>
    </div>
  );
}

export default AdminDashboard;
