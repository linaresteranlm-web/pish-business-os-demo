"use client";

import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Home,
  Minimize2,
  MonitorPlay,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type PresentationControlsProps = {
  activeSection?: string;
  sections?: string[];
  onSectionChange?: (section: string) => void;
  compact?: boolean;
};

export function PresentationControls({
  activeSection,
  sections = [],
  onSectionChange,
  compact = false,
}: PresentationControlsProps) {
  const [open, setOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const currentIndex = useMemo(
    () => Math.max(0, sections.findIndex((section) => section === activeSection)),
    [activeSection, sections]
  );

  useEffect(() => {
    const onFullscreenChange = () => {
      setFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", onFullscreenChange);

    const footer = document.querySelector<HTMLElement>(".fcl-footer, .ped-footer");
    const observer = footer ? new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setOpen(false);
    }, { threshold: 0.08 }) : null;
    if (footer && observer) observer.observe(footer);

    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      observer?.disconnect();
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // The browser may block fullscreen outside a direct user gesture.
    }
  };

  const goTo = (offset: number) => {
    if (!onSectionChange || sections.length === 0) return;
    const nextIndex = Math.min(
      sections.length - 1,
      Math.max(0, currentIndex + offset)
    );
    onSectionChange(sections[nextIndex]);
  };

  if (!open) {
    return (
      <button
        type="button"
        className="pdr-reopen"
        onClick={() => setOpen(true)}
        aria-label="Mostrar controles de presentación"
      >
        <MonitorPlay size={17} />
      </button>
    );
  }

  return (
    <aside className={`pdr-controls ${compact ? "compact" : ""}`}>
      <div className="pdr-title">
        <MonitorPlay size={16} />
        <span>
          <strong>Demo Ready</strong>
          <small>Modo presentación</small>
        </span>
      </div>

      {!compact && sections.length > 0 && (
        <div className="pdr-navigation">
          <button
            type="button"
            onClick={() => goTo(-1)}
            disabled={currentIndex <= 0}
            aria-label="Módulo anterior"
          >
            <ChevronLeft size={16} />
          </button>

          <span>
            <strong>{activeSection}</strong>
            <small>{currentIndex + 1} de {sections.length}</small>
          </span>

          <button
            type="button"
            onClick={() => goTo(1)}
            disabled={currentIndex >= sections.length - 1}
            aria-label="Siguiente módulo"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      <div className="pdr-actions">
        <a href="/" aria-label="Volver a la landing">
          <Home size={15} />
        </a>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={fullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
        >
          {fullscreen ? <Minimize2 size={15} /> : <Expand size={15} />}
        </button>

        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Ocultar controles"
        >
          <X size={15} />
        </button>
      </div>
    </aside>
  );
}
