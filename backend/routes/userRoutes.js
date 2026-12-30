const express = require("express");
const router = express.Router();

const {
    createUser,
    signUp,
    getAllUsers,
    getUserById,
    getMyProfile,
    updateMyProfile,
    changePassword,
    deleteUser
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

// Public route
router.post("/signup", signUp);

// All routes below require authentication
router.use(protect);

// My profile routes
router.get("/profile", getMyProfile);
router.put("/profile", updateMyProfile);
router.put("/profile/password", changePassword);

// Admin routes
router.post("/", authorize("Admin"), createUser);
router.get("/", authorize("Admin"), getAllUsers);
router.get("/:id", authorize("Admin"), getUserById);
router.delete("/:id", authorize("Admin"), deleteUser);

module.exports = router;