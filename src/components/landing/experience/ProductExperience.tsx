// src/components/landing/experience/ProductExperience.tsx
"use client";

import {
  Bot,
  Boxes,
  ChartNoAxesCombined,
  CheckCircle2,
  Factory,
  MessageCircle,
  PawPrint,
  ShoppingBag,
} from "lucide-react";

const tabs = [
  ["CRM", PawPrint, "Cliente: Ana Torres", "Mascota: Rocky · Talla M · Compra recurrente"],
  ["Shopify", ShoppingBag, "Pedido #P-1048", "2 productos · Pago confirmado · Listo para preparar"],
  ["WhatsApp", MessageCircle, "Consulta entrante", "¿Tienen talla M para Golden Retriever?"],
  ["Inventario", Boxes, "Stock crítico", "Fajín talla M: quedan 12 unidades"],
  ["Producción", Factory, "Orden sugerida", "Producir 80 unidades talla M"],
  ["BI", ChartNoAxesCombined, "Reporte semanal", "Ventas +23.5% · Recompra +8.4%"],
];

export function ProductExperience() {
  return (
    <section className="product-experience-section">
      <div className="section-head">
        <span>EXPERIENCIA DEL SISTEMA</span>
        <h2>Así se sentirá usar SOLINT ONE en el día a día</h2>
        <p>
          No solo mostramos módulos: mostramos cómo la información fluye entre ventas,
          atención, inventario, producción y reportes.
        </p>
      </div>

      <div className="experience-shell">
        <div className="experience-window">
          <div className="window-topbar">
            <span />
            <span />
            <span />
            <strong>SOLINT ONE · PISH OS</strong>
          </div>

          <div className="experience-body">
            <aside className="experience-sidebar">
              {tabs.map(([label, Icon]: any, i) => (
                <div className={`experience-tab ${i === 0 ? "active" : ""}`} key={label}>
                  <Icon size={18} />
                  {label}
                </div>
              ))}
            </aside>

            <main className="experience-content">
              <div className="experience-main-card">
                <div className="experience-card-head">
                  <div>
                    <span>Vista inteligente</span>
                    <h3>Cliente + Mascota + Pedido conectado</h3>
                  </div>
                  <CheckCircle2 size={28} />
                </div>

                <div className="profile-row">
                  <div className="avatar">R</div>
                  <div>
                    <strong>Rocky</strong>
                    <span>Golden Retriever · Talla M · Cliente recurrente</span>
                  </div>
                </div>

                <div className="mini-panels">
                  {tabs.map(([label, Icon, title, text]: any) => (
                    <div className="mini-panel" key={label}>
                      <Icon size={18} />
                      <strong>{title}</strong>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="experience-ai-card">
                <div className="ai-avatar">
                  <Bot size={24} />
                </div>
                <div>
                  <strong>PISH AI recomienda:</strong>
                  <p>
                    “Este cliente suele comprar cada 28 días. Sugiero responder por
                    WhatsApp con talla M y ofrecer recompra del producto más vendido.”
                  </p>
                </div>
              </div>
            </main>
          </div>
        </div>

        <div className="experience-robot">
          <img src="/assets/robot/robot-tablet.png" alt="PISH AI" />
        </div>
      </div>
    </section>
  );
}
