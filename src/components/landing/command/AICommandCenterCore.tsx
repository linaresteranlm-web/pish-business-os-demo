// src/components/landing/command/AICommandCenterCore.tsx
"use client";

import {
  Activity,
  Bot,
  BrainCircuit,
  MessageCircle,
  Network,
  Orbit,
  Sparkles,
  Zap,
} from "lucide-react";

export function AICommandCenterCore() {
  return (
    <section className="ai-command-section" id="ai-command">
      <div className="command-bg">
        <div className="command-grid" />

        <div className="command-particles">
          {Array.from({ length: 22 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>

        <div className="command-glow glow-a" />
        <div className="command-glow glow-b" />
        <div className="command-glow glow-c" />
      </div>

      <div className="section-head command-head">
        <span>AI COMMAND CENTER</span>
        <h2>El núcleo inteligente donde todo el negocio se conecta</h2>
        <p>
          PISH AI será el centro de comando que interpreta conversaciones, cruza
          datos, detecta alertas y conecta CRM, pedidos, inventario, producción y BI.
        </p>
      </div>

      <div className="command-stage">
        <div className="command-orbit orbit-one" />
        <div className="command-orbit orbit-two" />
        <div className="command-orbit orbit-three" />

        <div className="command-center-core">
          <div className="core-halo halo-one" />
          <div className="core-halo halo-two" />
          <div className="core-halo halo-three" />

          <div className="core-badge top">
            <Sparkles size={16} />
            Pensando...
          </div>

          <img
            src="/assets/robot/robot-hero.png"
            alt="PISH AI Command Center"
            className="command-robot"
          />

          <div className="core-status">
            <Bot size={18} />
            <div>
              <strong>PISH AI</strong>
              <span>Núcleo activo</span>
            </div>
          </div>
        </div>

        <div className="command-floating-card card-left">
          <div className="floating-icon green">
            <MessageCircle size={22} />
          </div>
          <div>
            <span>Entrada detectada</span>
            <strong>WhatsApp</strong>
            <p>Cliente solicita producto talla M.</p>
          </div>
        </div>

        <div className="command-floating-card card-right">
          <div className="floating-icon blue">
            <Network size={22} />
          </div>
          <div>
            <span>Datos conectados</span>
            <strong>CRM + Inventario</strong>
            <p>Cliente, mascota y stock validados.</p>
          </div>
        </div>

        <div className="command-floating-card card-bottom-left">
          <div className="floating-icon orange">
            <Activity size={22} />
          </div>
          <div>
            <span>Alerta generada</span>
            <strong>Stock crítico</strong>
            <p>Se recomienda producir 80 unidades.</p>
          </div>
        </div>

        <div className="command-floating-card card-bottom-right">
          <div className="floating-icon purple">
            <BrainCircuit size={22} />
          </div>
          <div>
            <span>Decisión sugerida</span>
            <strong>BI Ejecutivo</strong>
            <p>Ventas, recompra y producción actualizadas.</p>
          </div>
        </div>

        <div className="command-metric metric-a">
          <Zap size={18} />
          <strong>+23.5%</strong>
          <span>Ventas</span>
        </div>

        <div className="command-metric metric-b">
          <Orbit size={18} />
          <strong>12</strong>
          <span>Alertas</span>
        </div>
      </div>
    </section>
  );
}
