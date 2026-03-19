import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => {
      navigate("/onboarding", { replace: true });
    }, 1600); // 1.6s like typical splash
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="screen splash-screen">
      <div className="splash-center">
        <div className="splash-logo-box">
          <span className="splash-dot red" />
          <span className="splash-dot teal" />
          <span className="splash-dot yellow" />
          <span className="splash-dot blue" />
        </div>
        <div className="splash-brand">morago</div>
      </div>
    </div>
  );
}
