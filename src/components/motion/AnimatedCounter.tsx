// src/components/motion/AnimatedCounter.tsx
"use client";

import { useCounter } from "@/hooks/useCounter";

export function AnimatedCounter({
  to,
  prefix = "",
  suffix = "",
  duration = 900,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const value = useCounter({ to, duration });

  return (
    <span className="counter-pop">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
