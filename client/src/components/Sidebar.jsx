import { BookOpen, LogOut, TrendingUp, X, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";


const Sidebar = ({ userRole, activeView, setActiveView, isMobileOpen, setIsMobileOpen }) => {
  const navigate = useNavigate();
  console.log("User Role in Sidebar:", userRole);
  const getMenuItems = () => {
    switch (userRole) {
      case "admin":
        return [
          { id: "dashboard", label: "Dashboard", icon: BookOpen },
          { id: "students", label: "Manage Students", icon: Users }
        ];
      case "teacher":
        return [
          { id: "dashboard", label: "Dashboard", icon: BookOpen },
          { id: "view", label: "View Students", icon: Users }
        ];
      case "student":
        return [
          { id: "profile", label: "My Profile", icon: Users },
          { id: "prediction", label: "My Prediction", icon: TrendingUp }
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

  return (
    <div className="grid grid-cols-[18%_82%]">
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
                  item.id === "dashboard" && userRole ? navigate(`/${userRole}`) :
                    navigate(`/${userRole}/${item.id}`); 
                  setActiveView(item.id);
                  setIsMobileOpen(false);
                  console.log("Navigating to:", `/${userRole}/${item.id}`);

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
    </div >
  );
};

export default Sidebar;
