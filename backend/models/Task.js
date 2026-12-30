const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 150 },
    description: { type: String, trim: true, default: "" },
    assignedTo: { type: ObjectId, ref: "User", required: true },
    createdBy: { type: ObjectId, ref: "User", required: true },
    priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed", "Cancelled"],
      default: "Pending",
    },
    dueDate: { type: Date },
  },
  { timestamps: true }
);

taskSchema.index({ assignedTo: 1, createdAt: -1 });

module.exports = mongoose.model("Task", taskSchema);

































// const mongoose = require("mongoose");

// const taskSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//       trim: true
//     },

//     description: {
//       type: String,
//       trim: true
//     },

//     assignedTo: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User"
//     },

//     createdBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//     },

//     priority: {
//       type: String,
//       enum: ["Low", "Medium", "High"],
//       default: "Medium"
//     },

//     status: {
//       type: String,
//       enum: ["Pending", "In Progress", "Completed"],
//       default: "Pending"
//     },

//     dueDate: Date
//   },
//   {
//     timestamps: true
//   }
// );

// module.exports = mongoose.model("Task", taskSchema);