import { useState } from "react";

export function useAuth() {
  const [token, setToken] = useState(localStorage.getItem("morago_token"));

  const login = async () => {
    localStorage.setItem("morago_token", "demo");
    setToken("demo");
  };

  return { isAuthed: !!token, login };
}
