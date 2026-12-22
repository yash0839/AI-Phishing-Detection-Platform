import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-bold">
            Phish<span className="text-cyan-400">Guard</span>
          </Link>

          <button
            onClick={handleLogout}
            className="rounded-lg border border-slate-700 px-4 py-2 hover:bg-slate-800"
          >
            Logout
          </button>
        </div>

        <div className="mt-16 rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <h1 className="text-3xl font-bold">
            Welcome, {user?.name || "User"}!
          </h1>
          <p className="mt-3 text-slate-400">
            Your PhishGuard account is connected successfully.
          </p>
          <p className="mt-5 text-sm text-cyan-400">
            Dashboard UI will be developed on Day 5.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
