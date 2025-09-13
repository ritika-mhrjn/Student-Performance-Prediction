const express = require("express");
const router = express.Router();
const Student = require("../models/StudentData");
const bcrypt = require('bcryptjs');
const User = require("../models/User");
const Activity = require("../models/Activity");

const {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  getStats
} = require("../controllers/studentController");

const { auth, authorizeRoles } = require("../middleware/authMiddleware");

router.use(auth, authorizeRoles("admin"));

router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ msg: "Student not found" });
  res.json(student);
});

router.post('/create', async (req, res) => {
  console.log('request', req.body);

  try {
    console.log('Creating student and user...');
    const newStudent = await Student.create(req.body);
    console.log(newStudent);
    console.log('New student created:', req.body);
    const newUser = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: await bcrypt.hash(req.body.password, 10), // Make sure password is hashed in your User model pre-save hook!
      role: 'student',
      student: newStudent._id 
    });
  
    await Activity.create({
      message: `Student ${newStudent.name} was added.`,
      type: 'student',
    });

    res.status(201).json(newStudent);
  } catch (error) {
    console.error('Error creating student:', error);
    res.status(500).json({ error: 'Failed to add student' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    await Activity.create({
      message: `Student ${student.name} was deleted.`,
      type: 'warning',
    });

    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete student' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });

    
    await Activity.create({
      message: `Student ${updatedStudent.name} was updated.`,
      type: 'student',
    });

    res.json(updatedStudent);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update student' });
  }
});



router.get("/", getAllStudents);
// router.post("/create", createStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);
router.get('/detail/:id', getStats)

module.exports = router;
