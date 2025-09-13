const User = require("../models/User");
const Student = require("../models/StudentData");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || '1234567890';

// Register a new user
exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });

    res.status(201).json({ msg: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login and return user with prediction fields
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    console.log("Login attempt for:", email); // Log email for debugging
    const user = await User.findOne({ email });
    const std = await Student.findOne({ email });
    console.log("Found user:", user);
    // console.log("Found student", std.password); // Log user object for debugging
    // if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    console.log("Comparing password for user:", user.password);
    console.log("Password", password)// Log before comparing password
    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password match:", isMatch); // Log password match result
    // if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });
    console.log("Student found:", std);
    if (user.role === 'student') {
      if (!isMatch) {
        const student = await bcrypt.compare(password, std.password);
        if (!student) {
          return res.status(400).json({ msg: "Invalid credentials" });
        }
      }
    }
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "1d",
    });

    if (user.role === 'student') {
      return res.json({
        token,
        user: {
          id: std._id,
          name: std.name,
          role: std.role,
          email: std.email,
          present: std.present,
          absent: std.absent,
          assignments: std.assignments,
          quizzes: std.quizzes,
          midterm: std.midterm,
          final: std.final,
          gpa: std.gpa,
          projects: std.projects,
          extracurricular: std.extracurricular,
          classParticipation: std.classParticipation
        }
      });
    }
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
        email: user.email
      }
    });

  } catch (err) {
    console.log("Login error:", err); // Log full error
    res.status(500).json({ error: "Login failed" });
  }
};
