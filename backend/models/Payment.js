const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const paymentSchema = new mongoose.Schema(
  {
    order: { type: ObjectId, ref: "Order", required: true },
    user: { type: ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true, min: 0 },
    paymentMethod: {
      type: String,
      enum: ["Cash", "UPI", "Card", "Net Banking", "Razorpay"],
      required: true,
    },
    transactionId: { type: String, default: null, trim: true },
    status: {
      type: String,
      enum: ["Pending", "Paid", "Failed", "Refunded"],
      default: "Pending",
    },
    paymentDate: { type: Date, default: null },
  },
  { timestamps: true }
);

paymentSchema.index({ order: 1 });
paymentSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model("Payment", paymentSchema);




// const mongoose = require("mongoose");
// const paymentSchema = new mongoose.Schema(
//   {
//     order: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Order",
//       required: true
//     },

//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//     },

//     amount: {
//       type: Number,
//       required: true,
//       min: 0
//     },

//     paymentMethod: {
//       type: String,
//       enum: [
//         "Cash",
//         "UPI",
//         "Card",
//         "Net Banking",
//         "Razorpay"
//       ],
//       required: true
//     },

//     transactionId: {
//       type: String,
//       default: null,
//       trim: true
//     },

//     status: {
//       type: String,
//       enum: [
//         "Pending",
//         "Completed",
//         "Failed",
//         "Refunded"
//       ],
//       default: "Pending"
//     }
//   },
//   {
//     timestamps: true
//   }
// );

// module.exports = mongoose.model("Payment", paymentSchema);
