const Student = require("../models/StudentData");
const User = require("../models/User");
const mongoose = require('mongoose');


exports.getAllStudents = async (req, res) => {
  const { search } = req.query;
  let query = {};

  if (search) {
    query = {
      $or: [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } }
      ]
    };
  }

  const students = await Student.find().populate("studentId", "name email");
  res.json(students);
};

exports.createStudent = async (req, res) => {
  const data = req.body;
  console.log("req.body", data)
  const student = await Student.create(data);
  const studentTemp = await User.create(data);
  console.log(studentTemp)
  res.status(201).json(student);
};

exports.updateStudent = async (req, res) => {
  const { id } = req.params;
  const updated = await Student.findByIdAndUpdate(id, req.body, { new: true });
  updated && await User.findByIdAndUpdate(id, req.body, { new: true });
  res.json(updated);
};

exports.deleteStudent = async (req, res) => {
  
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { id } = req.params;

    // Find the student first
    const std = await Student.findById(id).session(session);
    if (!std) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ msg: "Student not found" });
    }

    console.log("Deleting student with email:", std.email);

    // Delete both student and user within transaction
    const studentDeletion = await Student.findByIdAndDelete(id).session(session);
    const userDeletion = await User.findOneAndDelete({ email: std.email }).session(session);

    // Log results
    console.log("Student deleted:", studentDeletion ? "Yes" : "No");
    console.log("User deleted:", userDeletion ? "Yes" : "No");

    if (!userDeletion) {
      console.log("Warning: No user found with email:", std.email);
    }

    // Commit the transaction
    await session.commitTransaction();
    session.endSession();

    res.json({
      msg: "Student deleted successfully",
      userDeleted: !!userDeletion
    });

  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error("Error deleting student:", error);
    res.status(500).json({ msg: "Error deleting student", error: error.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const { id } = req.params;
    const getDetails = await User.findById(id)
    if (!getDetails) {
      return res.status(404).json({ "message": "Student NOT FOUND" })
    }
    return res.status(200).json(getDetails)


  } catch (errro) {
    console.log(errro)
  }
}

exports.getDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const getDetails = await Student.findById(id)
    if (!getDetails) {
      return res.status(404).json({ "message": "Student NOT FOUND" })
    }
    return res.status(200).json(getDetails)


  } catch (errro) {
    console.log(errro)
  }
}
