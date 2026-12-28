
import { useState } from "react";
import { ShieldCheck, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    `transition hover:text-cyan-400 ${
      isActive ? "text-cyan-400" : "text-slate-300"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2"
        >
          <div className="rounded-lg bg-cyan-400 p-2 text-slate-950">
            <ShieldCheck size={23} />
          </div>

          <span className="text-lg font-bold tracking-tight">
            Phish<span className="text-cyan-400">Guard</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 text-sm font-medium sm:flex">
          <NavLink to="/" className={navLinkClass}>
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

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="rounded-lg p-2 text-white hover:bg-slate-800 sm:hidden"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-5 py-5 sm:hidden">
          <div className="flex flex-col gap-4 text-sm font-medium">
            <NavLink
              to="/"
              onClick={closeMenu}
              className={navLinkClass}
            >
              Home
            </NavLink>

            <Link
              to="/login"
              onClick={closeMenu}
              className="text-slate-300 hover:text-cyan-400"
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={closeMenu}
              className="w-full rounded-lg bg-cyan-400 px-4 py-3 text-center font-bold text-slate-950 hover:bg-cyan-300"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
