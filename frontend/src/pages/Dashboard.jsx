
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import API from "../services/api.js";
import "./Dashboard.css";

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalEmployees: 0,
    totalProducts: 0,
    totalOrders: 0,
  });

  useEffect(() => {
    if (user?.role !== "Admin") return;

    let cancelled = false;
    API.get("/dashboard")
      .then(({ data }) => {
        if (!cancelled && data?.dashboard) {
          setStats({
            totalCustomers: data.dashboard.totalCustomers ?? 0,
            totalEmployees: data.dashboard.totalEmployees ?? 0,
            totalProducts: data.dashboard.totalProducts ?? 0,
            totalOrders: data.dashboard.totalOrders ?? 0,
          });
        }
      })
      .catch(() => {
        // Keep default stats if backend is unreachable
      });

    return () => {
      cancelled = true;
    };
  }, [user?.role]);

  return (
    <div className="page-container">
      <h1>Business Dashboard</h1>
      <p>Welcome to Bexford Business Hub.</p>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Customers</h3>
          <p>{stats.totalCustomers}</p>
        </div>

        <div className="card">
          <h3>Total Employees</h3>
          <p>{stats.totalEmployees}</p>
        </div>

        <div className="card">
          <h3>Total Products</h3>
          <p>{stats.totalProducts}</p>
        </div>

        <div className="card">
          <h3>Total Orders</h3>
          <p>{stats.totalOrders}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
