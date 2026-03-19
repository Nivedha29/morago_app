import React from "react";
import { ArrowLeft } from "lucide-react";
import "./top-bar.css";
import PropTypes from "prop-types";

TopBar.propTypes = {
  title: PropTypes.string.isRequired,
  onBack: PropTypes.func,
};

export default function TopBar({ title = "morago", onBack }) {
  return (
    <div className="topbar">
      <div className="topbar-row">
        {onBack && (
          <button type="button" className="topbar-back" onClick={onBack}>
            <ArrowLeft size={18} />
          </button>
        )}
        <h1 className="topbar-title">{title}</h1>
      </div>
    </div>
  );
}
