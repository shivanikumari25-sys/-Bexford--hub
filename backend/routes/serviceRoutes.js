const express = require("express");
const router = express.Router();

const {
  createService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService,
} = require("../controllers/serviceController");

const { protect } = require("../middleware/authMiddleware");
const authorize  = require("../middleware/roleMiddleware");
const { upload, uploadToCloudinary } = require("../middleware/uploadMiddleware");

// Public routes
router.get("/", getAllServices);
router.get("/:id", getServiceById);

// Admin routes
router.post("/", protect, authorize("Admin"), upload.single("image"), uploadToCloudinary, createService);
router.put("/:id", protect, authorize("Admin"), upload.single("image"), uploadToCloudinary, updateService);
router.delete("/:id", protect, authorize("Admin"), deleteService);

module.exports = router;

