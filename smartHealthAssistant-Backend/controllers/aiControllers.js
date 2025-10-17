// controllers/aiControllers.js
const fetch = require("node-fetch");

const getDiagnosis = async (req, res) => {
  try {
    const { symptoms } = req.body;

    const flaskRes = await fetch("http://localhost:5001/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptoms }),
    });

    const data = await flaskRes.json();

    if (!flaskRes.ok) {
      return res.status(flaskRes.status).json(data);
    }

    res.json({
      source: "ML Model",
      matched_symptoms: data.matched_symptoms,
      top_predictions: data.top_predictions,
    });
  } catch (error) {
    console.error("Flask AI Error:", error);
    res.status(500).json({ message: "Failed to connect Flask model", error: error.message });
  }
};

module.exports = { getDiagnosis };
