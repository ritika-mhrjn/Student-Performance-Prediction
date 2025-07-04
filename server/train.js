const fs = require('fs');
const path = require('path');
const { buildTree, saveModel, accuracy } = require('./utils/id3'); // Your existing file

// Load student data
const dataPath = path.join(__dirname, 'data.json');
const dataset = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

// Features and target label
const features = ['attendance', 'gpa', 'assignments', 'quizzes', 'midterm', 'final'];
const label = 'performance';

// Build decision tree
const tree = buildTree(dataset, features, label);

// Save the model
saveModel(tree, 'model.json');

// Evaluate and print accuracy
const acc = accuracy(tree, dataset, label);
console.log(`Model accuracy: ${(acc * 100).toFixed(2)}%`);
