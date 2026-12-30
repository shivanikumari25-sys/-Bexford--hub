const { isValidObjectId } = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const findOrder = async (id) => {
  if (!isValidObjectId(id)) throw new ApiError(400, "Invalid order ID");
  const order = await Order.findById(id);
  if (!order) throw new ApiError(404, "Order not found");
  return order;
};

const restoreStock = (items) =>
  Promise.all(
    items.map((i) => Product.updateOne({ _id: i.product }, { $inc: { stock: i.quantity } }))
  );

// Create order
const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress } = req.body || {};

  if (!Array.isArray(items) || !items.length || !shippingAddress) {
    throw new ApiError(400, "Order items and address are required");
  }
  const valid = items.every(
    (i) => isValidObjectId(i?.product) && Number.isInteger(i.quantity) && i.quantity > 0
  );
  if (!valid) throw new ApiError(400, "Invalid order items");

  const orderItems = [];
  let order;
  try {
    for (const { product: productId, quantity } of items) {
      // Stock check aur kam karna ek hi step me
      const product = await Product.findOneAndUpdate(
        { _id: productId, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } },
        { new: true }
      );
      if (!product) throw new ApiError(400, "Product not found or out of stock");

      orderItems.push({ product: product._id, name: product.name, quantity, price: product.price });
    }

    const totalAmount = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    order = await Order.create({
      customer: req.user._id,
      items: orderItems,
      shippingAddress,
      totalAmount,
    });
  } catch (error) {
    await restoreStock(orderItems);
    throw error;
  }

  res.status(201).json({ success: true, message: "Order placed successfully", order });
});

// Get all orders (Admin only)
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate("customer", "name email")
    .populate("items.product")
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: orders.length, orders });
});

// Get my orders
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ customer: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: orders.length, orders });
});

// Get order by ID: Admin, owner ya assigned employee
const getOrderById = asyncHandler(async (req, res) => {
  const order = await findOrder(req.params.id);
  const me = String(req.user._id);

  if (
    req.user.role !== "Admin" &&
    String(order.customer) !== me &&
    String(order.assignedEmployee) !== me
  ) {
    throw new ApiError(403, "Access denied");
  }

  await order.populate([{ path: "customer", select: "name email" }, { path: "items.product" }]);
  res.status(200).json({ success: true, order });
});

// Assign order (Admin only)
const assignOrder = asyncHandler(async (req, res) => {
  const { employeeId } = req.body || {};
  const ok =
    isValidObjectId(employeeId) &&
    (await User.exists({ _id: employeeId, role: "Employee", isActive: true }));
  if (!ok) throw new ApiError(400, "Active employee not found");

  const order = await findOrder(req.params.id);
  order.assignedEmployee = employeeId;
  await order.save();

  res.status(200).json({ success: true, message: "Order assigned", order });
});

// Update status: Admin ya assigned employee
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body || {};
  if (!["Pending", "Confirmed", "Processing", "Shipped", "Delivered"].includes(status)) {
    throw new ApiError(400, "Invalid order status");
  }

  const found = await findOrder(req.params.id);
  if (
    req.user.role !== "Admin" &&
    String(found.assignedEmployee) !== String(req.user._id)
  ) {
    throw new ApiError(403, "Access denied");
  }

  const order = await Order.findOneAndUpdate(
    { _id: found._id, status: { $nin: ["Delivered", "Cancelled"] } },
    { status },
    { new: true }
  );
  if (!order) throw new ApiError(400, "This order can no longer be updated");

  res.status(200).json({ success: true, message: "Order status updated", order });
});

// Cancel order: Admin ya owner
const cancelOrder = asyncHandler(async (req, res) => {
  const found = await findOrder(req.params.id);
  if (req.user.role !== "Admin" && String(found.customer) !== String(req.user._id)) {
    throw new ApiError(403, "Access denied");
  }

  const order = await Order.findOneAndUpdate(
    { _id: found._id, status: { $nin: ["Shipped", "Delivered", "Cancelled"] } },
    { status: "Cancelled" },
    { new: true }
  );
  if (!order) throw new ApiError(400, "Order cannot be cancelled");
  await restoreStock(order.items);

  res.status(200).json({ success: true, message: "Order cancelled successfully", order });
});

module.exports = {
  createOrder,
  getAllOrders,
  getMyOrders,
  getOrderById,
  assignOrder,
  updateOrderStatus,
  cancelOrder,
};


















// const Order = require("../models/Order");
// const Product = require("../models/Product");
// const asyncHandler = require("../utils/asyncHandler");
// const ApiError = require("../utils/ApiError");

// // Create order
// const createOrder = asyncHandler(async (req, res) => {
//   const { items, shippingAddress } = req.body;

//   if (!items || !items.length || !shippingAddress) {
//     throw new ApiError(400, "Order items and address are required");
//   }

//   let totalAmount = 0;
//   const orderItems = [];

//   for (const item of items) {
//     const product = await Product.findById(item.product);

//     if (!product) {
//       throw new ApiError(404, "Product not found");
//     }

//     if (
//       !Number.isInteger(item.quantity) ||
//       item.quantity <= 0 ||
//       product.stock < item.quantity
//     ) {
//       throw new ApiError(400, `Insufficient stock for ${product.name}`);
//     }

//     orderItems.push({
//       product: product._id,
//       name: product.name,
//       quantity: item.quantity,
//       price: product.price
//     });

//     totalAmount += product.price * item.quantity;
//   }

//   const order = await Order.create({
//     customer: req.user._id,
//     items: orderItems,
//     shippingAddress,
//     totalAmount
//   });

//   res.status(201).json({
//     success: true,
//     message: "Order placed successfully",
//     order
//   });
// });

// // Get all orders
// const getAllOrders = asyncHandler(async (req, res) => {
//   const orders = await Order.find()
//     .populate("customer", "name email")
//     .populate("items.product")
//     .sort({ createdAt: -1 });

//   res.status(200).json({
//     success: true,
//     count: orders.length,
//     orders
//   });
// });

// // Get my orders
// const getMyOrders = asyncHandler(async (req, res) => {
//   const orders = await Order.find({
//     customer: req.user._id
//   }).sort({ createdAt: -1 });

//   res.status(200).json({
//     success: true,
//     count: orders.length,
//     orders
//   });
// });

// // Get order by ID
// const getOrderById = asyncHandler(async (req, res) => {
//   const order = await Order.findById(req.params.id)
//     .populate("customer", "name email")
//     .populate("items.product");

//   if (!order) {
//     throw new ApiError(404, "Order not found");
//   }

//   if (
//     req.user.role === "Customer" &&
//     order.customer._id.toString() !== req.user._id.toString()
//   ) {
//     throw new ApiError(403, "Access denied");
//   }

//   res.status(200).json({
//     success: true,
//     order
//   });
// });

// // Update order status
// const updateOrderStatus = asyncHandler(async (req, res) => {
//   const { status } = req.body;

//   const allowedStatuses = [
//     "Pending",
//     "Processing",
//     "Shipped",
//     "Delivered",
//     "Cancelled"
//   ];

//   if (!allowedStatuses.includes(status)) {
//     throw new ApiError(400, "Invalid order status");
//   }

//   const order = await Order.findById(req.params.id);

//   if (!order) {
//     throw new ApiError(404, "Order not found");
//   }

//   order.status = status;
//   await order.save();

//   res.status(200).json({
//     success: true,
//     message: "Order status updated",
//     order
//   });
// });

// // Cancel order
// const cancelOrder = asyncHandler(async (req, res) => {
//   const order = await Order.findById(req.params.id);

//   if (!order) {
//     throw new ApiError(404, "Order not found");
//   }

//   if (
//     req.user.role === "Customer" &&
//     order.customer.toString() !== req.user._id.toString()
//   ) {
//     throw new ApiError(403, "Access denied");
//   }

//   if (["Shipped", "Delivered", "Cancelled"].includes(order.status)) {
//     throw new ApiError(400, "Order cannot be cancelled");
//   }

//   order.status = "Cancelled";
//   await order.save();

//   res.status(200).json({
//     success: true,
//     message: "Order cancelled successfully",
//     order
//   });
// });

// module.exports = {
//   createOrder,
//   getAllOrders,
//   getMyOrders,
//   getOrderById,
//   updateOrderStatus,
//   cancelOrder
// };
