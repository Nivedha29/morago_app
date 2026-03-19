import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Bell, Shield, FileText, Phone } from "lucide-react";
import BottomTabs from "../components/BottomTabs";
import { useAuth } from "../auth/AuthProvider";
import "../styles/profile.css";

export default function Profile() {
  const nav = useNavigate();
  const { user, logout } = useAuth();
  const [tab, setTab] = React.useState("profile");

  return (
    <div className="screen page-white">
      <div className="page-wrap">
        <div className="profile-header-card">
          <div className="profile-page-title">My Profile</div>

          <div className="profile-user-row">
            <img
              src="https://i.pravatar.cc/100?img=32"
              alt="profile"
              className="profile-avatar-large"
            />

            <div className="profile-user-info">
              <div className="profile-user-name">
                {user?.name || "First and Last Name"}
              </div>
              <div className="profile-user-phone">
                {user?.phone || "010 1234 56 78"}
              </div>
            </div>

            <button
              className="profile-edit-link"
              onClick={() => nav("/edit-profile")}
            >
              Edit
            </button>
          </div>
        </div>

        <div className="profile-content profile-style-2">
          <div className="profile-section-title">Settings</div>

          <button
            className="profile-menu-item"
            onClick={() => nav("/change-password")}
          >
            <div className="profile-menu-left">
              <span className="profile-menu-icon">
                <Shield size={16} strokeWidth={1.8} />
              </span>
              <span>Change Password</span>
            </div>
            <ChevronRight size={16} strokeWidth={1.8} />
          </button>

          <button className="profile-menu-item" type="button">
            <div className="profile-menu-left">
              <span className="profile-menu-icon">
                <Bell size={16} strokeWidth={1.8} />
              </span>
              <span>Notifications</span>
            </div>
            <ChevronRight size={16} strokeWidth={1.8} />
          </button>

          <div className="profile-section-title about-space">About the App</div>

          <button className="profile-menu-item" type="button">
            <div className="profile-menu-left">
              <span className="profile-menu-icon">
                <FileText size={16} strokeWidth={1.8} />
              </span>
              <span>FAQ</span>
            </div>
            <ChevronRight size={16} strokeWidth={1.8} />
          </button>

          <button className="profile-menu-item" type="button">
            <div className="profile-menu-left">
              <span className="profile-menu-icon">
                <Shield size={16} strokeWidth={1.8} />
              </span>
              <span>Privacy Policy</span>
            </div>
            <ChevronRight size={16} strokeWidth={1.8} />
          </button>

          <button className="profile-menu-item" type="button">
            <div className="profile-menu-left">
              <span className="profile-menu-icon">
                <Phone size={16} strokeWidth={1.8} />
              </span>
              <span>Contact Us</span>
            </div>
            <ChevronRight size={16} strokeWidth={1.8} />
          </button>

          <button
            className="profile-logout-btn"
            onClick={() => {
              logout();
              nav("/login");
            }}
          >
            Logout
          </button>
        </div>

        <BottomTabs
          active={tab}
          onChange={(k) => {
            setTab(k);
            if (k === "home") nav("/home");
            if (k === "calls") nav("/calls");
            if (k === "messages") nav("/contact");
            if (k === "profile") nav("/profile");
          }}
        />
      </div>
    </div>
  );
}
