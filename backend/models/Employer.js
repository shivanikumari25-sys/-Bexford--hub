const mongoose = require("mongoose");

const employerSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    employerId: { type: String, unique: true, sparse: true, trim: true },
    companyName: { type: String, required: true, trim: true },
    contactPerson: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    website: { type: String, trim: true, default: "" },
    industry: { type: String, trim: true, default: "" },
    companyAddress: { type: String, default: "" },
    city: { type: String, default: "" },
    state: { type: String, default: "" },
    companyLogo: { type: String, default: "" },
    status: { type: String, enum: ["Active", "Inactive", "Pending"], default: "Pending" },
  },
  { timestamps: true }
);

// employerId apne aap banao
employerSchema.pre("validate", function () {
  if (!this.employerId) {
    this.employerId = `EMP-${this._id.toString().toUpperCase()}`;
  }
});

module.exports = mongoose.model("Employer", employerSchema);


























// const mongoose = require("mongoose");
// const employerSchema = new mongoose.Schema(
//   {
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//       unique: true
//     },

//     employerId: {
//       type: String,
//       unique: true,
//       trim: true
//     },

//     companyName: {
//       type: String,
//       required: true,
//       trim: true
//     },

//     contactPerson: {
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
//       required: true
//     },

//     website: {
//       type: String,
//       default: ""
//     },

//     industry: {
//       type: String,
//       default: ""
//     },

//     companyAddress: {
//       type: String,
//       default: ""
//     },

//     city: {
//       type: String,
//       default: ""
//     },

//     state: {
//       type: String,
//       default: ""
//     },

//     companyLogo: {
//       type: String,
//       default: ""
//     },

//     status: {
//       type: String,
//       enum: ["Active", "Inactive", "Pending"],
//       default: "Pending"
//     }
//   },
//   {
//     timestamps: true
//   }
// );

// module.exports = mongoose.model("Employer", employerSchema);
