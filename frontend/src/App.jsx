
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import "./App.css";

// Layout
import DashboardLayout from "./layouts/DashboardLayout.jsx";

// Components
import ProtectedRoute from "./components/ProtectedRoute.jsx";

// Public Pages
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

// Dashboard Pages
import Dashboard from "./pages/Dashboard.jsx";
import Customers from "./pages/Customers.jsx";
import Employees from "./pages/Employee.jsx";
import Products from "./pages/Product.jsx";
import Orders from "./pages/Order.jsx";
import Payments from "./pages/Payment.jsx";
import Enquiries from "./pages/Enquiries.jsx";
import Services from "./pages/Service.jsx";
import Tasks from "./pages/Task.jsx";
import Notifications from "./pages/Notification.jsx";
import Profile from "./pages/Profile.jsx";

function App() {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* PROTECTED ROUTES */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />

          <Route path="customers" element={<Customers />} />
          <Route path="employees" element={<Employees />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="payments" element={<Payments />} />
          <Route path="enquiries" element={<Enquiries />} />
          <Route path="services" element={<Services />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      {/* PAGE NOT FOUND */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;