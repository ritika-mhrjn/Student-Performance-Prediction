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

  present: {
    type: Number,
    required: true
  },

  absent: {
    type: Number,
    required: true
  },

  assignments: {
    type: Number,
    required: true
  },
  // quizzes: {
  //   type: Number,
  //   required: true
  // },
  midterm: {
    type: Number,
    required: true
  },
  final: {
    type: Number,
    required: true
  },
  projects: {
    type: Number,
    required: true
  },
  extracurricular: {
    type: Number,
    required: true
  },
  classParticipation: {
    type: Number,
    required: true
  },

  gpa: {
    type: Number,
    default: 0
  },

  role: {
    type: String,
    enum: ['admin', 'teacher', 'student'],
    default: 'student'
  },
  prediction:{
    type: String,
    default: "N/A"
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

// 🔍 Compare hashed password
studentSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('Student', studentSchema);
