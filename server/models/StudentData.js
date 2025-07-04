const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },

  // Replace numeric with categorical values for prediction
  attendance: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  assignments: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  quizzes: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  midterm: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  final: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  projects: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  extracurricular: {
    type: String,
    enum: ['Yes', 'No'],
    default: 'No'
  },
  income: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },

  gpa: {
    type: Number,
    default: 0
  },
  role: {
    type: String,
    enum: ['admin', 'teacher', 'student'],
    default: 'student'
  }
}, {
  timestamps: true
});

// Hash password before saving
studentSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    this.password = await bcrypt.hash(this.password, 10);
    next();
  } catch (err) {
    next(err);
  }
});

// Password validation method
studentSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('Student', studentSchema);
