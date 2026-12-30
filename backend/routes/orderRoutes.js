const express = require("express");
const router = express.Router();

const {
  createOrder,
  getAllOrders,
  getMyOrders,
  getOrderById,
  assignOrder,
  updateOrderStatus,
  cancelOrder,
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");
const  authorize  = require("../middleware/roleMiddleware");

router.use(protect);

router.post("/", createOrder);
router.get("/my-orders", getMyOrders);
router.get("/", authorize("Admin"), getAllOrders);
router.get("/:id", getOrderById);
router.put("/:id/assign", authorize("Admin"), assignOrder);
router.put("/:id/status", authorize("Admin", "Employee"), updateOrderStatus);
router.put("/:id/cancel", cancelOrder);

module.exports = router;
