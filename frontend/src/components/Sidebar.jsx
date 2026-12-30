
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: "📊" },
  { name: "Customers", path: "/customers", icon: "👥" },
  { name: "Employees", path: "/employees", icon: "🧑‍💼" },
  { name: "Products", path: "/products", icon: "📦" },
  { name: "Orders", path: "/orders", icon: "🛒" },
  { name: "Payments", path: "/payments", icon: "💳" },
  { name: "Enquiries", path: "/enquiries", icon: "📩" },
  { name: "Services", path: "/services", icon: "🛠️" },
  { name: "Tasks", path: "/tasks", icon: "📋" },
  { name: "Notifications", path: "/notifications", icon: "🔔" },
  { name: "Profile", path: "/profile", icon: "👤" },
];

function Sidebar({ isOpen = true, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
      onClose?.();
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>

        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">B</div>

          <div className="sidebar-logo-text">
            <h2>Bexford</h2>
            <span>Business Hub</span>
          </div>

          <button
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            ×
          </button>
        </div>

        <div className="sidebar-menu-title">
          MAIN MENU
        </div>

        <nav className="sidebar-navigation">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span className="help-icon">💡</span>
            <div>
              <h4>Need Help?</h4>
              <p>Contact our support team.</p>
            </div>
          </div>

          <button
            className="sidebar-logout"
            onClick={handleLogout}
          >
            <span>↪</span>
            Logout
          </button>
        </div>

      </aside>
    </>
  );
}

export default Sidebar;
