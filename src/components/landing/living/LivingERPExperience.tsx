// src/components/landing/living/LivingERPExperience.tsx
"use client";

import {
  Bot,
  Boxes,
  CheckCircle2,
  ChevronRight,
  Factory,
  LineChart,
  MessageCircle,
  PackageCheck,
  PawPrint,
  ShoppingBag,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";

const liveSteps = [
  {
    label: "WhatsApp",
    icon: MessageCircle,
    title: "Cliente escribe",
    text: "“Hola, necesito un arnés talla M para mi Golden.”",
    color: "green",
  },
  {
    label: "PISH AI",
    icon: Bot,
    title: "IA entiende la solicitud",
    text: "Identifica cliente, mascota, talla, producto y oportunidad.",
    color: "blue",
  },
  {
    label: "CRM",
    icon: PawPrint,
    title: "Se abre la ficha",
    text: "Rocky · Golden Retriever · Talla M · Cliente recurrente.",
    color: "orange",
  },
  {
    label: "Pedido",
    icon: ShoppingBag,
    title: "Se prepara la venta",
    text: "El sistema sugiere producto, precio y disponibilidad.",
    color: "purple",
  },
  {
    label: "Inventario",
    icon: Boxes,
    title: "Stock validado",
    text: "Quedan 12 unidades. Se activa alerta preventiva.",
    color: "blue",
  },
  {
    label: "Producción",
    icon: Factory,
    title: "Orden sugerida",
    text: "Producir 80 unidades talla M para evitar quiebre.",
    color: "orange",
  },
  {
    label: "Despacho",
    icon: Truck,
    title: "Pedido listo",
    text: "Preparación, empaque, seguimiento y entrega.",
    color: "green",
  },
  {
    label: "BI",
    icon: LineChart,
    title: "Dashboard actualizado",
    text: "Ventas, recompra, stock y producción cambian en tiempo real.",
    color: "purple",
  },
];

export function LivingERPExperience() {
  return (
    <section className="living-erp-section" id="living-erp">
      <div className="living-bg">
        <span />
        <span />
        <span />
      </div>

      <div className="section-head">
        <span>EXPERIENCIA VIVA</span>
        <h2>El cliente no solo verá una landing: sentirá cómo funciona el ERP</h2>
        <p>
          Esta escena muestra cómo SOLINT ONE conecta WhatsApp, CRM, pedidos,
          inventario, producción, despacho y reportes en una sola experiencia.
        </p>
      </div>

      <div className="living-stage">
        <div className="living-phone">
          <div className="phone-top">
            <MessageCircle size={18} />
            WhatsApp Business
          </div>

          <div className="chat-line client">
            Hola, necesito un arnés talla M para mi Golden.
          </div>

          <div className="chat-line ai">
            ¡Claro! Ya encontré a Rocky y validé stock disponible.
          </div>

          <div className="chat-line ai second">
            También puedo sugerir productos de recompra.
          </div>
        </div>

        <div className="living-center">
          <div className="living-robot-orb">
            <div className="living-ring ring-one" />
            <div className="living-ring ring-two" />
            <img src="/assets/robot/robot-hero.png" alt="PISH AI" />
          </div>

          <div className="living-ai-caption">
            <Sparkles size={18} />
            PISH AI interpreta, conecta y recomienda
          </div>
        </div>

        <div className="living-dashboard">
          <div className="live-window-top">
            <span />
            <span />
            <span />
            <b>SOLINT ONE · Live Flow</b>
          </div>

          <div className="live-kpis">
            <div>
              <small>Ventas</small>
              <strong>S/ 78,540</strong>
              <em>+23.5%</em>
            </div>
            <div>
              <small>Pedidos</small>
              <strong>1,482</strong>
              <em>+18.2%</em>
            </div>
            <div>
              <small>Stock crítico</small>
              <strong>12</strong>
              <em className="warning">Revisar</em>
            </div>
          </div>

          <div className="live-dashboard-grid">
            <div className="live-panel wide">
              <div className="live-panel-head">
                <strong>Flujo en tiempo real</strong>
                <Zap size={18} />
              </div>
              <div className="live-bars">
                {[40, 70, 52, 88, 66, 96, 75, 90].map((h, i) => (
                  <i key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>

            <div className="live-panel">
              <strong>Cliente</strong>
              <div className="pet-profile">
                <div>R</div>
                <span>Rocky · Talla M</span>
              </div>
            </div>

            <div className="live-panel">
              <strong>Acción IA</strong>
              <p>Recomendar recompra + producir talla M.</p>
            </div>
          </div>
        </div>

        <div className="flow-track">
          {liveSteps.map((step, index) => (
            <article className={`flow-node ${step.color}`} key={step.label}>
              <div className="node-index">{String(index + 1).padStart(2, "0")}</div>
              <div className="node-icon">
                <step.icon size={22} />
              </div>
              <div>
                <span>{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              {index < liveSteps.length - 1 && (
                <ChevronRight className="node-arrow" size={22} />
              )}
            </article>
          ))}
        </div>

        <div className="living-result">
          <div className="result-icon">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <strong>Resultado</strong>
            <span>
              El equipo atiende más rápido, vende con contexto y toma decisiones
              con datos reales.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
