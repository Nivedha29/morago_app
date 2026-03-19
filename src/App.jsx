import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./auth/AuthProvider";

import AppLayout from "./components/AppLayout";

import Onboarding from "./pages/onboarding";
import Login from "./pages/login";
import Register from "./pages/register";

import Home from "./pages/home";
import Profile from "./pages/profile";
import Dashboard from "./pages/admin/dashboard";

import ChooseTopic from "./pages/chooseTopic";
import ChooseTranslator from "./pages/chooseTranslator";
import TranslatorCard from "./pages/translatorCard";
import Call from "./pages/call";
import Balance from "./pages/balance";
import TopupSuccess from "./pages/topupSuccess";
import Calls from "./pages/calls";
import Contact from "./pages/contact";
import EditProfile from "./pages/editProfile";
import ChangePassword from "./pages/changePassword";
import ForgotPassword from "./pages/forgot-password";

export default function App() {
  const { isAuthed } = useAuth();

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/onboarding" replace />} />
        <Route path="/onboarding" element={<Onboarding />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route
          path="/home"
          element={isAuthed ? <Home /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/profile"
          element={isAuthed ? <Profile /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/change-password"
          element={
            isAuthed ? <ChangePassword /> : <Navigate to="/login" replace />
          }
        />

        <Route
          path="/edit-profile"
          element={
            isAuthed ? <EditProfile /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="/calls"
          element={isAuthed ? <Calls /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/contact"
          element={isAuthed ? <Contact /> : <Navigate to="/login" replace />}
        />

        <Route
          path="/choose-topic"
          element={
            isAuthed ? <ChooseTopic /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="/choose-translator"
          element={
            isAuthed ? <ChooseTranslator /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="/translator-card"
          element={
            isAuthed ? <TranslatorCard /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="/call"
          element={isAuthed ? <Call /> : <Navigate to="/login" replace />}
        />

        <Route
          path="/balance"
          element={isAuthed ? <Balance /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/topup-success"
          element={
            isAuthed ? <TopupSuccess /> : <Navigate to="/login" replace />
          }
        />

        <Route path="/admin/dashboard" element={<Dashboard />} />

        <Route path="*" element={<Navigate to="/onboarding" replace />} />
      </Route>
    </Routes>
  );
}
