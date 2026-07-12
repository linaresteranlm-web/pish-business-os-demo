"use client";

import {
  ArrowUp,
  BarChart3,
  Bot,
  CheckCircle2,
  Home,
  Layers3,
  ListTree,
  Rocket,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const sections = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "modulos", label: "Módulos", icon: Layers3 },
  { id: "detalle-crm", label: "Detalle", icon: ListTree },
  { id: "pish-ai", label: "PISH AI", icon: Bot },
  { id: "beneficios", label: "Beneficios", icon: BarChart3 },
  { id: "implementacion", label: "Implementación", icon: Rocket },
];

export function ClientReadingPolish() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("inicio");
  const [showTop, setShowTop] = useState(false);

  const validSections = useMemo(
    () => sections.filter((section) => typeof document === "undefined" || document.getElementById(section.id)),
    []
  );

  useEffect(() => {
    const updateReadingState = () => {
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const nextProgress =
        documentHeight > 0
          ? Math.min(100, Math.max(0, (window.scrollY / documentHeight) * 100))
          : 0;

      setProgress(nextProgress);
      setShowTop(window.scrollY > 760);

      const current = sections
        .map((section) => {
          const element = document.getElementById(section.id);
          if (!element) return null;

          return {
            id: section.id,
            distance: Math.abs(element.getBoundingClientRect().top - 170),
            top: element.getBoundingClientRect().top,
          };
        })
        .filter(Boolean)
        .filter((section) => section!.top <= window.innerHeight * 0.55)
        .sort((a, b) => a!.distance - b!.distance)[0];

      if (current?.id) {
        setActiveSection(current.id);
      }
    };

    updateReadingState();

    window.addEventListener("scroll", updateReadingState, { passive: true });
    window.addEventListener("resize", updateReadingState);

    return () => {
      window.removeEventListener("scroll", updateReadingState);
      window.removeEventListener("resize", updateReadingState);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const offset = 118;
    const top = element.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div
        className="crp-progress"
        aria-label={`Progreso de lectura: ${Math.round(progress)}%`}
      >
        <span style={{ width: `${progress}%` }} />
      </div>

      <nav className="crp-sticky-nav" aria-label="Navegación de la presentación">
        <div className="crp-sticky-brand">
          <span>PISH</span>
          <small>Presentación</small>
        </div>

        <div className="crp-sticky-links">
          {validSections.map((section) => {
            const Icon = section.icon;
            const active =
              activeSection === section.id ||
              (section.id === "detalle-crm" &&
                activeSection.startsWith("detalle-"));

            return (
              <button
                type="button"
                className={active ? "active" : ""}
                key={section.id}
                onClick={() => scrollToSection(section.id)}
              >
                <Icon size={15} />
                <span>{section.label}</span>
              </button>
            );
          })}
        </div>

        <div className="crp-sticky-status">
          <CheckCircle2 size={16} />
          <span>{Math.round(progress)}% revisado</span>
        </div>
      </nav>

      <aside className="crp-reading-guide" aria-label="Guía de lectura">
        <span>GUÍA DE LECTURA</span>
        <strong>
          Revisa primero la visión general y luego explora cada módulo.
        </strong>
        <small>
          La propuesta es conceptual y se ajustará con los procesos reales de PISH.
        </small>
      </aside>

      <button
        type="button"
        className={`crp-back-to-top ${showTop ? "visible" : ""}`}
        onClick={() => scrollToSection("inicio")}
        aria-label="Volver al inicio"
        title="Volver al inicio"
      >
        <ArrowUp size={20} />
      </button>
    </>
  );
}
