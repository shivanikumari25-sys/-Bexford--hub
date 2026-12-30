const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["Order", "Payment", "Enquiry", "Task", "Product", "System", "General"],
      default: "General",
    },
    relatedId: { type: mongoose.Schema.Types.ObjectId, default: null },
    isRead: { type: Boolean, default: false },
    readAt: { type: Date, default: null },
  },
  { timestamps: true }
);

// Latest notifications aur unread count ke liye
notificationSchema.index({ recipient: 1, createdAt: -1 });
notificationSchema.index({ recipient: 1, isRead: 1 });

module.exports = mongoose.model("Notification", notificationSchema);














// const mongoose = require("mongoose");
// const notificationSchema = new mongoose.Schema(
//   {
//     recipient: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//     },

//     title: {
//       type: String,
//       required: true,
//       trim: true
//     },

//     message: {
//       type: String,
//       required: true
//     },

//     type: {
//       type: String,
//       enum: [
//         "Order",
//         "Payment",
//         "Enquiry",
//         "Product",
//         "System",
//         "General"
//       ],
//       default: "General"
//     },

//     relatedId: {
//       type: mongoose.Schema.Types.ObjectId,
//       default: null
//     },

//     isRead: {
//       type: Boolean,
//       default: false
//     },

//     readAt: {
//       type: Date,
//       default: null
//     }
//   },
//   {
//     timestamps: true
//   }
// );

// notificationSchema.index({ recipient: 1, isRead: 1 });

// module.exports = mongoose.model("Notification", notificationSchema);
