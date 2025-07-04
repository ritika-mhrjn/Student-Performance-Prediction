import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Eye, TrendingUp, X } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import SearchBar from '../components/SearchBar';


const TeacherStudents = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  const [activeView, setActiveView] = useState("overview");
  const [isMobileOpen, setIsMobileOpen] = useState(true);


  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/students');
        setStudents(res.data);
      } catch (err) {
        console.error('Error fetching students:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const filteredStudents = students.filter(student =>
  (student.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
   student.email?.toLowerCase().includes(searchTerm.toLowerCase()))
);

  const handleViewDetails = (student) => {
    setSelectedStudent(student);
  };

  const handlePredict = async (studentId) => {
    try {
      const res = await axios.post(`http://localhost:5000/api/predict/${studentId}`);
      const updated = res.data;
      setStudents(prev => prev.map(s => s._id === updated._id ? updated : s));
      alert(`Prediction updated: ${updated.predicted_performance}`);
    } catch (err) {
      console.error('Prediction error:', err);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Student Overview</h1>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {loading ? (
        <p className="text-center text-gray-500">Loading students...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map(student => (
            <div key={student._id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="text-blue-600" size={24} />
                </div>
                <div className="ml-4">
                  <h3 className="font-semibold text-gray-800">{student.name}</h3>
                  <p className="text-sm text-gray-600">{student.email}</p>
                </div>
              </div>
              <div className="flex">
  {/* Sidebar */}
  <Sidebar
    userRole="teacher"
    activeView={activeView}
    setActiveView={setActiveView}
    isMobileOpen={isMobileOpen}
    setIsMobileOpen={setIsMobileOpen}
  />

  {/* Main Content Area */}
  <div className="flex-1 p-6 space-y-6">
    {activeView === "overview" && (
      <>
        {/* Your original teacher dashboard content here */}
        <h1 className="text-2xl font-bold text-gray-800">Student Overview</h1>
        {/* ...rest of your dashboard code like search bar, student cards, modals */}
      </>
    )}

    {activeView === "analytics" && (
      <div>
        <h1 className="text-2xl font-bold">Analytics Section</h1>
        {/* Add future charts or summaries here */}
      </div>
    )}
  </div>
</div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">GPA:</span>
                  <span className="font-medium">{student.gpa}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Attendance:</span>
                  <span className="font-medium">{student.attendance}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Prediction:</span>
                  <span className={`font-medium ${
                    student.predicted_performance === 'Excellent' ? 'text-green-600' :
                    student.predicted_performance === 'Good' ? 'text-blue-600' :
                    'text-yellow-600'
                  }`}>
                    {student.predicted_performance || 'N/A'}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleViewDetails(student)}
                  className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                >
                  <Eye size={16} className="mr-1" />
                  View
                </button>
                <button
                  onClick={() => handlePredict(student._id)}
                  className="flex-1 flex items-center justify-center px-3 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                >
                  <TrendingUp size={16} className="mr-1" />
                  Predict
                </button>
              </div>
            </div>
          ))}
        </div>
        
      )}

      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Student Details</h2>
              <button
                onClick={() => setSelectedStudent(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <p className="text-lg">{selectedStudent.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <p className="text-gray-600">{selectedStudent.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">GPA</label>
                  <p className="text-lg font-semibold">{selectedStudent.gpa}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Attendance</label>
                  <p className="text-lg">{selectedStudent.attendance}%</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Assignments</label>
                  <p className="text-lg">{selectedStudent.assignments}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Quizzes</label>
                  <p className="text-lg">{selectedStudent.quizzes}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Midterm</label>
                  <p className="text-lg">{selectedStudent.midterm}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Final</label>
                  <p className="text-lg">{selectedStudent.final}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold mb-2">Performance Prediction</h3>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Predicted:</span>
                <span className={`font-semibold ${
                  selectedStudent.predicted_performance === 'Excellent' ? 'text-green-600' :
                  selectedStudent.predicted_performance === 'Good' ? 'text-blue-600' :
                  'text-yellow-600'
                }`}>
                  {selectedStudent.predicted_performance || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-gray-600">Risk Level:</span>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  selectedStudent.risk_level === 'Low' ? 'bg-green-100 text-green-800' :
                  selectedStudent.risk_level === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {selectedStudent.risk_level || 'Unknown'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherStudents;
