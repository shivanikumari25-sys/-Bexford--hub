const { isValidObjectId } = require("mongoose");

const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

// Find user by ID
const findUser = async (id) => {
    if (!isValidObjectId(id)) {
        throw new ApiError(400, "Invalid user ID");
    }

    const user = await User.findById(id);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    return user;
};

// Create user (Admin)
const createUser = asyncHandler(async (req, res) => {
    const { name, email, password, role, phone, address } = req.body || {};

    if (!name || !email || !password) {
        throw new ApiError(400, "Name, email and password are required");
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
        email: normalizedEmail
    });

    if (existingUser) {
        throw new ApiError(409, "User already exists");
    }

    const user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password,
        role: role || "Customer",
        phone,
        address
    });

    res.status(201).json({
        success: true,
        message: "User created successfully",
        user
    });
});

// Signup (Public)
const signUp = asyncHandler(async (req, res) => {
    const { name, email, password, phone, address } = req.body || {};

    if (!name || !email || !password) {
        throw new ApiError(400, "Name, email and password are required");
    }

    if (password.length < 8) {
        throw new ApiError(400, "Password must be at least 8 characters");
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
        email: normalizedEmail
    });

    if (existingUser) {
        throw new ApiError(409, "Email already registered");
    }

    const user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password,
        phone,
        address,
        role: "Customer"
    });

    res.status(201).json({
        success: true,
        message: "Signup successful",
        user
    });
});

// Get all users (Admin)
const getAllUsers = asyncHandler(async (req, res) => {
    const users = await User.find().sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: users.length,
        users
    });
});

// Get user by ID (Admin)
const getUserById = asyncHandler(async (req, res) => {
    const user = await findUser(req.params.id);

    res.status(200).json({
        success: true,
        user
    });
});

// Get my profile
const getMyProfile = asyncHandler(async (req, res) => {
    const user = await findUser(req.user._id);

    res.status(200).json({
        success: true,
        user
    });
});

// Update my profile
const updateMyProfile = asyncHandler(async (req, res) => {
    const user = await findUser(req.user._id);

    ["name", "phone", "address", "profileImage"].forEach((field) => {
        if (req.body?.[field] !== undefined) {
            user[field] = req.body[field];
        }
    });

    await user.save();

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user
    });
});

// Change password
const changePassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body || {};

    if (
        typeof currentPassword !== "string" ||
        typeof newPassword !== "string" ||
        newPassword.length < 8
    ) {
        throw new ApiError(
            400,
            "Current password and new password (min 8 characters) required"
        );
    }

    const user = await User.findById(req.user._id).select("+password");

    if (!user || !(await user.comparePassword(currentPassword))) {
        throw new ApiError(400, "Current password is incorrect");
    }

    user.password = newPassword;

    await user.save();

    res.status(200).json({
        success: true,
        message: "Password changed successfully"
    });
});

// Delete / Deactivate user (Admin)
const deleteUser = asyncHandler(async (req, res) => {
    const user = await findUser(req.params.id);

    if (user.role === "Admin") {
        throw new ApiError(403, "Admin account cannot be deleted here");
    }

    user.isActive = false;

    await user.save();

    res.status(200).json({
        success: true,
        message: "User deactivated successfully"
    });
});

module.exports = {
    createUser,
    signUp,
    getAllUsers,
    getUserById,
    getMyProfile,
    updateMyProfile,
    changePassword,
    deleteUser
};