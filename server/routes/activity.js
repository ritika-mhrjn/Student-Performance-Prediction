
const express = require('express');
const router = express.Router();
const Activity = require('../models/Activity'); // <-- adjust path if needed

// GET /api/activities - Fetch latest activities
router.get('/', async (req, res) => {
  try {
    const activities = await Activity.find()
      .sort({ timestamp: -1 }) // Most recent first
      .limit(10); // Limit to 10 recent activities
    res.json(activities);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
});

module.exports = router;
