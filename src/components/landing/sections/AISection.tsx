// src/components/landing/sections/AISection.tsx
"use client";

import { CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

export function AISection() {
  return (
    <section id="demo" className="ai-section-v235">
      <div className="ai-card-v235">
        <Reveal variant="left">
          <div className="ai-image-v235">
            <div className="ai-orb-bg-v235" />
            <img src="/assets/robot/robot-hero.png" alt="Robot PISH AI" />
          </div>
        </Reveal>

        <Reveal variant="right">
          <div className="ai-copy-v235">
            <span>PISH AI</span>
            <h2>Un asistente virtual para vender, responder y analizar</h2>
            <p>
              El asistente ayudará al equipo a consultar ventas, revisar pedidos,
              responder preguntas frecuentes, detectar stock crítico y explicar
              reportes en lenguaje simple.
            </p>

            <ul>
              <li><CheckCircle2 size={18} /> Consulta pedidos, stock, ventas y clientes.</li>
              <li><MessageCircle size={18} /> Apoya respuestas para WhatsApp Business.</li>
              <li><Sparkles size={18} /> Resume información comercial y operativa.</li>
              <li><CheckCircle2 size={18} /> Ayuda a tomar mejores decisiones con datos.</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
