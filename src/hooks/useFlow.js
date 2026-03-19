import { useEffect, useState } from "react";

const KEY = "morago_flow";

export function useFlow() {
  const [flow, setFlow] = useState(() => {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : { topic: "", translator: null };
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(flow));
  }, [flow]);

  return {
    topic: flow.topic,
    translator: flow.translator,
    setTopic: (topic) => setFlow((s) => ({ ...s, topic })),
    setTranslator: (translator) => setFlow((s) => ({ ...s, translator })),
    resetFlow: () => setFlow({ topic: "", translator: null }),
  };
}
