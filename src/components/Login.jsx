import { useState } from "react";
import { useNavigate } from "react-router-dom";

const users = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "employee", password: "emp123", role: "employee" },
  { username: "user", password: "user123", role: "user" }
];

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const found = users.find(
      u => u.username === username && u.password === password
    );

    if (found) {
      // Save login session
      localStorage.setItem("token", "dummy-token");
      localStorage.setItem("role", found.role);

      // Redirect
      if (found.role === "admin") navigate("/admin");
      else if (found.role === "employee") navigate("/employee");
      else navigate("/user");

    } else {
      setError("Invalid username or password!");
      setUsername("");
      setPassword("");
    }
  };

  return (
    <div style={{ width: "300px", margin: "80px auto", textAlign: "center" }}>
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button
        onClick={handleLogin}
        style={{
          width: "100%",
          padding: "10px",
          background: "#4CAF50",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Login
      </button>
    </div>
  );
}