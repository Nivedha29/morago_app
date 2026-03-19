import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import slide1 from "../assets/onboarding1.webp";
import slide2 from "../assets/onboarding2.webp";
import slide3 from "../assets/onboarding3.webp";

const slides = [
  {
    id: 1,
    title: "Don't understand or can't explain?",
    subtitle: "The Morago app will help, just choose your translator.",
    image: slide1,
  },
  {
    id: 2,
    title: "From hospital to realtor",
    subtitle: "Choose from various topics — from judging to a hospital.",
    image: slide2,
  },
  {
    id: 3,
    title: "First call on us",
    subtitle: "Call and pay only for the minutes you actually used.",
    image: slide3,
  },
];

export default function Onboarding() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const current = slides[index];

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  return (
    <div
      className="screen onboarding-screen"
      style={{ backgroundImage: `url(${current.image})` }}
    >
      <div className="onboarding-overlay" />

      {/* TOP */}
      <div className="onboarding-top">
        <div className="status-row">
          <div className="status-time">9:41</div>

          <div className="status-right">
            {/* Signal */}
            <svg className="status-svg" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M3 18h2v3H3v-3zm4-4h2v7H7v-7zm4-4h2v11h-2V10zm4-4h2v15h-2V6zm4-4h2v19h-2V2z"
                fill="currentColor"
              />
            </svg>

            {/* WiFi */}
            <svg className="status-svg" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 18.5a1.5 1.5 0 1 0 0.001 3.001A1.5 1.5 0 0 0 12 18.5z"
                fill="currentColor"
              />
              <path
                d="M4.5 11.5a12 12 0 0 1 15 0l-1.6 1.8a9.5 9.5 0 0 0-11.8 0L4.5 11.5z"
                fill="currentColor"
                opacity="0.9"
              />
              <path
                d="M7.7 15a7.8 7.8 0 0 1 8.6 0l-1.6 1.8a5.3 5.3 0 0 0-5.4 0L7.7 15z"
                fill="currentColor"
              />
            </svg>

            {/* Battery */}
            <svg
              className="status-svg battery"
              viewBox="0 0 28 14"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="2"
                width="22"
                height="10"
                rx="2"
                ry="2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect
                x="3.2"
                y="4.2"
                width="14"
                height="5.6"
                rx="1.2"
                fill="currentColor"
              />
              <rect
                x="24"
                y="5"
                width="3"
                height="4"
                rx="1"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>

        <button
          type="button"
          className="onboarding-skip"
          onClick={() => navigate("/login")}
        >
          Skip
        </button>
      </div>

      {/* BOTTOM */}
      <div className="onboarding-bottom">
        <div className="onboarding-text">
          <h1 className="onboarding-title">{current.title}</h1>
          <p className="onboarding-subtitle">{current.subtitle}</p>

          {/* Reference-like page indicator */}
          <div className="ref-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`ref-dot ${i === index ? "active" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="onboarding-buttons">
          <button
            type="button"
            className="primary-btn wide"
            onClick={() => navigate("/login")}
          >
            Log in
          </button>
          <button
            type="button"
            className="secondary-btn wide"
            onClick={() => navigate("/register")}
          >
            Sign up
          </button>
          <button
            type="button"
            className="link-muted translator-link"
            onClick={() => navigate("/register?role=translator")}
          >
            I am a translator
          </button>
        </div>
      </div>

      {/* Tap zones for slide navigation */}
      <button
        className="onboarding-hitarea left"
        type="button"
        onClick={prev}
        aria-label="Previous"
      />
      <button
        className="onboarding-hitarea right"
        type="button"
        onClick={next}
        aria-label="Next"
      />
    </div>
  );
}
