import React from "react";
import "./ios-statusbar.css";

export default function IOSStatusBar() {
  return (
    <div className="ios-statusbar">
      <div className="ios-time">9:41</div>
      <div className="ios-right">
        <span className="ios-signal" />
        <span className="ios-wifi" />
        <span className="ios-battery" />
      </div>
    </div>
  );
}
