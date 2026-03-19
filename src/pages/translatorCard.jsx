import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFlow } from "../hooks/useFlow";
import "../styles/translator-card.css";

export default function TranslatorCard() {
  const nav = useNavigate();
  const { topic, translator } = useFlow();
  const t = translator;

  // redirect safely
  useEffect(() => {
    if (!t) nav("/choose-translator", { replace: true });
  }, [t, nav]);

  if (!t) return null;

  return (
    <div className="screen translator-card-screen">
      {/* overlay */}
      <button
        type="button"
        className="tc-overlay"
        aria-label="Close"
        onClick={() => nav("/choose-translator")}
      />

      {/* bottom sheet */}
      <div className="tc-sheet">
        <div className="tc-row">
          <div className="tc-avatar" />

          <div className="tc-main">
            <div className="tc-topline">
              <div className="tc-name">{t.name}</div>
              <div
                className={t.online ? "tc-status online" : "tc-status offline"}
              >
                {t.online ? "Online" : "Offline"}
              </div>
            </div>

            <div className="tc-topic">{topic || "—"}</div>

            <div className="tc-cards">
              <div className="tc-mini">
                <div
                  className={
                    t.online ? "tc-mini-val online" : "tc-mini-val offline"
                  }
                >
                  {t.online ? "Online" : "Offline"}
                </div>
                <div className="tc-mini-label">Availability</div>
              </div>

              <div className="tc-mini">
                <div className="tc-mini-val">
                  {t.verified ? "Verified" : "Unverified"}
                </div>
                <div className="tc-mini-label">Status</div>
              </div>

              <div className="tc-mini">
                <div className="tc-mini-val">{t.cost || "—"}</div>
                <div className="tc-mini-label">{t.per || ""}</div>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className={t.online ? "tc-call-btn" : "tc-call-btn disabled"}
          disabled={!t.online}
          onClick={() => nav("/call")}
        >
          {t.online ? "Call" : "Not available"}
        </button>

        <div className="tc-safe-space" />
      </div>
    </div>
  );
}
