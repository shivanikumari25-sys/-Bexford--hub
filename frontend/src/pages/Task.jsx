
import React, { useState } from "react";
import "./Task.css";

const initialTasks = [
  {
    id: 1,
    title: "Complete Website Design",
    description: "Finish the homepage and responsive layouts.",
    assignedTo: "Rahul Sharma",
    category: "Development",
    priority: "High",
    dueDate: "2026-12-28",
    status: "In Progress",
    progress: 65
  },
  {
    id: 2,
    title: "Prepare Marketing Report",
    description: "Prepare monthly marketing performance report.",
    assignedTo: "Priya Singh",
    category: "Marketing",
    priority: "Medium",
    dueDate: "2026-12-26",
    status: "Pending",
    progress: 0
  },
  {
    id: 3,
    title: "Update Customer Records",
    description: "Verify and update customer contact information.",
    assignedTo: "Amit Kumar",
    category: "Administration",
    priority: "Low",
    dueDate: "2026-12-30",
    status: "Completed",
    progress: 100
  },
  {
    id: 4,
    title: "Fix Payment Issues",
    description: "Check pending payment records and resolve errors.",
    assignedTo: "Neha Verma",
    category: "Finance",
    priority: "High",
    dueDate: "2026-12-25",
    status: "In Progress",
    progress: 40
  }
];

const emptyForm = {
  title: "",
  description: "",
  assignedTo: "",
  category: "Development",
  priority: "Medium",
  dueDate: "",
  status: "Pending",
  progress: 0
};

const Task = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [formData, setFormData] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Task statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const overdueTasks = tasks.filter(
    (task) =>
      task.status !== "Completed" &&
      task.dueDate &&
      new Date(task.dueDate + "T23:59:59") < new Date()
  ).length;

  // Search and filters
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.assignedTo.toLowerCase().includes(search.toLowerCase()) ||
      task.category.toLowerCase().includes(search.toLowerCase()) ||
      String(task.id).includes(search);

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "progress" ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const taskData = {
      ...formData,
      progress:
        formData.status === "Completed"
          ? 100
          : formData.status === "Pending"
          ? 0
          : formData.progress,
    };

    if (editingId) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingId
            ? { ...taskData, id: editingId }
            : task
        )
      );

      alert("Task updated successfully!");
    } else {
      const newTask = {
        ...taskData,
        id: Date.now()
      };

      setTasks((prev) => [newTask, ...prev]);

      alert("New task added successfully!");
    }

    closeForm();
  };

  const handleEdit = (task) => {
    setFormData({ ...task });
    setEditingId(task.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmDelete) {
      setTasks((prev) =>
        prev.filter((task) => task.id !== id)
      );
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleStatusChange = (id, newStatus) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;

        return {
          ...task,
          status: newStatus,
          progress:
            newStatus === "Completed"
              ? 100
              : newStatus === "Pending"
              ? 0
              : task.progress
        };
      })
    );
  };

  const formatDate = (date) => {
    if (!date) return "Not set";

    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }
    );
  };

  return (
    <div className="task-page">

      {/* HEADER */}
      <div className="task-header">
        <div>
          <p className="task-breadcrumb">
            Dashboard / Tasks
          </p>

          <h1>Task Management</h1>

          <p className="task-subtitle">
            Create, assign and track your business tasks.
          </p>
        </div>

        <button
          className="task-add-btn"
          onClick={() => {
            setFormData(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}
        >
          + Create New Task
        </button>
      </div>

      {/* STATISTICS */}
      <div className="task-stats">

        <div className="task-stat-card">
          <div className="task-stat-icon green">📋</div>
          <div>
            <p>Total Tasks</p>
            <h2>{totalTasks}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon blue">🔄</div>
          <div>
            <p>In Progress</p>
            <h2>{inProgressTasks}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon orange">⏳</div>
          <div>
            <p>Pending Tasks</p>
            <h2>{pendingTasks}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon purple">✓</div>
          <div>
            <p>Completed</p>
            <h2>{completedTasks}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon red">⚠</div>
          <div>
            <p>Overdue Tasks</p>
            <h2>{overdueTasks}</h2>
          </div>
        </div>

      </div>

      {/* TASK FORM MODAL */}
      {showForm && (
        <div className="task-modal-overlay">
          <div className="task-form-card">

            <div className="task-form-header">
              <div>
                <h2>
                  {editingId ? "Edit Task" : "Create New Task"}
                </h2>
                <p>Enter task details below.</p>
              </div>

              <button
                type="button"
                className="task-close-btn"
                onClick={closeForm}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="task-form-grid">

                <div className="task-field full-width">
                  <label>Task Title *</label>
                  <input
                    type="text"
                    name="title"
                    placeholder="Enter task title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="task-field">
                  <label>Assigned To *</label>
                  <input
                    type="text"
                    name="assignedTo"
                    placeholder="Employee name"
                    value={formData.assignedTo}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="task-field">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="Development">Development</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Administration">Administration</option>
                    <option value="Finance">Finance</option>
                    <option value="Sales">Sales</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="task-field">
                  <label>Priority</label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div className="task-field">
                  <label>Due Date *</label>
                  <input
                    type="date"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="task-field">
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div className="task-field">
                  <label>Progress (%)</label>
                  <input
                    type="number"
                    name="progress"
                    min="0"
                    max="100"
                    value={formData.progress}
                    onChange={handleChange}
                  />
                </div>

                <div className="task-field full-width">
                  <label>Description</label>
                  <textarea
                    name="description"
                    rows="4"
                    placeholder="Describe the task..."
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div className="task-form-actions">
                <button
                  type="button"
                  className="task-cancel-btn"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="task-submit-btn"
                >
                  {editingId ? "Update Task" : "Save Task"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* FILTERS */}
      <div className="task-toolbar">

        <div className="task-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search task, employee or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="task-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          className="task-filter"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="All">All Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

      </div>

      {/* TASK TABLE */}
      <div className="task-table-card">

        <div className="task-table-heading">
          <div>
            <h2>All Tasks</h2>
            <p>Track and manage your assigned tasks.</p>
          </div>

          <span className="task-count">
            {filteredTasks.length} Tasks
          </span>
        </div>

        <div className="task-table-wrapper">

          <table className="task-table">

            <thead>
              <tr>
                <th>Task Details</th>
                <th>Assigned To</th>
                <th>Priority</th>
                <th>Due Date</th>
                <th>Progress</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <tr key={task.id}>

                    <td>
                      <div className="task-name-cell">
                        <strong>{task.title}</strong>
                        <small>{task.category} · #{task.id}</small>
                      </div>
                    </td>

                    <td>{task.assignedTo}</td>

                    <td>
                      <span
                        className={`task-priority ${task.priority.toLowerCase()}`}
                      >
                        {task.priority}
                      </span>
                    </td>

                    <td>{formatDate(task.dueDate)}</td>

                    <td>
                      <div className="task-progress-cell">
                        <div className="task-progress-info">
                          <span>{task.progress}%</span>
                        </div>

                        <div className="task-progress-track">
                          <div
                            className="task-progress-fill"
                            style={{ width: `${task.progress}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td>
                      <select
                        className={`task-status-select ${
                          task.status === "Completed"
                            ? "completed"
                            : task.status === "In Progress"
                            ? "in-progress"
                            : "pending"
                        }`}
                        value={task.status}
                        onChange={(e) =>
                          handleStatusChange(task.id, e.target.value)
                        }
                        aria-label={`Status for ${task.title}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>

                    <td>
                      <div className="task-actions">

                        <button
                          className="task-edit-btn"
                          onClick={() => handleEdit(task)}
                          title="Edit task"
                        >
                          ✏️
                        </button>

                        <button
                          className="task-delete-btn"
                          onClick={() => handleDelete(task.id)}
                          title="Delete task"
                        >
                          🗑️
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="task-empty">
                    No tasks found. Create a new task to get started.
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

export default Task;
