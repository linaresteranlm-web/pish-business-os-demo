// src/components/ui/solint/index.tsx
import { ElementType, ReactNode } from "react";

type IconType = ElementType;

export function SolintContainer({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`solint-container ${className}`}>{children}</div>;
}

export function SolintBadge({
  icon: Icon,
  children,
  className = "",
}: {
  icon?: IconType;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`solint-badge ${className}`}>
      {Icon ? <Icon size={16} /> : null}
      {children}
    </div>
  );
}

export function SolintButton({
  children,
  href,
  variant = "primary",
  icon: Icon,
  className = "",
}: {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "glass";
  icon?: IconType;
  className?: string;
}) {
  const cls =
    variant === "primary"
      ? "solint-btn-primary"
      : variant === "secondary"
      ? "solint-btn-secondary"
      : "solint-btn-glass";

  const content = (
    <>
      {Icon ? <Icon size={18} /> : null}
      {children}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${cls} ${className}`}>
        {content}
      </a>
    );
  }

  return <button className={`${cls} ${className}`}>{content}</button>;
}

export function SolintChip({ children }: { children: ReactNode }) {
  return <span className="solint-chip">{children}</span>;
}

export function SolintCard({
  children,
  premium = false,
  className = "",
}: {
  children: ReactNode;
  premium?: boolean;
  className?: string;
}) {
  return <div className={`${premium ? "solint-card-premium" : "solint-card"} ${className}`}>{children}</div>;
}

export function SolintGlassPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`solint-glass ${className}`}>{children}</div>;
}

export function SolintSectionTitle({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="solint-section-title">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export function SolintKpi({
  label,
  value,
  status,
  className = "",
}: {
  label: string;
  value: string;
  status?: string;
  className?: string;
}) {
  return (
    <div className={`solint-kpi-card ${className}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      {status ? <small>{status}</small> : null}
    </div>
  );
}
