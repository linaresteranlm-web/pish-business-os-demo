"use client";

import {
  ChartHeader,
  PremiumChartLegend,
  PremiumDonut,
  PremiumHeatmap,
  PremiumRadar,
  PremiumSparkline,
  PremiumTrend,
} from "@/design-system/charts/PremiumCharts";
import {
  Activity,
  BarChart3,
  Boxes,
  CircleDollarSign,
  Factory,
  MessageCircle,
  ShoppingBag,
  UsersRound,
} from "lucide-react";

const barValues = [42, 58, 51, 69, 63, 78, 72, 91, 84, 100, 92, 97];
const barLabels = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

const heatmapRows = [
  { label: "Lun", values: [2, 4, 5, 7, 8, 7, 5, 3] },
  { label: "Mar", values: [3, 5, 6, 8, 9, 7, 6, 4] },
  { label: "Mié", values: [4, 7, 8, 9, 10, 9, 7, 5] },
  { label: "Jue", values: [3, 6, 7, 8, 9, 8, 6, 4] },
  { label: "Vie", values: [5, 7, 9, 10, 9, 8, 7, 5] },
];

export function PremiumAnalyticsShowcase() {
  return (
    <section className="eds-analytics-showcase">
      <article className="eds-analytics-card eds-revenue-card">
        <ChartHeader
          eyebrow="RENDIMIENTO"
          title="Ingresos y crecimiento"
          insight="Tendencia saludable"
        />

        <div className="eds-revenue-summary">
          <div>
            <span>Ingresos acumulados</span>
            <strong>S/ 84,250</strong>
            <PremiumTrend value="+28%" label="vs. periodo anterior" />
          </div>

          <PremiumSparkline
            data={[
              { label: "L", value: 22 },
              { label: "M", value: 37 },
              { label: "M", value: 31 },
              { label: "J", value: 48 },
              { label: "V", value: 58 },
              { label: "S", value: 72 },
              { label: "D", value: 82 },
            ]}
          />
        </div>

        <div className="eds-channel-chart" aria-label="Ventas mensuales por canal">
          {barValues.map((total, index) => {
            const shopify = Math.round(total * 0.46);
            const whatsapp = Math.round(total * 0.28);
            const tienda = Math.round(total * 0.18);
            const instagram = Math.max(4, total - shopify - whatsapp - tienda);
            return (
              <div className="eds-channel-month" key={`${barLabels[index]}-${index}`}>
                <div className="eds-channel-stack" title={`${barLabels[index]} · Shopify ${shopify} · WhatsApp ${whatsapp} · Tienda ${tienda} · Instagram ${instagram}`}>
                  <i className="channel-instagram" style={{ height: `${instagram}%` }} />
                  <i className="channel-tienda" style={{ height: `${tienda}%` }} />
                  <i className="channel-whatsapp" style={{ height: `${whatsapp}%` }} />
                  <i className="channel-shopify" style={{ height: `${shopify}%` }} />
                </div>
                <small>{barLabels[index]}</small>
              </div>
            );
          })}
        </div>

        <PremiumChartLegend
          items={[
            { label: "Shopify", value: "46%", tone: "blue" },
            { label: "WhatsApp", value: "28%", tone: "green" },
            { label: "Tienda", value: "18%", tone: "purple" },
            { label: "Instagram", value: "8%", tone: "orange" },
          ]}
        />
      </article>

      <article className="eds-analytics-card">
        <ChartHeader
          eyebrow="CLIENTES"
          title="Fidelidad y recompra"
          insight="184 oportunidades"
        />

        <div className="eds-donut-layout">
          <PremiumDonut
            value={31}
            label="Recompra"
            detail="sobre clientes activos"
          />

          <div className="eds-donut-kpis">
            <div><UsersRound size={18} /><span><small>Activos</small><strong>2,450</strong></span></div>
            <div><ShoppingBag size={18} /><span><small>Ticket promedio</small><strong>S/ 186</strong></span></div>
            <div><CircleDollarSign size={18} /><span><small>Valor histórico</small><strong>S/ 684K</strong></span></div>
          </div>
        </div>
      </article>

      <article className="eds-analytics-card">
        <ChartHeader
          eyebrow="RADAR"
          title="Balance operativo"
          insight="94% saludable"
        />

        <PremiumRadar
          values={[
            { label: "Ventas", value: 96 },
            { label: "Clientes", value: 91 },
            { label: "Inventario", value: 82 },
            { label: "Producción", value: 88 },
            { label: "Atención", value: 79 },
          ]}
        />
      </article>

      <article className="eds-analytics-card eds-heatmap-card">
        <ChartHeader
          eyebrow="DEMANDA"
          title="Heatmap por horario"
          insight="Pico: miércoles 18:00"
        />

        <PremiumHeatmap rows={heatmapRows} />

        <div className="eds-heatmap-footer">
          <span><i /> Menor actividad</span>
          <span><i /> Mayor actividad</span>
        </div>
      </article>

      <article className="eds-analytics-card eds-signals-card">
        <ChartHeader
          eyebrow="SEÑALES"
          title="Áreas en movimiento"
          insight="En tiempo real"
        />

        {[
          ["Ventas", "+28%", CircleDollarSign, "blue"],
          ["Clientes", "184", UsersRound, "purple"],
          ["Inventario", "12 críticos", Boxes, "orange"],
          ["Producción", "OP-214", Factory, "green"],
          ["WhatsApp", "9 pendientes", MessageCircle, "blue"],
          ["Actividad", "94%", Activity, "purple"],
        ].map(([label, value, Icon, tone]) => (
          <div className={`eds-signal-row tone-${tone}`} key={String(label)}>
            <div><Icon size={17} /></div>
            <span><strong>{String(label)}</strong><small>{String(value)}</small></span>
            <div className={`eds-signal-meter meter-${tone}`} aria-label={`Tendencia de ${String(label)}`}>
              <span>{tone === "orange" ? "Atención" : tone === "green" ? "Óptimo" : "En alza"}</span>
              <div>{[32, 48, 41, 67, 82].map((level, index) => <i key={index} style={{ height: `${level}%` }} />)}</div>
            </div>
          </div>
        ))}
      </article>

      <article className="eds-analytics-card eds-chart-summary">
        <BarChart3 size={24} />
        <span>RESUMEN VISUAL</span>
        <h3>La operación crece con estabilidad, pero el inventario talla M necesita acción.</h3>
        <p>
          Las visualizaciones combinan ventas, clientes, inventario, producción y atención en un mismo lenguaje.
        </p>
      </article>
    </section>
  );
}
