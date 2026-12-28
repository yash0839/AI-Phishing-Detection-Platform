
import { useState } from "react";
import axios from "axios";
import Sidebar from "../components/dashboard/Sidebar";

function Scanner() {
  const [url, setUrl] = useState("");
  const [emailMessage, setEmailMessage] = useState("");
  const [activeTab, setActiveTab] = useState("url");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const token = localStorage.getItem("token");

  const handleUrlScan = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    const cleanUrl = url.trim();

    if (!cleanUrl) {
      setError("Please enter a URL.");
      return;
    }

    if (/\s/.test(cleanUrl)) {
      setError("URL must not contain spaces.");
      return;
    }

    let parsedUrl;

    try {
      parsedUrl = new URL(cleanUrl);
    } catch {
      setError("Please enter a valid URL, including https:// or http://.");
      return;
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      setError("Only HTTP and HTTPS URLs are supported.");
      return;
    }

    if (cleanUrl.length > 2048) {
      setError("URL must not exceed 2048 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/scan/url",
        { url: cleanUrl },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(response.data.result);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to scan this URL."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEmailScan = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    const cleanMessage = emailMessage.trim();

    if (!cleanMessage) {
      setError("Please enter an email or message.");
      return;
    }

    if (cleanMessage.length < 10) {
      setError("Message must contain at least 10 characters.");
      return;
    }

    if (cleanMessage.length > 10000) {
      setError("Message must not exceed 10000 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/scan/email",
        { message: cleanMessage },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(response.data.result);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to analyze this message."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold sm:text-3xl">
          Security Scanner
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Analyze suspicious URLs and email messages.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveTab("url");
              setError("");
              setResult(null);
            }}
            className={`rounded-lg px-5 py-3 font-semibold ${
              activeTab === "url"
                ? "bg-cyan-400 text-slate-950"
                : "bg-slate-800 text-white"
            }`}
          >
            URL Scanner
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("email");
              setError("");
              setResult(null);
            }}
            className={`rounded-lg px-5 py-3 font-semibold ${
              activeTab === "email"
                ? "bg-cyan-400 text-slate-950"
                : "bg-slate-800 text-white"
            }`}
          >
            Email Analyzer
          </button>
        </div>

        <section className="mt-6 max-w-3xl rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-7">
          {activeTab === "url" ? (
            <form onSubmit={handleUrlScan}>
              <label className="mb-2 block font-semibold">
                Enter website URL
              </label>

              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                maxLength={2048}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-cyan-400"
              />

              <button
                type="submit"
                disabled={loading}
                className="mt-4 w-full rounded-lg bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50 sm:w-auto"
              >
                {loading ? "Scanning..." : "Scan URL"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleEmailScan}>
              <label className="mb-2 block font-semibold">
                Paste email or message
              </label>

              <textarea
                value={emailMessage}
                onChange={(e) => setEmailMessage(e.target.value)}
                placeholder="Paste a suspicious email or message here..."
                rows={7}
                maxLength={10000}
                className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-cyan-400"
              />

              <p className="mt-2 text-right text-xs text-slate-400">
                {emailMessage.length}/10000 characters
              </p>

              <button
                type="submit"
                disabled={loading}
                className="mt-4 w-full rounded-lg bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50 sm:w-auto"
              >
                {loading ? "Analyzing..." : "Analyze Message"}
              </button>
            </form>
          )}

          {error && (
            <p
              role="alert"
              className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
            >
              {error}
            </p>
          )}
        </section>

        {result && (
          <section className="mt-6 max-w-3xl rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-7">
            <h2 className="text-xl font-bold">Scan Results</h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-800 p-4">
                <p className="text-sm text-slate-400">Risk Score</p>
                <p className="mt-2 text-3xl font-bold">
                  {result.ruleBased?.score ?? result.score}/100
                </p>
              </div>

              <div className="rounded-lg bg-slate-800 p-4">
                <p className="text-sm text-slate-400">Risk Level</p>
                <p className="mt-2 text-2xl font-bold">
                  {result.ruleBased?.riskLevel ?? result.riskLevel}
                </p>
              </div>
            </div>

            <h3 className="mt-6 font-semibold">Findings</h3>

            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
              {(result.ruleBased?.findings ?? result.findings ?? []).length > 0
                ? (result.ruleBased?.findings ?? result.findings).map(
                    (finding, index) => <li key={index}>{finding}</li>
                  )
                : <li>No suspicious patterns detected by these checks.</li>}
            </ul>

            {result.virusTotal && (
              <p className="mt-4 text-sm text-slate-400">
                VirusTotal status: {result.virusTotal.status}
              </p>
            )}

            <p className="mt-5 text-xs text-slate-400">
              This assessment is not a definitive phishing verdict. Always
              verify suspicious links independently.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default Scanner;
