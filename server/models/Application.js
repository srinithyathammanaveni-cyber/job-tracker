const mongoose = require("mongoose");

const STATUSES = ["Wishlist", "Applied", "Interview", "Offer", "Rejected"];

const applicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: [true, "Company is required"], trim: true, maxlength: 100 },
    role: { type: String, required: [true, "Role is required"], trim: true, maxlength: 100 },
    status: { type: String, enum: STATUSES, default: "Applied" },
    location: { type: String, trim: true, maxlength: 100, default: "" },
    jobUrl: { type: String, trim: true, default: "" },
    appliedDate: { type: Date, default: Date.now },
    notes: { type: String, trim: true, maxlength: 1000, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
module.exports.STATUSES = STATUSES;
