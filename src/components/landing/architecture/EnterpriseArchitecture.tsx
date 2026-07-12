"use client";

import {
  Braces,
  Building2,
  Cloud,
  Database,
  KeyRound,
  LockKeyhole,
  Network,
  ShieldCheck,
  Smartphone,
  UsersRound,
  Workflow,
  Bot,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

type ArchitectureLayer = {
  label: string;
  icon: LucideIcon;
  items: string[];
  tone: string;
};

const layers: ArchitectureLayer[] = [
  { label: "Canales", icon: Smartphone, items: ["Web", "Móvil", "Shopify", "WhatsApp"], tone: "blue" },
  { label: "Experiencia", icon: UsersRound, items: ["Clientes", "Mascotas", "Pedidos", "Atención"], tone: "purple" },
  { label: "Operación", icon: Workflow, items: ["Inventario", "Producción", "Despacho", "Compras"], tone: "orange" },
  { label: "Inteligencia", icon: Bot, items: ["PISH AI", "Alertas", "Predicción", "Reportes BI"], tone: "green" },
  { label: "Plataforma", icon: Database, items: ["API", "Base de datos", "Integraciones", "Auditoría"], tone: "cyan" },
  { label: "Infraestructura", icon: Cloud, items: ["Cloud", "Backups", "Monitoreo", "Escalabilidad"], tone: "pink" },
];

export function EnterpriseArchitecture() {
  return (
    <section className="enterprise-architecture-section" id="arquitectura">
      <div className="architecture-bg">
        <div className="architecture-grid" />
        <div className="architecture-glow glow-one" />
        <div className="architecture-glow glow-two" />
      </div>

      <div className="section-head architecture-head">
        <span>ARQUITECTURA ENTERPRISE</span>
        <h2>Preparado para crecer sin rehacer el sistema</h2>
        <p>
          SOLINT ONE se diseña como una plataforma modular, segura y escalable.
          Cada capa puede evolucionar sin romper la operación de PISH.
        </p>
      </div>

      <div className="architecture-stage">
        <svg className="architecture-lines" viewBox="0 0 1200 820" preserveAspectRatio="none">
          <defs>
            <linearGradient id="architectureLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#48a3ff" />
              <stop offset="50%" stopColor="#7b4dff" />
              <stop offset="100%" stopColor="#ff8a3d" />
            </linearGradient>
          </defs>
          <path d="M600 410 C430 330 350 220 220 150" />
          <path d="M600 410 C520 260 500 150 475 90" />
          <path d="M600 410 C680 260 705 150 735 90" />
          <path d="M600 410 C790 330 880 220 1000 150" />
          <path d="M600 410 C430 500 340 620 210 690" />
          <path d="M600 410 C780 500 890 620 1010 690" />
        </svg>

        <div className="architecture-core">
          <div className="architecture-core-ring ring-a" />
          <div className="architecture-core-ring ring-b" />
          <div className="architecture-core-icon">
            <Building2 size={34} />
          </div>
          <span>SOLINT ONE</span>
          <h3>Business Operating System</h3>
          <p>Un solo núcleo para toda la empresa.</p>
          <div className="architecture-core-status">
            <CheckCircle2 size={18} />
            Arquitectura activa
          </div>
        </div>

        {layers.map(({ label, icon: Icon, items, tone }, index) => (
          <article
            className={`architecture-node architecture-node-${index + 1} tone-${tone}`}
            key={label}
          >
            <div className="architecture-node-icon">
              <Icon size={24} />
            </div>
            <div className="architecture-node-copy">
              <span>{label}</span>
              <div className="architecture-node-items">
                {items.map((item) => (
                  <small key={item}>{item}</small>
                ))}
              </div>
            </div>
            <i className="architecture-live-dot" />
          </article>
        ))}
      </div>

      <div className="architecture-security-grid">
        <article>
          <ShieldCheck size={24} />
          <span>Seguridad</span>
          <h3>Roles y permisos</h3>
          <p>Accesos por área, módulo y acción.</p>
        </article>

        <article>
          <Building2 size={24} />
          <span>Multiempresa</span>
          <h3>Varias empresas y sedes</h3>
          <p>Datos separados y operación centralizada.</p>
        </article>

        <article>
          <Braces size={24} />
          <span>Integraciones</span>
          <h3>API modular</h3>
          <p>Shopify, WhatsApp, pagos y logística.</p>
        </article>

        <article>
          <Cloud size={24} />
          <span>Cloud</span>
          <h3>Acceso y escalabilidad</h3>
          <p>Backups, monitoreo y crecimiento progresivo.</p>
        </article>
      </div>

      <div className="architecture-trust-bar">
        <div>
          <LockKeyhole size={18} />
          Cifrado
        </div>
        <div>
          <KeyRound size={18} />
          Autenticación
        </div>
        <div>
          <Database size={18} />
          Backups
        </div>
        <div>
          <Network size={18} />
          API modular
        </div>
      </div>
    </section>
  );
}
