const express = require("express");
const router = express.Router();
const Student = require("../models/StudentData");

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



router.get("/", getAllStudents);
router.post("/create", createStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);
router.get('/detail/:id',getStats)

module.exports = router;
