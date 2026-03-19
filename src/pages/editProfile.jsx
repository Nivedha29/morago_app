import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User } from "lucide-react";
import { useAuth } from "../auth/AuthProvider";
import "../styles/editProfile.css";

export default function EditProfile() {
  const nav = useNavigate();
  const { user, updateUser } = useAuth();

  const fullName = user?.name || "";
  const parts = fullName.trim().split(" ").filter(Boolean);

  const [firstName, setFirstName] = useState(parts[0] || "");
  const [lastName, setLastName] = useState(parts.slice(1).join(" ") || "");

  const handleSave = () => {
    const name = `${firstName} ${lastName}`.trim();

    updateUser({
      name: name || "First and Last Name",
    });

    nav("/profile");
  };

  return (
    <div className="screen page-white">
      <div className="page-wrap edit-profile-page">
        <div className="edit-profile-header">
          <button className="edit-profile-back" onClick={() => nav("/profile")}>
            <ArrowLeft size={20} />
          </button>

          <div className="edit-profile-title">Edit Profile</div>
          <div className="edit-profile-placeholder" />
        </div>

        <div className="edit-profile-content">
          <div className="edit-group">
            <label className="edit-label">Last Name</label>
            <div className="edit-input-wrap">
              <User size={16} />
              <input
                type="text"
                placeholder="Enter Your Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>

          <div className="edit-group">
            <label className="edit-label">First Name</label>
            <div className="edit-input-wrap">
              <User size={16} />
              <input
                type="text"
                placeholder="Enter Your First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="edit-profile-footer">
          <button className="save-profile-btn" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
