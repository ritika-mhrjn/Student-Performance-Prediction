import { useEffect, useState } from 'react';
import axios from 'axios';
import {Search, Users, TrendingUp, BookOpen, User ,Edit, Trash2, Eye, Plus, LogOut, Menu, X} from 'lucide-react';
import Sidebar from "../components/Sidebar";

const getDotColor = (type) => {
  switch (type) {
    case 'student':
      return 'bg-blue-500';
    case 'model':
      return 'bg-green-500';
    case 'warning':
      return 'bg-yellow-500';
    default:
      return 'bg-gray-400';
  }
};

const AdminPanel = () => {
  const [students, setStudents] = useState([]);
  const [activeView, setActiveView] = useState("dashboard");
  const [isMobileOpen, setIsMobileOpen] = useState(true);
  const [recentActivities, setRecentActivities] = useState([]);

  // Fetch student data
  useEffect(() => {
    axios.get('http://localhost:5000/api/students')
      .then(res => setStudents(res.data))
      .catch(err => console.error('Error fetching students:', err));

    axios.get('http://localhost:5000/api/activities')
      .then(res => setRecentActivities(res.data))
      .catch(err => console.error('Error fetching activities:', err));

  }, []);

  // Dashboard stats
  const totalStudents = students.length;
  const avgGPA = (students.reduce((sum, s) => sum + s.gpa, 0) / totalStudents || 0).toFixed(2);
  const sumAttendance = Math.round(students.reduce((sum, s) => sum + s.present, 0) || 0);
  console.log("Sum Attendance:", sumAttendance);
  const avgAttendance = (sumAttendance / totalStudents || 0).toFixed(2);
  const atRiskStudents = students.filter(s => s.prediction === 'D').length;

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar
        userRole="admin"
        activeView={activeView}
        setActiveView={setActiveView}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Dashboard */}
      <div className="flex-1 bg-gray-50 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard icon={<Users className="text-blue-500" size={24} />} label="Total Students" value={totalStudents} color="blue" />
          <StatCard icon={<TrendingUp className="text-green-500" size={24} />} label="Average GPA" value={avgGPA} color="green" />
          <StatCard icon={<BookOpen className="text-yellow-500" size={24} />} label="Avg Attendance" value={`${avgAttendance}%`} color="yellow" />
          <StatCard icon={<User className="text-red-500" size={24} />} label="At Risk Students" value={atRiskStudents} color="red" />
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

// StatCard component
const StatCard = ({ icon, label, value, color }) => {
  const colorMap = {
    blue: 'bg-blue-50 border-blue-500 text-blue-600',
    green: 'bg-green-50 border-green-500 text-green-600',
    yellow: 'bg-yellow-50 border-yellow-500 text-yellow-600',
    red: 'bg-red-50 border-red-500 text-red-600',
  };

  return (
    <div className={`p-6 rounded-lg border-l-4 ${colorMap[color]}`}>
      <div className="flex items-center">
        <div className="mr-3">{icon}</div>
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
