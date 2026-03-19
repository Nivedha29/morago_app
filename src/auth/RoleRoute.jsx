import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthProvider";
import PropTypes from "prop-types";

export default function RoleRoute({ allow = [] }) {
  const { isAuthed, hasRole } = useAuth();

  if (!isAuthed) return <Navigate to="/login" replace />;
  if (!hasRole(allow)) return <Navigate to="/home" replace />;

  RoleRoute.propTypes = {
    allow: PropTypes.arrayOf(PropTypes.string).isRequired,
  };

  return <Outlet />;
}
