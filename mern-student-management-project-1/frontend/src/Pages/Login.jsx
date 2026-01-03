import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import './Login.css'
import loginimage from '../assets/Images/login-image.jpg'

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed! Please register first");
      navigate("/register");
    }
  };

  return (
    <div className="login-container">
      <div className="login-col1">
        <img src={loginimage} alt="login" />
      </div>

      <div className="login-col2">
        <h2>Login</h2>
        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input placeholder="Password" type="password"
          onChange={e => setPassword(e.target.value)} />
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;
