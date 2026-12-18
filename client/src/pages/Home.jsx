import {
  ShieldCheck,
  Link2,
  Mail,
  ChartNoAxesCombined,
  ArrowRight,
  LockKeyhole,
  ScanSearch,
  Activity,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Link2,
    title: "URL Scanner",
    description:
      "Check suspicious website links and identify potential phishing indicators.",
  },
  {
    icon: Mail,
    title: "Email Analyzer",
    description:
      "Analyze email content for suspicious language, links and scam patterns.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Threat Reports",
    description:
      "Understand risk levels and review your previous security scans.",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              <ShieldCheck size={17} />
              Smart Phishing Protection
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Stay Safe From
              <span className="block text-cyan-400">
                Online Threats.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Analyze suspicious URLs and email messages with our phishing
              detection platform. Identify warning signs before trusting
              unknown content.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                Get Started <ArrowRight size={19} />
              </Link>

              <Link
                to="/login"
                className="rounded-xl border border-slate-700 px-6 py-3.5 font-semibold text-white transition hover:border-cyan-400"
              >
                Login
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <LockKeyhole size={17} className="text-cyan-400" />
                Security focused
              </span>
              <span className="flex items-center gap-2">
                <Activity size={17} className="text-cyan-400" />
                Risk analysis
              </span>
            </div>
          </div>

          {/* Visual preview */}
          <div className="rounded-3xl border border-slate-700 bg-slate-900 p-5 shadow-2xl shadow-cyan-950/30 sm:p-7">
            <div className="flex items-center justify-between border-b border-slate-800 pb-5">
              <div>
                <p className="text-sm text-slate-400">Security Overview</p>
                <h2 className="mt-1 text-xl font-bold">Threat Analysis</h2>
              </div>
              <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
                <ScanSearch size={25} />
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950 p-4">
              <p className="text-xs text-slate-500">SAMPLE URL</p>
              <p className="mt-2 break-all text-sm text-slate-300">
                https://example.com
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-slate-400">
                  Demo preview only
                </span>
                <span className="rounded-full bg-slate-700 px-3 py-1 text-xs text-slate-300">
                  Not scanned
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-slate-800 p-4">
                <ShieldCheck className="text-cyan-400" size={23} />
                <p className="mt-3 text-sm text-slate-400">URL Analysis</p>
                <p className="mt-1 font-bold">Coming soon</p>
              </div>
              <div className="rounded-xl bg-slate-800 p-4">
                <Mail className="text-cyan-400" size={23} />
                <p className="mt-3 text-sm text-slate-400">Email Analysis</p>
                <p className="mt-1 font-bold">Coming soon</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-slate-800 bg-slate-900/60 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-cyan-400">
              Platform Features
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Security tools in one place
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              Simple tools to help you recognize suspicious digital content.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-700 bg-slate-950 p-7 transition hover:-translate-y-1 hover:border-cyan-400/50"
                >
                  <div className="inline-flex rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
                    <Icon size={26} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-5 py-7 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} PhishGuard. Built for safer digital experiences.
      </footer>
    </div>
  );
}

export default Home;