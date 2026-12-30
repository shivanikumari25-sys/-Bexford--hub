const { isValidObjectId } = require("mongoose");
const Notification = require("../models/Notification");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const checkId = (id) => {
  if (!isValidObjectId(id)) throw new ApiError(400, "Invalid notification ID");
};

// Create notification (Admin only)
const createNotification = asyncHandler(async (req, res) => {
  const { recipient, title, message, type, relatedId } = req.body || {};

  if (!recipient || !title || !message) {
    throw new ApiError(400, "Required fields are missing");
  }
  if (!isValidObjectId(recipient) || !(await User.exists({ _id: recipient }))) {
    throw new ApiError(404, "Recipient not found");
  }

  const notification = await Notification.create({ recipient, title, message, type, relatedId });

  res.status(201).json({ success: true, message: "Notification created successfully", notification });
});

// Get my notifications (latest 50 + unread count)
const getMyNotifications = asyncHandler(async (req, res) => {
  const [notifications, unreadCount] = await Promise.all([
    Notification.find({ recipient: req.user._id }).sort({ createdAt: -1 }).limit(50),
    Notification.countDocuments({ recipient: req.user._id, isRead: false }),
  ]);

  res.status(200).json({ success: true, count: notifications.length, unreadCount, notifications });
});

// Mark notification as read
const markAsRead = asyncHandler(async (req, res) => {
  checkId(req.params.id);
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, recipient: req.user._id },
    { isRead: true, readAt: new Date() },
    { new: true }
  );
  if (!notification) throw new ApiError(404, "Notification not found");

  res.status(200).json({ success: true, message: "Notification marked as read", notification });
});

// Delete notification
const deleteNotification = asyncHandler(async (req, res) => {
  checkId(req.params.id);
  const notification = await Notification.findOneAndDelete({
    _id: req.params.id,
    recipient: req.user._id,
  });
  if (!notification) throw new ApiError(404, "Notification not found");

  res.status(200).json({ success: true, message: "Notification deleted successfully" });
});

module.exports = {
  createNotification,
  getMyNotifications,
  markAsRead,
  deleteNotification,
};




















// const Notification = require("../models/Notification");
// const asyncHandler = require("../utils/asyncHandler");
// const ApiError = require("../utils/ApiError");

// // Create notification
// const createNotification = asyncHandler(async (req, res) => {
//   const { recipient, title, message, type, relatedId } = req.body;

//   if (!recipient || !title || !message) {
//     throw new ApiError(400, "Required fields are missing");
//   }

//   const notification = await Notification.create({
//     recipient,
//     title,
//     message,
//     type,
//     relatedId
//   });

//   res.status(201).json({
//     success: true,
//     message: "Notification created successfully",
//     notification
//   });
// });

// // Get my notifications
// const getMyNotifications = asyncHandler(async (req, res) => {
//   const notifications = await Notification.find({
//     recipient: req.user._id
//   }).sort({ createdAt: -1 });

//   res.status(200).json({
//     success: true,
//     count: notifications.length,
//     notifications
//   });
// });

// // Mark notification as read
// const markAsRead = asyncHandler(async (req, res) => {
//   const notification = await Notification.findOne({
//     _id: req.params.id,
//     recipient: req.user._id
//   });

//   if (!notification) {
//     throw new ApiError(404, "Notification not found");
//   }

//   notification.isRead = true;
//   notification.readAt = new Date();

//   await notification.save();

//   res.status(200).json({
//     success: true,
//     message: "Notification marked as read",
//     notification
//   });
// });

// // Delete notification
// const deleteNotification = asyncHandler(async (req, res) => {
//   const notification = await Notification.findOneAndDelete({
//     _id: req.params.id,
//     recipient: req.user._id
//   });

//   if (!notification) {
//     throw new ApiError(404, "Notification not found");
//   }

//   res.status(200).json({
//     success: true,
//     message: "Notification deleted successfully"
//   });
// });

// module.exports = {
//   createNotification,
//   getMyNotifications,
//   markAsRead,
//   deleteNotification
// };
