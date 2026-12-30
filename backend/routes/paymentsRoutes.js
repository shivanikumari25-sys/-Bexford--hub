const express = require("express");
const router = express.Router();

const {
  createPayment,
  getAllPayments,
  getPaymentById,
  getOrderPayments,
  updatePaymentStatus,
} = require("../controllers/paymentsController");

const { protect } = require("../middleware/authMiddleware");
const  authorize = require("../middleware/roleMiddleware");

router.use(protect);

router.post("/", authorize("Customer"), createPayment);
router.get("/", authorize("Admin"), getAllPayments);
router.get("/order/:orderId", getOrderPayments);
router.get("/:id", getPaymentById);
router.put("/:id/status", authorize("Admin"), updatePaymentStatus);

module.exports = router;
