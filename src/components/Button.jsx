import React from "react";
import PropTypes from "prop-types";

export function PrimaryButton({ children, onClick, className = "" }) {
  return (
    <button onClick={onClick} className={`primary-btn wide ${className}`}>
      {children}
    </button>
  );
}

PrimaryButton.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  className: PropTypes.string,
};

export function SecondaryButton({ children, onClick, className = "" }) {
  return (
    <button onClick={onClick} className={`secondary-btn wide ${className}`}>
      {children}
    </button>
  );
}

SecondaryButton.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  className: PropTypes.string,
};

export function Chip({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`toggle-btn ${active ? "active" : ""}`}
    >
      {children}
    </button>
  );
}

Chip.propTypes = {
  active: PropTypes.bool,
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
};
