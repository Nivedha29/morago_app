import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";
import BottomTabs from "../components/BottomTabs";
import { useFlow } from "../hooks/useFlow";
import "../styles/choose-topic.css";

export default function ChooseTopic() {
  const nav = useNavigate();
  const { topic, setTopic } = useFlow();
  const [tab, setTab] = useState("home");
  const [q, setQ] = useState("");

  const groups = useMemo(
    () => [
      { title: "Services", items: ["Bank", "Hospital", "Legal", "Migration"] },
      { title: "Work", items: ["Government agencies", "HR", "Office"] },
      { title: "Leisure", items: ["Travel", "Shopping", "Dining"] },
    ],
    [],
  );

  const flat = groups.flatMap((g) =>
    g.items.map((x) => ({ group: g.title, item: x })),
  );
  const filtered = flat.filter((x) =>
    x.item.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="screen choose-topic-screen">
      <div className="choose-topic-wrap">
        <TopBar title="morago" onBack={() => nav("/home")} />

        <div className="choose-topic-content">
          {/* Search */}
          <div className="topic-search">
            <span className="topic-search-icon">⌕</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search Topic"
              className="topic-search-input"
            />
          </div>

          <div className="choose-topic-title">Choose a topic</div>

          {/* Grid */}
          <div className="topic-grid2">
            {filtered.slice(0, 8).map((x) => (
              <button
                key={x.item}
                type="button"
                onClick={() => setTopic(x.item)}
                className={
                  topic === x.item ? "topic-card active" : "topic-card"
                }
              >
                <div className="topic-card-name">{x.item}</div>
                <div className="topic-card-group">{x.group}</div>
              </button>
            ))}
          </div>

          {/* Next */}
          <div className="topic-next-area">
            <button
              type="button"
              className={
                topic ? "primary-btn wide" : "primary-btn wide disabled-btn"
              }
              onClick={() => nav("/choose-translator")}
              disabled={!topic}
            >
              Next
            </button>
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
