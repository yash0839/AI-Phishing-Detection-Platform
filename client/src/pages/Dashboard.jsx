import {
  ShieldCheck,
  ScanSearch,
  ShieldAlert,
  CheckCircle,
  Activity,
  ArrowRight,
  Link2,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";
import StatCard from "../components/dashboard/StatCard";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [url, setUrl] = useState("");

  const handleScan = (e) => {
    e.preventDefault();

    if (!url.trim()) return;

    navigate("/scanner", { state: { url } });
  };

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />

      <main className="min-w-0 flex-1 p-5 text-white sm:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-cyan-400">Security Overview</p>
              <h1 className="mt-2 text-3xl font-bold">
                Welcome, {user?.name || "User"}!
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Monitor threats and protect yourself from phishing attacks.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="text-sm text-slate-300">System Online</span>
            </div>
          </div>

          <section className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Scans"
              value="0"
              description="No scans performed yet"
              icon={ScanSearch}
              color="bg-blue-500/10 text-blue-400"
            />
            <StatCard
              title="Threats Detected"
              value="0"
              description="Potential threats identified"
              icon={ShieldAlert}
              color="bg-red-500/10 text-red-400"
            />
            <StatCard
              title="Safe Results"
              value="0"
              description="No verified results yet"
              icon={CheckCircle}
              color="bg-green-500/10 text-green-400"
            />
            <StatCard
              title="Detection Activity"
              value="Ready"
              description="Scanner is ready to use"
              icon={Activity}
              color="bg-cyan-500/10 text-cyan-400"
            />
          </section>

          <section className="mt-8 grid gap-6 xl:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 xl:col-span-2">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
                  <ScanSearch size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Quick URL Scan</h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Check a suspicious website address.
                  </p>
                </div>
              </div>

              <form onSubmit={handleScan} className="mt-7">
                <label className="mb-2 block text-sm text-slate-300">
                  Website URL
                </label>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-700 bg-slate-950 px-4">
                    <Link2 size={19} className="text-slate-500" />
                    <input
                      type="text"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://example.com"
                      className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-4 font-bold text-slate-950 hover:bg-cyan-300"
                  >
                    Scan URL <ArrowRight size={18} />
                  </button>
                </div>
              </form>

              <p className="mt-4 text-xs text-slate-500">
                Never enter passwords or other private information into suspicious websites.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <div className="flex items-center gap-3">
                <ShieldCheck size={25} className="text-cyan-400" />
                <h2 className="text-lg font-bold">Security Tip</h2>
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-400">
                Always verify the website domain before entering personal
                information. Phishing websites often use misleading URLs
                that look similar to trusted brands.
              </p>

              <div className="mt-6 rounded-xl bg-cyan-400/10 p-4 text-sm text-cyan-300">
                Think before you click. Stay protected with PhishGuard.
              </div>
            </div>
          </section>

          <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Recent Scan Activity</h2>
              <span className="text-xs text-slate-500">Demo data: none</span>
            </div>

            <div className="py-12 text-center">
              <ScanSearch
                size={38}
                className="mx-auto text-slate-600"
              />
              <p className="mt-4 font-medium text-slate-300">
                No scan activity yet
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Your scan results will appear here.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
