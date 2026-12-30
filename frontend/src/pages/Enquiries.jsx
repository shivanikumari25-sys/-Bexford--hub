
import React, { useState } from "react";
import "./Enquiries.css";

function Enquiries() {
  const initialEnquiries = [
    {
      id: 1,
      name: "Rahul Kumar",
      email: "rahul@gmail.com",
      phone: "9876543210",
      subject: "Website Development",
      source: "Website",
      priority: "High",
      status: "New",
      date: "2026-12-18",
      message: "Need a business website for my company.",
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya@gmail.com",
      phone: "9876543211",
      subject: "Software Services",
      source: "Referral",
      priority: "Medium",
      status: "In Progress",
      date: "2026-12-17",
      message: "Interested in business management software.",
    },
    {
      id: 3,
      name: "Amit Singh",
      email: "amit@gmail.com",
      phone: "9876543212",
      subject: "Digital Marketing",
      source: "Social Media",
      priority: "Low",
      status: "Converted",
      date: "2026-12-15",
      message: "Looking for digital marketing services.",
    },
  ];

  const [enquiries, setEnquiries] = useState(initialEnquiries);

  const [formData, setFormData] = useState(() => ({
    name: "",
    email: "",
    phone: "",
    subject: "",
    source: "Website",
    priority: "Medium",
    status: "New",
    date: new Date().toISOString().split("T")[0],
    message: "",
  }));

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const statuses = [
    "New",
    "In Progress",
    "Converted",
    "Closed",
  ];

  const priorities = ["Low", "Medium", "High"];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      source: "Website",
      priority: "Medium",
      status: "New",
      date: new Date().toISOString().split("T")[0],
      message: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setEnquiries((prev) =>
        prev.map((enquiry) =>
          enquiry.id === editingId
            ? { ...formData, id: editingId }
            : enquiry
        )
      );
    } else {
      setEnquiries((prev) => [
        ...prev,
        {
          ...formData,
          id: Date.now(),
        },
      ]);
    }

    resetForm();
  };

  const handleEdit = (enquiry) => {
    setFormData({
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone,
      subject: enquiry.subject,
      source: enquiry.source,
      priority: enquiry.priority,
      status: enquiry.status,
      date: enquiry.date,
      message: enquiry.message,
    });

    setEditingId(enquiry.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this enquiry?")) {
      setEnquiries((prev) =>
        prev.filter((enquiry) => enquiry.id !== id)
      );
    }
  };

  const filteredEnquiries = enquiries.filter((enquiry) => {
    const searchMatch = [
      enquiry.name,
      enquiry.email,
      enquiry.phone,
      enquiry.subject,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const statusMatch =
      statusFilter === "All" || enquiry.status === statusFilter;

    const priorityMatch =
      priorityFilter === "All" || enquiry.priority === priorityFilter;

    return searchMatch && statusMatch && priorityMatch;
  });

  const totalEnquiries = enquiries.length;

  const newEnquiries = enquiries.filter(
    (item) => item.status === "New"
  ).length;

  const inProgressEnquiries = enquiries.filter(
    (item) => item.status === "In Progress"
  ).length;

  const convertedEnquiries = enquiries.filter(
    (item) => item.status === "Converted"
  ).length;

  return (
    <div className="enquiries-page">

      {/* HEADER */}
      <div className="enquiries-header">
        <div>
          <h1>Enquiry Management</h1>
          <p>Manage customer enquiries and track business opportunities.</p>
        </div>

        <button
          className="add-enquiry-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add Enquiry
        </button>
      </div>

      {/* STATISTICS */}
      <div className="enquiry-stats">

        <div className="enquiry-stat-card">
          <div className="enquiry-stat-icon">📩</div>
          <div>
            <h3>{totalEnquiries}</h3>
            <p>Total Enquiries</p>
          </div>
        </div>

        <div className="enquiry-stat-card">
          <div className="enquiry-stat-icon">🆕</div>
          <div>
            <h3>{newEnquiries}</h3>
            <p>New Enquiries</p>
          </div>
        </div>

        <div className="enquiry-stat-card">
          <div className="enquiry-stat-icon">⏳</div>
          <div>
            <h3>{inProgressEnquiries}</h3>
            <p>In Progress</p>
          </div>
        </div>

        <div className="enquiry-stat-card">
          <div className="enquiry-stat-icon">✅</div>
          <div>
            <h3>{convertedEnquiries}</h3>
            <p>Converted</p>
          </div>
        </div>

      </div>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <div className="enquiry-form-card">

          <div className="enquiry-form-heading">
            <h2>{editingId ? "Update Enquiry" : "Add New Enquiry"}</h2>

            <button
              type="button"
              className="enquiry-close-btn"
              onClick={resetForm}
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="enquiry-form-grid">

              <div className="enquiry-input-group">
                <label>Customer Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter customer name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="enquiry-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="enquiry-input-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="10 digit phone number"
                  pattern="[0-9]{10}"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="enquiry-input-group">
                <label>Enquiry Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Enter enquiry subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="enquiry-input-group">
                <label>Enquiry Source</label>
                <select
                  name="source"
                  value={formData.source}
                  onChange={handleChange}
                >
                  <option>Website</option>
                  <option>Referral</option>
                  <option>Social Media</option>
                  <option>Phone Call</option>
                  <option>Email</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="enquiry-input-group">
                <label>Priority</label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  {priorities.map((priority) => (
                    <option key={priority}>{priority}</option>
                  ))}
                </select>
              </div>

              <div className="enquiry-input-group">
                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  {statuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div className="enquiry-input-group">
                <label>Enquiry Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="enquiry-input-group enquiry-message-group">
                <label>Message / Description</label>
                <textarea
                  name="message"
                  placeholder="Enter enquiry details..."
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="enquiry-form-actions">
              <button
                type="button"
                className="enquiry-cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button type="submit" className="enquiry-save-btn">
                {editingId ? "Update Enquiry" : "Save Enquiry"}
              </button>
            </div>

          </form>
        </div>
      )}

      {/* ENQUIRY TABLE */}
      <div className="enquiry-table-card">

        <div className="enquiry-table-header">
          <div>
            <h2>All Enquiries</h2>
            <p>View, search and manage customer enquiries.</p>
          </div>

          <div className="enquiry-filters">

            <input
              type="search"
              className="enquiry-search"
              placeholder="Search enquiries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="enquiry-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>

            <select
              className="enquiry-filter"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="All">All Priority</option>
              {priorities.map((priority) => (
                <option key={priority}>{priority}</option>
              ))}
            </select>

          </div>
        </div>

        <div className="enquiry-table-wrapper">
          <table className="enquiry-table">

            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact</th>
                <th>Subject</th>
                <th>Source</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEnquiries.length > 0 ? (
                filteredEnquiries.map((enquiry) => (
                  <tr key={enquiry.id}>

                    <td className="enquiry-customer-name">
                      {enquiry.name}
                    </td>

                    <td>
                      <div className="enquiry-contact">
                        <span>{enquiry.email}</span>
                        <span>{enquiry.phone}</span>
                      </div>
                    </td>

                    <td>{enquiry.subject}</td>
                    <td>{enquiry.source}</td>

                    <td>
                      <span
                        className={`enquiry-priority ${enquiry.priority.toLowerCase()}`}
                      >
                        {enquiry.priority}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`enquiry-status ${enquiry.status
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        {enquiry.status}
                      </span>
                    </td>

                    <td>{enquiry.date}</td>

                    <td>
                      <div className="enquiry-actions">
                        <button
                          className="enquiry-edit-btn"
                          onClick={() => handleEdit(enquiry)}
                        >
                          Edit
                        </button>

                        <button
                          className="enquiry-delete-btn"
                          onClick={() => handleDelete(enquiry.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="enquiry-no-data">
                    No enquiries found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="enquiry-table-footer">
          Showing {filteredEnquiries.length} of {totalEnquiries} enquiries
        </div>

      </div>
    </div>
  );
}

export default Enquiries;
