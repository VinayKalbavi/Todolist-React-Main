import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });
  
    const data = await res.json();
  
    console.log(data); // 👈 ADD THIS
  
    if (data.token) {
      localStorage.setItem("token", data.token); // 🔥 IMPORTANT
      navigate("/"); // go to home
    } else {
      alert("Login failed");
    }
  }


  return (
    <div className="auth-container">
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Enter email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button 
      className="auth-btn"
      onClick={handleLogin}>Login</button>
      
      <div>
        <p className="auth-link">Don't have an account?

          <button onClick={() => navigate("/register")}>Register</button>
        </p>
      </div>
    </div>
  );
}

export default Login;