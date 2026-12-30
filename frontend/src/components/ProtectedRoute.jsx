
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import "./ProtectedRoute.css";

function ProtectedRoute() {
  const token = localStorage.getItem("token");
  const location = useLocation();

  if (!token) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return (
    <div className="protected-route">
      <Outlet />
    </div>
  );
}

export default ProtectedRoute;
