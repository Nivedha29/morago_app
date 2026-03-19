import React, { useState } from "react";

function ForgotPassword() {
  const [role, setRole] = useState("ROLE_USER");
  const [phone, setPhone] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Verification code would be sent to: " + phone);
  }

  return (
    <div className="screen login-screen">
      <main className="auth-main login-main">
        <h1 className="page-title">Restore password</h1>

        <div className="toggle-row">
          <button
            type="button"
            className={"toggle-btn " + (role === "ROLE_USER" ? "active" : "")}
            onClick={() => setRole("ROLE_USER")}
          >
            I am a user
          </button>
          <button
            type="button"
            className={
              "toggle-btn " + (role === "ROLE_TRANSLATOR" ? "active" : "")
            }
            onClick={() => setRole("ROLE_TRANSLATOR")}
          >
            I am a translator
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field-label">Phone number</label>
          <input
            className="text-input"
            type="tel"
            placeholder="Enter your phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <button className="primary-btn wide" type="submit">
            Reset password
          </button>
        </form>
      </main>
    </div>
  );
}

export default ForgotPassword;
