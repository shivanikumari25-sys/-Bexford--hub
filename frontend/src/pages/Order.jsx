import React, { useState } from "react";
import "./Order.css";

const initialOrders = [
  {
    id: 1001,
    customer: "Rahul Sharma",
    product: "Laptop",
    quantity: 1,
    amount: 55000,
    date: "2026-12-18",
    status: "Completed",
    payment: "Paid",
  },
  {
    id: 1002,
    customer: "Priya Kumari",
    product: "Wireless Mouse",
    quantity: 2,
    amount: 1500,
    date: "2026-12-19",
    status: "Pending",
    payment: "Unpaid",
  },
  {
    id: 1003,
    customer: "Amit Kumar",
    product: "Keyboard",
    quantity: 1,
    amount: 2500,
    date: "2026-12-19",
    status: "Processing",
    payment: "Paid",
  },
  {
    id: 1004,
    customer: "Neha Singh",
    product: "Monitor",
    quantity: 1,
    amount: 12000,
    date: "2026-12-20",
    status: "Cancelled",
    payment: "Unpaid",
  },
];

const emptyForm = {
  customer: "",
  product: "",
  quantity: 1,
  amount: "",
  date: "",
  status: "Pending",
  payment: "Unpaid",
};

function Order() {
  const [orders, setOrders] = useState(initialOrders);
  const [formData, setFormData] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const totalOrders = orders.length;

  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const totalRevenue = orders
    .filter((order) => order.payment === "Paid")
    .reduce((total, order) => total + Number(order.amount), 0);

  const filteredOrders = orders.filter((order) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      String(order.id).includes(searchText) ||
      order.customer.toLowerCase().includes(searchText) ||
      order.product.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.customer.trim() ||
      !formData.product.trim() ||
      !formData.amount ||
      !formData.date ||
      Number(formData.quantity) < 1 ||
      Number(formData.amount) <= 0
    ) {
      alert("Please enter valid order details.");
      return;
    }

    const orderData = {
      ...formData,
      quantity: Number(formData.quantity),
      amount: Number(formData.amount),
    };

    if (editingId !== null) {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === editingId
            ? { ...order, ...orderData }
            : order
        )
      );
    } else {
      setOrders((prev) => [
        {
          id: Date.now(),
          ...orderData,
        },
        ...prev,
      ]);
    }

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (order) => {
    setFormData({
      customer: order.customer,
      product: order.product,
      quantity: order.quantity,
      amount: order.amount,
      date: order.date,
      status: order.status,
      payment: order.payment,
    });

    setEditingId(order.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      setOrders((prev) => prev.filter((order) => order.id !== id));
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="order-page">

      {/* HEADER */}
      <div className="order-header">
        <div>
          <span className="order-subtitle">BUSINESS MANAGEMENT</span>
          <h1>Order Management</h1>
          <p>Manage, track and monitor all your business orders.</p>
        </div>

        <button
          className="order-add-btn"
          onClick={() => {
            setShowForm(true);
            setEditingId(null);
            setFormData(emptyForm);
          }}
        >
          + Add New Order
        </button>
      </div>

      {/* STATS */}
      <div className="order-stats">

        <div className="order-stat-card">
          <div className="order-stat-icon total">📦</div>
          <div>
            <h3>{totalOrders}</h3>
            <p>Total Orders</p>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon completed">✓</div>
          <div>
            <h3>{completedOrders}</h3>
            <p>Completed Orders</p>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon pending">⏳</div>
          <div>
            <h3>{pendingOrders}</h3>
            <p>Pending Orders</p>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon revenue">₹</div>
          <div>
            <h3>{formatCurrency(totalRevenue)}</h3>
            <p>Paid Revenue</p>
          </div>
        </div>

      </div>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <div className="order-form-card">
          <div className="order-form-heading">
            <div>
              <h2>{editingId !== null ? "Edit Order" : "Create New Order"}</h2>
              <p>Enter the order details below.</p>
            </div>

            <button className="order-close-btn" onClick={handleCancel}>
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="order-form-grid">

              <div className="order-input-group">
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

              <div className="order-input-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  name="product"
                  placeholder="Enter product name"
                  value={formData.product}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="order-input-group">
                <label>Quantity *</label>
                <input
                  type="number"
                  name="quantity"
                  min="1"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="order-input-group">
                <label>Total Amount (₹) *</label>
                <input
                  type="number"
                  name="amount"
                  min="1"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="order-input-group">
                <label>Order Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="order-input-group">
                <label>Order Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div className="order-input-group">
                <label>Payment Status</label>
                <select
                  name="payment"
                  value={formData.payment}
                  onChange={handleChange}
                >
                  <option value="Unpaid">Unpaid</option>
                  <option value="Paid">Paid</option>
                </select>
              </div>

            </div>

            <div className="order-form-actions">
              <button
                type="button"
                className="order-cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>

              <button type="submit" className="order-save-btn">
                {editingId !== null ? "Update Order" : "Save Order"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ORDER TABLE */}
      <div className="order-table-card">

        <div className="order-table-header">
          <div>
            <h2>All Orders</h2>
            <p>View and manage your customer orders.</p>
          </div>

          <div className="order-table-controls">
            <div className="order-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="order-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="order-table-wrapper">
          <table className="order-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">#{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.product}</td>
                    <td>{order.quantity}</td>
                    <td className="order-amount">
                      {formatCurrency(order.amount)}
                    </td>
                    <td>{order.date}</td>

                    <td>
                      <span
                        className={`order-status ${order.status.toLowerCase()}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`payment-status ${order.payment.toLowerCase()}`}
                      >
                        {order.payment}
                      </span>
                    </td>

                    <td>
                      <div className="order-actions">
                        <button
                          className="order-edit-btn"
                          onClick={() => handleEdit(order)}
                          title="Edit order"
                        >
                          ✎
                        </button>

                        <button
                          className="order-delete-btn"
                          onClick={() => handleDelete(order.id)}
                          title="Delete order"
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="order-empty">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="order-table-footer">
          Showing {filteredOrders.length} of {totalOrders} orders
        </div>

      </div>
    </div>
  );
}

export default Order;