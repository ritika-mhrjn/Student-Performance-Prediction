import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Eye, TrendingUp, X } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import SearchBar from '../components/SearchBar';

const ViewStudents = () => {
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

    const handleViewDetails = async(student) => {
      try { 
          const res = await axios.get(`http://localhost:5000/api/students/${student._id}`);
          setSelectedStudent(res.data);
          // return res.data;
          
        } catch (err) {
          console.error('Error fetching student details:', err);  
        }
        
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
  <div className="flex min-h-screen">
    {/* Sidebar */}
    <Sidebar
      userRole= {localStorage.getItem("role")}
      activeView={activeView}
      setActiveView={setActiveView}
      isMobileOpen={isMobileOpen}
      setIsMobileOpen={setIsMobileOpen}
    />

    {/* Main Content */}
    <div className="flex-1 p-6 space-y-6 bg-gray-50">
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

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">GPA:</span>
                  <span className="font-medium">{student.gpa}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Attendance:</span>
                  <span className="font-medium">{(student.present/ (student.present + student.absent)*100).toFixed(2)}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Prediction:</span>
                  <span className={`font-medium ${student.prediction === 'A' ? 'text-green-600' :
                    (student.prediction === 'B' || student.prediction == 'C') ? 'text-blue-600' :
                      'text-red-600'
                    }`}>
                    {student.prediction || 'N/A'}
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
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedStudent && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
      <button
        className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
        onClick={() => setSelectedStudent(null)}
      >
        <X size={20} />
      </button>
      <h2 className="text-xl font-bold mb-4">{selectedStudent.name}</h2>
      <p className="mb-2"><strong>Email:</strong> {selectedStudent.email}</p>
      <p className="mb-2"><strong>GPA:</strong> {selectedStudent.gpa}</p>
      <p className="mb-2"><strong>Attendance:</strong> {(selectedStudent.present/ (selectedStudent.present + selectedStudent.absent)*100).toFixed(2)}%</p>
      <p className="mb-2"><strong>Assignments:</strong> {selectedStudent.assignments}</p>
      <p className="mb-2"><strong>Midterm:</strong> {selectedStudent.midterm}</p>
      <p className="mb-2"><strong>Final:</strong> {selectedStudent.final}</p>
      <p className="mb-2"><strong>Projects:</strong> {selectedStudent.projects}</p>
      <p className="mb-2"><strong>Extracurricular:</strong> {selectedStudent.extracurricular}</p>
      <p className="mb-2"><strong>Class Participation:</strong> {selectedStudent.classParticipation}</p>
      <p className="mb-2"><strong>Prediction:</strong> {selectedStudent.prediction || 'N/A'}</p>
    </div>
  </div>
)}
    </div>
  </div>
);

};

export default ViewStudents;

//attendence daily basis
