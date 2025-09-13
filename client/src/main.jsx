import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";

// import App from './App.jsx'

import './index.css';
import StudentPrediction from './pages/StudentPrediction.jsx';
import TeacherStudents from './pages/TeacherDashboard.jsx';
import StudentProfile from './pages/StudentDashboard.jsx'
import ManageStudents from './pages/ManageStudents';
import ViewStudents from './pages/ViewStudents';
import App from './pages/HomePage.jsx'

createRoot(document.getElementById('root')).render(
 <Router>
      <Routes>
        
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/student" element={<StudentProfile />} />
        <Route path="/teacher" element={<TeacherStudents />} />
        <Route path="/teacher/view" element={<ViewStudents />} />
        <Route path="/admin/students" element={<ManageStudents />} />
        <Route path="/student/prediction" element={<StudentPrediction />} />
        <Route path="/" element={<App/>}/>
        {/* Dashboards will go here */}
      </Routes>
    </Router>
)


