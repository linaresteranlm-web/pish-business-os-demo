// src/components/landing/forms/DemoForm.tsx
"use client";

import { useState } from "react";
import {
  Building2,
  CalendarDays,
  CheckCircle2,
  Mail,
  Phone,
  Send,
  Sparkles,
  User,
} from "lucide-react";

export function DemoFormSection() {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [selectedModules, setSelectedModules] = useState<string[]>([
    "CRM Mascotas",
    "Shopify",
    "WhatsApp",
    "PISH AI",
  ]);

  const modules = [
    "CRM Mascotas",
    "Shopify",
    "WhatsApp",
    "Inventario",
    "Producción",
    "Reportes BI",
    "PISH AI",
  ];

  function toggleModule(module: string) {
    setSelectedModules((current) =>
      current.includes(module)
        ? current.filter((item) => item !== module)
        : [...current, module]
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("success");

    window.setTimeout(() => {
      setStatus("idle");
    }, 4200);
  }

  return (
    <section id="agenda" className="demo-form-section">
      {status === "success" && (
        <div className="demo-toast">
          <CheckCircle2 size={20} />
          Solicitud registrada. En el sistema real esto irá al CRM de SOLINT.
        </div>
      )}

      <div className="demo-form-card">
        <div className="demo-form-copy">
          <span>SOLICITA UNA DEMO</span>
          <h2>Conversemos sobre el sistema ideal para PISH</h2>
          <p>
            Completa tus datos y prepararemos una demo enfocada en ventas,
            clientes, mascotas, inventario, Shopify, WhatsApp y automatización
            con IA.
          </p>

          <div className="demo-benefits">
            <div><CheckCircle2 size={18} /> Demo personalizada</div>
            <div><CheckCircle2 size={18} /> Alcance preliminar</div>
            <div><CheckCircle2 size={18} /> Recomendaciones técnicas</div>
          </div>
        </div>

        <form className="demo-form" onSubmit={handleSubmit}>
          <label>
            <span><User size={17} /> Nombre</span>
            <input required placeholder="Nombre y apellido" />
          </label>

          <label>
            <span><Building2 size={17} /> Empresa</span>
            <input required placeholder="PISH" />
          </label>

          <label>
            <span><Mail size={17} /> Correo</span>
            <input required type="email" placeholder="correo@empresa.com" />
          </label>

          <label>
            <span><Phone size={17} /> WhatsApp</span>
            <input required placeholder="+51 999 999 999" />
          </label>

          <div className="module-picker">
            <strong>Módulos de interés</strong>
            <div>
              {modules.map((module) => (
                <button
                  type="button"
                  key={module}
                  className={selectedModules.includes(module) ? "selected" : ""}
                  onClick={() => toggleModule(module)}
                >
                  {module}
                </button>
              ))}
            </div>
          </div>

          <label>
            <span><CalendarDays size={17} /> Fecha tentativa</span>
            <input type="date" />
          </label>

          <label>
            <span><Sparkles size={17} /> Prioridad</span>
            <select defaultValue="Demo comercial">
              <option>Demo comercial</option>
              <option>Demo técnica</option>
              <option>Propuesta económica</option>
              <option>Implementación completa</option>
            </select>
          </label>

          <button className="submit-demo motion-shimmer" type="submit">
            <Send size={18} /> Solicitar demo
          </button>
        </form>
      </div>
    </section>
  );
}
