import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import './Register.css'
import gif from '../assets/Images/register-gif.gif'

function Register() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", form);
      alert("Registered successfully");
      navigate("/");
    } catch (err) {
      alert("Register failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-col1">
        <img src={gif} alt="register" />
      </div>

      <div className="register-col2">
        <h2>Register</h2>

        <input placeholder="Name"
          onChange={e => setForm({ ...form, name: e.target.value })} />

        <input placeholder="Email"
          onChange={e => setForm({ ...form, email: e.target.value })} />

        <input placeholder="Password" type="password"
          onChange={e => setForm({ ...form, password: e.target.value })} />

        <select onChange={e => setForm({ ...form, role: e.target.value })}>
          <option value="">Select Role</option>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>

        <button onClick={handleRegister}>Register</button>
      </div>
    </div>
  );
}

export default Register;
