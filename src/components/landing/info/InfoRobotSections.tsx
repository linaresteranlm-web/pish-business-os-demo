// src/components/landing/info/InfoRobotSections.tsx
"use client";

import {
  Bot,
  Boxes,
  BrainCircuit,
  ChartNoAxesCombined,
  ChevronRight,
  Factory,
  MessageCircle,
  PawPrint,
  ShoppingBag,
  Sparkles,
  Truck,
  UsersRound,
} from "lucide-react";

const infoBlocks = [
  {
    icon: PawPrint,
    title: "CRM Clientes + Mascotas",
    text: "PISH podrá registrar clientes, mascotas, tallas, preferencias, compras, historial, cumpleaños, recompra y recomendaciones personalizadas.",
    points: ["Perfil del cliente", "Ficha de mascota", "Historial de compras", "Recomendaciones"],
  },
  {
    icon: ShoppingBag,
    title: "Shopify conectado",
    text: "Los pedidos de la tienda online podrán centralizarse para evitar trabajo manual y controlar el avance desde venta hasta despacho.",
    points: ["Pedidos web", "Clientes Shopify", "Productos", "Estados de pedido"],
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Business",
    text: "El equipo podrá atender consultas con contexto: cliente, mascota, últimos pedidos, productos recomendados y estado de compra.",
    points: ["Conversaciones", "Respuestas rápidas", "Seguimiento", "Oportunidades"],
  },
  {
    icon: Factory,
    title: "Producción",
    text: "Control de órdenes de producción, prioridades, estados, avance por producto, pendientes y capacidad operativa.",
    points: ["Órdenes", "Avance", "Prioridades", "Control diario"],
  },
  {
    icon: Boxes,
    title: "Inventario",
    text: "Stock de insumos y productos terminados, alertas de bajo stock, movimientos, entradas, salidas y trazabilidad.",
    points: ["Stock real", "Alertas", "Movimientos", "Trazabilidad"],
  },
  {
    icon: ChartNoAxesCombined,
    title: "Reportes BI",
    text: "Indicadores claros para tomar decisiones: ventas, canales, productos top, recompra, clientes y rentabilidad.",
    points: ["KPIs", "Ranking", "Tendencias", "Decisiones"],
  },
];

export function InfoRobotSections() {
  return (
    <section className="info-robot-section" id="plataforma">
      <div className="info-bg-orb one" />
      <div className="info-bg-orb two" />

      <div className="section-head">
        <span>PLATAFORMA COMPLETA</span>
        <h2>
          Toda la información del negocio, explicada de forma clara y visual
        </h2>
        <p>
          Esta sección está pensada para que el cliente entienda qué tendrá el sistema,
          cómo funcionará cada módulo y qué valor genera para PISH.
        </p>
      </div>

      <div className="info-robot-layout">
        <div className="info-grid">
          {infoBlocks.map((item) => (
            <article className="info-card hover-premium" key={item.title}>
              <div className="info-card-top">
                <div className="info-icon">
                  <item.icon size={28} />
                </div>
                <ChevronRight size={20} />
              </div>

              <h3>{item.title}</h3>
              <p>{item.text}</p>

              <div className="info-points">
                {item.points.map((point) => (
                  <span key={point}>{point}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <aside className="robot-explainer">
          <div className="robot-orbit">
            <span className="orbit-dot dot-a" />
            <span className="orbit-dot dot-b" />
            <span className="orbit-dot dot-c" />

            <div className="robot-halo" />
            <img src="/assets/robot/robot-hero.png" alt="PISH AI" className="robot-main-animated" />
          </div>

          <div className="robot-chat-card">
            <div className="robot-chat-title">
              <Bot size={20} />
              <strong>PISH AI</strong>
            </div>
            <p>
              “Puedo ayudarte a consultar ventas, revisar stock, explicar reportes,
              identificar productos críticos y apoyar respuestas para WhatsApp.”
            </p>
          </div>

          <div className="robot-actions">
            <div>
              <BrainCircuit size={20} />
              <span>Analiza datos</span>
            </div>
            <div>
              <MessageCircle size={20} />
              <span>Apoya WhatsApp</span>
            </div>
            <div>
              <Truck size={20} />
              <span>Consulta pedidos</span>
            </div>
            <div>
              <UsersRound size={20} />
              <span>Entiende clientes</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function RobotFloatingAssistant() {
  return (
    <div className="robot-floating-assistant">
      <div className="robot-floating-bubble">
        <strong>¿Necesitas ayuda?</strong>
        <span>PISH AI puede explicarte cada módulo.</span>
      </div>
      <button className="robot-floating-button" type="button">
        <Sparkles size={18} />
        <img src="/assets/robot/robot-icon.png" alt="PISH AI" />
      </button>
    </div>
  );
}
