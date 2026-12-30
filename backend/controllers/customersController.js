const { isValidObjectId } = require("mongoose");

const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

// Find customer
const findCustomer = async (id) => {
    if (!isValidObjectId(id)) {
        throw new ApiError(400, "Invalid customer ID");
    }

    const customer = await User.findOne({
        _id: id,
        role: "Customer"
    });

    if (!customer) {
        throw new ApiError(404, "Customer not found");
    }

    return customer;
};

// Create customer
const createCustomer = asyncHandler(async (req, res) => {
    const { name, email, phone, password, address } = req.body || {};

    if (!name || !email || !password) {
        throw new ApiError(
            400,
            "Name, email and password are required"
        );
    }

    if (password.length < 8) {
        throw new ApiError(
            400,
            "Password must be at least 8 characters"
        );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
        email: normalizedEmail
    });

    if (existingUser) {
        throw new ApiError(409, "Email already exists");
    }

    const customer = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        phone: phone || "",
        address: address || "",
        password,
        role: "Customer"
    });

    res.status(201).json({
        success: true,
        message: "Customer created successfully",
        customer
    });
});

// Get all customers (Admin)
const getAllCustomers = asyncHandler(async (req, res) => {
    const customers = await User.find({
        role: "Customer"
    }).sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: customers.length,
        customers
    });
});

// Get my customer profile
const getMyCustomer = asyncHandler(async (req, res) => {
    const customer = await findCustomer(req.user._id);

    res.status(200).json({
        success: true,
        customer
    });
});

// Get customer by ID (Admin)
const getCustomerById = asyncHandler(async (req, res) => {
    const customer = await findCustomer(req.params.id);

    res.status(200).json({
        success: true,
        customer
    });
});

// Update customer
const updateCustomer = asyncHandler(async (req, res) => {
    const customer = await findCustomer(req.params.id);

    // Only Admin or the customer themselves can update
    if (
        req.user.role !== "Admin" &&
        String(customer._id) !== String(req.user._id)
    ) {
        throw new ApiError(403, "Access denied");
    }

    const allowedFields = [
        "name",
        "phone",
        "address",
        "profileImage"
    ];

    allowedFields.forEach((field) => {
        if (req.body?.[field] !== undefined) {
            customer[field] = req.body[field];
        }
    });

    await customer.save();

    res.status(200).json({
        success: true,
        message: "Customer updated successfully",
        customer
    });
});

// Delete customer (Admin)
const deleteCustomer = asyncHandler(async (req, res) => {
    const customer = await findCustomer(req.params.id);

    customer.isActive = false;

    await customer.save();

    res.status(200).json({
        success: true,
        message: "Customer deactivated successfully"
    });
});

module.exports = {
    createCustomer,
    getAllCustomers,
    getMyCustomer,
    getCustomerById,
    updateCustomer,
    deleteCustomer
};