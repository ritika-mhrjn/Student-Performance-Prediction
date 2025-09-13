const fs = require('fs');
const path = require('path');
const { trainRandomForest, predictRandomForest, forestAccuracy } = require('./utils/randomForest');

// Load dataset from JSON file
const rawData = fs.readFileSync(path.join(__dirname, '../data/processed_dataset.json'), 'utf-8');
const data = JSON.parse(rawData);

// Shuffle and split dataset (optional, can be used for testing)
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}
const shuffled = shuffle([...data]);
const splitIndex = Math.floor(shuffled.length * 0.8);
const trainData = shuffled.slice(0, splitIndex);
const testData = shuffled.slice(splitIndex);

// Define features and label
const features = [
  "gpa",
  'present',
  'absent',
  'midterm',
  'final',
  'assignments',
  'projects',
  'extracurricular',
  'classParticipation'
];
const label = 'performance';

// 🔹 Normalization function (convert input to match dataset categories)
function normalizeInput(input) {
  return {
    gpa:
      input.gpa >= 3.5
        ? "excellent"
        : input.gpa >= 2.5
        ? "good"
        : input.gpa >= 1.5
        ? "average"
        : "poor",

    present:
      input.present >= 80
        ? "high"
        : input.present >= 50
        ? "medium"
        : "low",

    absent:
      input.absent >= 80
        ? "high"
        : input.absent >= 50
        ? "medium"
        : "low",

    midterm:
      input.midterm >= 80
        ? "high"
        : input.midterm >= 50
        ? "medium"
        : "low",

    final:
      input.final >= 80
        ? "high"
        : input.final >= 50
        ? "medium"
        : "low",

    assignments:
      input.assignments >= 80
        ? "high"
        : input.assignments >= 50
        ? "medium"
        : "low",



    projects:
      input.projects >= 80
        ? "high"
        : input.projects >= 50
        ? "medium"
        : "low",

    extracurricular: input.extracurricular ? "yes" : "no",

    classParticipation:
      input.classParticipation >= 80
        ? "high"
        : input.classParticipation >= 50
        ? "medium"
        : "low",
  };
}

// Train forest
const forest = trainRandomForest(data, features, label, 15);
const accuracy = forestAccuracy(forest, data, label);

console.log('Model trained successfully.');
console.log('Accuracy:', (accuracy * 100).toFixed(2) + '%');

// 🔹 Test prediction with normalization
const testStudentRaw = {
  gpa: 3.8,          // numeric input
  present: 65,
  absent: 5,
  midterm: 68,
  final: 87,
  assignments: 65,
  projects: 78,
  extracurricular: 1, // 1 = yes
  classParticipation: 90
};

// Normalize input to categorical form
const testStudent = normalizeInput(testStudentRaw);

fs.writeFileSync(
  path.join(__dirname, '../data/forestModel.json'),
  JSON.stringify(forest, null, 2)
);

console.log('Forest model saved!');
console.log('Accuracy:', (forestAccuracy(forest, data, label) * 100).toFixed(2) + '%');

// Predict
const prediction = predictRandomForest(forest, testStudent);
console.log('Normalized Input:', testStudent);
console.log('Predicted Performance:', prediction);
