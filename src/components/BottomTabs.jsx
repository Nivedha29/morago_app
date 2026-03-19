import React from "react";
import PropTypes from "prop-types";
import { Home, PhoneCall, MessageSquare, User } from "lucide-react";
import "./bottom-tabs.css";

export default function BottomTabs({ active = "home", onChange }) {
  const tabs = [
    { key: "home", icon: Home, label: "Home" },
    { key: "calls", icon: PhoneCall, label: "My calls" },
    { key: "messages", icon: MessageSquare, label: "Messages" },
    { key: "profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="tabs-ref">
      <div className="tabs-ref-grid">
        {tabs.map(({ key, icon: Icon, label }) => {
          const isActive = active === key;
          const color = isActive ? "#101414" : "#B3BABA";
          return (
            <button
              key={key}
              type="button"
              className="tabs-ref-btn"
              onClick={() => onChange?.(key)}
            >
              <Icon size={20} color={color} />
              <span className="tabs-ref-label" style={{ color }}>
                {label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="tabs-ref-indicator">
        <div />
      </div>
    </div>
  );
}

BottomTabs.propTypes = {
  active: PropTypes.string,
  onChange: PropTypes.func,
};
