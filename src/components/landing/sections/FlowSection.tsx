// src/components/landing/sections/FlowSection.tsx
"use client";

import {
  ChevronRight,
  Heart,
  MessageCircle,
  Package,
  ShoppingBag,
  UsersRound,
  Warehouse,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";

export function FlowSection() {
  return (
    <section className="flow-section-v235">
      <Reveal>
        <div className="section-head">
          <span>CÓMO FUNCIONA</span>
          <h2>De la venta al despacho, todo conectado</h2>
        </div>
      </Reveal>

      <Stagger className="flow-v235">
        {[
          ["Shopify", ShoppingBag],
          ["WhatsApp", MessageCircle],
          ["CRM", UsersRound],
          ["Pedido", Package],
          ["Inventario", Warehouse],
          ["Recompra", Heart],
        ].map(([label, Icon]: any, i) => (
          <div className="flow-item-v235 hover-premium" key={label}>
            <div className="flow-icon-v235">
              <Icon size={30} />
            </div>
            <p>{label}</p>
            {i < 5 && <ChevronRight className="flow-arrow-v235" size={22} />}
          </div>
        ))}
      </Stagger>
    </section>
  );
}
