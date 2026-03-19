import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFlow } from "../hooks/useFlow";
import { useBalance } from "../hooks/useBalance";
import "../styles/call.css";

export default function Call() {
  const nav = useNavigate();
  const { translator } = useFlow();
  const { setBalance } = useBalance();
  const [sec, setSec] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const mm = String(Math.floor(sec / 60)).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");

  const end = () => {
    const cost = Math.ceil(sec / 60) * 1000;
    setBalance((b) => Math.max(0, b - cost));
    nav("/home");
  };

  return (
    <div className="screen call-screen">
      <div className="call-wrap">
        <div className="call-top">
          <div className="call-name">{translator?.name || "Translator"}</div>
          <div className="call-timer">
            {mm}:{ss}
          </div>
        </div>

        <div className="call-center">
          <div className="call-avatar-frame">
            <div className="call-avatar" />
          </div>
        </div>

        <div className="call-bottom">
          <button type="button" className="call-action">
            <span className="call-action-icon">🎤</span>
            <span className="call-action-label">Mute</span>
          </button>

          <button
            type="button"
            className="call-end"
            onClick={end}
            aria-label="End call"
          >
            ✕
          </button>

          <button type="button" className="call-action">
            <span className="call-action-icon">🔊</span>
            <span className="call-action-label">Speaker</span>
          </button>
        </div>
      </div>
    </div>
  );
}
