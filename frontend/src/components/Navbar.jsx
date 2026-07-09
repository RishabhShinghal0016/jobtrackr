import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="border-b border-ink-700 bg-ink-900/80 backdrop-blur sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-xl font-bold text-slate-100 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-signal-500 inline-block" />
          JobTrackr
        </Link>
        {user && (
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">
              Dashboard
            </Link>
            <Link to="/applications" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">
              Applications
            </Link>
            <Link to="/resume" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">
              Resume
            </Link>
            <Link to="/applications/new" className="btn-primary text-sm">
              + Add
            </Link>
            <button onClick={handleLogout} className="text-sm text-slate-400 hover:text-signal-500 transition-colors">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
