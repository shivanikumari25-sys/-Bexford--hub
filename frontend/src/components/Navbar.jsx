
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({ onMenuClick }) {
  const navigate = useNavigate();

  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    user = {};
  }

  const userName = user.name || "Admin";

  return (
    <header className="navbar">

      <div className="navbar-left">
        <button
          className="navbar-menu-btn"
          onClick={onMenuClick}
          aria-label="Open sidebar"
        >
          ☰
        </button>

        <div className="navbar-welcome">
          <h2>Welcome back, {userName}!</h2>
          <p>Here's what's happening with your business today.</p>
        </div>
      </div>

      <div className="navbar-right">

        <div className="navbar-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search here..."
            aria-label="Search"
          />
        </div>

        <button
          className="navbar-notification"
          onClick={() => navigate("/notifications")}
          aria-label="Notifications"
        >
          🔔
          <span className="notification-dot"></span>
        </button>

        <button
          className="navbar-profile"
          onClick={() => navigate("/profile")}
        >
          <div className="navbar-avatar">
            {userName.charAt(0).toUpperCase()}
          </div>

          <div className="navbar-user-info">
            <strong>{userName}</strong>
            <span>Administrator</span>
          </div>
        </button>

      </div>

    </header>
  );
}

export default Navbar;
