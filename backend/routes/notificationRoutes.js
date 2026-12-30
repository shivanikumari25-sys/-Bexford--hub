const express = require("express");
const router = express.Router();

const {
  createNotification,
  getMyNotifications,
  markAsRead,
  deleteNotification,
} = require("../controllers/notificationController");

const { protect } = require("../middleware/authMiddleware");
const authorize  = require("../middleware/roleMiddleware");

router.use(protect);

router.post("/", authorize("Admin"), createNotification);
router.get("/my-notifications", getMyNotifications);
router.put("/:id/read", markAsRead);
router.delete("/:id", deleteNotification);

module.exports = router;


