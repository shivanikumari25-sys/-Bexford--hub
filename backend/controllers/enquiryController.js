const { isValidObjectId } = require("mongoose");
const Enquiry = require("../models/Enquiry");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const findEnquiry = async (id) => {
  if (!isValidObjectId(id)) throw new ApiError(400, "Invalid enquiry ID");
  const enquiry = await Enquiry.findById(id);
  if (!enquiry) throw new ApiError(404, "Enquiry not found");
  return enquiry;
};
const createEnquiry = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message, enquiryType } = req.body || {};

  if ([name, email, subject, message].some((v) => typeof v !== "string" || !v.trim())) {
    throw new ApiError(400, "Please fill all required fields");
  }

  const enquiry = await Enquiry.create({
    name, email, phone, subject, message, enquiryType,
    customer: req.user?._id,
  });

  res.status(201).json({ success: true, message: "Enquiry submitted successfully", enquiry });
});

const getAllEnquiries = asyncHandler(async (req, res) => {
  const enquiries = await Enquiry.find()
    .populate("customer", "name email")
    .populate("assignedTo", "name email")
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: enquiries.length, enquiries });
});
const getEnquiryById = asyncHandler(async (req, res) => {
  const enquiry = await findEnquiry(req.params.id);
  const me = String(req.user._id);
  const allowed =
    req.user.role === "Admin" ||
    String(enquiry.assignedTo) === me ||
    String(enquiry.customer) === me;

  if (!allowed) throw new ApiError(403, "Access denied");

  await enquiry.populate("assignedTo", "name email");
  res.status(200).json({ success: true, enquiry });
});

const updateEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await findEnquiry(req.params.id);
  const { assignedTo } = req.body || {};

  if (assignedTo) {
    const valid =
      isValidObjectId(assignedTo) &&
      (await User.exists({ _id: assignedTo, role: "Employee", isActive: true }));
    if (!valid) throw new ApiError(400, "Active employee not found");
  }

  ["status", "remarks", "assignedTo", "subject", "message"].forEach((field) => {
    if (req.body?.[field] !== undefined) enquiry[field] = req.body[field];
  });
  await enquiry.save();

  res.status(200).json({ success: true, message: "Enquiry updated successfully", enquiry });
});

const deleteEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await findEnquiry(req.params.id);
  await enquiry.deleteOne();
  res.status(200).json({ success: true, message: "Enquiry deleted successfully" });
});

module.exports = {
  createEnquiry,
  getAllEnquiries,
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry,
};


















// const Enquiry = require("../models/Enquiry");
// const asyncHandler = require("../utils/asyncHandler");
// const ApiError = require("../utils/ApiError");

// // Create enquiry
// const createEnquiry = asyncHandler(async (req, res) => {
//   const { name, email, phone, subject, message, enquiryType } = req.body;

//   if (!name || !email || !subject || !message) {
//     throw new ApiError(400, "Please fill all required fields");
//   }

//   const enquiry = await Enquiry.create({
//     name,
//     email,
//     phone,
//     subject,
//     message,
//     enquiryType
//   });

//   res.status(201).json({
//     success: true,
//     message: "Enquiry submitted successfully",
//     enquiry
//   });
// });

// // Get all enquiries
// const getAllEnquiries = asyncHandler(async (req, res) => {
//   const enquiries = await Enquiry.find()
//     .populate("customer")
//     .populate("employer")
//     .populate("assignedTo", "name email")
//     .sort({ createdAt: -1 });

//   res.status(200).json({
//     success: true,
//     count: enquiries.length,
//     enquiries
//   });
// });

// // Get enquiry by ID
// const getEnquiryById = asyncHandler(async (req, res) => {
//   const enquiry = await Enquiry.findById(req.params.id)
//     .populate("assignedTo", "name email");

//   if (!enquiry) {
//     throw new ApiError(404, "Enquiry not found");
//   }

//   res.status(200).json({
//     success: true,
//     enquiry
//   });
// });

// // Update enquiry
// const updateEnquiry = asyncHandler(async (req, res) => {
//   const enquiry = await Enquiry.findById(req.params.id);

//   if (!enquiry) {
//     throw new ApiError(404, "Enquiry not found");
//   }

//   const allowedFields = [
//     "status",
//     "remarks",
//     "assignedTo",
//     "subject",
//     "message"
//   ];

//   allowedFields.forEach((field) => {
//     if (req.body[field] !== undefined) {
//       enquiry[field] = req.body[field];
//     }
//   });

//   await enquiry.save();

//   res.status(200).json({
//     success: true,
//     message: "Enquiry updated successfully",
//     enquiry
//   });
// });

// // Delete enquiry
// const deleteEnquiry = asyncHandler(async (req, res) => {
//   const enquiry = await Enquiry.findByIdAndDelete(req.params.id);

//   if (!enquiry) {
//     throw new ApiError(404, "Enquiry not found");
//   }

//   res.status(200).json({
//     success: true,
//     message: "Enquiry deleted successfully"
//   });
// });

// module.exports = {
//   createEnquiry,
//   getAllEnquiries,
//   getEnquiryById,
//   updateEnquiry,
//   deleteEnquiry
// };
