const { buildTree, predict } = require('./id3');

function bootstrapSample(data, sampleSize) {
  const sample = [];
  for (let i = 0; i < sampleSize; i++) {
    const randIndex = Math.floor(Math.random() * data.length);
    sample.push(data[randIndex]);
  }
  return sample;
}

function getRandomFeatures(features, maxFeatures) {
  const shuffled = [...features].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, maxFeatures);
}

function trainRandomForest(data, features, label, nTrees = 10, maxFeatures = null) {
  const forest = [];
  const sampleSize = data.length;
  const featureCount = maxFeatures || Math.floor(Math.sqrt(features.length));

  for (let i = 0; i < nTrees; i++) {
    const sample = bootstrapSample(data, sampleSize);
    const selectedFeatures = getRandomFeatures(features, featureCount);
    const tree = buildTree(sample, selectedFeatures, label);
    forest.push({ tree, selectedFeatures });
  }

  return forest;
}

function predictRandomForest(forest, input) {
  const votes = {};
  forest.forEach(({ tree }) => {
    const result = predict(tree, input);
    votes[result] = (votes[result] || 0) + 1;
  });

  return Object.entries(votes).reduce((a, b) => (a[1] > b[1] ? a : b))[0];
}

function forestAccuracy(forest, data, label) {
  let correct = 0;
  data.forEach(sample => {
    const prediction = predictRandomForest(forest, sample);
    if (prediction === sample[label]) correct++;
  });
  return correct / data.length;
}

module.exports = {
  trainRandomForest,
  predictRandomForest,
  forestAccuracy
};
