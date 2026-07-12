// src/components/landing/sections/ModulesSection.tsx
"use client";

import {
  ChevronRight,
  LineChart,
  MessageCircle,
  Package,
  PawPrint,
  ShoppingBag,
  Warehouse,
} from "lucide-react";
import { Stagger } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";

const modules = [
  {
    icon: PawPrint,
    title: "CRM Clientes + Mascotas",
    text: "Conoce clientes, mascotas, tallas, compras, preferencias y recompra.",
    tag: "Relación",
  },
  {
    icon: ShoppingBag,
    title: "Shopify Integrado",
    text: "Pedidos, clientes y productos sincronizados con la operación.",
    tag: "Ecommerce",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Business",
    text: "Atiende consultas, registra conversaciones y convierte mensajes en ventas.",
    tag: "Ventas",
  },
  {
    icon: Package,
    title: "Pedidos + Producción",
    text: "De la venta al despacho con control operativo completo.",
    tag: "Operación",
  },
  {
    icon: Warehouse,
    title: "Inventario",
    text: "Stock, insumos, productos terminados, alertas y movimientos.",
    tag: "Control",
  },
  {
    icon: LineChart,
    title: "Reportes BI",
    text: "Ventas, clientes, productos top, canales, márgenes y rentabilidad.",
    tag: "Decisión",
  },
];

export function ModulesSection() {
  return (
    <section id="modulos" className="section section-modules-v235">
      <Reveal>
        <div className="section-head">
          <span>MÓDULOS PRINCIPALES</span>
          <h2>
            Todo lo que PISH necesita en una plataforma{" "}
            <b>simple, visual e inteligente</b>
          </h2>
          <p>
            Cada módulo está pensado para trabajar más rápido, con menos errores
            y con información clara para tomar mejores decisiones.
          </p>
        </div>
      </Reveal>

      <Stagger className="modules-grid-v235">
        {modules.map((m) => (
          <article className="module-card-v235 hover-premium motion-shimmer" key={m.title}>
            <div className="card-glow-v235" />
            <div className="module-top-v235">
              <div className="module-icon-v235">
                <m.icon size={30} />
              </div>
              <span>{m.tag}</span>
            </div>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
            <button>
              Ver más <ChevronRight size={18} />
            </button>
          </article>
        ))}
      </Stagger>
    </section>
  );
}
