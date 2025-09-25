import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const isAdmin = !!user?.isAdmin;

  return (
    <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
      {/* Logo */}
      <Link
        to={isAdmin ? "/dashboard" : "/order"}
        className="font-semibold flex items-center space-x-2"
      >
        <span role="img" aria-label="seed">
          🌱
        </span>
        <span>Seed & Sip</span>
      </Link>

      {/* Right Side */}
      <div className="flex items-center space-x-6">
        {/* Logged-out: show auth links */}
        {!user && (
          <ul className="flex flex-row items-center gap-6 list-none">
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
          </ul>
        )}

        {/* Admin: show full admin nav */}
        {user && isAdmin && (
          <ul className="flex flex-row items-center gap-6 list-none">
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
            <li>
              <Link to="/seeds">Seeds</Link>
            </li>
            <li>
              <Link to="/enquiries">Enquiries</Link>
            </li>
            <li>
              <Link to="/orders">Orders</Link>
            </li>
          </ul>
        )}

        {/* Any logged-in user: Logout */}
        {user && (
          <button
            onClick={logout}
            className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
