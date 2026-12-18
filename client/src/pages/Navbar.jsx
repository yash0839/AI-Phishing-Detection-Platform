import { ShieldCheck } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-lg bg-cyan-400 p-2 text-slate-950">
            <ShieldCheck size={23} />
          </div>
          <span className="text-lg font-bold tracking-tight">
            Phish<span className="text-cyan-400">Guard</span>
          </span>
        </Link>

        <div className="flex items-center gap-5 text-sm font-medium">
          <NavLink to="/" className="hidden text-slate-300 hover:text-cyan-400 sm:block">
            Home
          </NavLink>
          <Link
            to="/login"
            className="text-slate-300 transition hover:text-white"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-lg bg-cyan-400 px-4 py-2.5 font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;