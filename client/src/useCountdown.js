import { useState, useEffect } from "react";

export function useCountdown(deadlineAt) {
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    if (!deadlineAt) { setRemaining(null); return; }
    const tick = () => {
      const diff = Math.max(0, deadlineAt - Date.now());
      setRemaining(Math.ceil(diff / 1000));
    };
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [deadlineAt]);

  return remaining;
}
