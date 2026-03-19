import React, { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import NumericKeypad from "../components/NumericKeypad";
import "../styles/login.css";

export default function Login() {
  const nav = useNavigate();
  const phoneRef = useRef(null);

  // Keep these tabs for UI, but backend login does NOT need role
  const [roleTab, setRoleTab] = useState("user"); // user | translator

  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const { login } = useAuth();

  const [showKeypad, setShowKeypad] = useState(false);
  const [error, setError] = useState(false);

  const formattedPhone = useMemo(() => phone, [phone]);

  function pushDigit(d) {
    setPhone((p) => (p.length >= 16 ? p : p + d));
  }

  function backspace() {
    setPhone((p) => p.slice(0, -1));
  }

  async function submit() {
    setError(false);

    const normalizedPhone = phone.replace(/\D/g, ""); // ✅ digits only
    const ok = normalizedPhone.length >= 7 && pass.trim().length >= 4;

    if (!ok) {
      setError(true);
      return;
    }

    try {
      await login({
        phone: normalizedPhone,
        password: pass,
      });

      nav("/home");
    } catch (err) {
      console.error("Login failed:", err);
      setError(true);
    }
  }

  return (
    <div className="screen login-screen">
      <div className="login-wrap">
        <div className="login-content">
          <h1 className="login-title">Log in</h1>
          <p className="login-sub">
            Log in to take advantage of all the app&apos;s features
          </p>

          <div className="role-tabs">
            <button
              type="button"
              className={roleTab === "user" ? "role-tab active" : "role-tab"}
              onClick={() => setRoleTab("user")}
            >
              I am a user
            </button>
            <button
              type="button"
              className={
                roleTab === "translator" ? "role-tab active" : "role-tab"
              }
              onClick={() => setRoleTab("translator")}
            >
              I am a translator
            </button>
          </div>

          <label className="field-label">Phone number</label>
          <div className={error ? "field field-error" : "field"}>
            <input
              ref={phoneRef}
              value={formattedPhone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} // ✅ digits only
              onFocus={() => setShowKeypad(true)}
              inputMode="numeric"
              placeholder="Enter phone number (digits only)"
              className="field-input"
            />
          </div>

          <label className="field-label">Password</label>
          <div className={error ? "field field-error" : "field"}>
            <input
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              type="password"
              placeholder="Enter your password"
              className="field-input"
              onFocus={() => setShowKeypad(false)}
            />
          </div>

          {error && (
            <div className="field-help error">Invalid number or password</div>
          )}

          <button
            type="button"
            className="primary-btn"
            onClick={submit}
            style={{ marginTop: 18 }}
          >
            Log in
          </button>

          <button
            type="button"
            className="link-btn"
            onClick={() => nav("/register")}
          >
            Register
          </button>

          <button
            type="button"
            className="forgot-link"
            onClick={() => nav("/forgot-password")}
          >
            Forgot password?
          </button>
        </div>

        <NumericKeypad
          visible={showKeypad}
          onKey={pushDigit}
          onBackspace={backspace}
          onDone={() => {
            setShowKeypad(false);
            phoneRef.current?.blur();
          }}
        />
      </div>
    </div>
  );
}
