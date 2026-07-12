// src/components/landing/sections/MetricsSection.tsx
"use client";

import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";

export function MetricsSection() {
  return (
    <section className="metrics-section-v235">
      <div className="metrics-card-v235">
        <Reveal variant="left">
          <div>
            <span>IMPACTO ESPERADO</span>
            <h2>Más tiempo para lo que realmente importa</h2>
            <p>
              PISH podrá reducir tareas repetitivas, mejorar la atención,
              ordenar su operación y tomar decisiones con datos claros.
            </p>
          </div>
        </Reveal>

        <Stagger className="benefits-grid-v235">
          <div className="benefit-v235 hover-premium">
            <strong><AnimatedCounter to={35} prefix="+" suffix="%" /></strong>
            <span>Mayor orden comercial</span>
          </div>
          <div className="benefit-v235 hover-premium">
            <strong><AnimatedCounter to={60} prefix="-" suffix="%" /></strong>
            <span>Menos trabajo manual</span>
          </div>
          <div className="benefit-v235 hover-premium">
            <strong><AnimatedCounter to={100} suffix="%" /></strong>
            <span>Información en tiempo real</span>
          </div>
          <div className="benefit-v235 hover-premium">
            <strong>24/7</strong>
            <span>Asistente IA disponible</span>
          </div>
        </Stagger>
      </div>
    </section>
  );
}
