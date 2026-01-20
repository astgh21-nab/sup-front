import { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- import this
import authService from "../services/authService";

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate(); // <-- hook to navigate programmatically

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await authService.login(email, password);
      console.log("Login success:", response);

      onLogin(); // update App state
      navigate("/tickets"); // <-- redirect to tickets page
    } catch (err) {
      console.error(err);
      setError("Invalid email or password");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f0f2f5" }}>
      <form onSubmit={handleSubmit} style={{ padding: "40px", background: "#fff", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)" }}>
        <h2 style={{ textAlign: "center", marginBottom: "24px", color: "#0B3D91" }}>Login</h2>
        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "12px", marginBottom: "16px", borderRadius: "8px", border: "1px solid #ccc" }}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "12px", marginBottom: "16px", borderRadius: "8px", border: "1px solid #ccc" }}
          required
        />

        <button type="submit" style={{ width: "100%", padding: "12px", borderRadius: "8px", background: "#0B3D91", color: "#fff", fontWeight: "600" }}>
          Login
        </button>
      </form>
    </div>
  );
}
