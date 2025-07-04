const Student = require("../models/StudentData");
const User = require("../models/User");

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
  console.log(data)
  const student = await User.create(data);
  res.status(201).json(student);
};

exports.updateStudent = async (req, res) => {
  const { id } = req.params;
  const updated = await Student.findByIdAndUpdate(id, req.body, { new: true });
  res.json(updated);
};

exports.deleteStudent = async (req, res) => {
  const { id } = req.params;
  await Student.findByIdAndDelete(id);
  res.json({ msg: "Student deleted" });
};

exports.getStats=async (req,res) => {
  try{
      const { id } = req.params;
      const getDetails=await User.findById(id)
      if(!getDetails){
        return res.status(404).json({"message":"Student NOT FOUND"})
      }
      return res.status(200).json(getDetails)
     

  }catch(errro){
    console.log(errro)
  }
  
}
