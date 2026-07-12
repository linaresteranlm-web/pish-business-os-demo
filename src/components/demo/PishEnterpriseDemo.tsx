"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bell,
  Bot,
  Boxes,
  CalendarDays,
  ChevronDown,
  CircleDollarSign,
  Factory,
  Heart,
  LayoutDashboard,
  Menu,
  MessageCircle,
  PackageCheck,
  PawPrint,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Store,
  TrendingUp,
  UsersRound,
  Warehouse,
  X,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import ModuleWorkspace from "./ModuleWorkspace";
import ChannelWorkspace from "./ChannelWorkspace";
import OperationsWorkspace from "./OperationsWorkspace";
import PishAICopilot from "./PishAICopilot";
import PishCommandCenter from "./PishCommandCenter";
import { EnterpriseExperienceLayer } from "@/design-system/experience/EnterpriseExperienceLayer";
import { WorkspaceTransition } from "@/design-system/motion/WorkspaceTransition";
import { PresentationQualityStatus } from "@/components/quality/PresentationQualityStatus";
import { PresentationControls } from "@/components/presentation/PresentationControls";

type NavItem = {
  label: string;
  icon: typeof LayoutDashboard;
  badge?: string;
};

const navigation: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Command Center", icon: Activity },
  { label: "PISH AI", icon: Bot },
  { label: "CRM Mascotas", icon: PawPrint, badge: "24" },
  { label: "Ventas", icon: ShoppingBag, badge: "8" },
  { label: "Shopify", icon: Store },
  { label: "WhatsApp", icon: MessageCircle, badge: "12" },
  { label: "Inventario", icon: Boxes, badge: "3" },
  { label: "Producción", icon: Factory },
  { label: "Reportes BI", icon: TrendingUp },
];

const kpis = [
  { label: "Ventas del mes", value: "S/ 78,540", change: "+23.5%", icon: CircleDollarSign },
  { label: "Pedidos activos", value: "1,482", change: "+18.2%", icon: ShoppingBag },
  { label: "Clientes", value: "2,450", change: "+15.2%", icon: UsersRound },
  { label: "Índice de fidelidad", value: "96%", change: "+4.8%", icon: Heart },
];

const activity = [
  { title: "Pedido #P-1068 confirmado", detail: "Shopify · S/ 289.00", time: "Hace 2 min", icon: ShoppingBag },
  { title: "Stock actualizado", detail: "Arnés talla M · +40 unidades", time: "Hace 8 min", icon: Warehouse },
  { title: "Nueva mascota registrada", detail: "Rocky · Golden Retriever", time: "Hace 14 min", icon: PawPrint },
  { title: "Orden de producción iniciada", detail: "OP-214 · 80 unidades", time: "Hace 22 min", icon: Factory },
];

const topProducts = [
  ["Arnés ergonómico", "Talla M", "S/ 18,420", 92],
  ["Pañuelo clásico", "Talla S", "S/ 12,860", 78],
  ["Correa premium", "Talla única", "S/ 9,740", 63],
] as const;

export default function PishEnterpriseDemo() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("Dashboard");

  const currentDate = useMemo(
    () =>
      new Intl.DateTimeFormat("es-PE", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
      }).format(new Date()),
    []
  );

  return (
    <div className="ped-shell">
      <PresentationQualityStatus />
      <PresentationControls
        activeSection={active}
        sections={navigation.map((item) => item.label)}
        onSectionChange={(section) => {
          setActive(section);
          setMobileOpen(false);
        }}
      />
      <EnterpriseExperienceLayer />
      <aside className={`ped-sidebar ${mobileOpen ? "is-open" : ""}`}>
        <div className="ped-brand">
          <div className="ped-brand-mark"><PawPrint size={22} /></div>
          <div><strong>PISH</strong><span>BUSINESS OS</span></div>
          <button type="button" className="ped-close" onClick={() => setMobileOpen(false)} aria-label="Cerrar menú"><X size={20} /></button>
        </div>

        <div className="ped-workspace">
          <Image src="/assets/logos/pish-logo.png" alt="PISH" width={38} height={38} />
          <div><small>ESPACIO DE TRABAJO</small><strong>PISH Perú</strong></div>
          <ChevronDown size={16} />
        </div>

        <nav className="ped-nav" aria-label="Módulos del sistema">
          <span className="ped-nav-label">OPERACIÓN</span>
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                className={active === item.label ? "active" : ""}
                onClick={() => { setActive(item.label); setMobileOpen(false); }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {item.badge && <em>{item.badge}</em>}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          className={`ped-ai-mini ${active === "PISH AI" ? "active" : ""}`}
          onClick={() => {
            setActive("PISH AI");
            setMobileOpen(false);
          }}
          aria-label="Abrir PISH AI"
        >
          <Image src="/assets/robot/robot-official.png" alt="PISH AI" width={64} height={64} />
          <div>
            <span><i /> PISH AI</span>
            <strong>Listo para ayudarte</strong>
            <small>7 módulos conectados</small>
          </div>
          <ArrowRight size={16} />
        </button>

        <div className="ped-sidebar-bottom">
          <button type="button"><Settings size={18} /> Configuración</button>
          <Link href="/"><ArrowLeft size={18} /> Volver a la presentación</Link>
        </div>
      </aside>

      <div className="ped-main">
        <header className="ped-topbar">
          <button type="button" className="ped-menu" onClick={() => setMobileOpen(true)} aria-label="Abrir menú"><Menu size={21} /></button>
          <div className="ped-search"><Search size={18} /><input aria-label="Buscar" placeholder="Buscar clientes, mascotas, pedidos..." /><kbd>⌘ K</kbd></div>
          <div className="ped-top-actions">
            <button type="button" aria-label="Notificaciones" className="ped-icon-button"><Bell size={19} /><i /></button>
            <div className="ped-user"><div>ML</div><span><strong>Miriam Linares</strong><small>Administrador</small></span><ChevronDown size={16} /></div>
          </div>
        </header>

        <main className="ped-content">
          <WorkspaceTransition key={active} workspace={active}>
          {active === "Command Center" ? (
            <PishCommandCenter />
          ) : active === "Dashboard" ? (
          <>
          <section className="ped-welcome">
            <div><span className="ped-kicker"><Sparkles size={15} /> CENTRO DE OPERACIONES</span><h1>Buenos días, Miriam.</h1><p>Todo está bajo control. Aquí tienes el resumen de PISH para hoy.</p></div>
            <div className="ped-date"><CalendarDays size={18} /><span>{currentDate}</span></div>
          </section>

          <section className="ped-kpis">
            {kpis.map((kpi) => { const Icon = kpi.icon; return (
              <article key={kpi.label}>
                <div className="ped-kpi-head"><span>{kpi.label}</span><div><Icon size={19} /></div></div>
                <strong>{kpi.value}</strong>
                <small><TrendingUp size={14} /> {kpi.change} <em>vs. mes anterior</em></small>
              </article>
            ); })}
          </section>

          <section className="ped-grid ped-grid-primary">
            <article className="ped-card ped-sales-card">
              <div className="ped-card-head"><div><span>RENDIMIENTO COMERCIAL</span><h2>Ventas y pedidos</h2></div><select aria-label="Periodo"><option>Últimos 12 meses</option><option>Últimos 30 días</option></select></div>
              <div className="ped-chart-summary"><div><strong>S/ 78,540</strong><span>Facturación del mes</span></div><div><i /> Ventas <i className="orders" /> Pedidos</div></div>
              <div className="ped-chart-bars" aria-label="Gráfico demostrativo">
                {[44,58,52,70,63,82,74,94,86,100,91,97].map((height, index) => <div key={index}><i style={{height:`${height}%`}} /><span>{["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"][index]}</span></div>)}
              </div>
            </article>

            <article className="ped-card ped-ai-card">
              <Image className="pish-ai-card-robot" src="/assets/robot/robot-official.png" alt="" width={120} height={120} />
              <div className="ped-ai-orb"><Bot size={29} /><span /></div>
              <span className="ped-ai-label"><Sparkles size={14} /> PISH AI INSIGHT</span>
              <h2>Hay una oportunidad de recompra.</h2>
              <p>184 clientes tienen más de 28 días desde su última compra y alta afinidad con productos talla M.</p>
              <button type="button"><Zap size={17} /> Crear campaña sugerida</button>
              <div className="ped-ai-confidence"><span>Confianza del modelo</span><strong>91%</strong></div>
            </article>
          </section>

          <section className="ped-grid ped-grid-secondary">
            <article className="ped-card ped-activity-card">
              <div className="ped-card-head"><div><span>EN TIEMPO REAL</span><h2>Actividad reciente</h2></div><button type="button">Ver todo</button></div>
              <div className="ped-activity-list">
                {activity.map((item, index) => { const Icon = item.icon; return (
                  <div key={item.title}><div className={`ped-activity-icon a${index}`}><Icon size={18} /></div><span><strong>{item.title}</strong><small>{item.detail}</small></span><em>{item.time}</em></div>
                ); })}
              </div>
            </article>

            <article className="ped-card ped-products-card">
              <div className="ped-card-head"><div><span>TOP PRODUCTOS</span><h2>Mayor rendimiento</h2></div><PackageCheck size={20} /></div>
              <div className="ped-product-list">
                {topProducts.map(([name, size, amount, progress], index) => (
                  <div key={name}><b>{index + 1}</b><span><strong>{name}</strong><small>{size}</small><i><em style={{width:`${progress}%`}} /></i></span><strong>{amount}</strong></div>
                ))}
              </div>
            </article>

            <article className="ped-card ped-pet-card">
              <div className="ped-pet-image"><Image src="/assets/dogs/golden/golden-hero.png" alt="Golden Retriever" fill sizes="260px" /></div>
              <div className="ped-pet-content"><span>MASCOTA DESTACADA</span><h2>Rocky</h2><p>Golden Retriever · Talla M</p><div><strong>4</strong><span>compras</span><strong>S/ 648</strong><span>valor histórico</span></div><button type="button">Ver ficha completa</button></div>
            </article>
          </section>

          <section className="ped-status-strip">
            <div><Activity size={18} /><span><strong>Sistema operativo</strong><small>Todos los servicios funcionan correctamente</small></span></div>
            <div><i /><span>Shopify</span></div><div><i /><span>WhatsApp</span></div><div><i /><span>PISH AI</span></div><div><i /><span>Backups</span></div>
          </section>
          </>
          ) : active === "CRM Mascotas" || active === "Ventas" || active === "Inventario" ? (
            <ModuleWorkspace active={active} />
          ) : active === "Shopify" || active === "WhatsApp" ? (
            <ChannelWorkspace active={active} />
          ) : active === "Producción" || active === "Reportes BI" ? (
            <OperationsWorkspace active={active} />
          ) : active === "PISH AI" ? (
            <PishAICopilot />
          ) : (
            <section className="ped-coming-soon">
              <Sparkles size={28} />
              <span>MÓDULO EN PREPARACIÓN</span>
              <h1>{active}</h1>
              <p>Este espacio se activará en los siguientes sprints de la demo Enterprise.</p>
              <button type="button" onClick={() => setActive("Dashboard")}>Volver al dashboard</button>
            </section>
          )}
          </WorkspaceTransition>
        </main>

        <footer className="ped-footer"><span>© 2026 PISH Business OS · Demo conceptual</span><span>Desarrollado por <strong>SOLINT Business Systems</strong></span></footer>
      </div>
    </div>
  );
}
