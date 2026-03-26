import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Onboarding from "./pages/onboarding";
import Login from "./pages/login";
import Register from "./pages/RegisterPage";
import ForgotPassword from "./pages/ForgotPasswordPage";
import Home from "./pages/home";

export default function App() {
  const isAuthed = !!localStorage.getItem("token");

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/onboarding" replace />} />
      <Route path="/onboarding" element={<Onboarding />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route
        path="/home"
        element={isAuthed ? <Home /> : <Navigate to="/login" replace />}
      />

      <Route path="*" element={<Navigate to="/onboarding" replace />} />
    </Routes>
  );
}