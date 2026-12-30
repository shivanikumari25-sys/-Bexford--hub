const { isValidObjectId } = require("mongoose");
const Task = require("../models/Task");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const findTask = async (id) => {
  if (!isValidObjectId(id)) throw new ApiError(400, "Invalid task ID");
  const task = await Task.findById(id);
  if (!task) throw new ApiError(404, "Task not found");
  return task;
};

// Sirf Admin ya jise task mila hai
const checkAccess = (req, task) => {
  if (req.user.role !== "Admin" && String(task.assignedTo) !== String(req.user._id)) {
    throw new ApiError(403, "Access denied");
  }
};

// Create task (Admin)
const createTask = asyncHandler(async (req, res) => {
  const { title, description, assignedTo, priority, dueDate } = req.body || {};

  if (!title || !assignedTo) {
    throw new ApiError(400, "Title and assigned employee are required");
  }

  const employee =
    isValidObjectId(assignedTo) &&
    (await User.exists({ _id: assignedTo, role: "Employee", isActive: true }));
  if (!employee) throw new ApiError(404, "Active employee not found");

  const task = await Task.create({
    title,
    description,
    assignedTo,
    createdBy: req.user._id,
    priority,
    dueDate,
  });

  res.status(201).json({ success: true, message: "Task created successfully", task });
});

// Get all tasks (Admin)
const getAllTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find()
    .populate("assignedTo", "name email")
    .populate("createdBy", "name email")
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: tasks.length, tasks });
});

// Get my tasks (Employee)
const getMyTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: tasks.length, tasks });
});

// Get task by ID
const getTaskById = asyncHandler(async (req, res) => {
  const task = await findTask(req.params.id);
  checkAccess(req, task);
  await task.populate([
    { path: "assignedTo", select: "name email" },
    { path: "createdBy", select: "name email" },
  ]);

  res.status(200).json({ success: true, task });
});

// Update status
const updateTaskStatus = asyncHandler(async (req, res) => {
  const { status } = req.body || {};
  const allowed =
    req.user.role === "Admin"
      ? ["Pending", "In Progress", "Completed", "Cancelled"]
      : ["Pending", "In Progress", "Completed"];

  if (!allowed.includes(status)) throw new ApiError(400, "Invalid task status");

  const task = await findTask(req.params.id);
  checkAccess(req, task);
  if (task.status === "Cancelled" && req.user.role !== "Admin") {
    throw new ApiError(400, "Cancelled task cannot be updated");
  }

  task.status = status;
  await task.save();

  res.status(200).json({ success: true, message: "Task status updated successfully", task });
});

// Delete task (Admin)
const deleteTask = asyncHandler(async (req, res) => {
  const task = await findTask(req.params.id);
  await task.deleteOne();

  res.status(200).json({ success: true, message: "Task deleted successfully" });
});

module.exports = {
  createTask,
  getAllTasks,
  getMyTasks,
  getTaskById,
  updateTaskStatus,
  deleteTask,
};





// const Task = require("../models/Task");
// const User = require("../models/User");
// const asyncHandler = require("../utils/asyncHandler");
// const ApiError = require("../utils/ApiError");

// // Create Task
// const createTask = asyncHandler(async (req, res) => {
//   const { title, description, assignedTo, priority, dueDate } = req.body;

//   if (!title || !assignedTo) {
//     throw new ApiError(400, "Title and assigned employee are required");
//   }

//   const employee = await User.findOne({
//     _id: assignedTo,
//     role: "Employee",
//     isActive: true
//   });

//   if (!employee) {
//     throw new ApiError(404, "Active employee not found");
//   }

//   const task = await Task.create({
//     title,
//     description,
//     assignedTo,
//     createdBy: req.user._id,
//     priority,
//     dueDate
//   });

//   res.status(201).json({
//     success: true,
//     message: "Task created successfully",
//     task
//   });
// });

// // Get All Tasks
// const getAllTasks = asyncHandler(async (req, res) => {
//   const tasks = await Task.find()
//     .populate("assignedTo", "name email")
//     .populate("createdBy", "name email")
//     .sort({ createdAt: -1 });

//   res.status(200).json({
//     success: true,
//     count: tasks.length,
//     tasks
//   });
// });

// // Get My Tasks
// const getMyTasks = asyncHandler(async (req, res) => {
//   const tasks = await Task.find({
//     assignedTo: req.user._id
//   }).sort({ createdAt: -1 });

//   res.status(200).json({
//     success: true,
//     count: tasks.length,
//     tasks
//   });
// });

// // Get Task By ID
// const getTaskById = asyncHandler(async (req, res) => {
//   const task = await Task.findById(req.params.id)
//     .populate("assignedTo", "name email")
//     .populate("createdBy", "name email");

//   if (!task) {
//     throw new ApiError(404, "Task not found");
//   }

//   if (
//     req.user.role === "Employee" &&
//     task.assignedTo?._id.toString() !== req.user._id.toString()
//   ) {
//     throw new ApiError(403, "Access denied");
//   }

//   res.status(200).json({
//     success: true,
//     task
//   });
// });

// // Update Task Status
// const updateTaskStatus = asyncHandler(async (req, res) => {
//   const { status } = req.body;

//   const allowedStatuses = [
//     "Pending",
//     "In Progress",
//     "Completed",
//     "Cancelled"
//   ];

//   if (!allowedStatuses.includes(status)) {
//     throw new ApiError(400, "Invalid task status");
//   }

//   const task = await Task.findById(req.params.id);

//   if (!task) {
//     throw new ApiError(404, "Task not found");
//   }

//   if (
//     req.user.role === "Employee" &&
//     task.assignedTo.toString() !== req.user._id.toString()
//   ) {
//     throw new ApiError(403, "Access denied");
//   }

//   task.status = status;
//   await task.save();

//   res.status(200).json({
//     success: true,
//     message: "Task status updated successfully",
//     task
//   });
// });

// // Delete Task
// const deleteTask = asyncHandler(async (req, res) => {
//   const task = await Task.findById(req.params.id);

//   if (!task) {
//     throw new ApiError(404, "Task not found");
//   }

//   await task.deleteOne();

//   res.status(200).json({
//     success: true,
//     message: "Task deleted successfully"
//   });
// });

// module.exports = {
//   createTask,
//   getAllTasks,
//   getMyTasks,
//   getTaskById,
//   updateTaskStatus,
//   deleteTask
// };
