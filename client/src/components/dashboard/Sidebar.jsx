import { useState } from "react";
import {
  ShieldCheck,
  LayoutDashboard,
  ScanSearch,
  History,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const links = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "URL Scanner", path: "/scanner", icon: ScanSearch },
  { name: "Scan History", path: "/history", icon: History },
  { name: "Settings", path: "/settings", icon: Settings },
];

function Sidebar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const closeMenu = () => setMenuOpen(false);

  const navigationLinks = (
    <nav className="flex-1 space-y-2">
      {links.map(({ name, path, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          end={path === "/dashboard"}
          onClick={closeMenu}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
              isActive
                ? "bg-cyan-400 text-slate-950"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`
          }
        >
          <Icon size={19} />
          {name}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <>
      {/* Mobile Header */}
      <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950 p-4 text-white md:hidden">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-cyan-400" size={25} />
          <span className="text-lg font-bold">
            Phish<span className="text-cyan-400">Guard</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="rounded-lg p-2 hover:bg-slate-800"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-b border-slate-800 bg-slate-950 p-5 text-white md:hidden">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Workspace
          </p>

          {navigationLinks}

          <button
            onClick={logout}
            className="mt-5 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-400 hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden min-h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-slate-950 p-5 text-white md:flex">
        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-xl bg-cyan-400 p-2 text-slate-950">
            <ShieldCheck size={24} />
          </div>
          <span className="text-xl font-bold">
            Phish<span className="text-cyan-400">Guard</span>
          </span>
        </div>

        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>

        {navigationLinks}

        <button
          onClick={logout}
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-400 hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={19} />
          Logout
        </button>
      </aside>
    </>
  );
}

export default Sidebar;
