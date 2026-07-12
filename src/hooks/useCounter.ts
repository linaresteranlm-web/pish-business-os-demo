// src/hooks/useCounter.ts
"use client";

import { useEffect, useMemo, useState } from "react";

type UseCounterOptions = {
  from?: number;
  to: number;
  duration?: number;
  start?: boolean;
  formatter?: (value: number) => string;
};

export function useCounter({
  from = 0,
  to,
  duration = 900,
  start = true,
  formatter,
}: UseCounterOptions) {
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!start) return;

    let raf = 0;
    const startTime = performance.now();
    const diff = to - from;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(from + diff * eased);

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [from, to, duration, start]);

  return useMemo(() => {
    const rounded = Math.round(value);
    return formatter ? formatter(rounded) : String(rounded);
  }, [value, formatter]);
}
