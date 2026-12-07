import { useCallback, useEffect, useState } from "react";

export function useCountdown(initial = 0) {
  const [remaining, setRemaining] = useState(initial);

  useEffect(() => {
    if (remaining <= 0) return;
    const timer = setTimeout(() => setRemaining((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [remaining])

  const start = useCallback((sec: number) => setRemaining(sec), []);
  return { remaining, start };
}