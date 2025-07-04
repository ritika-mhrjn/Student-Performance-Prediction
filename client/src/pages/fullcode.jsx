import React, { useState, useEffect } from 'react';
import { Search, User, Users, BookOpen, TrendingUp, Edit, Trash2, Eye, Plus, LogOut, Menu, X } from 'lucide-react';
import '../index.css'
// Mock data for demonstration
const mockStudents = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    grade: "A",
    gpa: 3.8,
    attendance: 95,
    assignments: 18,
    quizzes: 12,
    midterm: 85,
    final: 88,
    predicted_performance: "Excellent",
    risk_level: "Low"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    grade: "B",
    gpa: 3.2,
    attendance: 78,
    assignments: 15,
    quizzes: 10,
    midterm: 75,
    final: 82,
    predicted_performance: "Good",
    risk_level: "Medium"
  },
  {
    id: 3,
    name: "Mike Davis",
    email: "mike@example.com",
    grade: "C",
    gpa: 2.5,
    attendance: 65,
    assignments: 12,
    quizzes: 8,
    midterm: 68,
    final: 70,
    predicted_performance: "Average",
    risk_level: "High"
  }
];

const mockUser = {
  id: 1,
  name: "John Smith",
  email: "john@example.com",
  role: "student"
};

// Login Component
const LoginForm = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ email: '', password: '', role: 'student' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(credentials.role);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 w-96 shadow-2xl border border-white/20">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Student Performance</h1>
          <p className="text-white/70">Prediction System</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={credentials.email}
              onChange={(e) => setCredentials({...credentials, email: e.target.value})}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your password"
              required
            />
          </div>
          
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Role</label>
            <select
              value={credentials.role}
              onChange={(e) => setCredentials({...credentials, role: e.target.value})}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="student" className="bg-gray-800">Student</option>
              <option value="teacher" className="bg-gray-800">Teacher</option>
              <option value="admin" className="bg-gray-800">Admin</option>
            </select>
          </div>
          
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition duration-300 transform hover:scale-105"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

// Sidebar Component
const Sidebar = ({ userRole, activeView, setActiveView, onLogout, isMobileOpen, setIsMobileOpen }) => {
  const getMenuItems = () => {
    switch(userRole) {
      case 'admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: BookOpen },
          { id: 'students', label: 'Manage Students', icon: Users },
          { id: 'analytics', label: 'Analytics', icon: TrendingUp }
        ];
      case 'teacher':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: BookOpen },
          { id: 'students', label: 'View Students', icon: Users },
          { id: 'predictions', label: 'Predictions', icon: TrendingUp }
        ];
      case 'student':
        return [
          { id: 'profile', label: 'My Profile', icon: User },
          { id: 'prediction', label: 'My Prediction', icon: TrendingUp }
        ];
    }
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out z-50 lg:translate-x-0 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">SP Dashboard</h2>
            <button 
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
          <p className="text-sm text-gray-400 capitalize">{userRole} Panel</p>
        </div>
        
        <nav className="mt-6">
          {getMenuItems().map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setIsMobileOpen(false);
                }}
                className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-800 transition-colors ${
                  activeView === item.id ? 'bg-blue-600 border-r-4 border-blue-400' : ''
                }`}
              >
                <Icon size={20} className="mr-3" />
                {item.label}
              </button>
            );
          })}
        </nav>
        
        <div className="absolute bottom-6 left-6 right-6">
          <button
            onClick={onLogout}
            className="w-full flex items-center px-4 py-3 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <LogOut size={20} className="mr-3" />
            Logout
          </button>
        </div>
      </div>
    </>
  );
};

// Search Component
const SearchBar = ({ searchTerm, setSearchTerm, placeholder = "Search students..." }) => (
  <div className="relative">
    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
    <input
      type="text"
      placeholder={placeholder}
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
);

// Student Model for Add/Edit
const StudentModal = ({ student, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    gpa: '',
    attendance: '',
    assignments: '',
    quizzes: '',
    midterm: '',
    final: ''
  });

  useEffect(() => {
    if (student) {
      setFormData(student);
    } else {
      setFormData({
        name: '',
        email: '',
        gpa: '',
        attendance: '',
        assignments: '',
        quizzes: '',
        midterm: '',
        final: ''
      });
    }
  }, [student, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">{student ? 'Edit Student' : 'Add Student'}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">GPA</label>
              <input
                type="number"
                step="0.01"
                value={formData.gpa}
                onChange={(e) => setFormData({...formData, gpa: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Attendance (%)</label>
              <input
                type="number"
                value={formData.attendance}
                onChange={(e) => setFormData({...formData, attendance: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Assignments</label>
              <input
                type="number"
                value={formData.assignments}
                onChange={(e) => setFormData({...formData, assignments: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Quizzes</label>
              <input
                type="number"
                value={formData.quizzes}
                onChange={(e) => setFormData({...formData, quizzes: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Midterm</label>
              <input
                type="number"
                value={formData.midterm}
                onChange={(e) => setFormData({...formData, midterm: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Final</label>
              <input
                type="number"
                value={formData.final}
                onChange={(e) => setFormData({...formData, final: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          
          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {student ? 'Update' : 'Add'} Student
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Admin Dashboard Components
const AdminDashboard = () => {
  const totalStudents = mockStudents.length;
  const avgGPA = (mockStudents.reduce((sum, s) => sum + s.gpa, 0) / totalStudents).toFixed(2);
  const avgAttendance = Math.round(mockStudents.reduce((sum, s) => sum + s.attendance, 0) / totalStudents);
  const atRiskStudents = mockStudents.filter(s => s.risk_level === 'High').length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
          <div className="flex items-center">
            <Users className="text-blue-500 mr-3" size={24} />
            <div>
              <p className="text-sm text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-blue-600">{totalStudents}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
          <div className="flex items-center">
            <TrendingUp className="text-green-500 mr-3" size={24} />
            <div>
              <p className="text-sm text-gray-600">Average GPA</p>
              <p className="text-2xl font-bold text-green-600">{avgGPA}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
          <div className="flex items-center">
            <BookOpen className="text-yellow-500 mr-3" size={24} />
            <div>
              <p className="text-sm text-gray-600">Avg Attendance</p>
              <p className="text-2xl font-bold text-yellow-600">{avgAttendance}%</p>
            </div>
          </div>
        </div>
        
        <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
          <div className="flex items-center">
            <User className="text-red-500 mr-3" size={24} />
            <div>
              <p className="text-sm text-gray-600">At Risk Students</p>
              <p className="text-2xl font-bold text-red-600">{atRiskStudents}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-gray-50 rounded">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
            <span className="text-sm">New student John Smith added to the system</span>
          </div>
          <div className="flex items-center p-3 bg-gray-50 rounded">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
            <span className="text-sm">Performance prediction model updated</span>
          </div>
          <div className="flex items-center p-3 bg-gray-50 rounded">
            <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
            <span className="text-sm">3 students marked as at-risk</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminStudents = () => {
  const [students, setStudents] = useState(mockStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddStudent = () => {
    setEditingStudent(null);
    setModalOpen(true);
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setModalOpen(true);
  };

  const handleDeleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const handleSaveStudent = (studentData) => {
    if (editingStudent) {
      setStudents(students.map(s => s.id === editingStudent.id ? { ...studentData, id: editingStudent.id } : s));
    } else {
      setStudents([...students, { ...studentData, id: Date.now() }]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Manage Students</h1>
        <button
          onClick={handleAddStudent}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} className="mr-2" />
          Add Student
        </button>
      </div>
      
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">GPA</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attendance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredStudents.map(student => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-500">{student.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.gpa}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.attendance}%</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      student.risk_level === 'Low' ? 'bg-green-100 text-green-800' :
                      student.risk_level === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {student.risk_level}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleEditStudent(student)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteStudent(student.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <StudentModal
        student={editingStudent}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveStudent}
      />
    </div>
  );
};

// Teacher Dashboard Components
const TeacherStudents = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const filteredStudents = mockStudents.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewDetails = (student) => {
    setSelectedStudent(student);
  };

  const handlePredict = (studentId) => {
    // Simulate prediction API call
    alert(`Prediction requested for student ID: ${studentId}`);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Student Overview</h1>
      
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.map(student => (
          <div key={student.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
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
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">GPA:</span>
                <span className="text-sm font-medium">{student.gpa}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Attendance:</span>
                <span className="text-sm font-medium">{student.attendance}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Prediction:</span>
                <span className={`text-sm font-medium ${
                  student.predicted_performance === 'Excellent' ? 'text-green-600' :
                  student.predicted_performance === 'Good' ? 'text-blue-600' :
                  'text-yellow-600'
                }`}>
                  {student.predicted_performance}
                </span>
              </div>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => handleViewDetails(student)}
                className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
              >
                <Eye size={16} className="mr-1" />
                View
              </button>
              <button
                onClick={() => handlePredict(student.id)}
                className="flex-1 flex items-center justify-center px-3 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
              >
                <TrendingUp size={16} className="mr-1" />
                Predict
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Student Details Modal */}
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
                  <label className="block text-sm font-medium text-gray-700">Assignments Completed</label>
                  <p className="text-lg">{selectedStudent.assignments}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Quizzes Taken</label>
                  <p className="text-lg">{selectedStudent.quizzes}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Midterm Score</label>
                  <p className="text-lg">{selectedStudent.midterm}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Final Score</label>
                  <p className="text-lg">{selectedStudent.final}</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold mb-2">Performance Prediction</h3>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Predicted Performance:</span>
                <span className={`font-semibold ${
                  selectedStudent.predicted_performance === 'Excellent' ? 'text-green-600' :
                  selectedStudent.predicted_performance === 'Good' ? 'text-blue-600' :
                  'text-yellow-600'
                }`}>
                  {selectedStudent.predicted_performance}
                </span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-gray-600">Risk Level:</span>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  selectedStudent.risk_level === 'Low' ? 'bg-green-100 text-green-800' :
                  selectedStudent.risk_level === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {selectedStudent.risk_level}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Student Dashboard Components
const StudentProfile = () => {
  const student = mockStudents[0]; // Simulate current logged-in student
  
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
      
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-6">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="text-blue-600" size={32} />
          </div>
          <div className="ml-6">
            <h2 className="text-2xl font-bold text-gray-800">{student.name}</h2>
            <p className="text-gray-600">{student.email}</p>
            <p className="text-sm text-gray-500">Student ID: {student.id}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">Academic Performance</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Current GPA:</span>
                <span className="font-medium">{student.gpa}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Grade:</span>
                <span className="font-medium">{student.grade}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-2">Attendance</h3>
            <div className="text-2xl font-bold text-green-600">{student.attendance}%</div>
            <p className="text-sm text-gray-600">Overall attendance rate</p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-800 mb-2">Assignments</h3>
            <div className="text-2xl font-bold text-purple-600">{student.assignments}</div>
            <p className="text-sm text-gray-600">Completed assignments</p>
          </div>
          
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h3 className="font-semibold text-yellow-800 mb-2">Quizzes</h3>
            <div className="text-2xl font-bold text-yellow-600">{student.quizzes}</div>
            <p className="text-sm text-gray-600">Quizzes taken</p>
          </div>
          
          <div className="bg-red-50 p-4 rounded-lg">
            <h3 className="font-semibold text-red-800 mb-2">Midterm</h3>
            <div className="text-2xl font-bold text-red-600">{student.midterm}</div>
            <p className="text-sm text-gray-600">Midterm score</p>
          </div>
          
          <div className="bg-indigo-50 p-4 rounded-lg">
            <h3 className="font-semibold text-indigo-800 mb-2">Final</h3>
            <div className="text-2xl font-bold text-indigo-600">{student.final}</div>
            <p className="text-sm text-gray-600">Final exam score</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const StudentPrediction = () => {
  const [predicting, setPredicting] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const student = mockStudents[0];

  const handlePredict = async () => {
    setPredicting(true);
    // Simulate API call
    setTimeout(() => {
      setPrediction({
        performance: student.predicted_performance,
        risk_level: student.risk_level,
        confidence: 85,
        recommendations: [
          "Maintain current study habits for consistent performance",
          "Consider joining study groups for collaborative learning",
          "Focus on time management to improve efficiency"
        ]
      });
      setPredicting(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Performance Prediction</h1>
      
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold mb-4">Predict Your Academic Performance</h2>
          <p className="text-gray-600 mb-6">
            Our AI model analyzes your academic data to predict your future performance and provide personalized recommendations.
          </p>
          
          <button
            onClick={handlePredict}
            disabled={predicting}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors flex items-center mx-auto"
          >
            {predicting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Analyzing...
              </>
            ) : (
              <>
                <TrendingUp size={20} className="mr-2" />
                Run Prediction
              </>
            )}
          </button>
        </div>
        
        {prediction && (
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Prediction Results</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800">Predicted Performance</h4>
                <div className={`text-2xl font-bold mt-2 ${
                  prediction.performance === 'Excellent' ? 'text-green-600' :
                  prediction.performance === 'Good' ? 'text-blue-600' :
                  'text-yellow-600'
                }`}>
                  {prediction.performance}
                </div>
              </div>
              
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-800">Risk Level</h4>
                <div className={`text-2xl font-bold mt-2 ${
                  prediction.risk_level === 'Low' ? 'text-green-600' :
                  prediction.risk_level === 'Medium' ? 'text-yellow-600' :
                  'text-red-600'
                }`}>
                  {prediction.risk_level}
                </div>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-800">Confidence</h4>
                <div className="text-2xl font-bold text-purple-600 mt-2">
                  {prediction.confidence}%
                </div>
              </div>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-3">Recommendations</h4>
              <ul className="space-y-2">
                {prediction.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [activeView, setActiveView] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogin = (role) => {
    setUserRole(role);
    setIsLoggedIn(true);
    setActiveView(role === 'student' ? 'profile' : 'dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole('');
    setActiveView('dashboard');
    setIsMobileOpen(false);
  };

  const renderContent = () => {
    if (userRole === 'admin') {
      switch(activeView) {
        case 'dashboard': return <AdminDashboard />;
        case 'students': return <AdminStudents />;
        case 'analytics': return <AdminDashboard />; // Placeholder
        default: return <AdminDashboard />;
      }
    } else if (userRole === 'teacher') {
      switch(activeView) {
        case 'dashboard': return <AdminDashboard />; // Reuse admin dashboard
        case 'students': return <TeacherStudents />;
        case 'predictions': return <TeacherStudents />; // Same as students view
        default: return <AdminDashboard />;
      }
    } else if (userRole === 'student') {
      switch(activeView) {
        case 'profile': return <StudentProfile />;
        case 'prediction': return <StudentPrediction />;
        default: return <StudentProfile />;
      }
    }
  };

  if (!isLoggedIn) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar
        userRole={userRole}
        activeView={activeView}
        setActiveView={setActiveView}
        onLogout={handleLogout}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      <div className="lg:ml-64">
        {/* Mobile header */}
        <div className="lg:hidden bg-white shadow-sm p-4 flex items-center justify-between">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="text-gray-600 hover:text-gray-900"
          >
            <Menu size={24} />
          </button>
          <h1 className="text-lg font-semibold">Student Performance Dashboard</h1>
          <div className="w-6"></div> {/* Spacer */}
        </div>
        
        <main className="p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;