// src/components/landing/roadmap/ImplementationRoadmap.tsx
"use client";

import { CheckCircle2, ClipboardList, Code2, Database, Rocket, Sparkles } from "lucide-react";

const steps = [
  ["01", "Reunión de alcance", "Validamos necesidades, módulos, integraciones y prioridades.", ClipboardList],
  ["02", "Demo navegable", "Creamos una experiencia simulada con datos de PISH para validar el flujo.", Sparkles],
  ["03", "Arquitectura + BD", "Diseñamos base de datos, seguridad, roles, integraciones y estructura ERP.", Database],
  ["04", "Desarrollo por módulos", "Construimos CRM, Shopify, WhatsApp, inventario, producción y reportes.", Code2],
  ["05", "Pruebas + capacitación", "Probamos procesos reales, corregimos detalles y entrenamos al equipo.", CheckCircle2],
  ["06", "Salida a producción", "Publicamos el sistema en la nube con soporte inicial y mejoras continuas.", Rocket],
];

export function ImplementationRoadmap() {
  return (
    <section className="implementation-section">
      <div className="section-head">
        <span>IMPLEMENTACIÓN</span>
        <h2>Un proceso claro desde la idea hasta el ERP real</h2>
        <p>
          La propuesta no termina en una presentación. SOLINT acompañará a PISH desde
          el levantamiento de información hasta la puesta en producción.
        </p>
      </div>

      <div className="implementation-grid">
        {steps.map(([number, title, text, Icon]: any) => (
          <article className="implementation-card hover-premium" key={number}>
            <div className="implementation-number">{number}</div>
            <div className="implementation-icon">
              <Icon size={28} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
