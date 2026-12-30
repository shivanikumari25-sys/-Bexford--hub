const express = require("express");
const router = express.Router();

const {
  createEnquiry,
  getAllEnquiries,
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry,
} = require("../controllers/enquiryController");

const { protect } = require("../middleware/authMiddleware");
const authorize  = require("../middleware/roleMiddleware");

router.post("/", protect, createEnquiry);
router.get("/", protect, authorize("Admin"), getAllEnquiries);
router.get("/:id", protect, getEnquiryById);
router.put("/:id", protect, authorize("Admin"), updateEnquiry);
router.delete("/:id", protect, authorize("Admin"), deleteEnquiry);

module.exports = router;











