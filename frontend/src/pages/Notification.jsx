
import React, { useState } from "react";
import "./Notification.css";
const initialNotifications = [
  {
    id: 1,
    title: "New Customer Added",
    message: "A new customer has been successfully added.",
    type: "customer",
    time: "5 minutes ago",
    read: false,
  },
  {
    id: 2,
    title: "New Order Received",
    message: "You have received a new order from Rahul Sharma.",
    type: "order",
    time: "30 minutes ago",
    read: false,
  },
  {
    id: 3,
    title: "Payment Successful",
    message: "Payment of ₹5,000 has been completed successfully.",
    type: "payment",
    time: "1 hour ago",
    read: true,
  },
  {
    id: 4,
    title: "Employee Added",
    message: "A new employee has been added to your team.",
    type: "employee",
    time: "3 hours ago",
    read: false,
  },
  {
    id: 5,
    title: "New Enquiry Received",
    message: "You have received a new business enquiry.",
    type: "enquiry",
    time: "Yesterday",
    read: true,
  },
  {
    id: 6,
    title: "Product Updated",
    message: "Your product information has been updated.",
    type: "product",
    time: "Yesterday",
    read: true,
  },
];

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const filteredNotifications = notifications.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.message.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Unread" && !item.read) ||
      (activeFilter === "Read" && item.read);

    return matchesSearch && matchesFilter;
  });

  const getIcon = (type) => {
    const icons = {
      customer: "👤",
      order: "📦",
      payment: "💳",
      employee: "👥",
      enquiry: "📩",
      product: "🛍️",
    };

    return icons[type] || "🔔";
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const clearAllNotifications = () => {
    if (window.confirm("Are you sure you want to clear all notifications?")) {
      setNotifications([]);
    }
  };

  return (
    <div className="notifications-page">

      <div className="notifications-header">
        <div>
          <span className="notifications-subtitle">
            BUSINESS MANAGEMENT
          </span>
          <h1>Notifications</h1>
          <p>Stay updated with your latest business activities.</p>
        </div>

        <div className="notification-header-actions">
          <button
            className="mark-all-btn"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            ✓ Mark all as read
          </button>

          <button
            className="clear-all-btn"
            onClick={clearAllNotifications}
            disabled={notifications.length === 0}
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="notification-stats">
        <div className="notification-stat-card">
          <div className="notification-stat-icon total-icon">🔔</div>
          <div>
            <h3>{notifications.length}</h3>
            <p>Total Notifications</p>
          </div>
        </div>

        <div className="notification-stat-card">
          <div className="notification-stat-icon unread-icon">📩</div>
          <div>
            <h3>{unreadCount}</h3>
            <p>Unread Notifications</p>
          </div>
        </div>

        <div className="notification-stat-card">
          <div className="notification-stat-icon read-icon">✓</div>
          <div>
            <h3>{notifications.length - unreadCount}</h3>
            <p>Read Notifications</p>
          </div>
        </div>
      </div>

      <div className="notification-content">

        <div className="notification-toolbar">
          <div className="notification-filters">
            {["All", "Unread", "Read"].map((filter) => (
              <button
                key={filter}
                className={
                  activeFilter === filter
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter}

                {filter === "Unread" && (
                  <span className="filter-count">{unreadCount}</span>
                )}
              </button>
            ))}
          </div>

          <div className="notification-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search notifications..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="notification-list">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <div
                className={`notification-item ${
                  notification.read ? "read" : "unread"
                }`}
                key={notification.id}
              >
                <div className={`notification-icon ${notification.type}`}>
                  {getIcon(notification.type)}
                </div>

                <div className="notification-details">
                  <div className="notification-title-row">
                    <h3>{notification.title}</h3>

                    {!notification.read && (
                      <span className="unread-dot"></span>
                    )}
                  </div>

                  <p>{notification.message}</p>

                  <span className="notification-time">
                    🕒 {notification.time}
                  </span>
                </div>

                <div className="notification-actions">
                  {!notification.read && (
                    <button
                      className="read-btn"
                      onClick={() => markAsRead(notification.id)}
                      title="Mark as read"
                    >
                      ✓
                    </button>
                  )}

                  <button
                    className="notification-delete-btn"
                    onClick={() => deleteNotification(notification.id)}
                    title="Delete notification"
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-notifications">
              <div>🔔</div>
              <h3>No Notifications Found</h3>
              <p>You are all caught up. No notifications to show.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Notifications;
