import { useState } from "react";
import "./Login.css";
import loginBg from "../assets/login-bg.jpg";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No user found. Please sign up first ");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      alert("Login Successful ");

      
      localStorage.setItem("isLoggedIn", true);
    } else {
      alert("Invalid Credentials ");
    }
  }

  return (
    <div
      className="login-container"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p>Login to continue your journey</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        <p className="signup-link">
          Don’t have an account? <span>Sign Up</span>
        </p>
      </div>
    </div>
  );
}

export default Login;