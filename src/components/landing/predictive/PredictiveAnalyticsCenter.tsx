"use client";

import {
  Activity,
  AlertTriangle,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  LineChart,
  PackageSearch,
  PawPrint,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  UsersRound,
  Zap,
} from "lucide-react";

const forecasts = [
  ["Demanda total", "+18%", "Próximos 30 días", TrendingUp],
  ["Recompra", "184", "Clientes probables", PawPrint],
  ["Stock crítico", "12", "Productos en riesgo", AlertTriangle],
  ["Conversión", "+7.4%", "Proyección comercial", Target],
];

export function PredictiveAnalyticsCenter() {
  return (
    <section className="predictive-center-section" id="predictive-analytics">
      <div className="predictive-center-bg">
        <div className="predictive-center-grid" />
        <div className="predictive-center-glow glow-a" />
        <div className="predictive-center-glow glow-b" />
      </div>

      <div className="section-head predictive-center-head">
        <span>PREDICTIVE ANALYTICS CENTER</span>
        <h2>Anticipar lo que viene antes de que afecte la operación</h2>
        <p>
          SOLINT ONE analiza tendencias de ventas, recompra, inventario y producción
          para detectar oportunidades y riesgos con anticipación.
        </p>
      </div>

      <div className="predictive-center-shell">
        <div className="predictive-center-topbar">
          <div>
            <span>MODELO PREDICTIVO</span>
            <h3>PISH Forecast · Próximos 30 días</h3>
          </div>

          <div className="predictive-center-live">
            <i />
            Proyección actualizada
          </div>
        </div>

        <div className="predictive-forecast-grid">
          {forecasts.map(([label, value, detail, Icon]: any) => (
            <article key={label}>
              <div className="predictive-forecast-icon">
                <Icon size={21} />
              </div>
              <span>{label}</span>
              <strong>{value}</strong>
              <small>{detail}</small>
            </article>
          ))}
        </div>

        <div className="predictive-dashboard-grid">
          <section className="predictive-panel demand">
            <div className="predictive-panel-head">
              <div>
                <span>DEMANDA</span>
                <h3>Proyección por semana</h3>
              </div>
              <LineChart size={21} />
            </div>

            <div className="predictive-line-chart">
              <svg viewBox="0 0 700 260" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="predictiveArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#48a3ff" stopOpacity=".42" />
                    <stop offset="100%" stopColor="#48a3ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  className="predictive-area"
                  d="M0 220 C80 190,120 185,180 165 C250 140,280 155,345 120 C420 80,470 100,525 65 C590 35,640 52,700 25 L700 260 L0 260 Z"
                />
                <path
                  className="predictive-line"
                  d="M0 220 C80 190,120 185,180 165 C250 140,280 155,345 120 C420 80,470 100,525 65 C590 35,640 52,700 25"
                />
                {[0,180,345,525,700].map((x, index) => (
                  <circle key={x} cx={x} cy={[220,165,120,65,25][index]} r="6" />
                ))}
              </svg>
            </div>

            <div className="predictive-chart-legend">
              <span><i /> Demanda proyectada</span>
              <strong>+18%</strong>
            </div>
          </section>

          <section className="predictive-panel risk">
            <div className="predictive-panel-head">
              <div>
                <span>RIESGO</span>
                <h3>Productos con posible quiebre</h3>
              </div>
              <PackageSearch size={21} />
            </div>

            <div className="predictive-risk-list">
              {[
                ["Arnés talla M", 92, "Crítico"],
                ["Fajín talla S", 78, "Alto"],
                ["Pañuelo talla M", 64, "Medio"],
                ["Correa clásica", 42, "Bajo"],
              ].map(([name, level, state]: any) => (
                <div key={name}>
                  <span>{name}</span>
                  <div><i style={{ width: `${level}%` }} /></div>
                  <strong>{state}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="predictive-panel segments">
            <div className="predictive-panel-head">
              <div>
                <span>CLIENTES</span>
                <h3>Segmentos predictivos</h3>
              </div>
              <UsersRound size={21} />
            </div>

            <div className="predictive-segment-list">
              {[
                ["Alta recompra", "184 clientes", "31%"],
                ["Riesgo de abandono", "42 clientes", "8%"],
                ["Ticket creciente", "96 clientes", "17%"],
                ["Nuevos compradores", "128 clientes", "23%"],
              ].map(([segment, clients, value]) => (
                <div key={segment}>
                  <div>
                    <strong>{segment}</strong>
                    <span>{clients}</span>
                  </div>
                  <em>{value}</em>
                </div>
              ))}
            </div>
          </section>

          <section className="predictive-panel ai">
            <div className="predictive-panel-head">
              <div>
                <span>PISH AI</span>
                <h3>Recomendación predictiva</h3>
              </div>
              <BrainCircuit size={21} />
            </div>

            <div className="predictive-ai-card">
              <Sparkles size={26} />
              <p>
                Aumentar producción de talla M en 80 unidades y activar campaña de
                recompra para 184 clientes antes del próximo pico de demanda.
              </p>
              <div><CheckCircle2 size={16} /> Acción sugerida</div>
            </div>
          </section>

          <section className="predictive-panel scenarios">
            <div className="predictive-panel-head">
              <div>
                <span>ESCENARIOS</span>
                <h3>Qué pasaría si...</h3>
              </div>
              <Activity size={21} />
            </div>

            <div className="predictive-scenario-list">
              {[
                ["Aumentar stock 20%", "+12% ventas", TrendingUp],
                ["Reducir producción", "-9% disponibilidad", TrendingDown],
                ["Campaña recompra", "+7.4% conversión", Target],
                ["Mejorar despacho", "-18% tiempos", Clock3],
              ].map(([title, result, Icon]: any) => (
                <div key={title}>
                  <Icon size={18} />
                  <span>{title}</span>
                  <strong>{result}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="predictive-panel confidence">
            <div className="predictive-panel-head">
              <div>
                <span>CONFIANZA DEL MODELO</span>
                <h3>Precisión estimada</h3>
              </div>
              <BarChart3 size={21} />
            </div>

            <div className="predictive-confidence-ring">
              <div>
                <strong>91%</strong>
                <span>Confianza</span>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="predictive-benefits">
        <article><TrendingUp size={24}/><span>Proyección</span><h3>Demanda futura</h3><p>Anticipa qué productos tendrán mayor movimiento.</p></article>
        <article><AlertTriangle size={24}/><span>Prevención</span><h3>Riesgos antes del quiebre</h3><p>Detecta inventario y operación que requieren atención.</p></article>
        <article><UsersRound size={24}/><span>Clientes</span><h3>Recompra y abandono</h3><p>Identifica quién podría volver a comprar o perder interés.</p></article>
        <article><Zap size={24}/><span>Acción</span><h3>Escenarios comparables</h3><p>Evalúa decisiones antes de ejecutarlas.</p></article>
      </div>

      <div className="predictive-summary">
        <div className="predictive-summary-copy">
          <BrainCircuit size={29}/>
          <div>
            <span>DECISIONES ANTICIPADAS</span>
            <h3>La gerencia deja de reaccionar y empieza a anticiparse.</h3>
            <p>
              Las predicciones convierten datos históricos y señales actuales en una
              guía práctica para ventas, inventario y producción.
            </p>
          </div>
        </div>

        <div className="predictive-summary-metrics">
          <div><strong>91%</strong><span>Confianza</span></div>
          <div><strong>30 d</strong><span>Horizonte</span></div>
          <div><strong>4</strong><span>Escenarios</span></div>
        </div>
      </div>

      <div className="predictive-trust-strip">
        <div><CheckCircle2 size={18}/>Demanda</div>
        <div><CheckCircle2 size={18}/>Recompra</div>
        <div><CheckCircle2 size={18}/>Riesgo</div>
        <div><CheckCircle2 size={18}/>Escenarios</div>
        <div><CheckCircle2 size={18}/>Recomendaciones</div>
      </div>
    </section>
  );
}
