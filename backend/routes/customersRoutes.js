const express = require("express");
const router = express.Router();

const {
    createCustomer,
    getAllCustomers,
    getMyCustomer,
    getCustomerById,
    updateCustomer,
    deleteCustomer
} = require("../controllers/customersController");

const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

// All customer routes require login
router.use(protect);

// My profile
router.get("/my-profile", getMyCustomer);

// Admin and Customer
router.post("/", authorize("Admin", "Customer"), createCustomer);

// Admin only
router.get("/", authorize("Admin"), getAllCustomers);
router.get("/:id", authorize("Admin"), getCustomerById);
router.delete("/:id", authorize("Admin"), deleteCustomer);

// Update own profile or Admin update
router.put("/:id", updateCustomer);

module.exports = router;