const HealthAssessment = require("../models/healthAssessment");

const createAssessment = async (req, res) => {
  try {
    const {
      name,
      age,
      gender,
      height,
      weight,
      bloodPressure,
      symptoms,
      lifestyle,
      sessionId, // ✅ added
    } = req.body;

    if (!name || !age || !gender || !symptoms || !sessionId) {
      return res.status(400).json({
        message: "Name, Age, Gender, Symptoms, and Session ID are required.",
      });
    }

    let formattedSymptoms = Array.isArray(symptoms)
      ? symptoms
      : symptoms.split(",").map((s) => s.trim());

    const assessment = await HealthAssessment.create({
      user: req.user.id,
      sessionId, // ✅ stored
      name,
      age,
      gender,
      height,
      weight,
      bloodPressure,
      symptoms: formattedSymptoms,
      lifestyle,
    });

    res.status(201).json({
      message: "✅ Assessment created successfully",
      assessment,
    });
  } catch (error) {
    console.error("❌ Create Assessment Error:", error);
    res.status(500).json({
      message: "Failed to create assessment",
      error: error.message,
    });
  }
};

const getUserAssessments = async (req, res) => {
  try {
    const userId = req.user.id;
    const assessments = await HealthAssessment.find({ user: userId }).sort({
      createdAt: -1,
    });

    if (!assessments.length) {
      return res.status(404).json({ message: "No assessments found for this user." });
    }

    res.status(200).json(assessments);
  } catch (error) {
    console.error("Get Assessment Error:", error);
    res.status(500).json({
      message: "Failed to fetch assessments",
      error: error.message,
    });
  }
};

module.exports = { createAssessment, getUserAssessments };
