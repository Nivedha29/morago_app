import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";
import BottomTabs from "../components/BottomTabs";
import "../styles/messages.css";
import dianaImg from "../assets/Caller1.png";

export default function Contact() {
  const nav = useNavigate();
  const [tab, setTab] = useState("messages");

  const chats = [
    {
      id: 1,
      name: "Support",
      last: "How can we help you?",
      time: "09:12",
      avatar: dianaImg,
    },
    {
      id: 2,
      name: "K. Diana",
      last: "Thanks!",
      time: "Yesterday",
      avatar: dianaImg,
    },
  ];

  return (
    <div className="screen page-white">
      <div className="page-wrap">
        <TopBar title="morago" onBack={() => nav("/home")} />

        <div className="messages-content">
          <div className="messages-title">Messages</div>

          {chats.length === 0 ? (
            <div className="messages-empty">No messages yet</div>
          ) : (
            <div className="messages-list">
              {chats.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="message-row"
                  onClick={() => alert("Open chat later")}
                >
                  <img
                    src={c.avatar}
                    alt={c.name}
                    className="message-avatar-img"
                  />

                  <div className="message-mid">
                    <div className="message-name">{c.name}</div>
                    <div className="message-last">{c.last}</div>
                  </div>

                  <div className="message-time">{c.time}</div>
                </button>
              ))}
            </div>
          )}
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
