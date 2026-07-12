"use client";

import Image from "next/image";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BellRing,
  Bot,
  Boxes,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  Factory,
  HeartPulse,
  MessageCircle,
  PackageCheck,
  PawPrint,
  Radar,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  UsersRound,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { PremiumAnalyticsShowcase } from "@/design-system/charts/PremiumAnalyticsShowcase";

type TimelineEvent = {
  time: string;
  title: string;
  detail: string;
  icon: typeof Activity;
  tone: "blue" | "green" | "purple" | "orange";
};

const timeline: TimelineEvent[] = [
  { time: "09:31", title: "Shopify", detail: "Nuevo pedido #5142", icon: ShoppingBag, tone: "green" },
  { time: "09:34", title: "Inventario", detail: "Salida: Arnés Azul M", icon: Boxes, tone: "blue" },
  { time: "09:37", title: "Producción", detail: "Comenzó OP-214", icon: Factory, tone: "orange" },
  { time: "09:42", title: "WhatsApp", detail: "Nueva consulta recibida", icon: MessageCircle, tone: "green" },
  { time: "09:44", title: "CRM", detail: "Nueva mascota: Luna", icon: PawPrint, tone: "purple" },
  { time: "09:51", title: "Pago", detail: "Yape confirmado", icon: CircleDollarSign, tone: "blue" },
];

const kpis = [
  ["Ventas", "S/ 84,250", "+28%", CircleDollarSign],
  ["Pedidos", "124", "+18%", ShoppingBag],
  ["Recompra", "184", "clientes", UsersRound],
  ["Shopify", "56", "nuevos", PackageCheck],
  ["WhatsApp", "9", "pendientes", MessageCircle],
  ["Inventario", "12", "críticos", Boxes],
];

const health = [
  ["Ventas", 98],
  ["Inventario", 95],
  ["Clientes", 96],
  ["Producción", 91],
  ["Finanzas", 93],
];

const heatmap = [
  ["Lun", [2, 4, 5, 7, 8, 7, 5, 3]],
  ["Mar", [3, 5, 6, 8, 9, 7, 6, 4]],
  ["Mié", [4, 7, 8, 9, 10, 9, 7, 5]],
  ["Jue", [3, 6, 7, 8, 9, 8, 6, 4]],
  ["Vie", [5, 7, 9, 10, 9, 8, 7, 5]],
  ["Sáb", [2, 4, 6, 7, 6, 5, 4, 3]],
];

export default function PishCommandCenter() {
  const [selectedMetric, setSelectedMetric] = useState("Ventas");
  const [aiState, setAiState] = useState<"monitoring" | "normal">("monitoring");

  const selectedHealth = useMemo(
    () => health.find(([label]) => label === selectedMetric) ?? health[0],
    [selectedMetric]
  );

  const toggleAI = () => {
    setAiState((current) => (current === "monitoring" ? "normal" : "monitoring"));
  };

  return (
    <section className="pcc-shell">
      <header className="pcc-hero">
        <div>
          <span><Sparkles size={15} /> COMMAND CENTER</span>
          <h1>Buenos días, Miriam.</h1>
          <p>Todo esto ocurrió mientras dormías. La operación está activa y bajo control.</p>
        </div>

        <div className="pcc-hero-status">
          <i />
          <span>
            <strong>Operación en vivo</strong>
            <small>Actualizado hace 12 segundos</small>
          </span>
        </div>
      </header>

      <section className="pcc-kpi-grid">
        {kpis.map(([label, value, detail, Icon]) => (
          <button type="button" key={String(label)} onClick={() => setSelectedMetric(String(label))}>
            <div><Icon size={19} /></div>
            <span>{String(label)}</span>
            <strong>{String(value)}</strong>
            <small>{String(detail)}</small>
          </button>
        ))}
      </section>

      <section className="pcc-editorial-grid">
        <article className="pcc-card pcc-live-feed">
          <div className="pcc-card-head">
            <div><span>ACTIVIDAD EN VIVO</span><h2>Lo que está ocurriendo ahora</h2></div>
            <div className="pcc-live-indicator"><i /> En vivo</div>
          </div>

          <div className="pcc-feed-list">
            {timeline.map((event) => {
              const Icon = event.icon;
              return (
                <div className={`pcc-feed-row tone-${event.tone}`} key={`${event.time}-${event.title}`}>
                  <time>{event.time}</time>
                  <div><Icon size={16} /></div>
                  <span><strong>{event.title}</strong><small>{event.detail}</small></span>
                  <CheckCircle2 size={15} />
                </div>
              );
            })}
          </div>
        </article>

        <article className="pcc-card pcc-health">
          <div className="pcc-card-head">
            <div><span>BUSINESS HEALTH</span><h2>Salud del negocio</h2></div>
            <HeartPulse size={21} />
          </div>

          <div className="pcc-health-score">
            <div><strong>94%</strong><span>Excelente</span></div>
          </div>

          <div className="pcc-health-list">
            {health.map(([label, value]) => (
              <button type="button" key={String(label)} onClick={() => setSelectedMetric(String(label))}>
                <span>{String(label)}</span>
                <i><em style={{ width: `${value}%` }} /></i>
                <strong>{value}</strong>
                <CheckCircle2 size={14} />
              </button>
            ))}
          </div>

          <div className="pcc-selected-health">
            <span>Seleccionado</span>
            <strong>{String(selectedHealth[0])}: {selectedHealth[1]}%</strong>
          </div>
        </article>

        <article className="pcc-card pcc-ai-monitor pish-ai-dark-card">
          <div className="pcc-ai-glow" />
          <Image className="pish-ai-card-robot" src="/assets/robot/robot-official.png" alt="" width={120} height={120} />
          <Bot size={28} />
          <span>PISH AI</span>
          <h2>{aiState === "monitoring" ? "Estoy monitoreando la empresa." : "Todo normal."}</h2>
          <p>
            {aiState === "monitoring"
              ? "Ventas, inventario, clientes, producción, Shopify y WhatsApp están siendo analizados."
              : "No detecté nuevas incidencias críticas en este momento."}
          </p>

          <div className="pcc-ai-systems">
            {["Ventas", "Inventario", "Clientes", "Producción", "Shopify", "WhatsApp"].map((item) => (
              <div key={item}><CheckCircle2 size={14} /> {item}</div>
            ))}
          </div>

          <button type="button" onClick={toggleAI}>
            {aiState === "monitoring" ? "Finalizar análisis" : "Analizar nuevamente"}
            <ArrowRight size={15} />
          </button>
        </article>

        <article className="pcc-card pcc-activity-map">
          <div className="pcc-card-head">
            <div><span>ACTIVIDAD DEL DÍA</span><h2>Intensidad por área</h2></div>
            <BarChart3 size={21} />
          </div>

          <div className="pcc-activity-bars">
            {[
              ["Ventas", 92],
              ["Pedidos", 74],
              ["Producción", 61],
              ["Clientes", 82],
              ["Inventario", 68],
            ].map(([label, value]) => (
              <div key={String(label)}>
                <span>{String(label)}</span>
                <i><em style={{ width: `${value}%` }} /></i>
                <strong>{value}%</strong>
              </div>
            ))}
          </div>
        </article>

        <article className="pcc-card pcc-risks">
          <div className="pcc-card-head">
            <div><span>RIESGOS</span><h2>Atención requerida</h2></div>
            <AlertTriangle size={21} />
          </div>

          {[
            ["Inventario", "12 productos críticos", Boxes],
            ["Producción", "OP-214 requiere prioridad", Factory],
            ["Cliente VIP", "3 sin compra reciente", UsersRound],
            ["WhatsApp", "9 conversaciones pendientes", MessageCircle],
          ].map(([title, detail, Icon]) => (
            <div className="pcc-risk-row" key={String(title)}>
              <div><Icon size={17} /></div>
              <span><strong>{String(title)}</strong><small>{String(detail)}</small></span>
              <ArrowRight size={15} />
            </div>
          ))}
        </article>

        <article className="pcc-card pcc-opportunities">
          <div className="pcc-card-head">
            <div><span>OPORTUNIDADES</span><h2>Potencial inmediato</h2></div>
            <TrendingUp size={21} />
          </div>

          <div className="pcc-opportunity-grid">
            <div><strong>+18%</strong><span>Utilidad potencial</span></div>
            <div><strong>184</strong><span>Clientes recompra</span></div>
            <div><strong>+28%</strong><span>Crecimiento Shopify</span></div>
            <div><strong>42%</strong><span>Demanda talla M</span></div>
          </div>
        </article>

        <article className="pcc-card pcc-radar">
          <div className="pcc-card-head">
            <div><span>RADAR OPERATIVO</span><h2>Balance de áreas</h2></div>
            <Radar size={21} />
          </div>

          <div className="pcc-radar-chart">
            <div className="pcc-radar-shape" />
            <span className="radar-top">Inventario</span>
            <span className="radar-right">Clientes</span>
            <span className="radar-bottom">Producción</span>
            <span className="radar-left">Ventas</span>
            <div className="pcc-radar-core"><Zap size={18} /></div>
          </div>
        </article>

        <article className="pcc-card pcc-heatmap">
          <div className="pcc-card-head">
            <div><span>HEATMAP</span><h2>Demanda por horario</h2></div>
            <Activity size={21} />
          </div>

          <div className="pcc-heatmap-grid">
            {heatmap.map(([day, values]) => (
              <div className="pcc-heatmap-row" key={String(day)}>
                <span>{String(day)}</span>
                <div>
                  {(values as number[]).map((value, index) => (
                    <i key={index} style={{ opacity: 0.18 + value * 0.075 }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="pcc-card pcc-calendar">
          <div className="pcc-card-head">
            <div><span>AGENDA DE HOY</span><h2>Próximos hitos</h2></div>
            <CalendarDays size={21} />
          </div>

          {[
            ["09:00", "Revisión de producción", "OP-214"],
            ["10:00", "Proveedor de materiales", "Hebillas M"],
            ["11:00", "Despacho prioritario", "4 pedidos"],
            ["15:00", "Campaña recompra", "184 clientes"],
          ].map(([time, title, detail]) => (
            <div className="pcc-calendar-row" key={String(time)}>
              <time>{String(time)}</time>
              <span><strong>{String(title)}</strong><small>{String(detail)}</small></span>
              <Clock3 size={15} />
            </div>
          ))}
        </article>
      </section>

      <PremiumAnalyticsShowcase />

      <footer className="pcc-footer">
        <BellRing size={16} />
        <span>4 riesgos y 7 oportunidades requieren revisión durante el día.</span>
        <button type="button">Abrir PISH AI <ArrowRight size={15} /></button>
      </footer>
    </section>
  );
}
