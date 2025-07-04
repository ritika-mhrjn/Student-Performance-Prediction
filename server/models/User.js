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
    role: {
      type: String,
      enum: ["admin", "teacher", "student"],
      default: "student"
    },

    // Optional fields based on role (you can remove or customize)
    gpa: {
      type: Number,
      default: 0
    },
    attendance: {
      type: Number,
      default: 0
    },
    assignments: {
      type: Number,
      default: 0
    },
    quizzes: {
      type: Number,
      default: 0
    },
    midterm: {
      type: Number,
      default: 0
    },
    final: {
      type: Number,
      default: 0
    },
    projects: {
      type: Number,
      default: 0
    },
    income :{
      type: Number,
      default: 0
    },
    extracurricular: {
      type: Number,
      default: 0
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
