const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  message: String,
  type: String, // e.g., 'student', 'model', 'warning'
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Activity', activitySchema);
