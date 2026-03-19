import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Lock, Eye, EyeOff } from "lucide-react";
import "../styles/changePassword.css";

export default function ChangePassword() {
  const nav = useNavigate();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showRepeat, setShowRepeat] = useState(false);

  const handleSave = () => {
    if (!currentPassword || !newPassword || !repeatPassword) {
      alert("Please fill all fields");
      return;
    }

    if (newPassword !== repeatPassword) {
      alert("New passwords do not match");
      return;
    }

    alert("Password changed successfully");
    nav("/profile");
  };

  return (
    <div className="screen page-white">
      <div className="page-wrap change-password-page">
        <div className="change-password-header">
          <button
            className="change-password-back"
            onClick={() => nav("/profile")}
          >
            <ArrowLeft size={20} />
          </button>

          <div className="change-password-title">Change Password</div>
          <div className="change-password-placeholder" />
        </div>

        <div className="change-password-content">
          <div className="password-group">
            <label className="password-label">Current Password</label>
            <div className="password-input-wrap">
              <Lock size={16} />
              <input
                type={showCurrent ? "text" : "password"}
                placeholder="Enter Current Password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-eye"
                onClick={() => setShowCurrent(!showCurrent)}
              >
                {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="password-group">
            <label className="password-label">New Password</label>
            <div className="password-input-wrap">
              <Lock size={16} />
              <input
                type={showNew ? "text" : "password"}
                placeholder="Enter New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-eye"
                onClick={() => setShowNew(!showNew)}
              >
                {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="password-group">
            <label className="password-label">Repeat New Password</label>
            <div className="password-input-wrap">
              <Lock size={16} />
              <input
                type={showRepeat ? "text" : "password"}
                placeholder="Repeat New Password"
                value={repeatPassword}
                onChange={(e) => setRepeatPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-eye"
                onClick={() => setShowRepeat(!showRepeat)}
              >
                {showRepeat ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
        </div>

        <div className="change-password-footer">
          <button className="save-password-btn" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
