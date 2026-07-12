// src/components/motion/Reveal.tsx
"use client";

import { ReactNode, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

type RevealProps = {
  children: ReactNode;
  variant?: "up" | "left" | "right" | "scale";
  className?: string;
};

export function Reveal({ children, variant = "up", className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  useScrollReveal(ref);

  const variantClass =
    variant === "left"
      ? "reveal-left"
      : variant === "right"
      ? "reveal-right"
      : variant === "scale"
      ? "reveal-scale"
      : "reveal";

  return (
    <div ref={ref} className={`${variantClass} ${className}`}>
      {children}
    </div>
  );
}
