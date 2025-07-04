const fs = require("fs");
const path = require("path");
const { loadModel, predict, accuracy } = require("../utils/randomForest");

const REQUIRED_FIELDS = [
  "attendance",
  "midterm",
  "final",
  "assignments",
  "quizzes",
  "projects",
  "extracurricular",
  "income"
];

// Convert prediction to a risk level
function getRiskLevel(performance) {
  switch (performance) {
    case "A":
    case "B":
      return "Low";
    case "C":
      return "Medium";
    case "D":
    case "F":
      return "High";
    default:
      return "Unknown";
  }
}

// Hardcoded recommendations based on performance
function getRecommendations(performance) {
  if (performance === "A") {
    return [
      "Maintain current study habits for consistent performance",
      "Explore advanced topics to challenge yourself"
    ];
  } else if (performance === "C") {
    return [
      "Consider joining study groups for collaborative learning",
      "Focus on time management to improve efficiency"
    ];
  } else {
    return [
      "Meet with your teacher for guidance",
      "Set up a daily study routine",
      "Reduce distractions during study hours"
    ];
  }
}

const predictPerformance = (req, res) => {
  try {
    const input = req.body;
    console.log("Received input:", input);

    // Validate required fields
    const missingFields = REQUIRED_FIELDS.filter(field => !input[field]);
    if (missingFields.length > 0) {
      return res.status(400).json({
        error: `Missing required fields: ${missingFields.join(", ")}`
      });
    }

    const model = loadModel();
    console.log("Model loaded successfully");

    const prediction = predict(model, input);
    const riskLevel = getRiskLevel(prediction);

    // Optionally calculate confidence using accuracy()
    const dataset = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/processed_dataset.json")));
    const confidence = accuracy(model, dataset, "performance") * 100;

    const recommendations = getRecommendations(prediction);

    res.json({
      prediction,
      risk_level: riskLevel,
      confidence: confidence.toFixed(2),
      recommendations
    });
  } catch (err) {
    console.error(" Prediction failed:", err);
    res.status(500).json({ error: "Prediction failed due to internal error." });
  }
};

module.exports = { predictPerformance };
