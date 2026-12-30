const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const enquirySchema = new mongoose.Schema(
  {
    customer: { type: ObjectId, ref: "User", default: null },
    employer: { type: ObjectId, ref: "Employer", default: null },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true, default: "" },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    enquiryType: {
      type: String,
      enum: ["Product", "Service", "General", "Other"],
      default: "General",
    },
    status: {
      type: String,
      enum: ["New", "In Progress", "Responded", "Closed"],
      default: "New",
    },
    assignedTo: { type: ObjectId, ref: "User", default: null },
    remarks: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Enquiry", enquirySchema);
























// const mongoose = require("mongoose");
// const enquirySchema = new mongoose.Schema(
//   {
//     customer: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Customer",
//       default: null
//     },

//     employer: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Employer",
//       default: null
//     },

//     name: {
//       type: String,
//       required: true,
//       trim: true
//     },

//     email: {
//       type: String,
//       required: true,
//       lowercase: true,
//       trim: true
//     },

//     phone: {
//       type: String,
//       default: ""
//     },

//     subject: {
//       type: String,
//       required: true,
//       trim: true
//     },

//     message: {
//       type: String,
//       required: true,
//       trim: true
//     },

//     enquiryType: {
//       type: String,
//       enum: ["Product", "Service", "General", "Other"],
//       default: "General"
//     },

//     status: {
//       type: String,
//       enum: ["New", "In Progress", "Resolved", "Closed"],
//       default: "New"
//     },

//     assignedTo: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       default: null
//     },

//     remarks: {
//       type: String,
//       default: ""
//     }
//   },
//   {
//     timestamps: true
//   }
// );

// module.exports = mongoose.model("Enquiry", enquirySchema);
