import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";
import BottomTabs from "../components/BottomTabs";
import "../styles/calls.css";
import caller1 from "../assets/Caller1.png";

export default function Calls() {
  const nav = useNavigate();
  const [tab, setTab] = useState("calls");
  const [filter, setFilter] = useState("all");

  const calls = [
    {
      id: 1,
      name: "K. Diana",
      topic: "Bank",
      duration: "15 minutes",
      date: "05.05.2022",
      avatar: caller1,
      missed: false,
    },
    {
      id: 2,
      name: "A. John",
      topic: "Office",
      duration: "8 minutes",
      date: "06.05.2022",
      avatar: caller1,
      missed: true,
    },
  ];

  const filteredCalls =
    filter === "missed" ? calls.filter((c) => c.missed) : calls;

  return (
    <div className="screen page-white">
      <div className="page-wrap">
        <TopBar title="morago" onBack={() => nav("/home")} />

        <div className="calls-content">
          <div className="calls-tabs">
            <button
              className={filter === "all" ? "calls-tab active" : "calls-tab"}
              onClick={() => setFilter("all")}
            >
              All
            </button>

            <button
              className={filter === "missed" ? "calls-tab active" : "calls-tab"}
              onClick={() => setFilter("missed")}
            >
              Missed
            </button>
          </div>

          <div className="calls-list">
            {filteredCalls.map((c) => (
              <div key={c.id} className="call-card">
                <div className="call-left">
                  <img
                    src={c.avatar}
                    alt={c.name}
                    className="call-avatar-img"
                  />

                  <div className="call-main">
                    <div className="call-name">{c.name}</div>
                    <div className="call-topic">{c.topic}</div>
                    <div className="call-meta">
                      {c.missed ? "Missed call" : c.duration}
                    </div>
                  </div>
                </div>

                <div className="call-date">{c.date}</div>
              </div>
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
