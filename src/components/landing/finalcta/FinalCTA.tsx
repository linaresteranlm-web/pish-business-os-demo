// FinalCTA.tsx
"use client";
import { ArrowRight, CalendarDays, MessageCircle } from "lucide-react";

export function FinalCTA(){
  return (
    <section className="final-cta-section">
      <div className="final-cta-card">
        <div className="final-cta-content">
          <span>¿LISTO PARA DAR EL SIGUIENTE PASO?</span>
          <h2>Construyamos el ERP que hará crecer a PISH.</h2>
          <p>
            Desde la demo navegable hasta la implementación completa,
            SOLINT acompañará cada etapa del proyecto.
          </p>

          <div className="final-cta-actions">
            <a href="#agenda" className="cta-primary">
              <CalendarDays size={18}/>
              Agendar Demo
            </a>

            <a href="#contacto" className="cta-secondary">
              <MessageCircle size={18}/>
              Hablar por WhatsApp
              <ArrowRight size={16}/>
            </a>
          </div>
        </div>

        <div className="final-cta-glow"></div>
      </div>
    </section>
  );
}
