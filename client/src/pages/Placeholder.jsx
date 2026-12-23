import { useLocation } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";

function Placeholder() {
  const location = useLocation();

  const titles = {
    "/scanner": "URL Scanner",
    "/history": "Scan History",
    "/settings": "Settings",
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold">
          {titles[location.pathname] || "Coming Soon"}
        </h1>
        <p className="mt-3 text-slate-400">
          This feature will be implemented in the upcoming project days.
        </p>
      </main>
    </div>
  );
}

export default Placeholder;
