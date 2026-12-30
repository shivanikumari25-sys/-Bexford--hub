const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");
const Payment = require("../models/Payment");
const Enquiry = require("../models/Enquiry");
const ApiError = require("../utils/ApiError");

const generateBusinessReport = async () => {
  const [
    totalUsers, totalCustomers, totalEmployees, totalProducts,
    totalOrders, totalEnquiries, pendingOrders, revenue,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: "Customer" }),
    User.countDocuments({ role: "Employee" }),
    Product.countDocuments(),
    Order.countDocuments(),
    Enquiry.countDocuments(),
    Order.countDocuments({ status: "Pending" }),
    Payment.aggregate([
      { $match: { status: "Paid" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]),
  ]);

  return {
    success: true,
    generatedAt: new Date(),
    summary: {
      totalUsers, totalCustomers, totalEmployees, totalProducts,
      totalOrders, totalEnquiries, pendingOrders,
      totalRevenue: revenue[0]?.total || 0,
    },
  };
};

const generateMonthlyOrderReport = async (year, month) => {
  const y = Number(year);
  const m = Number(month);
  if (!Number.isInteger(y) || y < 2000 || !Number.isInteger(m) || m < 1 || m > 12) {
    throw new ApiError(400, "Valid year and month are required");
  }

  // Mahina India time (IST) ke hisaab se
  const IST_OFFSET = 5.5 * 60 * 60 * 1000;
  const startDate = new Date(Date.UTC(y, m - 1, 1) - IST_OFFSET);
  const endDate = new Date(Date.UTC(y, m, 1) - IST_OFFSET);

  const orders = await Order.find({ createdAt: { $gte: startDate, $lt: endDate } })
    .populate("customer", "name email")
    .sort({ createdAt: -1 });

  // Cancelled orders total me nahi
  const totalAmount = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((total, o) => total + o.totalAmount, 0);

  return { success: true, year: y, month: m, totalOrders: orders.length, totalAmount, orders };
};

const generateStockReport = async () => {
  const [totalProducts, lowStockProducts] = await Promise.all([
    Product.countDocuments(),
    Product.find({ stock: { $lte: 5 } })
      .select("name category price stock sku")
      .sort({ stock: 1 }),
  ]);

  return {
    success: true,
    totalProducts,
    lowStockCount: lowStockProducts.length,
    lowStockProducts,
  };
};

module.exports = {
  generateBusinessReport,
  generateMonthlyOrderReport,
  generateStockReport,
};











// const User = require("../models/User");
// const Customer = require("../models/Customer");
// const Product = require("../models/Product");
// const Order = require("../models/Order");
// const Payment = require("../models/Payment");
// const Enquiry = require("../models/Enquiry");

// const generateBusinessReport = async () => {
//   const [
//     totalUsers,
//     totalCustomers,
//     totalEmployees,
//     totalProducts,
//     totalOrders,
//     totalEnquiries,
//     completedPayments,
//     pendingOrders
//   ] = await Promise.all([
//     User.countDocuments(),
//     Customer.countDocuments(),
//     User.countDocuments({ role: "Employee" }),
//     Product.countDocuments(),
//     Order.countDocuments(),
//     Enquiry.countDocuments(),
//     Payment.find({ status: "Completed" }).select("amount"),
//     Order.countDocuments({ status: "Pending" })
//   ]);

//   const totalRevenue = completedPayments.reduce(
//     (total, payment) => total + Number(payment.amount || 0),
//     0
//   );

//   return {
//     success: true,
//     generatedAt: new Date(),
//     summary: {
//       totalUsers,
//       totalCustomers,
//       totalEmployees,
//       totalProducts,
//       totalOrders,
//       totalEnquiries,
//       pendingOrders,
//       totalRevenue
//     }
//   };
// };

// const generateMonthlyOrderReport = async (year, month) => {
//   const startDate = new Date(year, month - 1, 1);
//   const endDate = new Date(year, month, 1);

//   const orders = await Order.find({
//     createdAt: {
//       $gte: startDate,
//       $lt: endDate
//     }
//   }).populate("customer", "name email");

//   const totalAmount = orders.reduce(
//     (total, order) => total + Number(order.totalAmount || 0),
//     0
//   );

//   return {
//     success: true,
//     year,
//     month,
//     totalOrders: orders.length,
//     totalAmount,
//     orders
//   };
// };

// const generateStockReport = async () => {
//   const products = await Product.find()
//     .select("name category price stock sku");

//   const lowStockProducts = products.filter(
//     product => product.stock <= 5
//   );

//   return {
//     success: true,
//     totalProducts: products.length,
//     lowStockCount: lowStockProducts.length,
//     lowStockProducts
//   };
// };

// module.exports = {
//   generateBusinessReport,
//   generateMonthlyOrderReport,
//   generateStockReport
// };
