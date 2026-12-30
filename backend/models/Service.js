const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: [0, "Price cannot be negative"] },
    image: { type: String, default: "" },
    duration: { type: String, trim: true, default: "" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

serviceSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model("Service", serviceSchema);






























// const mongoose = require("mongoose");
// const serviceSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//       trim: true
//     },

//     description: {
//       type: String,
//       required: true
//     },

//     category: {
//       type: String,
//       required: true
//     },

//     price: {
//       type: Number,
//       required: true,
//       min: 0
//     },

//     image: {
//       type: String,
//       default: ""
//     },

//     duration: {
//       type: String,
//       default: ""
//     },

//     createdBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//     },

//     status: {
//       type: String,
//       enum: ["Active", "Inactive"],
//       default: "Active"
//     }
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Service", serviceSchema);
