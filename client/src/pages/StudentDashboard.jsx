import { useEffect, useState } from "react";
import { TrendingUp, User, X, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const StudentProfile = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [student, setStudent] = useState(null);
  const [userId, setUserId] = useState(null);

  const navigate = useNavigate();

  // 1. Get student from sessionStorage on mount
  useEffect(() => {
    const storedUser = JSON.parse(sessionStorage.getItem("user"));
    if (storedUser) {
      setStudent(storedUser);
      setUserId(storedUser.id);
      fetchUser(storedUser.id);
    }
  }, []);

  // 2. Fetch detailed user data
  const fetchUser = async (id) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/students/detail/${id}`);
      console.log(res.data)
      setStudent(res.data); // Set updated student details
    } catch (error) {
      console.error("Error fetching student data:", error);
    }
  };

  // 3. Role safely extracted after student is loaded
  const userRole = student?.role;

  // 4. Dynamic sidebar menu based on role
  const getMenuItems = () => {
    if (!userRole) return [];
    switch (userRole) {
      case 'admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: BookOpen },
          { id: 'students', label: 'Manage Students', icon: Users }

        ];
      case 'teacher':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: BookOpen },
          { id: 'students', label: 'View Students', icon: Users }
        ];
      case 'student':
        return [
          { id: 'profile', label: 'My Profile', icon: User },
          { id: 'prediction', label: 'My Prediction', icon: TrendingUp }
        ];
      default:
        return [];
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/");
  };

  if (!student) {
    return <div className="p-10">Loading...</div>;
  }

  console.log("PRESENT:", student.present);
  console.log("ABSENT:", student.absent);
  
  return (
    <div className="grid grid-cols-[18%_82%]">
      {/* Sidebar */}
      <div className={`h-screen w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out z-50 lg:translate-x-0 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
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
            console.log("Navigating to:", item.id);

            return (
              <button
                key={item.id}
                onClick={() => {
                  item.id === 'profile' ? navigate('/student') :
                    navigate(item.id);
                  setIsMobileOpen(false);
                }}
                className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-800 transition-colors ${activeView === item.id ? 'bg-blue-600 border-r-4 border-blue-400' : ''
                  }`}
              >
                <Icon size={20} className="mr-3" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-6 left-6 right-6 z-50">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <LogOut size={20} className="mr-3" />
            Logout
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="p-10">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">My Profile</h1>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-6">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="text-blue-600" size={32} />
            </div>
            <div className="ml-6">
              <h2 className="text-2xl font-bold text-gray-800">{student.name}</h2>
              <p className="text-gray-600">{student.email}</p>
              <p className="text-sm text-gray-500">Student ID: {student.id?.substring(0,4)}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">Academic Performance</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-semibold text-green-800 mb-2">Current GPA:</span>
                  <span className="text-2xl font-bold text-green-600">{student.gpa}</span>
                </div>
                {/* <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Grade:</span>
                  <span className="font-medium">{student.grade ?? 'N/A'}</span>
                </div> */}
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">Attendance</h3>
              <div className="text-2xl font-bold text-green-600">{(student.present/(student.present + student.absent)*100).toFixed(2)}%
                <span className="text-sm text-gray-600 ml-2">({student.present} present, {student.absent} absent)</span>
              </div>
              <p className="text-sm text-gray-600">Overall attendance rate</p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-800 mb-2">Assignments</h3>
              <div className="text-2xl font-bold text-purple-600">{student.assignments}</div>
              <p className="text-sm text-gray-600">Completed assignments</p>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg">
              <h3 className="font-semibold text-yellow-800 mb-2">Projects</h3>
              <div className="text-2xl font-bold text-yellow-600">{student.projects}</div>
              <p className="text-sm text-gray-600">Projects Completed</p>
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

        <button
          onClick={() => navigate('/student/prediction')}
          className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors flex items-center mx-auto"
        >
          Go To Prediction
        </button>
      </div>
    </div>
  );
};





export default StudentProfile;