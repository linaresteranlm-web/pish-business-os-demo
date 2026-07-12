"use client";

import { CheckCircle2, ChevronDown, ChevronUp, MonitorSmartphone, ShieldCheck, Zap } from "lucide-react";
import { useEffect, useState } from "react";

type QualityState = { responsive: boolean; reducedMotion: boolean; online: boolean };

export function PresentationQualityStatus() {
  const [state, setState] = useState<QualityState>({ responsive: true, reducedMotion: false, online: true });
  const [open, setOpen] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateState = () => setState({
      responsive: window.innerWidth >= 320,
      reducedMotion: motionQuery.matches,
      online: navigator.onLine,
    });
    updateState();
    window.addEventListener("resize", updateState);
    window.addEventListener("online", updateState);
    window.addEventListener("offline", updateState);
    motionQuery.addEventListener("change", updateState);

    const footer = document.querySelector(".fcl-footer, .ped-footer, footer");
    const observer = footer ? new IntersectionObserver(([entry]) => {
      setNearFooter(entry.isIntersecting);
      if (entry.isIntersecting) setOpen(false);
    }, { threshold: 0.08 }) : null;
    if (footer && observer) observer.observe(footer);

    return () => {
      window.removeEventListener("resize", updateState);
      window.removeEventListener("online", updateState);
      window.removeEventListener("offline", updateState);
      motionQuery.removeEventListener("change", updateState);
      observer?.disconnect();
    };
  }, []);

  return (
    <aside className={`pqs-status ${open ? "is-open" : "is-collapsed"} ${nearFooter ? "near-footer" : ""}`} aria-label="Estado de calidad de la presentación">
      <button type="button" className="pqs-toggle" onClick={() => setOpen(v => !v)} aria-expanded={open}>
        <CheckCircle2 size={14} />
        <span>Presentación lista</span>
        {open ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
      </button>
      {open && (
        <div className="pqs-details">
          <span title="Diseño adaptable"><MonitorSmartphone size={13} />{state.responsive ? "Responsive" : "Revisar ancho"}</span>
          <span title="Accesibilidad de movimiento"><ShieldCheck size={13} />{state.reducedMotion ? "Movimiento reducido" : "Motion activo"}</span>
          <span title="Estado de conexión"><Zap size={13} />{state.online ? "Online" : "Offline"}</span>
        </div>
      )}
    </aside>
  );
}
