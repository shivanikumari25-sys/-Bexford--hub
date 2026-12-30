import React, { useState } from "react";
import "./Payment.css";

const initialPayments = [
  {
    id: 5001,
    customer: "Rahul Sharma",
    orderId: "1001",
    method: "UPI",
    amount: 55000,
    date: "2026-12-18",
    status: "Completed",
  },
  {
    id: 5002,
    customer: "Priya Kumari",
    orderId: "1002",
    method: "Credit Card",
    amount: 1500,
    date: "2026-12-19",
    status: "Pending",
  },
  {
    id: 5003,
    customer: "Amit Kumar",
    orderId: "1003",
    method: "Cash",
    amount: 2500,
    date: "2026-12-19",
    status: "Completed",
  },
  {
    id: 5004,
    customer: "Neha Singh",
    orderId: "1004",
    method: "Bank Transfer",
    amount: 12000,
    date: "2026-12-20",
    status: "Failed",
  },
];

const emptyForm = {
  customer: "",
  orderId: "",
  method: "UPI",
  amount: "",
  date: "",
  status: "Pending",
};

function Payment() {
  const [payments, setPayments] = useState(initialPayments);
  const [formData, setFormData] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");

  // PAYMENT STATISTICS
  const totalPayments = payments.length;

  const completedPayments = payments.filter(
    (payment) => payment.status === "Completed"
  );

  const pendingPayments = payments.filter(
    (payment) => payment.status === "Pending"
  );

  const failedPayments = payments.filter(
    (payment) => payment.status === "Failed"
  );

  const totalRevenue = completedPayments.reduce(
    (total, payment) => total + Number(payment.amount),
    0
  );

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  // SEARCH AND FILTER
  const filteredPayments = payments.filter((payment) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      String(payment.id).includes(searchText) ||
      payment.customer.toLowerCase().includes(searchText) ||
      payment.orderId.toLowerCase().includes(searchText) ||
      payment.method.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" || payment.status === statusFilter;

    const matchesMethod =
      methodFilter === "All" || payment.method === methodFilter;

    return matchesSearch && matchesStatus && matchesMethod;
  });

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ADD OR UPDATE PAYMENT
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.customer.trim() ||
      !formData.orderId.trim() ||
      !formData.amount ||
      Number(formData.amount) <= 0 ||
      !formData.date
    ) {
      alert("Please enter valid payment details.");
      return;
    }

    const paymentData = {
      ...formData,
      amount: Number(formData.amount),
    };

    if (editingId !== null) {
      setPayments((prev) =>
        prev.map((payment) =>
          payment.id === editingId
            ? { ...payment, ...paymentData }
            : payment
        )
      );
    } else {
      setPayments((prev) => [
        {
          id: Date.now(),
          ...paymentData,
        },
        ...prev,
      ]);
    }

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  // EDIT PAYMENT
  const handleEdit = (payment) => {
    setFormData({
      customer: payment.customer,
      orderId: payment.orderId,
      method: payment.method,
      amount: payment.amount,
      date: payment.date,
      status: payment.status,
    });

    setEditingId(payment.id);
    setShowForm(true);
  };

  // DELETE PAYMENT
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this payment?")) {
      setPayments((prev) =>
        prev.filter((payment) => payment.id !== id)
      );
    }
  };

  // RESET FORM
  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  return (
    <div className="payment-page">

      {/* HEADER */}
      <div className="payment-header">
        <div>
          <span className="payment-subtitle">BUSINESS MANAGEMENT</span>
          <h1>Payment Management</h1>
          <p>Manage transactions and monitor payment activities.</p>
        </div>

        <button
          className="payment-add-btn"
          onClick={() => {
            setShowForm(true);
            setEditingId(null);
            setFormData(emptyForm);
          }}
        >
          + Add New Payment
        </button>
      </div>

      {/* STATISTICS */}
      <div className="payment-stats">

        <div className="payment-stat-card">
          <div className="payment-stat-icon total">💳</div>
          <div>
            <h3>{totalPayments}</h3>
            <p>Total Payments</p>
          </div>
        </div>

        <div className="payment-stat-card">
          <div className="payment-stat-icon revenue">₹</div>
          <div>
            <h3>{formatCurrency(totalRevenue)}</h3>
            <p>Total Revenue</p>
          </div>
        </div>

        <div className="payment-stat-card">
          <div className="payment-stat-icon completed">✓</div>
          <div>
            <h3>{completedPayments.length}</h3>
            <p>Completed Payments</p>
          </div>
        </div>

        <div className="payment-stat-card">
          <div className="payment-stat-icon pending">⏳</div>
          <div>
            <h3>{pendingPayments.length}</h3>
            <p>Pending Payments</p>
          </div>
        </div>

        <div className="payment-stat-card">
          <div className="payment-stat-icon failed">✕</div>
          <div>
            <h3>{failedPayments.length}</h3>
            <p>Failed Payments</p>
          </div>
        </div>

      </div>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <div className="payment-form-card">

          <div className="payment-form-heading">
            <div>
              <h2>
                {editingId !== null ? "Edit Payment" : "Add New Payment"}
              </h2>
              <p>Enter payment transaction details.</p>
            </div>

            <button
              className="payment-close-btn"
              onClick={handleCancel}
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="payment-form-grid">

              <div className="payment-input-group">
                <label>Customer Name *</label>
                <input
                  type="text"
                  name="customer"
                  placeholder="Enter customer name"
                  value={formData.customer}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="payment-input-group">
                <label>Order ID *</label>
                <input
                  type="text"
                  name="orderId"
                  placeholder="Enter order ID"
                  value={formData.orderId}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="payment-input-group">
                <label>Payment Method *</label>
                <select
                  name="method"
                  value={formData.method}
                  onChange={handleChange}
                >
                  <option value="UPI">UPI</option>
                  <option value="Cash">Cash</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Debit Card">Debit Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>
              </div>

              <div className="payment-input-group">
                <label>Amount (₹) *</label>
                <input
                  type="number"
                  name="amount"
                  min="1"
                  placeholder="Enter payment amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="payment-input-group">
                <label>Payment Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="payment-input-group">
                <label>Payment Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                  <option value="Failed">Failed</option>
                </select>
              </div>

            </div>

            <div className="payment-form-actions">
              <button
                type="button"
                className="payment-cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="payment-save-btn"
              >
                {editingId !== null ? "Update Payment" : "Save Payment"}
              </button>
            </div>

          </form>
        </div>
      )}

      {/* PAYMENT TABLE */}
      <div className="payment-table-card">

        <div className="payment-table-header">
          <div>
            <h2>All Transactions</h2>
            <p>View and manage all payment records.</p>
          </div>

          <div className="payment-controls">

            <div className="payment-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search payments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="payment-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>

            <select
              className="payment-filter"
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
            >
              <option value="All">All Methods</option>
              <option value="UPI">UPI</option>
              <option value="Cash">Cash</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Debit Card">Debit Card</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>

          </div>
        </div>

        <div className="payment-table-wrapper">
          <table className="payment-table">

            <thead>
              <tr>
                <th>Payment ID</th>
                <th>Customer</th>
                <th>Order ID</th>
                <th>Payment Method</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayments.length > 0 ? (
                filteredPayments.map((payment) => (
                  <tr key={payment.id}>

                    <td className="payment-id">
                      #{payment.id}
                    </td>

                    <td>{payment.customer}</td>

                    <td>#{payment.orderId}</td>

                    <td>
                      <span className="payment-method">
                        {payment.method}
                      </span>
                    </td>

                    <td className="payment-amount">
                      {formatCurrency(payment.amount)}
                    </td>

                    <td>{payment.date}</td>

                    <td>
                      <span
                        className={`payment-status ${payment.status.toLowerCase()}`}
                      >
                        {payment.status}
                      </span>
                    </td>

                    <td>
                      <div className="payment-actions">

                        <button
                          className="payment-edit-btn"
                          onClick={() => handleEdit(payment)}
                          title="Edit payment"
                        >
                          ✎
                        </button>

                        <button
                          className="payment-delete-btn"
                          onClick={() => handleDelete(payment.id)}
                          title="Delete payment"
                        >
                          🗑
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="payment-empty">
                    No payment records found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="payment-table-footer">
          Showing {filteredPayments.length} of {totalPayments} payments
        </div>

      </div>
    </div>
  );
}

export default Payment;
