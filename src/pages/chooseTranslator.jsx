import React, { useMemo, useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";
import BottomTabs from "../components/BottomTabs";
import { useFlow } from "../hooks/useFlow";
import "../styles/choose-translator.css";

import caller1 from "../assets/Caller1.png";
import caller2 from "../assets/Caller2.png";
import caller3 from "../assets/Caller3.png";

function StarsText({ value }) {
  const full = Math.round(value);
  return (
    <div className="stars-row">
      <div className="stars">
        {"★★★★★".split("").map((s, i) => (
          <span key={i} className={i < full ? "star on" : "star off"}>
            {s}
          </span>
        ))}
      </div>
      <span className="stars-value">({value.toFixed(1)})</span>
    </div>
  );
}

StarsText.propTypes = {
  value: PropTypes.number.isRequired,
};

export default function ChooseTranslator() {
  const nav = useNavigate();
  const { topic, setTranslator } = useFlow();
  const [tab, setTab] = useState("home");

  const translators = useMemo(
    () => [
      {
        id: "diana",
        name: "K. Diana",
        subtitle: "Bank",
        rating: 4.9,
        online: true,
        avatar: caller1,
      },
      {
        id: "natalia",
        name: "Ms. Natalia",
        subtitle: "Document",
        rating: 4.7,
        online: true,
        avatar: caller2,
      },
      {
        id: "minho",
        name: "Mr. Min Ho",
        subtitle: "Tourism",
        rating: 4.6,
        online: false,
        avatar: caller3,
      },
    ],
    [],
  );

  return (
    <div className="screen choose-translator-screen">
      <div className="choose-translator-wrap">
        <TopBar title="morago" onBack={() => nav("/choose-topic")} />

        <div className="choose-translator-content">
          <div className="choose-muted">Selected Topic</div>
          <div className="choose-topic">{topic || "—"}</div>

          <div className="choose-title">Available Translators</div>

          <div className="translator-list">
            {translators.map((t) => (
              <button
                key={t.id}
                type="button"
                className="translator-row"
                onClick={() => {
                  setTranslator(t);
                  nav("/translator-card");
                }}
              >
                <div className="translator-left">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="translator-avatar-img"
                  />

                  <div className="translator-mid">
                    <div className="translator-name">{t.name}</div>
                    <div className="translator-sub">{t.subtitle}</div>
                    <StarsText value={t.rating} />
                  </div>
                </div>

                <span className={t.online ? "dot online" : "dot offline"} />
              </button>
            ))}
          </div>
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
