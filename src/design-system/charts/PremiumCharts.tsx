"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CircleGauge,
  Sparkles,
  TrendingUp,
} from "lucide-react";

type TrendDirection = "up" | "down" | "neutral";

type SparklinePoint = {
  label: string;
  value: number;
};

export function PremiumSparkline({
  data,
  direction = "up",
}: {
  data: SparklinePoint[];
  direction?: TrendDirection;
}) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <div className={`eds-sparkline direction-${direction}`} aria-hidden="true">
      {data.map((item, index) => (
        <i
          key={`spark-${item.label}-${index}`}
          style={{ height: `${Math.max(12, (item.value / max) * 100)}%` }}
        />
      ))}
    </div>
  );
}

export function PremiumTrend({
  value,
  label,
  direction = "up",
}: {
  value: string;
  label: string;
  direction?: TrendDirection;
}) {
  const Icon =
    direction === "down"
      ? ArrowDownRight
      : direction === "up"
        ? ArrowUpRight
        : TrendingUp;

  return (
    <span className={`eds-trend direction-${direction}`}>
      <Icon size={14} />
      <strong>{value}</strong>
      <small>{label}</small>
    </span>
  );
}

export function PremiumDonut({
  value,
  label,
  detail,
}: {
  value: number;
  label: string;
  detail: string;
}) {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div
      className="eds-premium-donut"
      style={{ "--eds-donut-value": `${safeValue * 3.6}deg` } as React.CSSProperties}
      aria-label={`${label}: ${safeValue}%`}
    >
      <div>
        <strong>{safeValue}%</strong>
        <span>{label}</span>
        <small>{detail}</small>
      </div>
    </div>
  );
}

export function PremiumBarChart({
  values,
  labels,
}: {
  values: number[];
  labels: string[];
}) {
  const max = Math.max(...values, 1);

  return (
    <div className="eds-premium-bars" aria-label="Gráfico de barras">
      {values.map((value, index) => (
        <div key={`${labels[index] ?? index}-${value}`}>
          <span className="eds-bar-tooltip">{value}</span>
          <i style={{ height: `${Math.max(8, (value / max) * 100)}%` }} />
          <small>{labels[index] ?? ""}</small>
        </div>
      ))}
    </div>
  );
}

export function PremiumRadar({
  values,
}: {
  values: {
    label: string;
    value: number;
  }[];
}) {
  return (
    <div className="eds-premium-radar" aria-label="Radar operativo">
      <div className="eds-radar-grid radar-grid-one" />
      <div className="eds-radar-grid radar-grid-two" />
      <div
        className="eds-radar-polygon"
        style={{
          clipPath: `polygon(${values
            .map((item, index) => {
              const angle = (Math.PI * 2 * index) / values.length - Math.PI / 2;
              const radius = Math.min(100, Math.max(0, item.value)) * 0.42;
              const x = 50 + Math.cos(angle) * radius;
              const y = 50 + Math.sin(angle) * radius;
              return `${x}% ${y}%`;
            })
            .join(",")})`,
        }}
      />

      <div className="eds-radar-core">
        <CircleGauge size={18} />
      </div>

      {values.map((item, index) => {
        const angle = (Math.PI * 2 * index) / values.length - Math.PI / 2;
        const x = 50 + Math.cos(angle) * 47;
        const y = 50 + Math.sin(angle) * 47;

        return (
          <span
            key={item.label}
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            {item.label}
          </span>
        );
      })}
    </div>
  );
}

export function PremiumHeatmap({
  rows,
}: {
  rows: Array<{
    label: string;
    values: number[];
  }>;
}) {
  const max = Math.max(...rows.flatMap((row) => row.values), 1);

  return (
    <div className="eds-premium-heatmap" aria-label="Mapa de calor">
      {rows.map((row) => (
        <div className="eds-heatmap-row" key={row.label}>
          <span>{row.label}</span>
          <div>
            {row.values.map((value, index) => (
              <i
                key={`${row.label}-${index}`}
                style={{
                  opacity: 0.12 + (value / max) * 0.78,
                  transform: `scale(${0.84 + (value / max) * 0.16})`,
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ChartHeader({
  eyebrow,
  title,
  insight,
}: {
  eyebrow: string;
  title: string;
  insight?: string;
}) {
  return (
    <div className="eds-chart-header">
      <div>
        <span>{eyebrow}</span>
        <h3>{title}</h3>
      </div>

      {insight && (
        <div>
          <Sparkles size={14} />
          {insight}
        </div>
      )}
    </div>
  );
}

export function PremiumChartLegend({
  items,
}: {
  items: Array<{
    label: string;
    value: string;
    tone: "blue" | "purple" | "green" | "orange";
  }>;
}) {
  return (
    <div className="eds-chart-legend">
      {items.map((item) => (
        <div key={item.label}>
          <i className={`tone-${item.tone}`} />
          <span>{item.label}</span>
          <strong>{item.value}</strong>
        </div>
      ))}
    </div>
  );
}

export function PremiumChartBadge({
  label,
}: {
  label: string;
}) {
  return (
    <div className="eds-chart-badge">
      <BarChart3 size={14} />
      {label}
    </div>
  );
}
