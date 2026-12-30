import React, { useState } from "react";
import "./Service.css";

const initialServices = [
  {
    id: 1,
    name: "Website Development",
    category: "IT & Software",
    price: 25000,
    duration: "4 Weeks",
    status: "Active",
    description: "Custom responsive website design and development.",
  },
  {
    id: 2,
    name: "Digital Marketing",
    category: "Marketing",
    price: 15000,
    duration: "Monthly",
    status: "Active",
    description: "SEO, social media management, and ad campaigns.",
  },
  {
    id: 3,
    name: "Business Consulting",
    category: "Consulting",
    price: 8000,
    duration: "Per Session",
    status: "Inactive",
    description: "Strategy and operations guidance for growing teams.",
  },
];

const emptyForm = {
  name: "",
  category: "IT & Software",
  price: "",
  duration: "",
  status: "Active",
  description: "",
};

const Service = () => {
  const [services, setServices] = useState(initialServices);
  const [formData, setFormData] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const activeServices = services.filter((s) => s.status === "Active").length;
  const inactiveServices = services.filter((s) => s.status === "Inactive").length;
  const totalValue = services.reduce((sum, s) => sum + Number(s.price || 0), 0);

  const filteredServices = services.filter((service) => {
    const query = search.toLowerCase();
    const matchesSearch =
      service.name.toLowerCase().includes(query) ||
      service.category.toLowerCase().includes(query) ||
      service.description.toLowerCase().includes(query);

    const matchesCategory =
      categoryFilter === "All" || service.category === categoryFilter;

    const matchesStatus =
      statusFilter === "All" || service.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || formData.price === "" || Number(formData.price) < 0) {
      alert("Please enter valid service details.");
      return;
    }

    const serviceData = {
      ...formData,
      name: formData.name.trim(),
      price: Number(formData.price),
    };

    if (editingId !== null) {
      setServices((prev) =>
        prev.map((service) =>
          service.id === editingId ? { ...serviceData, id: editingId } : service
        )
      );
    } else {
      setServices((prev) => [{ ...serviceData, id: Date.now() }, ...prev]);
    }

    closeForm();
  };

  const handleEdit = (service) => {
    setFormData({
      name: service.name,
      category: service.category,
      price: service.price,
      duration: service.duration,
      status: service.status,
      description: service.description,
    });
    setEditingId(service.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      setServices((prev) => prev.filter((service) => service.id !== id));
    }
  };

  return (
    <div className="service-page">
      <div className="service-header">
        <div>
          <p className="service-breadcrumb">Dashboard / Services</p>
          <h1>Service Management</h1>
          <p className="service-subtitle">
            Manage all business services, pricing and availability.
          </p>
        </div>

        <button
          className="service-add-btn"
          onClick={() => {
            setFormData(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}
        >
          + Add New Service
        </button>
      </div>

      <div className="service-stats">
        <div className="service-stat-card">
          <div className="service-stat-icon green">🛠️</div>
          <div>
            <p>Total Services</p>
            <h2>{services.length}</h2>
          </div>
        </div>

        <div className="service-stat-card">
          <div className="service-stat-icon blue">✓</div>
          <div>
            <p>Active Services</p>
            <h2>{activeServices}</h2>
          </div>
        </div>

        <div className="service-stat-card">
          <div className="service-stat-icon orange">⏸</div>
          <div>
            <p>Inactive Services</p>
            <h2>{inactiveServices}</h2>
          </div>
        </div>

        <div className="service-stat-card">
          <div className="service-stat-icon yellow">₹</div>
          <div>
            <p>Catalog Value</p>
            <h2>₹{totalValue.toLocaleString("en-IN")}</h2>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="service-modal-overlay">
          <div className="service-form-card">
            <div className="service-form-header">
              <div>
                <h2>{editingId !== null ? "Edit Service" : "Add New Service"}</h2>
                <p>Enter service information below.</p>
              </div>
              <button
                type="button"
                className="service-close-btn"
                onClick={closeForm}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="service-form-grid">
                <div className="service-field">
                  <label>Service Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter service name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="service-field">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="IT & Software">IT & Software</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Consulting">Consulting</option>
                    <option value="Support">Support</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="service-field">
                  <label>Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    min="0"
                    placeholder="Enter price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="service-field">
                  <label>Duration</label>
                  <input
                    type="text"
                    name="duration"
                    placeholder="e.g. 2 Weeks / Monthly"
                    value={formData.duration}
                    onChange={handleChange}
                  />
                </div>

                <div className="service-field full-width">
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="service-field full-width">
                  <label>Description</label>
                  <textarea
                    name="description"
                    rows="3"
                    placeholder="Describe this service..."
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="service-form-actions">
                <button
                  type="button"
                  className="service-cancel-btn"
                  onClick={closeForm}
                >
                  Cancel
                </button>
                <button type="submit" className="service-submit-btn">
                  {editingId !== null ? "Update Service" : "Save Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="service-toolbar">
        <div className="service-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="service-filter"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="IT & Software">IT & Software</option>
          <option value="Marketing">Marketing</option>
          <option value="Consulting">Consulting</option>
          <option value="Support">Support</option>
          <option value="Other">Other</option>
        </select>

        <select
          className="service-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="service-table-card">
        <div className="service-table-heading">
          <div>
            <h2>All Services</h2>
            <p>View and manage your service offerings.</p>
          </div>
          <span className="service-count">{filteredServices.length} Services</span>
        </div>

        <div className="service-table-wrapper">
          <table className="service-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Category</th>
                <th>Price</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredServices.length > 0 ? (
                filteredServices.map((service) => (
                  <tr key={service.id}>
                    <td>
                      <div className="service-name-cell">
                        <strong>{service.name}</strong>
                        <small>{service.description || "No description"}</small>
                      </div>
                    </td>
                    <td>
                      <span className="service-category">{service.category}</span>
                    </td>
                    <td className="service-price">
                      ₹{Number(service.price).toLocaleString("en-IN")}
                    </td>
                    <td>{service.duration || "—"}</td>
                    <td>
                      <span
                        className={`service-status ${service.status.toLowerCase()}`}
                      >
                        {service.status}
                      </span>
                    </td>
                    <td>
                      <div className="service-actions">
                        <button
                          className="service-action-edit"
                          onClick={() => handleEdit(service)}
                          title="Edit service"
                        >
                          ✎
                        </button>
                        <button
                          className="service-action-delete"
                          onClick={() => handleDelete(service.id)}
                          title="Delete service"
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="service-empty">
                    No services found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Service;
