"use client";

import {
  ArrowRight,
  BarChart3,
  Bot,
  Boxes,
  CheckCircle2,
  Factory,
  Heart,
  Menu,
  MessageCircle,
  PackageCheck,
  PawPrint,
  Play,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  TrendingUp,
  UsersRound,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

import { ModuleDeepDive } from "./ModuleDeepDive";

import { ClientReadingPolish } from "./ClientReadingPolish";

import { ClientFinalPolish } from "./ClientFinalPolish";

const modules = [
  {
    id: "crm",
    title: "CRM Clientes + Mascotas",
    summary:
      "Centraliza la información del cliente y de cada mascota para ofrecer una atención realmente personalizada.",
    bullets: [
      "Ficha completa del cliente y su mascota",
      "Tallas, raza, edad y preferencias",
      "Historial de compras y conversaciones",
      "Recordatorios y oportunidades de recompra",
    ],
    icon: PawPrint,
    tone: "blue",
    image: "/assets/dogs/golden/golden-hero.png",
  },
  {
    id: "ventas",
    title: "Ventas",
    summary:
      "Organiza cotizaciones, pedidos, promociones y ventas recurrentes en un solo flujo comercial.",
    bullets: [
      "Pedidos centralizados",
      "Cotizaciones y seguimiento",
      "Descuentos y promociones",
      "Historial comercial por cliente",
    ],
    icon: ShoppingBag,
    tone: "green",
    image: "/assets/dogs/shih/shih-hero.png",
  },
  {
    id: "shopify",
    title: "Shopify Integrado",
    summary:
      "Sincroniza automáticamente productos, clientes y pedidos de la tienda online con la operación interna.",
    bullets: [
      "Pedidos automáticos",
      "Productos y stock sincronizados",
      "Clientes actualizados",
      "Reportes por canal digital",
    ],
    icon: Store,
    tone: "emerald",
    image: "/assets/robot/robot-tablet.png",
  },
  {
    id: "whatsapp",
    title: "WhatsApp Business",
    summary:
      "Convierte conversaciones en oportunidades, pedidos y relaciones duraderas con clientes.",
    bullets: [
      "Historial de conversaciones",
      "Respuestas asistidas por IA",
      "Catálogo y seguimiento",
      "Campañas segmentadas",
    ],
    icon: MessageCircle,
    tone: "whatsapp",
    image: "/assets/robot/robot-phone.png",
  },
  {
    id: "inventario",
    title: "Inventario",
    summary:
      "Controla existencias, movimientos, ubicaciones y alertas para reducir faltantes y sobrestock.",
    bullets: [
      "Stock por almacén y ubicación",
      "Alertas de stock crítico",
      "Entradas, salidas y ajustes",
      "Trazabilidad de productos",
    ],
    icon: Boxes,
    tone: "blue",
    image: "/assets/robot/robot-icon.png",
  },
  {
    id: "produccion",
    title: "Producción",
    summary:
      "Planifica y controla la fabricación desde la materia prima hasta el producto terminado.",
    bullets: [
      "Órdenes de producción",
      "Consumo de materiales",
      "Tiempos y costos",
      "Control de calidad",
    ],
    icon: Factory,
    tone: "orange",
    image: "/assets/dogs/golden/golden-hero.png",
  },
  {
    id: "reportes",
    title: "Reportes & BI",
    summary:
      "Transforma la información diaria en indicadores claros para tomar mejores decisiones.",
    bullets: [
      "Dashboard ejecutivo",
      "Ventas, clientes e inventario",
      "Tendencias y comparativos",
      "Exportación de reportes",
    ],
    icon: BarChart3,
    tone: "purple",
    image: "/assets/robot/robot-tablet.png",
  },
];

const benefits = [
  ["Hasta 70%", "menos tareas manuales", Zap],
  ["Menos errores", "por doble digitación", ShieldCheck],
  ["Más velocidad", "desde la venta al despacho", TrendingUp],
  ["Mejor atención", "con contexto de cada mascota", Heart],
  ["Control total", "de la operación en tiempo real", CheckCircle2],
];

export default function ClientReadyLanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="crl-page">
    <ClientFinalPolish />
    <ClientReadingPolish />
      <header className="crl-header">
        <a className="crl-brand" href="#inicio">
          <img src="/assets/logos/pish-logo.png" alt="PISH" />
          <span>
            <strong>PISH</strong>
            <small>BUSINESS OS</small>
          </span>
        </a>

        <nav className={`crl-nav ${menuOpen ? "open" : ""}`}>
          <a href="#inicio" onClick={() => setMenuOpen(false)}>Inicio</a>
          <a href="#modulos" onClick={() => setMenuOpen(false)}>Módulos</a>
          <a href="#pish-ai" onClick={() => setMenuOpen(false)}>PISH AI</a>
          <a href="#beneficios" onClick={() => setMenuOpen(false)}>Beneficios</a>
          <a href="#implementacion" onClick={() => setMenuOpen(false)}>Implementación</a>
        </nav>

        <a className="crl-header-cta" href="/demo">
          Abrir demo interactiva
          <ArrowRight size={17} />
        </a>

        <button
          className="crl-menu-button"
          type="button"
          aria-label="Abrir menú"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="crl-hero" id="inicio">
        <div className="crl-hero-copy">
          <div className="crl-eyebrow">
            <Sparkles size={16} />
            SOLINT ONE · PISH EDITION
          </div>

          <h1>
            El sistema inteligente que hará crecer
            <span> PISH.</span>
          </h1>

          <p>
            Una plataforma clara y moderna que conecta clientes, mascotas,
            Shopify, WhatsApp, ventas, inventario, producción y reportes en una
            sola operación.
          </p>

          <div className="crl-hero-actions">
            <a className="crl-button primary" href="#modulos">
              Conocer los módulos
              <ArrowRight size={18} />
            </a>
            <a className="crl-button secondary" href="#pish-ai">
              <Play size={17} />
              Ver cómo ayuda PISH AI
            </a>
          </div>

          <div className="crl-hero-trust">
            <span><CheckCircle2 size={16} /> Información en tiempo real</span>
            <span><CheckCircle2 size={16} /> Plataforma modular</span>
            <span><CheckCircle2 size={16} /> Preparada para crecer</span>
          </div>
        </div>

        <div className="crl-hero-visual" aria-label="Resumen visual del sistema">
          <div className="crl-hero-orbit orbit-one" />
          <div className="crl-hero-orbit orbit-two" />

          <div className="crl-ai-bubble">
            <Sparkles size={15} />
            Analizando la operación...
          </div>

          <img
            className="crl-hero-robot"
            src="/assets/robot/robot-hero.png"
            alt="Asistente PISH AI"
          />

          <div className="crl-dashboard-card">
            <div className="crl-dashboard-bar">
              <i /><i /><i />
              <span>PISH Business OS · Resumen ejecutivo</span>
            </div>

            <div className="crl-dashboard-kpis">
              <article>
                <small>Ventas</small>
                <strong>S/ 78,540</strong>
                <span>+23.5%</span>
              </article>
              <article>
                <small>Pedidos</small>
                <strong>1,482</strong>
                <span>+18.2%</span>
              </article>
              <article>
                <small>Stock crítico</small>
                <strong>12</strong>
                <span className="warning">IA revisando</span>
              </article>
            </div>

            <div className="crl-dashboard-lower">
              <div className="crl-chart">
                <div className="crl-chart-title">
                  <span>Actividad comercial</span>
                  <BarChart3 size={17} />
                </div>
                <div className="crl-bars">
                  {[44, 62, 52, 76, 66, 88, 74, 100, 84].map((value, index) => (
                    <i key={index} style={{ height: `${value}%` }} />
                  ))}
                </div>
              </div>

              <div className="crl-ai-insight">
                <Bot size={21} />
                <small>PISH AI recomienda</small>
                <strong>Reponer talla M y activar recompra.</strong>
              </div>
            </div>
          </div>

          <div className="crl-floating-channel whatsapp">
            <MessageCircle size={19} />
            <span><small>WhatsApp</small><strong>Nueva consulta</strong></span>
          </div>
          <div className="crl-floating-channel shopify">
            <ShoppingBag size={19} />
            <span><small>Shopify</small><strong>Pedido recibido</strong></span>
          </div>
        </div>
      </section>

      <section className="crl-metrics-strip" aria-label="Indicadores destacados">
        <article><PawPrint size={22} /><div><strong>+2,345</strong><span>Mascotas felices</span></div></article>
        <article><TrendingUp size={22} /><div><strong>+18%</strong><span>Ventas vs. ayer</span></div></article>
        <article><PackageCheck size={22} /><div><strong>+156</strong><span>Pedidos hoy</span></div></article>
        <article><UsersRound size={22} /><div><strong>+23</strong><span>Nuevos clientes</span></div></article>
        <article><Heart size={22} /><div><strong>96%</strong><span>Índice de fidelidad</span></div></article>
      </section>

      <section className="crl-section crl-modules" id="modulos">
        <div className="crl-section-head">
          <span>02 · MÓDULOS PRINCIPALES</span>
          <h2>Todo lo que PISH necesita, explicado módulo por módulo</h2>
          <p>
            Cada módulo resuelve una parte concreta del negocio, pero todos
            comparten la misma información para trabajar sin duplicidad.
          </p>
        </div>

        <div className="crl-module-grid">
          {modules.map((module) => (
            <article className={`crl-module-card tone-${module.tone}`} key={module.id}>
              <div className="crl-module-header">
                <div className="crl-module-icon"><module.icon size={23} /></div>
                <span>Integrado</span>
              </div>

              <div className="crl-module-copy">
                <h3>{module.title}</h3>
                <p>{module.summary}</p>

                <ul>
                  {module.bullets.map((bullet) => (
                    <li key={bullet}><CheckCircle2 size={15} /> {bullet}</li>
                  ))}
                </ul>
              </div>

              <img src={module.image} alt="" className="crl-module-image" />

              <a href={`#detalle-${module.id}`}>
                Entender este módulo
                <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>
          <ModuleDeepDive />
      <section className="crl-ai-section" id="pish-ai">
        <div className="crl-ai-visual">
          <div className="crl-ai-halo" />
          <img src="/assets/robot/robot-hero.png" alt="PISH AI" />
        </div>

        <div className="crl-ai-copy">
          <span>PISH AI</span>
          <h2>Un asistente que entiende la operación y ayuda a decidir</h2>
          <p>
            PISH AI no reemplaza al equipo. Le entrega contexto, alertas y
            recomendaciones para responder más rápido y trabajar con menos errores.
          </p>

          <div className="crl-ai-capabilities">
            <article><BarChart3 size={20} /><div><strong>Analiza</strong><span>ventas, clientes y stock</span></div></article>
            <article><TrendingUp size={20} /><div><strong>Predice</strong><span>demanda y recompra</span></div></article>
            <article><Boxes size={20} /><div><strong>Optimiza</strong><span>inventario y producción</span></div></article>
            <article><Sparkles size={20} /><div><strong>Recomienda</strong><span>acciones prioritarias</span></div></article>
          </div>
        </div>
      </section>

      <section className="crl-section crl-benefits" id="beneficios">
        <div className="crl-section-head">
          <span>03 · IMPACTO ESPERADO</span>
          <h2>Más tiempo para vender, atender y hacer felices a más mascotas</h2>
          <p>
            El objetivo no es agregar complejidad, sino eliminar trabajo repetitivo
            y darle al equipo una operación más ordenada.
          </p>
        </div>

        <div className="crl-benefit-grid">
          {benefits.map(([value, label, Icon]: any) => (
            <article key={value}>
              <div><Icon size={22} /></div>
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="crl-implementation" id="implementacion">
        <div>
          <span>04 · IMPLEMENTACIÓN PROGRESIVA</span>
          <h2>Primero validamos la visión. Luego construimos el sistema.</h2>
          <p>
            La implementación se organiza por etapas para reducir riesgos,
            priorizar los módulos de mayor impacto y acompañar al equipo durante
            la adopción.
          </p>
        </div>

        <div className="crl-steps">
          <article><b>01</b><div><strong>Descubrimiento</strong><span>Procesos, necesidades y prioridades.</span></div></article>
          <article><b>02</b><div><strong>Diseño funcional</strong><span>Flujos, pantallas y reglas de negocio.</span></div></article>
          <article><b>03</b><div><strong>Demo navegable</strong><span>Validación visual y operativa.</span></div></article>
          <article><b>04</b><div><strong>Construcción</strong><span>Desarrollo modular e integraciones.</span></div></article>
        </div>
      </section>

      <section className="crl-final-cta">
        <div>
          <span>LA VISIÓN</span>
          <h2>PISH no tendrá herramientas aisladas. Tendrá un sistema para todo el negocio.</h2>
          <p>
            Una plataforma preparada para acompañar el crecimiento comercial,
            operativo y tecnológico de la marca.
          </p>
        </div>

        <a href="#modulos">
          Revisar nuevamente los módulos
          <ArrowRight size={18} />
        </a>
      </section>

      <footer className="crl-footer">
        <div className="crl-footer-brand">
          <img src="/assets/logos/pish-logo.png" alt="PISH" />
          <span>
            <strong>PISH BUSINESS OS</strong>
            <small>Propuesta desarrollada por SOLINT Business Systems</small>
          </span>
        </div>

        <div className="crl-footer-love">
          <PawPrint size={18} />
          Tecnología creada para hacer felices a más mascotas
        </div>

        <div className="crl-footer-status">
          <i />
          Presentación preliminar
        </div>
      </footer>
    </main>
  );
}
