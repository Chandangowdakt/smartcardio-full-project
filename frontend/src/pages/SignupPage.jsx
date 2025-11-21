import React, { useState } from "react";
import axios from "axios";

const backendURL = import.meta.env.VITE_API_URL || "http://localhost:4000/api/auth";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${backendURL}/register`, { email, password });
      setMsg("Account created! You can now login.");
    } catch (err) {
      console.error(err);
      setMsg("Signup failed!");
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2>💖 Create SmartCardio Account</h2>
        <form onSubmit={handleSignup}>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />
          <button type="submit" style={buttonStyle}>
            Signup
          </button>
        </form>
        <p style={{ marginTop: "10px" }}>
          Already have an account? <a href="/login">Login</a>
        </p>
        <p style={{ color: "green" }}>{msg}</p>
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
