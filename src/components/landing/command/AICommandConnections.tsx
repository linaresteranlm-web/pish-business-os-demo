// src/components/landing/command/AICommandConnections.tsx
"use client";

import {
  Bot,
  Boxes,
  BrainCircuit,
  ChartNoAxesCombined,
  Factory,
  MessageCircle,
  PawPrint,
  ShoppingBag,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";

const nodes = [
  {
    className: "node-whatsapp",
    icon: MessageCircle,
    title: "WhatsApp",
    text: "Cliente escribe y PISH AI interpreta la intención.",
    meta: "Entrada",
  },
  {
    className: "node-crm",
    icon: PawPrint,
    title: "CRM Mascotas",
    text: "Identifica cliente, mascota, talla, historial y recompra.",
    meta: "Contexto",
  },
  {
    className: "node-shopify",
    icon: ShoppingBag,
    title: "Shopify",
    text: "Pedido web, estado de pago, productos y seguimiento.",
    meta: "Venta",
  },
  {
    className: "node-inventory",
    icon: Boxes,
    title: "Inventario",
    text: "Valida stock disponible, alertas y movimientos.",
    meta: "Stock",
  },
  {
    className: "node-production",
    icon: Factory,
    title: "Producción",
    text: "Sugiere órdenes y prioridades de fabricación.",
    meta: "Operación",
  },
  {
    className: "node-dispatch",
    icon: Truck,
    title: "Despacho",
    text: "Controla preparación, empaque y entrega.",
    meta: "Entrega",
  },
  {
    className: "node-bi",
    icon: ChartNoAxesCombined,
    title: "Reportes BI",
    text: "Actualiza ventas, recompra, stock y productividad.",
    meta: "Decisión",
  },
];

export function AICommandConnections() {
  return (
    <section className="ai-command-connections-section" id="ai-command-connections">
      <div className="connection-bg">
        <div className="connection-grid" />
        <div className="connection-glow glow-left" />
        <div className="connection-glow glow-right" />
      </div>

      <div className="section-head command-connection-head">
        <span>CONEXIONES INTELIGENTES</span>
        <h2>La información viaja entre módulos como un sistema vivo</h2>
        <p>
          Cada línea representa un flujo real: una consulta en WhatsApp puede activar
          CRM, validar inventario, sugerir producción y actualizar reportes.
        </p>
      </div>

      <div className="connection-stage">
        <svg className="connection-lines" viewBox="0 0 1200 760" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineBlueOrange" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#48a3ff" />
              <stop offset="55%" stopColor="#7b4dff" />
              <stop offset="100%" stopColor="#ff8a3d" />
            </linearGradient>

            <filter id="lineGlow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path className="connection-path path-1" d="M 600 380 C 430 300, 300 210, 150 155" />
          <path className="connection-path path-2" d="M 600 380 C 455 220, 425 115, 350 80" />
          <path className="connection-path path-3" d="M 600 380 C 655 220, 720 115, 850 80" />
          <path className="connection-path path-4" d="M 600 380 C 780 300, 950 210, 1050 155" />
          <path className="connection-path path-5" d="M 600 380 C 420 460, 310 560, 170 610" />
          <path className="connection-path path-6" d="M 600 380 C 620 520, 620 610, 600 690" />
          <path className="connection-path path-7" d="M 600 380 C 800 455, 925 555, 1040 610" />

          <circle className="data-pulse pulse-1" r="7">
            <animateMotion dur="4.8s" repeatCount="indefinite" path="M 600 380 C 430 300, 300 210, 150 155" />
          </circle>
          <circle className="data-pulse pulse-2" r="7">
            <animateMotion dur="5.2s" repeatCount="indefinite" path="M 600 380 C 455 220, 425 115, 350 80" />
          </circle>
          <circle className="data-pulse pulse-3" r="7">
            <animateMotion dur="5.6s" repeatCount="indefinite" path="M 600 380 C 655 220, 720 115, 850 80" />
          </circle>
          <circle className="data-pulse pulse-4" r="7">
            <animateMotion dur="4.9s" repeatCount="indefinite" path="M 600 380 C 780 300, 950 210, 1050 155" />
          </circle>
          <circle className="data-pulse pulse-5" r="7">
            <animateMotion dur="5.4s" repeatCount="indefinite" path="M 600 380 C 420 460, 310 560, 170 610" />
          </circle>
          <circle className="data-pulse pulse-6" r="7">
            <animateMotion dur="5s" repeatCount="indefinite" path="M 600 380 C 620 520, 620 610, 600 690" />
          </circle>
          <circle className="data-pulse pulse-7" r="7">
            <animateMotion dur="5.8s" repeatCount="indefinite" path="M 600 380 C 800 455, 925 555, 1040 610" />
          </circle>
        </svg>

        <div className="connection-core">
          <div className="connection-core-ring ring-a" />
          <div className="connection-core-ring ring-b" />
          <div className="connection-core-ring ring-c" />

          <div className="core-chip">
            <BrainCircuit size={16} />
            Núcleo IA
          </div>

          <img src="/assets/robot/robot-hero.png" alt="PISH AI núcleo" />

          <div className="core-panel">
            <Bot size={20} />
            <div>
              <strong>PISH AI</strong>
              <span>Analizando 7 módulos conectados</span>
            </div>
          </div>
        </div>

        {nodes.map((node) => (
          <article className={`smart-node ${node.className}`} key={node.title}>
            <div className="smart-node-icon">
              <node.icon size={24} />
            </div>

            <div className="smart-node-content">
              <span>{node.meta}</span>
              <h3>{node.title}</h3>
              <p>{node.text}</p>
            </div>

            <div className="node-live-indicator">
              <i />
              Live
            </div>
          </article>
        ))}

        <div className="command-bottom-panel">
          <div>
            <Sparkles size={20} />
            <span>Flujo activo</span>
            <strong>WhatsApp → IA → CRM → Inventario → Producción → BI</strong>
          </div>

          <div>
            <Zap size={20} />
            <span>Respuesta estimada</span>
            <strong>Menos trabajo manual, más decisiones con datos.</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
