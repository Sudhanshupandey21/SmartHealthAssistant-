const mongoose = require("mongoose");

const healthAssessmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    sessionId: {
      type: String,
      unique: true, 
      required: true,
    },
    name: String,
    age: String,
    gender: String,
    height: String,
    weight: String,
    bloodPressure: String,
    symptoms: [String],
    lifestyle: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("HealthAssessment", healthAssessmentSchema);
