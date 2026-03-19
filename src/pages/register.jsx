import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRegister } from "../services/api";
import { useAuth } from "../auth/AuthProvider";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [role, setRole] = useState("ROLE_USER");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const normalizedPhone = phone.replace(/\D/g, "");

    if (!/^[0-9]{10,15}$/.test(normalizedPhone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (password.length < 9) {
      setError("Password must be at least 9 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await apiRegister({
        phone: normalizedPhone,
        password,
        confirmPassword,
        role,
      });

      await login({
        phone: normalizedPhone,
        password,
      });

      navigate("/home", { replace: true });
    } catch (err) {
      console.error("Register error:", err);

      const msg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        "Registration failed. Check your input.";

      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="screen login-screen">
      <div className="login-wrap">
        <div className="login-content">
          <h1 className="login-title">Sign up</h1>

          <div className="role-tabs">
            <button
              type="button"
              className={role === "ROLE_USER" ? "role-tab active" : "role-tab"}
              onClick={() => setRole("ROLE_USER")}
            >
              I am a user
            </button>
            <button
              type="button"
              className={
                role === "ROLE_TRANSLATOR" ? "role-tab active" : "role-tab"
              }
              onClick={() => setRole("ROLE_TRANSLATOR")}
            >
              I am a translator
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <label className="field-label">Phone Number</label>
            <div className="field">
              <input
                className="field-input"
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter your phone number"
                required
              />
            </div>

            <label className="field-label">Password</label>
            <div className="field">
              <input
                className="field-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 9 characters"
                required
              />
            </div>

            <label className="field-label">Confirm password</label>
            <div className="field">
              <input
                className="field-input"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            {error && <div className="field-help error">{error}</div>}

            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </button>

            <button
              type="button"
              className="link-btn"
              onClick={() => navigate("/login")}
            >
              Back to login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
