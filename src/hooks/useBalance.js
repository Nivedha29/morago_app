import { useEffect, useState } from "react";

export function useBalance() {
  const [balance, setBalance] = useState(() => {
    const saved = localStorage.getItem("morago_balance");
    return saved ? Number(saved) : 50000;
  });

  useEffect(() => {
    localStorage.setItem("morago_balance", String(balance));
  }, [balance]);

  return { balance, setBalance };
}
