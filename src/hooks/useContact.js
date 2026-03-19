import { useEffect, useState } from "react";

const KEY = "morago_contact";

export function useContact() {
  const [contact, setContact] = useState(() => {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (contact) localStorage.setItem(KEY, JSON.stringify(contact));
    else localStorage.removeItem(KEY);
  }, [contact]);

  return { contact, setContact, clearContact: () => setContact(null) };
}
