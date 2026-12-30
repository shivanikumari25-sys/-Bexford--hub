const { isValidObjectId } = require("mongoose");
const Product = require("../models/Product");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const allowedFields = ["name", "description", "price", "category", "stock", "sku", "image"];

const pickFields = (body = {}) =>
  Object.fromEntries(
    allowedFields.filter((f) => body[f] !== undefined).map((f) => [f, body[f]])
  );

const findProduct = async (id) => {
  if (!isValidObjectId(id)) throw new ApiError(400, "Invalid product ID");
  const product = await Product.findById(id);
  if (!product) throw new ApiError(404, "Product not found");
  return product;
};

// Save karo, validation/duplicate errors ko sahi status do
const saveProduct = async (product) => {
  try {
    return await product.save();
  } catch (error) {
    if (error.code === 11000) throw new ApiError(409, "SKU already exists");
    if (error.name === "ValidationError") throw new ApiError(400, error.message);
    throw error;
  }
};

// Create product (Admin)
const createProduct = asyncHandler(async (req, res) => {
  const { name, price, category } = req.body || {};
  if (!name || price === undefined || price === "" || !category) {
    throw new ApiError(400, "Required product fields are missing");
  }

  const productData = pickFields(req.body);
  if (req.file?.cloudinaryUrl) {
    productData.image = req.file.cloudinaryUrl;
  }

  const product = await saveProduct(
    new Product({ ...productData, createdBy: req.user._id })
  );

  res.status(201).json({ success: true, message: "Product created successfully", product });
});

// Get all products
const getAllProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: products.length, products });
});

// Get product by ID
const getProductById = asyncHandler(async (req, res) => {
  const product = await findProduct(req.params.id);
  res.status(200).json({ success: true, product });
});

// Update product (Admin)
const updateProduct = asyncHandler(async (req, res) => {
  const product = await findProduct(req.params.id);
  const productData = pickFields(req.body);
  if (req.file?.cloudinaryUrl) {
    productData.image = req.file.cloudinaryUrl;
  }
  product.set(productData);
  await saveProduct(product);

  res.status(200).json({ success: true, message: "Product updated successfully", product });
});

// Delete product (Admin)
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await findProduct(req.params.id);
  await product.deleteOne();

  res.status(200).json({ success: true, message: "Product deleted successfully" });
});

// Search products
const searchProducts = asyncHandler(async (req, res) => {
  const keyword = String(req.query.keyword || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const products = await Product.find({ name: { $regex: keyword, $options: "i" } }).limit(50);

  res.status(200).json({ success: true, count: products.length, products });
});

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
};


























// const Product = require("../models/Product");
// const asyncHandler = require("../utils/asyncHandler");
// const ApiError = require("../utils/ApiError");

// // Create product
// const createProduct = asyncHandler(async (req, res) => {
//   const { name, description, price, category, stock, sku, image } = req.body;

//   if (!name || price === undefined || !category) {
//     throw new ApiError(400, "Required product fields are missing");
//   }

//   const product = await Product.create({
//     name,
//     description,
//     price,
//     category,
//     stock,
//     sku,
//     image,
//     createdBy: req.user._id
//   });

//   res.status(201).json({
//     success: true,
//     message: "Product created successfully",
//     product
//   });
// });

// // Get all products
// const getAllProducts = asyncHandler(async (req, res) => {
//   const products = await Product.find()
//     .sort({ createdAt: -1 });

//   res.status(200).json({
//     success: true,
//     count: products.length,
//     products
//   });
// });

// // Get product by ID
// const getProductById = asyncHandler(async (req, res) => {
//   const product = await Product.findById(req.params.id);

//   if (!product) {
//     throw new ApiError(404, "Product not found");
//   }

//   res.status(200).json({
//     success: true,
//     product
//   });
// });

// // Update product
// const updateProduct = asyncHandler(async (req, res) => {
//   const product = await Product.findById(req.params.id);

//   if (!product) {
//     throw new ApiError(404, "Product not found");
//   }

//   const allowedFields = [
//     "name", "description", "price",
//     "category", "stock", "sku", "image"
//   ];

//   allowedFields.forEach((field) => {
//     if (req.body[field] !== undefined) {
//       product[field] = req.body[field];
//     }
//   });

//   await product.save();

//   res.status(200).json({
//     success: true,
//     message: "Product updated successfully",
//     product
//   });
// });

// // Delete product
// const deleteProduct = asyncHandler(async (req, res) => {
//   const product = await Product.findByIdAndDelete(req.params.id);

//   if (!product) {
//     throw new ApiError(404, "Product not found");
//   }

//   res.status(200).json({
//     success: true,
//     message: "Product deleted successfully"
//   });
// });

// // Search products
// const searchProducts = asyncHandler(async (req, res) => {
//   const keyword = req.query.keyword || "";

//   const products = await Product.find({
//     name: {
//       $regex: keyword,
//       $options: "i"
//     }
//   });

//   res.status(200).json({
//     success: true,
//     count: products.length,
//     products
//   });
// });

// module.exports = {
//   createProduct,
//   getAllProducts,
//   getProductById,
//   updateProduct,
//   deleteProduct,
//   searchProducts
// };
