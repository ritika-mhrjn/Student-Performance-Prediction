const User = require("../models/User");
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
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "1d",
    });

    // 🛠️ Return all student fields only if role is 'student'
    if (user.role === 'student') {
      return res.json({
        token,
        user: {
          id: user._id,
          name: user.name,
          role: user.role,
          email: user.email,
          attendance: user.attendance,
          assignments: user.assignments,
          quizzes: user.quizzes,
          midterm: user.midterm,
          final: user.final,
          gpa: user.gpa,
          projects: user.projects,
          extracurricular: user.extracurricular,
          income: user.income
        }
      });
    }

    // Default for teacher/admin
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
    console.error("Login error:", err); // Log full error
    res.status(500).json({ error: "Login failed" });
  }
};
