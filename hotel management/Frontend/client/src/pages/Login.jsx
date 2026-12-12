import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login({ users, onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const matched = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

    if (!matched) {
      setError("Invalid email or password.");
      return;
    }

    onLogin({
      id: matched.id,
      name: matched.name,
      email: matched.email,
      role: matched.role,
    });

    navigate(matched.role === "Admin" ? "/admin" : "/");
  };

  return (
    <div className="auth-card">
      <h1>Login</h1>
      <p className="auth-subtitle">Sign in to manage your bookings or access the admin dashboard.</p>

      {error && <div className="error-box">{error}</div>}

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="field">
          <label htmlFor="login-email">Email Address</label>
          <input
            id="login-email"
            type="email"
            className="input"
            placeholder="guest@stayease.in"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            className="input"
            placeholder="password123"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary full-width">
          Sign In
        </button>
      </form>

      <div className="demo-creds">
        <p>
          <strong>Demo Customer:</strong> guest@stayease.in / password123
        </p>
        <p>
          <strong>Demo Admin:</strong> admin@stayease.in / password123
        </p>
      </div>

      <p className="auth-footer">
        New to StayEase?{" "}
        <Link to="/register" className="text-link">
          Create an account
        </Link>
      </p>
    </div>
  );
}