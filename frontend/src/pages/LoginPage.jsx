import React, { useState } from "react";
import axios from "axios";

const backendURL = import.meta.env.VITE_API_URL || "http://localhost:4000/api/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${backendURL}/login`, { email, password });
      localStorage.setItem("token", res.data.token);
      setMsg("Login successful!");
    } catch (err) {
      console.error(err);
      setMsg("Invalid email or password");
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2>💙 SmartCardio Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />
          <button type="submit" style={buttonStyle}>
            Login
          </button>
        </form>
        <p style={{ marginTop: "10px" }}>
          Don't have an account? <a href="/signup">Create one</a>
        </p>
        <p style={{ color: "red" }}>{msg}</p>
      </div>
    </div>
  );
}

const containerStyle = {
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "linear-gradient(to right, #6dd5fa, #2980b9)",
};

const cardStyle = {
  padding: "40px",
  width: "350px",
  background: "white",
  borderRadius: "20px",
  textAlign: "center",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "10px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  background: "#0066ff",
  color: "white",
  borderRadius: "10px",
  border: "none",
  cursor: "pointer",
};
