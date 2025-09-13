

function entropy(data, label) {
  const total = data.length; //total numver of sample
  const counts = {};//each class kati choti occur vako xa, teslai count garxa

  //count frequency of each label  
  data.forEach(row => {
    const labelVal = row[label];
    counts[labelVal] = (counts[labelVal] || 0) + 1;
  });

  return Object.values(counts).reduce((sum, count) => {
    const p = count / total;
    return sum - p * Math.log2(p);//entropy calculation
  }, 0);
}


function infoGain(data, attr, label) {
  const total = data.length;
  const groups = {};

  data.forEach(row => {
    const val = row[attr];
    groups[val] = groups[val] || [];
    groups[val].push(row);
  });

  const weightedEntropy = Object.values(groups).reduce((sum, group) => {
    return sum + (group.length / total) * entropy(group, label);
  }, 0);

  return entropy(data, label) - weightedEntropy;
}
//better decision lina sakena vane use hunxa
function majorityClass(data, label) {
  const count = {};
  data.forEach(row => {
    count[row[label]] = (count[row[label]] || 0) + 1;
  });

  return Object.entries(count).reduce((a, b) => (a[1] > b[1] ? a : b))[0];
}

function buildTree(data, features, label) {
  const uniqueLabels = [...new Set(data.map(row => row[label]))];
  if (uniqueLabels.length === 1) return uniqueLabels[0];
  if (features.length === 0) return majorityClass(data, label);

  // Find best feature
  let best = features[0];
  let maxGain = infoGain(data, best, label);

  for (let i = 1; i < features.length; i++) {
    const gain = infoGain(data, features[i], label);
    if (gain > maxGain) {
      maxGain = gain;
      best = features[i];
    }
  }

  const tree = { [best]: {} };
  const values = [...new Set(data.map(row => row[best]))];

  values.forEach(val => {
    const subset = data.filter(row => row[best] === val);
    const newFeatures = features.filter(f => f !== best);
    tree[best][val] = buildTree(subset, newFeatures, label);
  });
  return tree;
}

function predict(tree, input) {
  if (!tree || typeof tree !== "object") return tree;

  const attr = Object.keys(tree)[0];
  const branches = tree[attr];
  const value = input[attr];

  if (!value || !branches[value]) {
    // Fallback: choose majority class among available branches
    const outcomes = Object.values(branches);
    const classCounts = {};

    outcomes.forEach(subtree => {
      const result = typeof subtree === "string" ? subtree : predict(subtree, input);
      if (result) classCounts[result] = (classCounts[result] || 0) + 1;
    });

    // Return class with highest vote
    const majority = Object.entries(classCounts).reduce((a, b) => (a[1] > b[1] ? a : b), [null])[0];
    return majority || "Unknown";
  }

  return predict(branches[value], input);
}


const fs = require('fs');
const path = require('path');
const { trainRandomForest, predictRandomForest } = require('./randomForest');

const MODEL_PATH = path.join(__dirname, '../data/forestModel.json');
const DATASET_PATH = path.join(__dirname, '../data/processed_dataset.json');

// Save model to JSON file
function saveModel(tree, filename = 'model.json') {
  const filepath = path.join(__dirname, filename);
  fs.writeFileSync(filepath, JSON.stringify(tree, null, 2), 'utf-8');
  console.log(`Model saved to ${filepath}`);
}

// Load model from JSON file
function loadModel() {
  try {
    if (fs.existsSync(MODEL_PATH)) {
      console.log('Loading existing model from:', MODEL_PATH);
      return JSON.parse(fs.readFileSync(MODEL_PATH, 'utf-8'));
    } else {
      console.log('Model not found, training new model...');
      if (!fs.existsSync(DATASET_PATH)) {
        throw new Error('Dataset not found at: ' + DATASET_PATH);
      }
      const dataset = JSON.parse(fs.readFileSync(DATASET_PATH, 'utf-8'));
      const forest = trainRandomForest(dataset, 'performance');
      fs.writeFileSync(MODEL_PATH, JSON.stringify(forest, null, 2));
      console.log('New model trained and saved at:', MODEL_PATH);
      return forest;
    }
  } catch (err) {
    console.error('Error in loadModel():', err);
    throw err;
  }
  // const filepath = path.join(__dirname, filename);
  // return JSON.parse(fs.readFileSync(filepath, 'utf-8'));
}

// Evaluate accuracy
function accuracy(tree, data, label) {
  let correct = 0;
  data.forEach(sample => {
    const prediction = predict(tree, sample);
    if (prediction === sample[label]) {
      correct++;
    }
  });
  return correct / data.length;
}

module.exports = {
  buildTree,
  predict,
  saveModel,
  loadModel,
  accuracy
};


