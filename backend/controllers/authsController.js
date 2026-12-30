const jwt = require("jsonwebtoken");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");
const { sendWelcomeEmail } = require("../services/emailService");
const { sendUserNotification } = require("../services/notificationService");

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const formatUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
});

// Email/notification background me, fail ho to registration na ruke
const runInBackground = (label, task) =>
  Promise.resolve()
    .then(task)
    .catch((error) => console.error(`${label} failed:`, error.message));

// ================= REGISTER =================
const register = asyncHandler(async (req, res) => {
  const { name, email, phone, password, role } = req.body || {};

  if ([name, email, password].some((v) => typeof v !== "string" || !v.trim())) {
    throw new ApiError(400, "Please fill all required fields");
  }
  if (password.length < 8) {
    throw new ApiError(400, "Password must be at least 8 characters");
  }
  if (role && role !== "Customer") {
    throw new ApiError(403, "Invalid registration role");
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (await User.exists({ email: normalizedEmail })) {
    throw new ApiError(409, "Email already registered");
  }

  let user;
  try {
    user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      phone,
      password,
      role: "Customer",
    });
  } catch (error) {
    if (error.code === 11000) throw new ApiError(409, "Email already registered");
    throw error;
  }

  runInBackground("Welcome email", () => sendWelcomeEmail(user));
  runInBackground("Welcome notification", () =>
    sendUserNotification({
      user,
      title: "Welcome to Bexford Business Hub",
      message: "Your account has been successfully created.",
      type: "General",
    })
  );

  res.status(201).json({
    success: true,
    message: "Registration successful",
    token: generateToken(user._id),
    user: formatUser(user),
  });
});

// ================= LOGIN =================
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};

  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }
  if (!user.isActive) {
    throw new ApiError(403, "Your account is inactive");
  }

  res.status(200).json({
    success: true,
    message: "Login successful",
    token: generateToken(user._id),
    user: formatUser(user),
  });
});

// ================= GET LOGGED-IN USER =================
const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});

// ================= LOGOUT =================
const logout = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Logout successful. Please clear your token.",
  });
});

module.exports = { register, login, getMe, logout };





















// const User = require("../models/User");
// const asyncHandler = require("../utils/asyncHandler");
// const ApiError = require("../utils/ApiError");
// const jwt = require("jsonwebtoken");

// const {
//   sendWelcomeEmail,
// } = require("../services/emailService");

// const {
//   sendUserNotification,
// } = require("../services/notificationService");

// // Generate JWT Token
// const generateToken = (id) => {
//   return jwt.sign(
//     { id },
//     process.env.JWT_SECRET,
//     {
//       expiresIn: process.env.JWT_EXPIRES_IN || "7d",
//     }
//   );
// };

// // ================= REGISTER =================

// const register = asyncHandler(async (req, res) => {
//   const { name, email, phone, password, role } = req.body;

//   if (!name || !email || !password) {
//     throw new ApiError(400, "Please fill all required fields");
//   }

//   const normalizedEmail = email.trim().toLowerCase();

//   if (role && role !== "Customer") {
//     throw new ApiError(403, "Invalid registration role");
//   }

//   const existingUser = await User.findOne({
//     email: normalizedEmail,
//   });

//   if (existingUser) {
//     throw new ApiError(409, "Email already registered");
//   }

//   const user = await User.create({
//     name: name.trim(),
//     email: normalizedEmail,
//     phone,
//     password,
//     role: "Customer",
//   });

//   const token = generateToken(user._id);

//   // Welcome Email
//   try {
//     await sendWelcomeEmail(user);
//   } catch (error) {
//     console.error("Welcome email failed:", error.message);
//   }

//   // Welcome Notification
//   try {
//     await sendUserNotification({
//       user,
//       title: "Welcome to Bexford Business Hub",
//       message: "Your account has been successfully created.",
//       type: "General",
//     });
//   } catch (error) {
//     console.error("Welcome notification failed:", error.message);
//   }

//   res.status(201).json({
//     success: true,
//     message: "Registration successful",
//     token,
//     user: {
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       phone: user.phone,
//       role: user.role,
//     },
//   });
// });

// // ================= LOGIN =================

// const login = asyncHandler(async (req, res) => {
//   const { email, password } = req.body;

//   if (!email || !password) {
//     throw new ApiError(400, "Email and password are required");
//   }

//   const normalizedEmail = email.trim().toLowerCase();

//   // Find user in MongoDB
//   const user = await User.findOne({
//     email: normalizedEmail,
//   }).select("+password");

//   // Debug information (password is never logged)
//   console.log("Login email:", normalizedEmail);
//   console.log("User found:", Boolean(user));

//   if (!user) {
//     throw new ApiError(401, "Invalid email or password");
//   }

//   // Compare password
//   const isPasswordCorrect = await user.comparePassword(password);

//   console.log("Password matched:", isPasswordCorrect);

//   if (!isPasswordCorrect) {
//     throw new ApiError(401, "Invalid email or password");
//   }

//   if (!user.isActive) {
//     throw new ApiError(403, "Your account is inactive");
//   }

//   // Generate token
//   const token = generateToken(user._id);

//   res.status(200).json({
//     success: true,
//     message: "Login successful",
//     token,
//     user: {
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       role: user.role,
//     },
//   });
// });

// // ================= GET LOGGED-IN USER =================

// const getMe = asyncHandler(async (req, res) => {
//   const user = await User.findById(req.user._id);

//   if (!user) {
//     throw new ApiError(404, "User not found");
//   }

//   res.status(200).json({
//     success: true,
//     user,
//   });
// });

// // ================= LOGOUT =================

// const logout = asyncHandler(async (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "Logout successful. Please clear your token.",
//   });
// });

// // Export Controllers
// module.exports = {
//   register,
//   login,
//   getMe,
//   logout,
// };
