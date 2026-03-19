import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import "../styles/topup-success.css";

export default function TopupSuccess() {
  const nav = useNavigate();

  return (
    <div className="screen topup-success-screen">
      <div className="topup-success-wrap">
        <div className="topup-success-icon">
          <div className="topup-success-icon-inner" />
          <CheckCircle2 className="topup-success-check" size={30} />
        </div>

        <div className="topup-success-title">
          Top-up request completed successfully
        </div>

        <div className="topup-success-sub">
          Funds will be credited to your balance within one working day.
        </div>

        <button
          type="button"
          className="topup-success-btn"
          onClick={() => nav("/home")}
        >
          Great!
        </button>
      </div>
    </div>
  );
}
