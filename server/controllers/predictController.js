const fs = require("fs");
const path = require("path");
const { predictRandomForest, forestAccuracy } = require("../utils/randomForest");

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

    // Load the trained random forest model
    const modelPath = path.join(__dirname, "../../data/forestModel.json");
    if (!fs.existsSync(modelPath)) {
      return res.status(500).json({ error: "Random forest model not found." });
    }
    const forest = JSON.parse(fs.readFileSync(modelPath, "utf-8"));
    console.log("Forest model loaded successfully");

    // Make prediction
    const prediction = predictRandomForest(forest, input);
    const riskLevel = getRiskLevel(prediction);

    // Load dataset and compute confidence
    const dataset = JSON.parse(fs.readFileSync(path.join(__dirname, "../../data/processed_dataset.json")));
    const confidence = forestAccuracy(forest, dataset, "performance") * 100;

    const recommendations = getRecommendations(prediction);

    res.json({
      prediction,
      risk_level: riskLevel,
      confidence: confidence.toFixed(2),
      recommendations
    });
  } catch (err) {
    console.error("Prediction failed:", err);
    res.status(500).json({ error: "Prediction failed due to internal error." });
  }
};

module.exports = { predictPerformance };
