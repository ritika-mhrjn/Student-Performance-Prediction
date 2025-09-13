const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      unique: true,
      required: true,
      lowercase: true
    },
    password: {
      type: String,
      required: true
    },
    present: {
      type: Number,
      required: false
    },

    absent: {
      type: Number,
      required: false
    },

    assignments: {
      type: Number,
      required: false
    },
    // quizzes: {
    //   type: Number,
    //   required: false
    // },
    midterm: {
      type: Number,
      required: false
    },
    final: {
      type: Number,
      required: false
    },
    projects: {
      type: Number,
      required: false
    },
    extracurricular: {
      type: Number,
      required: false
    },
    classParticipation: {
      type: Number,
      required: false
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
  },
  { timestamps: true }
);

// Pre-save hook to hash password
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    this.password = await bcrypt.hash(this.password, 10);
    next();
  } catch (err) {
    next(err);
  }
});

// Instance method for password validation
UserSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", UserSchema);
