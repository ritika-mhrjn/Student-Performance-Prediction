import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, TrendingUp, Book, AlertTriangle } from 'lucide-react';
import Sidebar from '../components/Sidebar';

const TeacherDashboard = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(true);
  const [recentActivities, setRecentActivities] = useState([]);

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

  // 🔢 Calculate statistics
  const totalStudents = students.length;

  const averageGPA = students.length
    ? (students.reduce((sum, s) => sum + parseFloat(s.gpa || 0), 0) / students.length).toFixed(2)
    : '0.00';

  const sumAttendance = Math.round(students.reduce((sum, s) => sum + s.present, 0) || 0);
  console.log("Sum Attendance:", sumAttendance);
  const avgAttendance = (sumAttendance / totalStudents || 0).toFixed(2);

  const atRiskCount = students.filter(s => s.prediction === 'D').length;

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar
        userRole="teacher"
        activeView={activeView}
        setActiveView={setActiveView}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Teacher Dashboard</h1>

        {/* Top Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-blue-100 rounded-lg p-4 shadow text-center">
            <User className="mx-auto text-blue-600" size={32} />
            <h2 className="text-sm text-gray-600 mt-2">Total Students</h2>
            <p className="text-2xl font-bold text-blue-800">{totalStudents}</p>
          </div>
          <div className="bg-green-100 rounded-lg p-4 shadow text-center">
            <TrendingUp className="mx-auto text-green-600" size={32} />
            <h2 className="text-sm text-gray-600 mt-2">Average GPA</h2>
            <p className="text-2xl font-bold text-green-800">{averageGPA}</p>
          </div>
          <div className="bg-yellow-100 rounded-lg p-4 shadow text-center">
            <Book className="mx-auto text-yellow-600" size={32} />
            <h2 className="text-sm text-gray-600 mt-2">Avg Attendance</h2>
            <p className="text-2xl font-bold text-yellow-800">{avgAttendance}%</p>
          </div>
          <div className="bg-red-100 rounded-lg p-4 shadow text-center">
            <AlertTriangle className="mx-auto text-red-600" size={32} />
            <h2 className="text-sm text-gray-600 mt-2">At Risk Students</h2>
            <p className="text-2xl font-bold text-red-800">{atRiskCount}</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Activity</h2>
          <ul className="space-y-3 text-sm text-gray-700 max-h-64 overflow-y-auto">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity, index) => (
                <li key={index} className="flex items-center">
                  <span className={`h-2 w-2 rounded-full ${getDotColor(activity.type)} mr-3`} />
                  {activity.message}
                </li>
              ))
            ) : (
              <li>No recent activity.</li>
            )}
          </ul>
        </div>

      </div>
    </div>
  );
};

export default TeacherDashboard;
