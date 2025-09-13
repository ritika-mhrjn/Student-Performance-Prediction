const express = require("express");
const router = express.Router();
const { predictPerformance } = require("../controllers/predictController");
const { loadModel, predict } = require('../utils/id3');

router.post("/predict", predictPerformance);
router.post('/', (req, res) => {
  try {
    const input = req.body; // { attendance: 'high', homework: 'Yes', ... }
    const tree = loadModel();
    const prediction = predict(tree, input);
    res.json({ prediction });
  } catch (error) {
    console.error('Prediction error:', error);
    res.status(500).json({ error: 'Prediction failed' });
  }
});

module.exports = router;
