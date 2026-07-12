// src/components/landing/command/AICommandLiveKPIs.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bot,
  Boxes,
  BrainCircuit,
  ChartNoAxesCombined,
  CheckCircle2,
  Factory,
  MessageCircle,
  PackageCheck,
  PawPrint,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  UsersRound,
  Zap,
} from "lucide-react";

type LiveState = {
  sales: number;
  orders: number;
  clients: number;
  stockCritical: number;
  production: number;
  repeatRate: number;
};

const feed = [
  "Nuevo pedido Shopify #P-1052",
  "PISH AI identificó recompra probable",
  "Inventario confirmó talla M",
  "Producción recibió orden sugerida",
  "WhatsApp respondió con contexto del cliente",
  "Dashboard ejecutivo actualizado",
];

export function AICommandLiveKPIs() {
  const [state, setState] = useState<LiveState>({
    sales: 78540,
    orders: 1482,
    clients: 2450,
    stockCritical: 12,
    production: 85,
    repeatRate: 31,
  });

  const [feedIndex, setFeedIndex] = useState(0);
  const [productionStatus, setProductionStatus] = useState<
    "Pendiente" | "En proceso" | "Finalizado"
  >("Pendiente");

  useEffect(() => {
    const kpiTimer = window.setInterval(() => {
      setState((current) => ({
        sales: current.sales + 120,
        orders: current.orders + 1,
        clients: current.clients + (current.orders % 3 === 0 ? 1 : 0),
        stockCritical: current.stockCritical > 8 ? current.stockCritical - 1 : 12,
        production: current.production >= 96 ? 85 : current.production + 1,
        repeatRate: current.repeatRate >= 36 ? 31 : current.repeatRate + 1,
      }));
    }, 2600);

    const feedTimer = window.setInterval(() => {
      setFeedIndex((current) => (current + 1) % feed.length);
    }, 2200);

    const statusTimer = window.setInterval(() => {
      setProductionStatus((current) =>
        current === "Pendiente"
          ? "En proceso"
          : current === "En proceso"
          ? "Finalizado"
          : "Pendiente"
      );
    }, 3200);

    return () => {
      window.clearInterval(kpiTimer);
      window.clearInterval(feedTimer);
      window.clearInterval(statusTimer);
    };
  }, []);

  const currency = useMemo(
    () =>
      new Intl.NumberFormat("es-PE", {
        style: "currency",
        currency: "PEN",
        maximumFractionDigits: 0,
      }),
    []
  );

  const kpis = [
    {
      label: "Ventas del mes",
      value: currency.format(state.sales),
      change: "+23.5%",
      icon: TrendingUp,
      tone: "blue",
    },
    {
      label: "Pedidos activos",
      value: state.orders.toLocaleString("es-PE"),
      change: "+18.2%",
      icon: PackageCheck,
      tone: "purple",
    },
    {
      label: "Clientes",
      value: state.clients.toLocaleString("es-PE"),
      change: "+15.2%",
      icon: UsersRound,
      tone: "green",
    },
    {
      label: "Stock crítico",
      value: String(state.stockCritical),
      change: "Revisión IA",
      icon: Boxes,
      tone: "orange",
    },
    {
      label: "Producción",
      value: `${state.production}%`,
      change: productionStatus,
      icon: Factory,
      tone: "cyan",
    },
    {
      label: "Recompra",
      value: `${state.repeatRate}%`,
      change: "+8.4%",
      icon: PawPrint,
      tone: "pink",
    },
  ];

  return (
    <section className="command-live-section" id="command-live-kpis">
      <div className="command-live-bg">
        <div className="command-live-grid" />
        <div className="command-live-glow live-glow-one" />
        <div className="command-live-glow live-glow-two" />
      </div>

      <div className="section-head command-live-head">
        <span>KPIs VIVOS</span>
        <h2>El centro ejecutivo cambia mientras el negocio opera</h2>
        <p>
          Los indicadores, alertas y estados responden automáticamente al flujo
          comercial y operativo de PISH.
        </p>
      </div>

      <div className="command-live-shell">
        <div className="live-console-topbar">
          <div className="console-lights">
            <i />
            <i />
            <i />
          </div>

          <div className="console-title">
            <Sparkles size={17} />
            SOLINT ONE · Executive Command
          </div>

          <div className="console-status">
            <span />
            En vivo
          </div>
        </div>

        <div className="command-live-body">
          <aside className="command-live-sidebar">
            {[
              ["Resumen", Zap],
              ["Clientes", UsersRound],
              ["CRM Mascotas", PawPrint],
              ["Pedidos", ShoppingBag],
              ["Inventario", Boxes],
              ["Producción", Factory],
              ["PISH AI", Bot],
            ].map(([label, Icon]: any, index) => (
              <div
                key={label}
                className={`command-live-nav ${index === 0 ? "active" : ""}`}
              >
                <Icon size={17} />
                <span>{label}</span>
              </div>
            ))}
          </aside>

          <main className="command-live-main">
            <div className="live-kpi-grid">
              {kpis.map((kpi) => (
                <article
                  className={`live-kpi-card tone-${kpi.tone}`}
                  key={kpi.label}
                >
                  <div className="live-kpi-head">
                    <div className="live-kpi-icon">
                      <kpi.icon size={20} />
                    </div>
                    <Activity size={16} />
                  </div>

                  <span>{kpi.label}</span>
                  <strong>{kpi.value}</strong>
                  <small>{kpi.change}</small>
                </article>
              ))}
            </div>

            <div className="live-executive-grid">
              <section className="live-panel live-sales-panel">
                <div className="live-panel-title">
                  <div>
                    <span>Rendimiento comercial</span>
                    <h3>Ventas en tiempo real</h3>
                  </div>
                  <strong>+21.8%</strong>
                </div>

                <div className="live-chart-bars">
                  {[42, 68, 54, 82, 64, 92, 74, 100, 79, 94, 70, 88].map(
                    (height, index) => (
                      <i
                        key={index}
                        style={{
                          height: `${Math.min(
                            100,
                            height + ((state.orders + index) % 8)
                          )}%`,
                        }}
                      />
                    )
                  )}
                </div>
              </section>

              <section className="live-panel live-ai-panel">
                <div className="live-ai-orb">
                  <Bot size={28} />
                </div>
                <span>PISH AI</span>
                <h3>Recomendación ejecutiva</h3>
                <p>
                  Producir 80 unidades talla M y activar campaña de recompra para
                  clientes con más de 28 días desde su última compra.
                </p>
                <div className="live-ai-action">
                  <CheckCircle2 size={17} />
                  Acción sugerida lista
                </div>
              </section>

              <section className="live-panel live-feed-panel">
                <div className="live-panel-title compact">
                  <div>
                    <span>Actividad</span>
                    <h3>Flujo reciente</h3>
                  </div>
                  <MessageCircle size={20} />
                </div>

                <div className="activity-feed">
                  {feed.map((item, index) => (
                    <div
                      key={item}
                      className={`activity-row ${
                        index === feedIndex ? "active" : ""
                      }`}
                    >
                      <i />
                      <div>
                        <strong>{item}</strong>
                        <span>Hace pocos segundos</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="live-panel live-production-panel">
                <div className="live-panel-title compact">
                  <div>
                    <span>Producción</span>
                    <h3>Orden OP-208</h3>
                  </div>
                  <Factory size={20} />
                </div>

                <div className="production-progress">
                  <div className="production-track">
                    <span style={{ width: `${state.production}%` }} />
                  </div>
                  <strong>{state.production}% completado</strong>
                </div>

                <div className="production-status">
                  <i />
                  {productionStatus}
                </div>
              </section>

              <section className="live-panel live-channel-panel">
                <div className="live-panel-title compact">
                  <div>
                    <span>Canales</span>
                    <h3>Distribución de ventas</h3>
                  </div>
                  <ChartNoAxesCombined size={20} />
                </div>

                <div className="live-donut">
                  <div />
                </div>

                <div className="channel-legend">
                  <span><i className="shopify" /> Shopify 55%</span>
                  <span><i className="whatsapp" /> WhatsApp 25%</span>
                  <span><i className="store" /> Tienda 20%</span>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>

      <div className="live-command-summary">
        <div>
          <BrainCircuit size={22} />
          <span>IA conectada</span>
          <strong>7 módulos analizados</strong>
        </div>

        <div>
          <MessageCircle size={22} />
          <span>Conversaciones</span>
          <strong>18 oportunidades activas</strong>
        </div>

        <div>
          <Boxes size={22} />
          <span>Inventario</span>
          <strong>{state.stockCritical} alertas críticas</strong>
        </div>

        <div>
          <ChartNoAxesCombined size={22} />
          <span>BI ejecutivo</span>
          <strong>Actualización automática</strong>
        </div>
      </div>
    </section>
  );
}
