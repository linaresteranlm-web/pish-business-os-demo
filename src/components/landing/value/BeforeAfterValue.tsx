// src/components/landing/value/BeforeAfterValue.tsx
"use client";

import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  MessageCircle,
  PackageSearch,
  Sparkles,
  TrendingUp,
  UsersRound,
} from "lucide-react";

const before = [
  ["Pedidos dispersos", "Shopify, WhatsApp y control manual sin una sola vista.", MessageCircle],
  ["Stock poco visible", "Riesgo de vender sin disponibilidad o producir tarde.", PackageSearch],
  ["Reportes manuales", "Excel, cruces y cálculos que toman tiempo.", FileSpreadsheet],
  ["Atención sin contexto", "El equipo responde sin ver historial, mascota o recompra.", UsersRound],
];

const after = [
  ["Todo conectado", "Ventas, CRM, inventario, producción y BI en un solo flujo.", CheckCircle2],
  ["Alertas inteligentes", "PISH AI avisa stock crítico, pedidos y oportunidades.", Sparkles],
  ["Decisiones rápidas", "Dashboards vivos con indicadores comerciales y operativos.", TrendingUp],
  ["Menos tiempo perdido", "El equipo trabaja con información lista para actuar.", Clock],
];

export function BeforeAfterValue() {
  return (
    <section className="before-after-section">
      <div className="section-head">
        <span>ANTES VS DESPUÉS</span>
        <h2>La diferencia entre operar con esfuerzo y operar con inteligencia</h2>
        <p>
          Esta comparación ayuda al cliente a entender el valor real del sistema:
          menos desorden, menos tareas manuales y más control sobre el negocio.
        </p>
      </div>

      <div className="comparison-shell">
        <div className="comparison-column before">
          <div className="comparison-title">
            <AlertTriangle size={24} />
            <div>
              <span>ANTES</span>
              <h3>Trabajo manual y datos dispersos</h3>
            </div>
          </div>

          <div className="comparison-list">
            {before.map(([title, text, Icon]: any) => (
              <article className="comparison-item" key={title}>
                <div className="comparison-icon">
                  <Icon size={22} />
                </div>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="comparison-middle">
          <div className="bridge-orb">
            <img src="/assets/robot/robot-icon.png" alt="PISH AI" />
          </div>
          <ArrowRight size={34} />
          <span>SOLINT ONE</span>
        </div>

        <div className="comparison-column after">
          <div className="comparison-title">
            <CheckCircle2 size={24} />
            <div>
              <span>DESPUÉS</span>
              <h3>Una operación conectada por IA</h3>
            </div>
          </div>

          <div className="comparison-list">
            {after.map(([title, text, Icon]: any) => (
              <article className="comparison-item" key={title}>
                <div className="comparison-icon">
                  <Icon size={22} />
                </div>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="value-summary-card">
        <div>
          <span>VALOR PARA PISH</span>
          <h3>El equipo no solo tendrá un sistema: tendrá claridad operativa.</h3>
          <p>
            La plataforma permitirá ver qué pasa, qué falta, qué se debe producir,
            qué cliente necesita atención y qué decisiones debe tomar la gerencia.
          </p>
        </div>

        <div className="summary-kpis">
          <div><strong>-60%</strong><span>Trabajo manual</span></div>
          <div><strong>+35%</strong><span>Orden comercial</span></div>
          <div><strong>24/7</strong><span>Asistente IA</span></div>
        </div>
      </div>
    </section>
  );
}
