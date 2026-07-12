// src/components/landing/sections/CTASection.tsx
"use client";

import { CalendarDays } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

export function CTASection() {
  return (
    <section id="inversion" className="cta-section-v235">
      <Reveal variant="scale">
        <div className="cta-card-v235">
          <div>
            <span>PROPUESTA PRELIMINAR</span>
            <h2>Primero validamos la visión. Luego construimos el demo.</h2>
            <p>
              Esta landing presenta la idea del sistema. Después de la reunión,
              ajustamos el alcance y pasamos al demo navegable con módulos,
              datos simulados y experiencia completa.
            </p>
          </div>

          <a href="#demo" className="btn-primary motion-shimmer glow-pulse">
            <CalendarDays size={18} />
            Agendar demo
          </a>
        </div>
      </Reveal>
    </section>
  );
}
