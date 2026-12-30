const { isValidObjectId } = require("mongoose");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const findEmployee = async (id) => {
  if (!isValidObjectId(id)) throw new ApiError(400, "Invalid employee ID");
  const employee = await User.findOne({ _id: id, role: "Employee" });
  if (!employee) throw new ApiError(404, "Employee not found");
  return employee;
};

// Get all employees
const getAllEmployees = asyncHandler(async (req, res) => {
  const employees = await User.find({ role: "Employee" }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: employees.length, employees });
});

// Get employee by ID
const getEmployeeById = asyncHandler(async (req, res) => {
  const employee = await findEmployee(req.params.id);
  res.status(200).json({ success: true, employee });
});

// Create employee
const createEmployee = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body || {};

  if ([name, email, password].some((v) => typeof v !== "string" || !v.trim())) {
    throw new ApiError(400, "Required fields are missing");
  }
  if (password.length < 8) {
    throw new ApiError(400, "Password must be at least 8 characters");
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (await User.exists({ email: normalizedEmail })) {
    throw new ApiError(409, "Email already exists");
  }

  const employee = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    phone,
    password,
    role: "Employee",
  });

  const data = employee.toObject();
  delete data.password;

  res.status(201).json({ success: true, message: "Employee created successfully", employee: data });
});

// Update employee
const updateEmployee = asyncHandler(async (req, res) => {
  const employee = await findEmployee(req.params.id);

  ["name", "phone", "isActive"].forEach((field) => {
    if (req.body?.[field] !== undefined) employee[field] = req.body[field];
  });
  await employee.save();

  res.status(200).json({ success: true, message: "Employee updated successfully", employee });
});

// Delete ke bajay deactivate
const deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await findEmployee(req.params.id);
  employee.isActive = false;
  await employee.save();

  res.status(200).json({ success: true, message: "Employee deactivated successfully" });
});

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};






// const User = require("../models/User");
// const asyncHandler = require("../utils/asyncHandler");
// const ApiError = require("../utils/ApiError");

// // Get all employees
// const getAllEmployees = asyncHandler(async (req, res) => {
//   const employees = await User.find({
//     role: "Employee"
//   }).sort({ createdAt: -1 });

//   res.status(200).json({
//     success: true,
//     count: employees.length,
//     employees
//   });
// });

// // Get employee by ID
// const getEmployeeById = asyncHandler(async (req, res) => {
//   const employee = await User.findOne({
//     _id: req.params.id,
//     role: "Employee"
//   });

//   if (!employee) {
//     throw new ApiError(404, "Employee not found");
//   }

//   res.status(200).json({
//     success: true,
//     employee
//   });
// });

// // Create employee
// const createEmployee = asyncHandler(async (req, res) => {
//   const { name, email, phone, password } = req.body;

//   if (!name || !email || !password) {
//     throw new ApiError(400, "Required fields are missing");
//   }

//   const existing = await User.findOne({
//     email: email.toLowerCase()
//   });

//   if (existing) {
//     throw new ApiError(409, "Email already exists");
//   }

//   const employee = await User.create({
//     name,
//     email,
//     phone,
//     password,
//     role: "Employee"
//   });

//   res.status(201).json({
//     success: true,
//     message: "Employee created successfully",
//     employee
//   });
// });

// // Update employee
// const updateEmployee = asyncHandler(async (req, res) => {
//   const employee = await User.findOne({
//     _id: req.params.id,
//     role: "Employee"
//   });

//   if (!employee) {
//     throw new ApiError(404, "Employee not found");
//   }

//   ["name", "phone", "isActive"].forEach((field) => {
//     if (req.body[field] !== undefined) {
//       employee[field] = req.body[field];
//     }
//   });

//   await employee.save();

//   res.status(200).json({
//     success: true,
//     message: "Employee updated successfully",
//     employee
//   });
// });

// // Delete employee
// const deleteEmployee = asyncHandler(async (req, res) => {
//   const employee = await User.findOneAndDelete({
//     _id: req.params.id,
//     role: "Employee"
//   });

//   if (!employee) {
//     throw new ApiError(404, "Employee not found");
//   }

//   res.status(200).json({
//     success: true,
//     message: "Employee deleted successfully"
//   });
// });

// module.exports = {
//   getAllEmployees,
//   getEmployeeById,
//   createEmployee,
//   updateEmployee,
//   deleteEmployee
// };
