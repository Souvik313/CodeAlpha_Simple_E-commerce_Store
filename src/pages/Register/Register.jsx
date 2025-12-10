import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './Register.css';
const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/auth/sign-up",
        { name, email, password }
      );

      const data = res.data.data;
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.user._id);

      window.dispatchEvent(new Event("storage"));

      navigate("/login");
    } catch (err) {
      console.log(err);
      setError("Registration failed. Email may already exist.");
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        {error && <p className="error-text">{error}</p>}

        <h2>Create your account</h2>

        <form onSubmit={handleRegister} className="register-form">
          <input
            type="text"
            placeholder="Full Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="register-input"
          />

          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="register-input"
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="register-input"
          />

          <button type="submit" className="register-btn">
            Register
          </button>
        </form>

        <p className="register-extra">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
