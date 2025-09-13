import { useState } from "react";
import { TrendingUp, User, X, LogOut, BookOpen, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const StudentPrediction = () => {
  const [predicting, setPredicting] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [activeView, setActiveView] = useState("dashboard");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const student = JSON.parse(sessionStorage.getItem("user"));
  localStorage.setItem("id", student.id);
  console.log("Student data:", student);
  console.log("Student ID:", student.id);
  const userRole = student.role;
  const navigate = useNavigate();

  const getMenuItems = () => {
    switch (userRole) {
      case "admin":
        return [
          { id: "dashboard", label: "Dashboard", icon: BookOpen },
          { id: "students", label: "Manage Students", icon: Users },
        ];
      case "teacher":
        return [
          { id: "dashboard", label: "Dashboard", icon: BookOpen },
          { id: "students", label: "View Students", icon: Users },
          
        ];
      case "student":
        return [
          { id: "profile", label: "My Profile", icon: User },
          { id: "prediction", label: "My Prediction", icon: TrendingUp },
        ];
      default:
        return [];
    }
  };

  const handlePredict = async () => {
    setPredicting(true);
    console.log("Running prediction for student:", student.id);
    const input = {
      id: student.id,
      gpa: student.gpa,
      present: student.present,
      absent: student.absent,
      assignments: student.assignments,
      midterm: student.midterm,
      final: student.final,
      projects: student.projects,
      extracurricular: student.extracurricular,
      classParticipation: student.classParticipation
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

      if (!response.ok) {
        throw new Error(data.error || "Prediction failed");
      }
      setPrediction({
        performance: data.prediction,
        risk_level: data.risk_level,
        confidence: data.confidence,
        recommendations: data.recommendations,
      });
    } catch (error) {
      console.log("Prediction failed:", error);
      alert(error.message || "Prediction failed");
    }

    setPredicting(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="space-y-6 grid grid-cols-[18%_82%]">
      {/* Sidebar */}
      <div
        className={`h-screen w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out z-50 lg:translate-x-0 ${isMobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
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
          {getMenuItems().map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  item.id === "profile" ? navigate("/student") : navigate(`/student/${items.id}`);
                  setActiveView(item.id);
                  setIsMobileOpen(false);
                }}
                className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-800 transition-colors ${activeView === item.id
                  ? "bg-blue-600 border-r-4 border-blue-400"
                  : ""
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
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <LogOut size={20} className="mr-3" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-800">Performance Prediction</h1>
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
                <div
                  className={`text-2xl font-bold mt-2 ${prediction.performance === "A"
                    ? "text-green-600"
                    : prediction.performance === "B"
                      ? "text-blue-600"
                      : prediction.performance === "C"
                        ? "text-yellow-600"
                        : prediction.performance === "D"
                          ? "text-orange-600"
                          : "text-red-600"
                    }`}
                >
                  {prediction.performance}
                </div>
              </div>

              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-800">Risk Level</h4>
                <div
                  className={`text-2xl font-bold mt-2 ${prediction.risk_level === "Low"
                    ? "text-green-600"
                    : prediction.risk_level === "Medium"
                      ? "text-yellow-600"
                      : "text-red-600"
                    }`}
                >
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
                {prediction.recommendations?.map((rec, index) => (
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

export default StudentPrediction;
