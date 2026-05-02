import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        alert("User registered successfully");
        navigate("/login"); // 🔥 go to login
      } else {
        alert(data.message || "Registration failed");
      }

    } catch (err) {
      console.log(err);
      alert("Error occurred");
    }
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
      className="auth-btn" 
      onClick={handleRegister}>Register</button>

      <p className="auth-link">
        Already have an account?
        <button onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </p>
    </div>
  );
};

export default Register;