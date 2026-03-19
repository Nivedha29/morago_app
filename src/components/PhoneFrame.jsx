import React from "react";
import "../styles/phone-frame.css";
import PropTypes from "prop-types";

PhoneFrame.propTypes = {
  children: PropTypes.node.isRequired,
};

export default function PhoneFrame({ children }) {
  return (
    <div className="app-preview-bg">
      <div className="phone-frame">{children}</div>
    </div>
  );
}
