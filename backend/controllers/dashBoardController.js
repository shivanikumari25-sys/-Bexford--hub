const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");
const Payment = require("../models/Payment");
const Enquiry = require("../models/Enquiry");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const getDashboard = asyncHandler(async (req, res) => {
  if (req.user?.role !== "Admin") {
    throw new ApiError(403, "Access denied");
  }

  const [
    totalUsers,
    totalCustomers,
    totalEmployees,
    totalProducts,
    totalOrders,
    pendingOrders,
    completedOrders,
    totalEnquiries,
    revenue,
    pendingPayments,
    monthlyRevenue,
    recentOrders,
    recentEnquiries,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: "Customer" }),
    User.countDocuments({ role: "Employee" }),
    Product.countDocuments(),
    Order.countDocuments(),
    Order.countDocuments({ status: "Pending" }),
    Order.countDocuments({ status: "Delivered" }),
    Enquiry.countDocuments(),
    Payment.aggregate([
      { $match: { status: "Paid" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]),
    Payment.countDocuments({ status: "Pending" }),
    Payment.aggregate([
      { $match: { status: "Paid" } },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m", date: "$createdAt", timezone: "Asia/Kolkata" },
          },
          revenue: { $sum: "$amount" },
        },
      },
      { $sort: { _id: -1 } },
      { $limit: 12 },
      { $sort: { _id: 1 } },
    ]),
    Order.find().sort({ createdAt: -1 }).limit(5).populate("customer", "name email"),
    Enquiry.find().sort({ createdAt: -1 }).limit(5),
  ]);

  res.status(200).json({
    success: true,
    message: "Dashboard data fetched successfully",
    dashboard: {
      totalUsers,
      totalCustomers,
      totalEmployees,
      totalProducts,
      totalOrders,
      pendingOrders,
      completedOrders,
      totalEnquiries,
      totalRevenue: revenue[0]?.total || 0,
      pendingPayments,
      monthlyRevenue: monthlyRevenue.map((m) => ({ month: m._id, revenue: m.revenue })),
      recentOrders,
      recentEnquiries,
    },
  });
});

module.exports = { getDashboard };












// const User = require("../models/User");
// const Customer = require("../models/Customer");
// const Product = require("../models/Product");
// const Order = require("../models/Order");
// const Payment = require("../models/Payment");
// const Enquiry = require("../models/Enquiry");

// const ApiError = require("../utils/ApiError");
// const asyncHandler = require("../utils/asyncHandler");

// const getDashboard = asyncHandler(async (req, res) => {
//   // Check authentication
//   if (!req.user) {
//     throw new ApiError(401, "Unauthorized access");
//   }

//   // Fetch dashboard statistics
//   const [
//     totalUsers,
//     totalCustomers,
//     totalEmployees,
//     totalProducts,
//     totalOrders,
//     totalEnquiries,
//     totalRevenue,
//     recentOrders
//   ] = await Promise.all([
//     User.countDocuments(),

//     Customer.countDocuments(),

//     User.countDocuments({ role: "Employee" }),

//     Product.countDocuments(),

//     Order.countDocuments(),

//     Enquiry.countDocuments(),

//     Payment.aggregate([
//       {
//         $match: {
//           status: "Completed"
//         }
//       },
//       {
//         $group: {
//           _id: null,
//           revenue: {
//             $sum: "$amount"
//           }
//         }
//       }
//     ]),

//     Order.find()
//       .sort({ createdAt: -1 })
//       .limit(5)
//       .populate("customer", "name email")
//   ]);

//   // Send dashboard response
//   res.status(200).json({
//     success: true,
//     message: "Dashboard data fetched successfully",

//     dashboard: {
//       totalUsers,
//       totalCustomers,
//       totalEmployees,
//       totalProducts,
//       totalOrders,
//       totalEnquiries,
//       totalRevenue: totalRevenue[0]?.revenue || 0,
//       recentOrders
//     }
//   });
// });

// module.exports = {
//   getDashboard
// };
