const { isValidObjectId } = require("mongoose");
const Service = require("../models/Service");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const allowedFields = ["name", "description", "category", "price", "image", "duration", "status"];

const pickFields = (body = {}) =>
  Object.fromEntries(
    allowedFields.filter((f) => body[f] !== undefined).map((f) => [f, body[f]])
  );

const findService = async (id) => {
  if (!isValidObjectId(id)) throw new ApiError(400, "Invalid service ID");
  const service = await Service.findById(id);
  if (!service) throw new ApiError(404, "Service not found");
  return service;
};

// Validation error par 400 do
const saveService = async (service) => {
  try {
    return await service.save();
  } catch (error) {
    if (error.name === "ValidationError") throw new ApiError(400, error.message);
    throw error;
  }
};

// Create service (Admin)
const createService = asyncHandler(async (req, res) => {
  const { name, description, category, price } = req.body || {};
  if (!name || !description || !category || price === undefined || price === "") {
    throw new ApiError(400, "Required fields are missing");
  }

  const serviceData = pickFields(req.body);
  if (req.file?.cloudinaryUrl) {
    serviceData.image = req.file.cloudinaryUrl;
  }

  const service = await saveService(
    new Service({ ...serviceData, createdBy: req.user._id })
  );

  res.status(201).json({ success: true, message: "Service created successfully", service });
});

// Get all services
const getAllServices = asyncHandler(async (req, res) => {
  const services = await Service.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: services.length, services });
});

// Get service by ID
const getServiceById = asyncHandler(async (req, res) => {
  const service = await findService(req.params.id);
  res.status(200).json({ success: true, service });
});

// Update service (Admin)
const updateService = asyncHandler(async (req, res) => {
  const service = await findService(req.params.id);
  const serviceData = pickFields(req.body);
  if (req.file?.cloudinaryUrl) {
    serviceData.image = req.file.cloudinaryUrl;
  }
  service.set(serviceData);
  await saveService(service);

  res.status(200).json({ success: true, message: "Service updated successfully", service });
});

// Delete service (Admin)
const deleteService = asyncHandler(async (req, res) => {
  const service = await findService(req.params.id);
  await service.deleteOne();

  res.status(200).json({ success: true, message: "Service deleted successfully" });
});

module.exports = {
  createService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService,
};









// const Service = require("../models/Service");
// const asyncHandler = require("../utils/asyncHandler");
// const ApiError = require("../utils/ApiError");

// // Create service
// const createService = asyncHandler(async (req, res) => {
//   const { name, description, category, price, image, duration } = req.body;

//   if (!name || !description || !category || price === undefined) {
//     throw new ApiError(400, "Required fields are missing");
//   }

//   const service = await Service.create({
//     name,
//     description,
//     category,
//     price,
//     image,
//     duration,
//     createdBy: req.user._id
//   });

//   res.status(201).json({
//     success: true,
//     message: "Service created successfully",
//     service
//   });
// });

// // Get all services
// const getAllServices = asyncHandler(async (req, res) => {
//   const services = await Service.find()
//     .sort({ createdAt: -1 });

//   res.status(200).json({
//     success: true,
//     count: services.length,
//     services
//   });
// });

// // Get service by ID
// const getServiceById = asyncHandler(async (req, res) => {
//   const service = await Service.findById(req.params.id);

//   if (!service) {
//     throw new ApiError(404, "Service not found");
//   }

//   res.status(200).json({
//     success: true,
//     service
//   });
// });

// // Update service
// const updateService = asyncHandler(async (req, res) => {
//   const service = await Service.findById(req.params.id);

//   if (!service) {
//     throw new ApiError(404, "Service not found");
//   }

//   const fields = [
//     "name", "description", "category",
//     "price", "image", "duration", "status"
//   ];

//   fields.forEach((field) => {
//     if (req.body[field] !== undefined) {
//       service[field] = req.body[field];
//     }
//   });

//   await service.save();

//   res.status(200).json({
//     success: true,
//     message: "Service updated successfully",
//     service
//   });
// });

// // Delete service
// const deleteService = asyncHandler(async (req, res) => {
//   const service = await Service.findByIdAndDelete(req.params.id);

//   if (!service) {
//     throw new ApiError(404, "Service not found");
//   }

//   res.status(200).json({
//     success: true,
//     message: "Service deleted successfully"
//   });
// });

// module.exports = {
//   createService,
//   getAllServices,
//   getServiceById,
//   updateService,
//   deleteService
// };
