import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomTabs from "../components/BottomTabs";
import IOSStatusBar from "../components/IOSStatusBar";
import { Bell } from "lucide-react";
import "../styles/home-ref.css";

import bankIcon from "../assets/wallet-2.png";
import taxiIcon from "../assets/map.png";
import mailIcon from "../assets/sms-tracking.png";
import docIcon from "../assets/box.png";
import financeIcon from "../assets/dollar-circle.png";
import otherIcon from "../assets/category.png";

import caller1 from "../assets/Caller1.png";
import caller2 from "../assets/Caller2.png";
import caller3 from "../assets/Caller3.png";

export default function Home() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("home");

  const topics = [
    { name: "Bank", icon: bankIcon },
    { name: "Taxi", icon: taxiIcon },
    { name: "Mail", icon: mailIcon },
    { name: "Documents", icon: docIcon },
    { name: "Finances", icon: financeIcon },
    { name: "Others", icon: otherIcon },
  ];

  const recentCalls = [
    { id: 1, name: "Dr. Debby", avatar: caller1, rating: 5, time: "02:15" },
    { id: 2, name: "Mr. Rafael", avatar: caller2, rating: 4, time: "01:10" },
    { id: 3, name: "Ms. Nisha", avatar: caller3, rating: 5, time: "00:45" },
  ];

  const renderStars = (n) => "★★★★★".slice(0, Math.max(0, Math.min(5, n)));

  return (
    <div className="screen home-screen">
      <div className="home-ref">
        {/* Header area */}
        <div className="home-ref-header">
          <IOSStatusBar />

          <div className="home-ref-toprow">
            <div className="home-ref-brand">morago</div>

            <button
              className="home-ref-bell"
              type="button"
              aria-label="Notifications"
            >
              <Bell size={18} color="#fff" />
              <span className="home-ref-dot" />
            </button>
          </div>

          <div className="home-ref-balanceCard">
            <div className="home-ref-balanceLeft">
              <div className="home-ref-balanceLabel">My balance</div>

              <div className="home-ref-balanceLine">
                <span className="home-ref-coin">C</span>
                <span className="home-ref-amount">50,000</span>
                <span className="home-ref-min">~10 min</span>
              </div>
            </div>

            <button
              className="home-ref-topup"
              type="button"
              onClick={() => navigate("/balance")}
            >
              <span className="home-ref-topupTextI">Top up</span>
              <span className="home-ref-plus">+</span>
            </button>
          </div>

          <button
            className="home-ref-cta"
            type="button"
            onClick={() => navigate("/choose-topic")}
          >
            Select a translator and call
          </button>
        </div>

        {/* Content */}
        <div className="home-ref-content">
          <div className="home-ref-sectionTitle">
            Popular translation topics
          </div>

          <div className="home-ref-grid">
            {topics.map((t) => (
              <button
                key={t.name}
                className="home-ref-tile"
                type="button"
                onClick={() => navigate("/choose-translator")}
              >
                <div className="home-ref-iconCircle">
                  <img className="home-ref-icon" src={t.icon} alt={t.name} />
                </div>
                <div className="home-ref-tileLabel">{t.name}</div>
              </button>
            ))}
          </div>

          <div className="home-ref-sectionTitle home-ref-sectionTitle--spaced">
            My recent calls
          </div>

          {recentCalls.length === 0 ? (
            <div className="home-ref-empty">No recent calls yet</div>
          ) : (
            <div className="home-ref-calls">
              {recentCalls.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="home-ref-callRow"
                  onClick={() => navigate("/calls")}
                >
                  <img
                    className="home-ref-avatar"
                    src={c.avatar}
                    alt={c.name}
                  />
                  <div className="home-ref-callMid">
                    <div className="home-ref-callName">{c.name}</div>
                    <div
                      className="home-ref-callStars"
                      aria-label={`${c.rating} out of 5`}
                    >
                      {renderStars(c.rating)}
                    </div>
                  </div>
                  <div className="home-ref-callTime">{c.time}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        <BottomTabs
          active={tab}
          onChange={(k) => {
            setTab(k);
            if (k === "home") navigate("/home");
            if (k === "calls") navigate("/calls");
            if (k === "messages") navigate("/contact");
            if (k === "profile") navigate("/profile");
          }}
        />
      </div>
    </div>
  );
}
