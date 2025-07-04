const fs = require('fs');
const path = require('path');
const { trainRandomForest, predictRandomForest, forestAccuracy } = require('./utils/randomForest');

// Load dataset from JSON file
const rawData = fs.readFileSync(path.join(__dirname, '../data/processed_dataset.json'), 'utf-8');
const data = JSON.parse(rawData);

// Define features and label
const features = [
  'attendance',
  'midterm',
  'final',
  'assignments',
  'quizzes',
  'projects',
  'extracurricular',
  'income'
];
const label = 'performance';

// Train forest
const forest = trainRandomForest(data, features, label, 15);
const accuracy = forestAccuracy(forest, data, label);

console.log('Model trained successfully.');
console.log('Accuracy:', (accuracy * 100).toFixed(2) + '%');

// Predict a new student
const testStudent = {
  attendance: 'high',
  midterm: 'high',
  final: 'high',
  assignments: 'average',
  quizzes: 'low',
  projects: 'high',
  extracurricular: 'Yes',
  income: 'Medium'
};

fs.writeFileSync(path.join(__dirname, '../data/forestModel.json'), JSON.stringify(forest, null, 2));

console.log('Forest model saved!');
console.log('Accuracy:', (forestAccuracy(forest, data, label) * 100).toFixed(2) + '%');

const prediction = predictRandomForest(forest, testStudent);
console.log('Predicted Performance:', prediction);
