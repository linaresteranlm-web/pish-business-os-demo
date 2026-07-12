// src/hooks/useMouseParallax.ts
"use client";

import { RefObject, useEffect } from "react";

export function useMouseParallax(
  ref: RefObject<HTMLElement | null>,
  strength = 10
) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let raf = 0;

    const onMove = (event: MouseEvent) => {
      cancelAnimationFrame(raf);

      raf = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        element.style.setProperty("--parallax-x", `${x * strength}px`);
        element.style.setProperty("--parallax-y", `${y * strength}px`);
      });
    };

    const onLeave = () => {
      element.style.setProperty("--parallax-x", "0px");
      element.style.setProperty("--parallax-y", "0px");
    };

    element.addEventListener("mousemove", onMove);
    element.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      element.removeEventListener("mousemove", onMove);
      element.removeEventListener("mouseleave", onLeave);
    };
  }, [ref, strength]);
}
