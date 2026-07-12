// src/components/motion/Stagger.tsx
"use client";

import { ReactNode, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Stagger({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  useScrollReveal(ref);

  return (
    <div ref={ref} className={`stagger ${className}`}>
      {children}
    </div>
  );
}
