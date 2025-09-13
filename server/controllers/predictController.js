const fs = require("fs");
const path = require("path");
const { predictRandomForest, forestAccuracy } = require("../utils/randomForest");
const Student = require("../models/StudentData");
const REQUIRED_FIELDS = [
  "id",
  "gpa",
  "present",
  "absent",
  "midterm",
  "final",
  "assignments",
  "projects",
  "extracurricular",
  "classParticipation"
];

// Convert numeric input into dataset categories
function normalizeInput(input) {
  return {
    gpa:
      input.gpa >= 3.5 ? "Excellent" :
      input.gpa >= 2.5 ? "Good" :
      input.gpa >= 1.5 ? "Average" : "Poor",

    present: input.present >= 80 ? "high" : input.present >= 50 ? "medium" : "low",
    absent: input.absent >= 80 ? "high" : input.absent >= 50 ? "medium" : "low",
    midterm: input.midterm >= 80 ? "high" : input.midterm >= 50 ? "medium" : "low",
    final: input.final >= 80 ? "high" : input.final >= 50 ? "medium" : "low",
    assignments: input.assignments >= 80 ? "high" : input.assignments >= 50 ? "medium" : "low",
    projects: input.projects >= 80 ? "high" : input.projects >= 50 ? "medium" : "low",
    extracurricular: input.extracurricular ? "yes" : "no",
    classParticipation: input.classParticipation >= 80 ? "high" : input.classParticipation >= 50 ? "medium" : "low",
  };
}

function getRiskLevel(performance) {
  switch (performance) {
    case "A":
    case "B":
      return "Low";
    case "C":
      return "Medium";
    case "D":
      return "High";
    default:
      return "Unknown";
  }
}

function getRecommendations(performance) {
  switch (performance) {
    case "A":
      return [
        "Maintain current study habits for consistent performance",
        "Explore advanced topics to challenge yourself"
      ];
    case "B":
      return [
        "Keep up the good work and aim for consistent improvement",
        "Focus on weak areas to reach top performance"
      ];
    case "C":
      return [
        "Consider joining study groups for collaborative learning",
        "Focus on time management to improve efficiency"
      ];
    case "D":
      return [
        "Meet with your teacher for guidance",
        "Set up a daily study routine",
        "Reduce distractions during study hours"
      ];
    default:
      return [];
  }
}

const predictPerformance = async(req, res) => {
  try {
    const input = req.body;

    // Validate required fields
    const missingFields = REQUIRED_FIELDS.filter(field => input[field] === undefined);
    if (missingFields.length > 0) {
      return res.status(400).json({
        error: `Missing required fields: ${missingFields.join(", ")}`
      });
    }

    // Normalize numeric input to match dataset categories
    const normalizedInput = normalizeInput(input);

    // Load trained Random Forest
    const modelPath = path.join(__dirname, "../../data/forestModel.json");
    if (!fs.existsSync(modelPath)) {
      return res.status(500).json({ error: "Random forest model not found." });
    }
    const forest = JSON.parse(fs.readFileSync(modelPath, "utf-8"));

    // Make prediction
    const prediction = predictRandomForest(forest, normalizedInput);
    const riskLevel = getRiskLevel(prediction);

    // Load dataset to compute confidence
    const dataset = JSON.parse(fs.readFileSync(path.join(__dirname, "../../data/processed_dataset.json")));
    const confidence = forestAccuracy(forest, dataset, "performance") * 100;

    const recommendations = getRecommendations(prediction);

    const updatedStudent = await Student.findByIdAndUpdate(
      input.id,
      { prediction, riskLevel, confidence, recommendations },
      { new: true }
    );

    if (!updatedStudent) return res.status(404).json({ error: "ERROR !!!" });
    console.log("Updated student with prediction:", updatedStudent);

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
