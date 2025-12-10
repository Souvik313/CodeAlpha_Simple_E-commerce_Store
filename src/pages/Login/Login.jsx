import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar.jsx";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error , setError] = useState("");
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/orders");
  }, []);

  const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError(""); 

  try {
    const res = await axios.post(
      "http://localhost:5000/api/v1/auth/sign-in",
      { email, password }
    );

    const data = res.data.data;

    localStorage.setItem("token", data.token);
    localStorage.setItem("userId", data.user._id);

    window.dispatchEvent(new Event("storage"));

    navigate("/users/:id");

  } catch (err) {
    navigate("/register");
    setError(err.response?.data?.message || "Failed to sign-in! Please try again");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-title">Login to view your orders</h2>

        <form className="login-form" onSubmit={handleLogin}>
          <input
            className="login-input"
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="login-input"
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="login-btn" type="submit">
            {loading ? "Logging you in..." : "Login"}
          </button>
        </form>

        <p className="login-extra">
          New user? <a href="/register">Register</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
