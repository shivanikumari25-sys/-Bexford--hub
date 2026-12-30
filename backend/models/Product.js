const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: 100,
    },
    description: { type: String, trim: true, default: "" },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },
    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
    },
    stock: {
      type: Number,
      default: 0,
      min: [0, "Stock cannot be negative"],
      validate: {
        validator: Number.isInteger,
        message: "Stock must be a whole number",
      },
    },
    // Khali SKU ko save hi mat karo, warna duplicate error aayega
    sku: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
      set: (v) => (typeof v === "string" && !v.trim() ? undefined : v),
    },
    image: { type: String, default: "" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

productSchema.index({ category: 1 });

module.exports = mongoose.model("Product", productSchema);












// const mongoose = require("mongoose");
// const productSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: [true, "Product name is required"],
//       trim: true,
//       maxlength: 100
//     },

//     description: {
//       type: String,
//       trim: true,
//       default: ""
//     },

//     price: {
//       type: Number,
//       required: [true, "Product price is required"],
//       min: [0, "Price cannot be negative"]
//     },

//     category: {
//       type: String,
//       required: [true, "Product category is required"],
//       trim: true
//     },

//     stock: {
//       type: Number,
//       default: 0,
//       min: 0
//     },

//     sku: {
//       type: String,
//       unique: true,
//       sparse: true,
//       trim: true
//     },

//     image: {
//       type: String,
//       default: ""
//     },

//     createdBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//     }
//   },
//   {
//     timestamps: true
//   }
// );

// module.exports = mongoose.model("Product", productSchema);
