import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { apiLogin } from "../services/api";
import PropTypes from "prop-types";

import {
  clearAuthStorage,
  getStoredUser,
  getToken,
  setStoredUser,
  setToken,
} from "../services/token";

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [tokenState, setTokenState] = useState(() => getToken());
  const [user, setUser] = useState(() => getStoredUser());

  const isAuthed = !!tokenState;

  useEffect(() => {
    const onStorage = () => {
      setTokenState(getToken());
      setUser(getStoredUser());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  async function login({ phone, password, role }) {
    const data = await apiLogin({ phone, password, role });

    const jwt = data?.token || data?.accessToken;
    if (!jwt) throw new Error("No token received from backend");

    setToken(jwt);
    setTokenState(jwt);

    const u = data?.user || { phone, role };
    setStoredUser(u);
    setUser(u);
  }

  function logout() {
    clearAuthStorage();
    setTokenState(null);
    setUser(null);
  }

  function hasRole(roles) {
    const list = Array.isArray(roles) ? roles : [roles];
    const r = user?.role;
    if (!r) return false;
    return list.includes(r);
  }

  const value = useMemo(
    () => ({ isAuthed, token: tokenState, user, login, logout, hasRole }),
    [isAuthed, tokenState, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
