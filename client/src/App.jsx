import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import StudentPrediction from "./pages/StudentPrediction";
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
       
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* <Route path="/admin" element={<AdminDashboard />} /> */}
        
        <Route path="/prediction" element={<StudentPrediction />} />
        {/* Dashboards will go here */}
      </Routes>
    </Router>
  );
}

export default App;
