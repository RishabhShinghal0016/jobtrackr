const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["Applied", "Interview", "Offer", "Rejected"],
      default: "Applied",
    },
    location: { type: String, trim: true, default: "" },
    jobUrl: { type: String, trim: true, default: "" },
    jobDescription: { type: String, trim: true, default: "" },
    appliedDate: { type: Date, default: Date.now },
    notes: { type: String, trim: true, default: "" },
    source: { type: String, trim: true, default: "" },
    matchScore: { type: Number, default: null },
    matchedSkills: { type: [String], default: [] },
    missingSkills: { type: [String], default: [] },
    coverLetter: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
