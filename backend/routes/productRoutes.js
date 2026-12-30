const express = require("express");
const router = express.Router();

const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
} = require("../controllers/productController");

const { protect } = require("../middleware/authMiddleware");
const authorize  = require("../middleware/roleMiddleware");
const { upload, uploadToCloudinary } = require("../middleware/uploadMiddleware");

// Public routes
router.get("/", getAllProducts);
router.get("/search", searchProducts); // "/:id" se upar
router.get("/:id", getProductById);

// Admin routes
router.post("/", protect, authorize("Admin"), upload.single("image"), uploadToCloudinary, createProduct);
router.put("/:id", protect, authorize("Admin"), upload.single("image"), uploadToCloudinary, updateProduct);
router.delete("/:id", protect, authorize("Admin"), deleteProduct);

module.exports = router;
