// src/components/landing/pricing/PricingPackages.tsx
"use client";

import { CheckCircle2, Crown, Rocket, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Demo Comercial",
    icon: Sparkles,
    price: "Presentación",
    text: "Ideal para validar la visión con PISH antes de iniciar el desarrollo.",
    items: ["Landing premium", "Demo visual", "Alcance preliminar", "Reunión de validación"],
  },
  {
    name: "Demo Navegable",
    icon: Rocket,
    price: "Siguiente etapa",
    text: "Simulación funcional con módulos, datos y experiencia real de uso.",
    items: ["CRM simulado", "Shopify simulado", "WhatsApp simulado", "Dashboard BI", "PISH AI visual"],
    featured: true,
  },
  {
    name: "ERP Completo",
    icon: Crown,
    price: "Proyecto real",
    text: "Desarrollo completo con base de datos, roles, seguridad e integraciones.",
    items: ["Backend + BD", "Frontend enterprise", "Integraciones reales", "Usuarios y permisos", "Soporte inicial"],
  },
];

export function PricingPackages() {
  return (
    <section className="pricing-section">
      <div className="section-head">
        <span>INVERSIÓN POR ETAPAS</span>
        <h2>Una propuesta escalable: primero validamos, luego construimos</h2>
        <p>
          El proyecto puede avanzar por fases para reducir riesgo, validar la experiencia
          con el cliente y luego desarrollar el sistema real con mayor precisión.
        </p>
      </div>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <article className={`pricing-card hover-premium ${plan.featured ? "featured" : ""}`} key={plan.name}>
            <div className="pricing-icon">
              <plan.icon size={30} />
            </div>

            <h3>{plan.name}</h3>
            <strong>{plan.price}</strong>
            <p>{plan.text}</p>

            <ul>
              {plan.items.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
