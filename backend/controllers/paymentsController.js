const { isValidObjectId } = require("mongoose");
const Payment = require("../models/Payment");
const Order = require("../models/Order");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const findById = async (Model, id, label) => {
  if (!isValidObjectId(id)) throw new ApiError(400, `Invalid ${label} ID`);
  const doc = await Model.findById(id);
  if (!doc) throw new ApiError(404, `${label} not found`);
  return doc;
};

const checkAccess = (req, ownerId) => {
  if (req.user.role !== "Admin" && String(ownerId) !== String(req.user._id)) {
    throw new ApiError(403, "Access denied");
  }
};

// Create payment record (Customer)
const createPayment = asyncHandler(async (req, res) => {
  const { orderId, paymentMethod, transactionId } = req.body || {};
  if (!orderId || !paymentMethod) {
    throw new ApiError(400, "Order ID and payment method required");
  }

  const order = await findById(Order, orderId, "Order");
  if (String(order.customer) !== String(req.user._id)) {
    throw new ApiError(403, "Access denied");
  }
  if (order.status === "Cancelled") {
    throw new ApiError(400, "Cannot pay for cancelled order");
  }
  if (await Payment.exists({ order: order._id, status: { $in: ["Pending", "Paid"] } })) {
    throw new ApiError(409, "Payment already exists for this order");
  }

  const payment = await Payment.create({
    order: order._id,
    user: req.user._id,
    amount: order.totalAmount, // amount hamesha order se
    paymentMethod,
    transactionId,
    status: "Pending",
  });

  res.status(201).json({ success: true, message: "Payment record created", payment });
});

// Get all payments (Admin only)
const getAllPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find()
    .populate("user", "name email")
    .populate("order")
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: payments.length, payments });
});

// Get payment by ID
const getPaymentById = asyncHandler(async (req, res) => {
  const payment = await findById(Payment, req.params.id, "Payment");
  checkAccess(req, payment.user);
  await payment.populate([{ path: "user", select: "name email" }, { path: "order" }]);

  res.status(200).json({ success: true, payment });
});

// Get payments for an order
const getOrderPayments = asyncHandler(async (req, res) => {
  const order = await findById(Order, req.params.orderId, "Order");
  checkAccess(req, order.customer);
  const payments = await Payment.find({ order: order._id }).sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: payments.length, payments });
});

// Update payment status (Admin only)
const updatePaymentStatus = asyncHandler(async (req, res) => {
  const { status } = req.body || {};
  const nextAllowed = { Pending: ["Paid", "Failed"], Paid: ["Refunded"] };

  const payment = await findById(Payment, req.params.id, "Payment");
  if (!nextAllowed[payment.status]?.includes(status)) {
    throw new ApiError(400, `Cannot change ${payment.status} to ${status}`);
  }

  payment.status = status;
  if (status === "Paid") payment.paymentDate = new Date();
  await payment.save();
  await Order.updateOne({ _id: payment.order }, { paymentStatus: status });

  res.status(200).json({ success: true, message: "Payment status updated", payment });
});

module.exports = {
  createPayment,
  getAllPayments,
  getPaymentById,
  getOrderPayments,
  updatePaymentStatus,
};

























// const Payment = require("../models/Payment");
// const Order = require("../models/Order");
// const asyncHandler = require("../utils/asyncHandler");
// const ApiError = require("../utils/ApiError");

// // Create payment record
// const createPayment = asyncHandler(async (req, res) => {
//   const { orderId, paymentMethod, transactionId } = req.body;

//   if (!orderId || !paymentMethod) {
//     throw new ApiError(400, "Order ID and payment method required");
//   }

//   const order = await Order.findById(orderId);

//   if (!order) {
//     throw new ApiError(404, "Order not found");
//   }

//   if (order.customer.toString() !== req.user._id.toString()) {
//     throw new ApiError(403, "Access denied");
//   }

//   if (order.status === "Cancelled") {
//     throw new ApiError(400, "Cannot pay for cancelled order");
//   }

//   const payment = await Payment.create({
//     order: order._id,
//     user: req.user._id,
//     amount: order.totalAmount,
//     paymentMethod,
//     transactionId,
//     status: "Pending"
//   });

//   res.status(201).json({
//     success: true,
//     message: "Payment record created",
//     payment
//   });
// });

// // Get all payments (Admin only through route middleware)
// const getAllPayments = asyncHandler(async (req, res) => {
//   const payments = await Payment.find()
//     .populate("user", "name email")
//     .populate("order")
//     .sort({ createdAt: -1 });

//   res.status(200).json({
//     success: true,
//     count: payments.length,
//     payments
//   });
// });

// // Get payment by ID
// const getPaymentById = asyncHandler(async (req, res) => {
//   const payment = await Payment.findById(req.params.id)
//     .populate("user", "name email")
//     .populate("order");

//   if (!payment) {
//     throw new ApiError(404, "Payment not found");
//   }

//   if (payment.user._id.toString() !== req.user._id.toString() &&
//       req.user.role !== "Admin") {
//     throw new ApiError(403, "Access denied");
//   }

//   res.status(200).json({
//     success: true,
//     payment
//   });
// });

// // Get payments for an order
// const getOrderPayments = asyncHandler(async (req, res) => {
//   const order = await Order.findById(req.params.orderId);

//   if (!order) {
//     throw new ApiError(404, "Order not found");
//   }

//   if (
//     order.customer.toString() !== req.user._id.toString() &&
//     req.user.role !== "Admin"
//   ) {
//     throw new ApiError(403, "Access denied");
//   }

//   const payments = await Payment.find({
//     order: order._id
//   });

//   res.status(200).json({
//     success: true,
//     count: payments.length,
//     payments
//   });
// });

// module.exports = {
//   createPayment,
//   getAllPayments,
//   getPaymentById,
//   getOrderPayments
// };
