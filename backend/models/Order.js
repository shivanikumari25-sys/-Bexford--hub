const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: ObjectId, ref: "Product", required: true },
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customer: { type: ObjectId, ref: "User", required: true },
    items: {
      type: [orderItemSchema],
      validate: [(items) => items.length > 0, "Order me kam se kam ek item ho"],
    },
    shippingAddress: { type: String, required: true, trim: true },
    totalAmount: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Processing", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed", "Refunded"],
      default: "Pending",
    },
    assignedEmployee: { type: ObjectId, ref: "User", default: null },
  },
  { timestamps: true }
);

orderSchema.index({ customer: 1, createdAt: -1 });
orderSchema.index({ assignedEmployee: 1 });

module.exports = mongoose.model("Order", orderSchema);















// const mongoose = require("mongoose");
// const orderSchema = new mongoose.Schema(
//   {
//     customer: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//     },

//     items: [
//       {
//         product: {
//           type: mongoose.Schema.Types.ObjectId,
//           ref: "Product",
//           required: true
//         },

//         name: {
//           type: String,
//           required: true
//         },

//         quantity: {
//           type: Number,
//           required: true,
//           min: 1
//         },

//         price: {
//           type: Number,
//           required: true,
//           min: 0
//         }
//       }
//     ],

//     shippingAddress: {
//       type: String,
//       required: true
//     },

//     totalAmount: {
//       type: Number,
//       required: true,
//       min: 0
//     },

//     status: {
//       type: String,
//       enum: [
//         "Pending",
//         "Processing",
//         "Shipped",
//         "Delivered",
//         "Cancelled"
//       ],
//       default: "Pending"
//     }
//   },
//   {
//     timestamps: true
//   }
// );

// module.exports = mongoose.model("Order", orderSchema);
