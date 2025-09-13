import { useEffect, useState } from 'react';
import axios from 'axios';
import { Pencil, Trash2 } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import SearchBar from '../components/SearchBar';
import { useNavigate } from 'react-router-dom';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeView, setActiveView] = useState('students');
  const [isMobileOpen, setIsMobileOpen] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [risk_levels, setRiskLevels] = useState({});
  const navigate = useNavigate();

  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    password: '',
    gpa: '',
    present: '',
    absent: '',
    assignments: '',
    midterm: '',
    final: '',
    classParticipation: '',
    projects: '',
    extracurricular: '',
  });

  useEffect(() => {
    axios.get('http://localhost:5000/api/students')
      .then(res => setStudents(res.data))
      .catch(err => console.error('Error fetching students:', err));
  }, []);

  useEffect(() => {
    const prediction = async () => {
      const riskLevels = {};
      for (const student of students) {
        const input = {
          id: student._id,
          gpa: student.gpa,
          present: student.present,
          absent: student.absent,
          assignments: student.assignments,
          midterm: student.midterm,
          final: student.final,
          projects: student.projects,
          extracurricular: student.extracurricular,
          classParticipation: student.classParticipation,
        };
        try {
          const response = await fetch("http://localhost:5000/api/predict/predict", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(input),
          });

          const data = await response.json();
          // Assume the API returns { riskLevel: "Low" } or similar
          riskLevels[student._id] = data.risk_level || "Unknown";
        } catch (error) {
          riskLevels[student._id] = "Unknown";
          console.error("Prediction failed for", student.name, ":", error);
        }
      }
      setRiskLevels(riskLevels);
    };
    if (students.length > 0) prediction();
  }, [students]);

  const filteredStudents = students.filter(student =>
    student.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteStudent = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`);
      setStudents(students.filter(s => s._id !== id));
    } catch (err) {
      console.error('Error deleting student:', err);
    }
  };
  const handleEditClick = (student) => {
    setNewStudent({
      name: student.name,
      email: student.email,
      password: '', // Leave empty or allow secure update
      gpa: student.gpa,
      present: student.present,
      absent: student.absent,
      assignments: student.assignments,
      midterm: student.midterm,
      final: student.final,
      projects: student.projects,
      classParticipation: student.classParticipation,
      extracurricular: student.extracurricular,
    });
    setIsFormOpen(true);
    setIsEditMode(true);
    setEditingStudentId(student._id);
  };

  return (
    <div className="flex">
      <Sidebar
        userRole="admin"
        activeView={activeView}
        setActiveView={setActiveView}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <div className="flex-1 bg-gray-50 min-h-screen p-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Manage Students</h1>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => setIsFormOpen(true)}
          >
            + Add Student
          </button>
        </div>

        <div className="mb-4">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 text-gray-600 text-sm">
              <tr>
                <th className="text-left px-6 py-3">Student</th>
                <th className="text-left px-6 py-3">GPA</th>
                <th className="text-left px-6 py-3">Present</th>
                <th className="text-left px-6 py-3">Absent</th>
                <th className="text-left px-6 py-3">Risk Level</th>
                <th className="text-left px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="text-gray-800 text-sm divide-y divide-gray-100">
              {filteredStudents.map(student => (
                <tr key={student._id}>
                  <td className="px-6 py-4">
                    <div className="font-semibold">{student.name}</div>
                    <div className="text-gray-500 text-sm">{student.email}</div>
                  </td>
                  <td className="px-6 py-4">{student.gpa}</td>
                  <td className="px-6 py-4">{student.present}</td>
                  <td className="px-6 py-4">{student.absent}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${risk_levels[student._id] === 'Low' ? 'bg-green-100 text-green-800' :
                      (risk_levels[student._id]) === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                      {risk_levels[student._id]}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleEditClick(student)}
                        className="text-blue-600 hover:text-blue-800">
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteStudent(student._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center text-gray-500 py-4">No students found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {isFormOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Add Student</h2>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6"
                onSubmit={async (e) => {
                  e.preventDefault();
                  try {
                    if (isEditMode) {
                      const response = await axios.put(
                        `http://localhost:5000/api/students/${editingStudentId}`,
                        newStudent
                      );
                      setStudents(students.map(s => s._id === editingStudentId ? response.data : s));
                      console.log("response", response.data);
                      setIsFormOpen(false);

                    } else {
                      const response = await axios.post('http://localhost:5000/api/students/create', newStudent);
                      console.log("response", response.data);
                      setStudents([...students, response.data]);
                      console.log(response)
                      setIsFormOpen(false);
                      setNewStudent({
                        name: '',
                        email: '',
                        password: '',
                        gpa: '',
                        attendance: '',
                        assignments: '',
                        midterm: '',
                        final: '',
                        projects: '',
                        classParticipation: '',
                        extracurricular: '',
                      });
                    }
                  } catch (err) {
                    console.error('Error adding student:', err);
                  }
                }}
              >
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text"
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    value={newStudent.email}
                    onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2"
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Password</label>
                  <input
                    type="password"
                    value={newStudent.password}
                    onChange={(e) => setNewStudent({ ...newStudent, password: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2"
                    required
                  />
                </div>

                {/* GPA */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">GPA</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newStudent.gpa}
                    onChange={(e) => setNewStudent({ ...newStudent, gpa: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2"
                  />
                </div>

                {/* Attendance */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Present Days</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={newStudent.present}
                    onChange={(e) => setNewStudent({ ...newStudent, present: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Absent Days</label>
                  <input type='number' min="0" max="100"
                    value={newStudent.absent} onChange={(e) => setNewStudent({ ...newStudent, absent: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2"
                  />
                </div>

                {/* Assignments */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Assignments</label>
                  <input
                    type="number"
                    value={newStudent.assignments}
                    onChange={(e) => setNewStudent({ ...newStudent, assignments: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2"
                  />
                </div>

                {/* Midterm */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Midterm</label>
                  <input
                    type="number"
                    value={newStudent.midterm}
                    onChange={(e) => setNewStudent({ ...newStudent, midterm: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2"
                  />
                </div>

                {/* Final */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Final</label>
                  <input
                    type="number"
                    value={newStudent.final}
                    onChange={(e) => setNewStudent({ ...newStudent, final: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2"
                  />
                </div>

                {/* Projects */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Projects</label>
                  <input
                    type="number"
                    value={newStudent.projects}
                    onChange={(e) => setNewStudent({ ...newStudent, projects: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2"
                  />
                </div>

                {/* classParticipation */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Class Participation</label>
                  <input
                    type="number"
                    value={newStudent.classParticipation}
                    onChange={(e) => setNewStudent({ ...newStudent, classParticipation: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2"
                  />
                </div>

                {/* Extracurricular */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Extracurricular</label>
                  <input
                    type="number"
                    value={newStudent.extracurricular}
                    onChange={(e) => setNewStudent({ ...newStudent, extracurricular: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    {isEditMode ? 'Update Student' : 'Add Student'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageStudents;