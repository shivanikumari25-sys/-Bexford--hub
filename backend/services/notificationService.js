const { isValidObjectId } = require("mongoose");
const Notification = require("../models/Notification");
const ApiError = require("../utils/ApiError");

const createNotification = ({ recipient, title, message, type = "General", relatedId = null }) =>
  Notification.create({ recipient, title, message, type, relatedId });

const getUserNotifications = (userId, limit = 50) =>
  Notification.find({ recipient: userId }).sort({ createdAt: -1 }).limit(limit);

const markNotificationAsRead = async (notificationId, userId) => {
  if (!isValidObjectId(notificationId)) {
    throw new ApiError(400, "Invalid notification ID");
  }

  const notification = await Notification.findOneAndUpdate(
    { _id: notificationId, recipient: userId },
    { isRead: true, readAt: new Date() },
    { new: true }
  );

  if (!notification) throw new ApiError(404, "Notification not found");
  return notification;
};

const sendUserNotification = ({ user, ...data }) =>
  createNotification({ ...data, recipient: user._id });

module.exports = {
  createNotification,
  getUserNotifications,
  markNotificationAsRead,
  sendUserNotification,
};

















// const Notification = require("../models/Notification");

// const createNotification = async ({
//   recipient,
//   title,
//   message,
//   type = "General",
//   relatedId = null
// }) => {
//   return Notification.create({
//     recipient,
//     title,
//     message,
//     type,
//     relatedId
//   });
// };

// const getUserNotifications = async (userId) => {
//   return Notification.find({
//     recipient: userId
//   }).sort({ createdAt: -1 });
// };

// const markNotificationAsRead = async (notificationId, userId) => {
//   const notification = await Notification.findOneAndUpdate(
//     {
//       _id: notificationId,
//       recipient: userId
//     },
//     {
//       isRead: true,
//       readAt: new Date()
//     },
//     {
//       new: true,
//       runValidators: true
//     }
//   );

//   if (!notification) {
//     throw new Error("Notification not found");
//   }

//   return notification;
// };

// const sendUserNotification = async ({
//   user,
//   title,
//   message,
//   type = "General",
//   relatedId = null
// }) => {
//   return createNotification({
//     recipient: user._id,
//     title,
//     message,
//     type,
//     relatedId
//   });
// };

// module.exports = {
//   createNotification,
//   getUserNotifications,
//   markNotificationAsRead,
//   sendUserNotification
// };
