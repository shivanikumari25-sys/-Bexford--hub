
import React, { useState } from "react";
import "./Employee.css";

function Employee() {
  const initialEmployees = [
    {
      id: 1,
      name: "Rahul Kumar",
      email: "rahul@gmail.com",
      phone: "9876543210",
      department: "Development",
      position: "Frontend Developer",
      salary: "35000",
      joiningDate: "2026-01-10",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya@gmail.com",
      phone: "9876543211",
      department: "HR",
      position: "HR Manager",
      salary: "40000",
      joiningDate: "2025-12-15",
      status: "Active",
    },
    {
      id: 3,
      name: "Amit Singh",
      email: "amit@gmail.com",
      phone: "9876543212",
      department: "Sales",
      position: "Sales Executive",
      salary: "28000",
      joiningDate: "2025-11-20",
      status: "Inactive",
    },
  ];

  const [employees, setEmployees] = useState(initialEmployees);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    position: "",
    salary: "",
    joiningDate: "",
    status: "Active",
  });

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Add and update employee
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setEmployees((prev) =>
        prev.map((employee) =>
          employee.id === editingId
            ? { ...formData, id: editingId }
            : employee
        )
      );
    } else {
      const newEmployee = {
        ...formData,
        id: Date.now(),
      };

      setEmployees((prev) => [...prev, newEmployee]);
    }

    resetForm();
  };

  // Edit employee
  const handleEdit = (employee) => {
    setFormData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      position: employee.position,
      salary: employee.salary,
      joiningDate: employee.joiningDate,
      status: employee.status,
    });

    setEditingId(employee.id);
    setShowForm(true);
  };

  // Delete employee
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {
      setEmployees((prev) =>
        prev.filter((employee) => employee.id !== id)
      );
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      department: "",
      position: "",
      salary: "",
      joiningDate: "",
      status: "Active",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Search and department filter
  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch = [
      employee.name,
      employee.email,
      employee.phone,
      employee.position,
      employee.department,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesDepartment =
      departmentFilter === "All" ||
      employee.department === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  // Statistics
  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const departments = [
    "Development",
    "HR",
    "Sales",
    "Marketing",
    "Finance",
    "Operations",
    "Support",
  ];

  return (
    <div className="employee-page">

      {/* HEADER */}
      <div className="employee-header">
        <div>
          <h1>Employee Management</h1>
          <p>
            Manage your employees, departments, roles and records.
          </p>
        </div>

        <button
          className="add-employee-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add Employee
        </button>
      </div>

      {/* STATISTICS */}
      <div className="employee-stats">

        <div className="employee-stat-card">
          <div className="employee-stat-icon">👥</div>
          <div>
            <h3>{totalEmployees}</h3>
            <p>Total Employees</p>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon">✅</div>
          <div>
            <h3>{activeEmployees}</h3>
            <p>Active Employees</p>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon">⏸️</div>
          <div>
            <h3>{inactiveEmployees}</h3>
            <p>Inactive Employees</p>
          </div>
        </div>

        <div className="employee-stat-card">
          <div className="employee-stat-icon">🏢</div>
          <div>
            <h3>
              {new Set(employees.map((employee) => employee.department)).size}
            </h3>
            <p>Departments</p>
          </div>
        </div>

      </div>

      {/* EMPLOYEE FORM */}
      {showForm && (
        <div className="employee-form-card">

          <div className="employee-form-heading">
            <h2>
              {editingId ? "Update Employee" : "Add New Employee"}
            </h2>

            <button
              type="button"
              className="employee-close-btn"
              onClick={resetForm}
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="employee-form-grid">

              <div className="employee-input-group">
                <label>Employee Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter employee name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="employee-input-group">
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

              <div className="employee-input-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  title="Enter a valid 10-digit phone number"
                  required
                />
              </div>

              <div className="employee-input-group">
                <label>Department</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  {departments.map((department) => (
                    <option key={department} value={department}>
                      {department}
                    </option>
                  ))}
                </select>
              </div>

              <div className="employee-input-group">
                <label>Job Position</label>
                <input
                  type="text"
                  name="position"
                  placeholder="Enter job position"
                  value={formData.position}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="employee-input-group">
                <label>Monthly Salary (₹)</label>
                <input
                  type="number"
                  name="salary"
                  placeholder="Enter monthly salary"
                  min="0"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="employee-input-group">
                <label>Joining Date</label>
                <input
                  type="date"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="employee-input-group">
                <label>Employee Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

            </div>

            <div className="employee-form-actions">

              <button
                type="button"
                className="employee-cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="employee-save-btn"
              >
                {editingId ? "Update Employee" : "Save Employee"}
              </button>

            </div>

          </form>
        </div>
      )}

      {/* EMPLOYEE TABLE */}
      <div className="employee-table-card">

        <div className="employee-table-header">

          <div>
            <h2>All Employees</h2>
            <p>View and manage your employee records.</p>
          </div>

          <div className="employee-filters">

            <input
              type="search"
              className="employee-search"
              placeholder="Search employees..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="employee-filter"
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              <option value="All">All Departments</option>

              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>

          </div>
        </div>

        <div className="employee-table-wrapper">

          <table className="employee-table">

            <thead>
              <tr>
                <th>Employee</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Position</th>
                <th>Salary</th>
                <th>Joining Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredEmployees.length > 0 ? (

                filteredEmployees.map((employee) => (

                  <tr key={employee.id}>

                    <td className="employee-name">
                      {employee.name}
                    </td>

                    <td>{employee.email}</td>

                    <td>{employee.phone}</td>

                    <td>
                      <span className="employee-department">
                        {employee.department}
                      </span>
                    </td>

                    <td>{employee.position}</td>

                    <td>
                      ₹{Number(employee.salary).toLocaleString("en-IN")}
                    </td>

                    <td>{employee.joiningDate}</td>

                    <td>
                      <span
                        className={`employee-status ${
                          employee.status === "Active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {employee.status}
                      </span>
                    </td>

                    <td>
                      <div className="employee-actions">

                        <button
                          className="employee-edit-btn"
                          onClick={() => handleEdit(employee)}
                        >
                          Edit
                        </button>

                        <button
                          className="employee-delete-btn"
                          onClick={() => handleDelete(employee.id)}
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="9" className="employee-no-data">
                    No employees found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        <div className="employee-table-footer">
          Showing {filteredEmployees.length} of {totalEmployees} employees
        </div>

      </div>

    </div>
  );
}

export default Employee;
