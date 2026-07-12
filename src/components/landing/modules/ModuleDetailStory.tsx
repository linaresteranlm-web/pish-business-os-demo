// src/components/landing/modules/ModuleDetailStory.tsx
"use client";

import {
  ArrowRight,
  Boxes,
  BrainCircuit,
  ChartNoAxesCombined,
  Factory,
  MessageCircle,
  PawPrint,
  ShoppingBag,
} from "lucide-react";

const modules = [
  {
    icon: PawPrint,
    name: "CRM Clientes + Mascotas",
    title: "Cada cliente y cada mascota con historia propia",
    text: "El equipo podrá saber qué compró cada cliente, qué talla usa su mascota, qué productos prefiere, cuándo debería recomprar y qué recomendaciones ofrecer.",
    bullets: ["Ficha cliente", "Ficha mascota", "Tallas y preferencias", "Historial y recompra"],
  },
  {
    icon: ShoppingBag,
    name: "Shopify",
    title: "Los pedidos online entran al flujo operativo",
    text: "La venta no se queda aislada en la tienda. El pedido se convierte en una operación controlada: preparación, producción, inventario, despacho y seguimiento.",
    bullets: ["Pedidos web", "Clientes", "Productos", "Estados"],
  },
  {
    icon: MessageCircle,
    name: "WhatsApp Business",
    title: "Atención con contexto, no respuestas sueltas",
    text: "Cuando un cliente escriba, el equipo podrá ver quién es, qué mascota tiene, qué compró antes y qué pedido está pendiente.",
    bullets: ["Conversaciones", "Seguimiento", "Ventas", "Plantillas"],
  },
  {
    icon: Factory,
    name: "Producción",
    title: "Órdenes claras para fabricar sin desorden",
    text: "El sistema ayudará a saber qué producir, cuánto producir, qué pedidos están pendientes y qué productos requieren prioridad.",
    bullets: ["Órdenes", "Prioridades", "Avance", "Pendientes"],
  },
  {
    icon: Boxes,
    name: "Inventario",
    title: "Stock visible antes de que falte",
    text: "PISH podrá revisar existencias de insumos, productos terminados, alertas críticas, entradas, salidas y movimientos.",
    bullets: ["Stock real", "Alertas", "Movimientos", "Trazabilidad"],
  },
  {
    icon: ChartNoAxesCombined,
    name: "Reportes BI",
    title: "Datos simples para tomar mejores decisiones",
    text: "La gerencia tendrá indicadores visuales sobre ventas, productos top, recompra, canales, clientes y desempeño operativo.",
    bullets: ["KPIs", "Ranking", "Tendencias", "Rentabilidad"],
  },
];

export function ModuleDetailStory() {
  return (
    <section className="module-story-section">
      <div className="section-head">
        <span>EXPLICACIÓN POR MÓDULO</span>
        <h2>Qué tendrá el sistema y cómo ayudará a PISH</h2>
        <p>
          Esta sección explica con lenguaje claro lo que verá el cliente dentro
          del ERP y cómo cada módulo aporta valor al negocio.
        </p>
      </div>

      <div className="module-story-list">
        {modules.map((item, index) => (
          <article className="module-story-card hover-premium" key={item.name}>
            <div className="module-story-number">{String(index + 1).padStart(2, "0")}</div>

            <div className="module-story-icon">
              <item.icon size={30} />
            </div>

            <div className="module-story-content">
              <span>{item.name}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>

              <div className="module-story-bullets">
                {item.bullets.map((bullet) => (
                  <small key={bullet}>{bullet}</small>
                ))}
              </div>
            </div>

            <ArrowRight className="module-story-arrow" size={24} />
          </article>
        ))}
      </div>

      <div className="module-story-ai">
        <img src="/assets/robot/robot-tablet.png" alt="PISH AI explicando módulos" />
        <div>
          <span><BrainCircuit size={18} /> PISH AI como guía del sistema</span>
          <h3>El robot no será decoración: será un asistente dentro de la experiencia.</h3>
          <p>
            Podrá explicar reportes, ayudar al equipo a encontrar información,
            resumir pedidos, alertar sobre stock crítico y guiar al usuario en
            cada módulo de manera simple.
          </p>
        </div>
      </div>
    </section>
  );
}
