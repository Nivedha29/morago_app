import axios from "axios";
import { getToken, clearAuthStorage } from "./token";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://morago-api.habsida.net";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Add Authorization token automatically
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Optional: global 401 handling
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      clearAuthStorage();
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(err);
  },
);

/* -------- API Calls (adjust endpoints to your backend) -------- */

export async function apiLogin(payload) {
  // payload: { phone, password, role? }
  const res = await api.post("/auth/login", payload);
  return res.data; // expects { token, user } OR { accessToken, user }
}

export async function apiRegister(payload) {
  // payload: { name, phone, password, role }
  const res = await api.post("/auth/register", payload);
  return res.data;
}

export async function apiMe() {
  const res = await api.get("/auth/me");
  return res.data;
}
