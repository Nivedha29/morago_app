import React from "react";
import PropTypes from "prop-types";
import "./numeric-keypad.css";

export default function NumericKeypad({ visible, onKey, onBackspace, onDone }) {
  if (!visible) return null;

  // eslint-disable-next-line no-unused-vars
  const keys = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["", "0", "⌫"],
  ];

  return (
    <div className={`num-keypad ${visible ? "is-visible" : ""}`}>
      <div className="num-keypad-row">
        {[1, 2, 3].map((n) => (
          <button
            key={n}
            className="num-keypad-key"
            type="button"
            onClick={() => onKey(String(n))}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="num-keypad-row">
        {[4, 5, 6].map((n) => (
          <button
            key={n}
            className="num-keypad-key"
            type="button"
            onClick={() => onKey(String(n))}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="num-keypad-row">
        {[7, 8, 9].map((n) => (
          <button
            key={n}
            className="num-keypad-key"
            type="button"
            onClick={() => onKey(String(n))}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="num-keypad-row">
        <button className="num-keypad-key" type="button" onClick={onBackspace}>
          ⌫
        </button>
        <button
          className="num-keypad-key"
          type="button"
          onClick={() => onKey("0")}
        >
          0
        </button>
        <button
          className="num-keypad-key num-keypad-done"
          type="button"
          onClick={onDone}
        >
          Done
        </button>
      </div>
    </div>
  );
}

NumericKeypad.propTypes = {
  visible: PropTypes.bool,
  onKey: PropTypes.func,
  onBackspace: PropTypes.func,
  onDone: PropTypes.func,
};
