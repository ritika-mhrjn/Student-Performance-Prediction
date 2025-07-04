import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { CloudCog } from "lucide-react";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  // console.log(form)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res=await api.post("/auth/register", form);
      if (res) {alert("Registered successfully. Please log in.");
      navigate("/login");}
      else{
        console.log("Login Failed")
      }
    } catch (err) {
      alert(err.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required /><br/>
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required /><br/>
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required /><br/>
        <select name="role" onChange={handleChange}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </select><br/>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
