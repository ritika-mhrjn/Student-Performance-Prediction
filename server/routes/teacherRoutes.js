const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const Student = require("../models/StudentData");

router.use(protect, authorizeRoles("teacher"));

router.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

router.get("/students/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ msg: "Student not found" });
  res.json(student);
});

module.exports = router;
