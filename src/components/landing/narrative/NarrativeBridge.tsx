"use client";

import {
  ArrowDown,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Layers3,
  Rocket,
  Sparkles,
} from "lucide-react";

type NarrativeBridgeProps = {
  eyebrow: string;
  title: string;
  text: string;
  step: string;
  tone?: "blue" | "purple" | "orange" | "green";
  icon?: "discover" | "intelligence" | "architecture" | "impact";
};

const icons = {
  discover: Rocket,
  intelligence: BrainCircuit,
  architecture: Building2,
  impact: CheckCircle2,
};

export function NarrativeBridge({
  eyebrow,
  title,
  text,
  step,
  tone = "blue",
  icon = "discover",
}: NarrativeBridgeProps) {
  const Icon = icons[icon];

  return (
    <section className={`narrative-bridge narrative-tone-${tone}`}>
      <div className="narrative-bridge-line">
        <span />
        <i />
      </div>

      <div className="narrative-bridge-inner">
        <div className="narrative-step">
          <small>{step}</small>
          <strong>CAPÍTULO</strong>
        </div>

        <div className="narrative-bridge-icon">
          <Icon size={27} />
        </div>

        <div className="narrative-bridge-copy">
          <span>{eyebrow}</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>

        <div className="narrative-scroll-cue">
          <Sparkles size={16} />
          <span>Continúa explorando</span>
          <ArrowDown size={18} />
        </div>
      </div>
    </section>
  );
}

export function NarrativeClosingStatement() {
  return (
    <section className="narrative-closing">
      <div className="narrative-closing-glow" />

      <div className="narrative-closing-content">
        <div className="narrative-closing-icon">
          <Layers3 size={30} />
        </div>

        <span>LA VISIÓN COMPLETA</span>
        <h2>
          PISH no tendrá módulos aislados.
          <strong> Tendrá un sistema operativo para todo el negocio.</strong>
        </h2>

        <p>
          Cada conversación, cliente, pedido, unidad de stock, orden de producción,
          despacho y decisión gerencial formará parte de una misma plataforma.
        </p>

        <div className="narrative-closing-points">
          <div><CheckCircle2 size={18} /> Una sola fuente de verdad</div>
          <div><CheckCircle2 size={18} /> Procesos conectados</div>
          <div><CheckCircle2 size={18} /> Inteligencia integrada</div>
          <div><CheckCircle2 size={18} /> Arquitectura preparada para crecer</div>
        </div>
      </div>
    </section>
  );
}
