import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register({ users, onRegister }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Customer");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();
    if (!name.trim() || !normalizedEmail || password.length < 6) {
      setError("Please enter a name, valid email, and password (minimum 6 characters).");
      return;
    }

    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      setError("An account with this email already exists.");
      return;
    }

    const newUser = {
      id: `usr-${Date.now().toString().slice(-6)}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      role,
    };

    onRegister(newUser);
    navigate(role === "Admin" ? "/admin" : "/");
  };

  return (
    <div className="auth-card">
      <h1>Create Account</h1>
      <p className="auth-subtitle">Register as a customer or property administrator.</p>

      {error && <div className="error-box">{error}</div>}

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="field">
          <label htmlFor="reg-name">Full Name</label>
          <input
            id="reg-name"
            type="text"
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="reg-email">Email Address</label>
          <input
            id="reg-email"
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="reg-password">Password</label>
          <input
            id="reg-password"
            type="password"
            minLength={6}
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="reg-role">Account Role</label>
          <select
            id="reg-role"
            className="select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Customer">Customer</option>
            <option value="Admin">Admin</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary full-width">
          Create Account
        </button>
      </form>

      <p className="auth-footer">
        Already have an account?{" "}
        <Link to="/login" className="text-link">
          Sign in
        </Link>
      </p>
    </div>
  );
}