import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";
import PropTypes from "prop-types";

RoleRoute.propTypes = {
  allowedRoles: PropTypes.arrayOf(PropTypes.string).isRequired,
  children: PropTypes.node.isRequired,
};

const normalizeRoles = (roles) =>
  String(roles || "")
    .split(/[,\s]+/)
    .map((r) => r.trim())
    .filter(Boolean);

export default function RoleRoute({ allowedRoles = [], children }) {
  const { user } = useAuth();
  const roleList = normalizeRoles(user?.roles);

  const ok =
    allowedRoles.length === 0 || roleList.some((r) => allowedRoles.includes(r));

  return ok ? children : <Navigate to="/home" replace />;
}
