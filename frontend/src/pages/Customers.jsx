import React from "react";
import "./Customers.css";

const Customers = () => {
  return (
    <div className="customers-page">
      <div className="page-header">
        <div>
          <h1>Customers</h1>
          <p>Manage your business customers.</p>
        </div>

        <button className="customer-add-btn">
          + Add Customer
        </button>
      </div>

      <div className="customer-card">
        <h3>Welcome to Customers</h3>
        <p>
          Your customer information will appear here.
        </p>
      </div>
    </div>
  );
};

export default Customers;