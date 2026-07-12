"use client";

import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Boxes,
  Check,
  CheckCircle2,
  ChevronRight,
  Factory,
  Heart,
  Menu,
  MessageCircle,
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
import { PresentationQualityStatus } from "@/components/quality/PresentationQualityStatus";
import { PresentationControls } from "@/components/presentation/PresentationControls";

const modules = [
  {
    title: "CRM Clientes + Mascotas",
    text: "Una ficha completa para conocer al cliente, su mascota, sus preferencias y su historial.",
    icon: PawPrint,
    metric: "2,450 clientes",
    tone: "blue",
  },
  {
    title: "Ventas omnicanal",
    text: "Pedidos de Shopify, WhatsApp, tienda e Instagram reunidos en un solo flujo.",
    icon: ShoppingBag,
    metric: "+23.5% crecimiento",
    tone: "indigo",
  },
  {
    title: "Shopify integrado",
    text: "Productos, clientes, stock y pedidos sincronizados con la operación interna.",
    icon: Store,
    metric: "46% de ventas",
    tone: "green",
  },
  {
    title: "WhatsApp Business",
    text: "Atención con contexto, respuestas asistidas y campañas segmentadas.",
    icon: MessageCircle,
    metric: "9 conversaciones",
    tone: "emerald",
  },
  {
    title: "Inventario inteligente",
    text: "Existencias, reservas, mínimos, movimientos y alertas antes del quiebre.",
    icon: Boxes,
    metric: "98.4% exactitud",
    tone: "orange",
  },
  {
    title: "Producción",
    text: "Órdenes, materiales, avance, costos y calidad conectados con la demanda.",
    icon: Factory,
    metric: "94% eficiencia",
    tone: "purple",
  },
  {
    title: "Reportes & BI",
    text: "Indicadores claros para gerencia, ventas y operaciones sin reportes manuales.",
    icon: BarChart3,
    metric: "7 áreas conectadas",
    tone: "blue",
  },
  {
    title: "PISH AI",
    text: "Un copiloto ejecutivo que detecta riesgos, oportunidades y próximos pasos.",
    icon: Bot,
    metric: "98.7% confianza",
    tone: "violet",
  },
];

const roles = [
  {
    role: "Gerencia",
    title: "Decisiones rápidas con una visión completa.",
    description:
      "Indicadores, riesgos, oportunidades y proyecciones en un Command Center preparado para decidir.",
    icon: TrendingUp,
    items: ["Resumen ejecutivo", "Business Health", "Alertas prioritarias"],
  },
  {
    role: "Ventas y atención",
    title: "Cada cliente atendido con contexto.",
    description:
      "Historial, mascotas, conversaciones, oportunidades y pedidos visibles en una misma experiencia.",
    icon: UsersRound,
    items: ["CRM 360°", "Recompra", "WhatsApp conectado"],
  },
  {
    role: "Operaciones",
    title: "Inventario y producción trabajando juntos.",
    description:
      "El sistema anticipa faltantes y alinea la fabricación con la demanda real.",
    icon: Factory,
    items: ["Stock crítico", "Órdenes de producción", "Trazabilidad"],
  },
];

const implementation = [
  ["01", "Descubrimiento", "Validamos procesos, prioridades, datos e integraciones."],
  ["02", "Diseño funcional", "Definimos flujos, roles, reglas y experiencia final."],
  ["03", "Construcción modular", "Implementamos por etapas, empezando por el mayor impacto."],
  ["04", "Integración y adopción", "Conectamos canales, capacitamos al equipo y medimos resultados."],
];

export default function FinalCommercialLanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="fcl-page">
      <PresentationQualityStatus />
      <PresentationControls compact />
      <header className="fcl-header">
        <a className="fcl-brand" href="#inicio" aria-label="PISH Business OS">
          <span className="fcl-brand-logo">
            <Image
              src="/assets/logos/pish-logo.png"
              alt="PISH"
              width={52}
              height={52}
              priority
            />
          </span>
          <span>
            <strong>PISH</strong>
            <small>BUSINESS OS</small>
          </span>
        </a>

        <nav className={`fcl-nav ${menuOpen ? "open" : ""}`}>
          <a href="#solucion" onClick={() => setMenuOpen(false)}>Solución</a>
          <a href="#modulos" onClick={() => setMenuOpen(false)}>Módulos</a>
          <a href="#pish-ai" onClick={() => setMenuOpen(false)}>PISH AI</a>
          <a href="#impacto" onClick={() => setMenuOpen(false)}>Impacto</a>
          <a href="#implementacion" onClick={() => setMenuOpen(false)}>Implementación</a>
        </nav>

        <a className="fcl-header-cta" href="/demo">
          Explorar la demo
          <ArrowRight size={16} />
        </a>

        <button
          className="fcl-menu"
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="fcl-hero" id="inicio">
        <div className="fcl-hero-glow glow-one" />
        <div className="fcl-hero-glow glow-two" />
        <div className="fcl-hero-grid" />

        <div className="fcl-hero-copy">
          <div className="fcl-eyebrow">
            <Sparkles size={15} />
            SOLINT ONE · PISH EDITION
          </div>

          <h1>
            El sistema que conecta
            <span> todo lo que hace crecer a PISH.</span>
          </h1>

          <p>
            Clientes, mascotas, ventas, Shopify, WhatsApp, inventario,
            producción, reportes e inteligencia artificial trabajando como una
            sola operación.
          </p>

          <div className="fcl-hero-actions">
            <a className="fcl-button primary" href="/demo">
              <Play size={17} />
              Abrir demo interactiva
            </a>
            <a className="fcl-button secondary" href="#solucion">
              Conocer la propuesta
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="fcl-trust-row">
            <span><CheckCircle2 size={15} /> Diseño modular</span>
            <span><CheckCircle2 size={15} /> Información en tiempo real</span>
            <span><CheckCircle2 size={15} /> Preparado para escalar</span>
          </div>
        </div>

        <div className="fcl-hero-stage">
          <div className="fcl-ai-status">
            <i />
            PISH AI analizando la operación
          </div>

          <div className="fcl-command-window">
            <div className="fcl-window-bar">
              <span><i /><i /><i /></span>
              <strong>PISH Business OS · Command Center</strong>
              <em>En vivo</em>
            </div>

            <div className="fcl-window-kpis">
              <article>
                <small>Ventas</small>
                <strong>S/ 84,250</strong>
                <span>+28%</span>
              </article>
              <article>
                <small>Pedidos</small>
                <strong>1,482</strong>
                <span>+18.2%</span>
              </article>
              <article>
                <small>Recompra</small>
                <strong>184</strong>
                <span>clientes</span>
              </article>
            </div>

            <div className="fcl-window-chart">
              {[38, 52, 44, 69, 58, 78, 71, 91, 82, 100].map((height, index) => (
                <i key={index} style={{ height: `${height}%` }} />
              ))}
            </div>

            <div className="fcl-window-insight">
              <Sparkles size={17} />
              <span>
                <small>PISH AI DETECTÓ</small>
                <strong>La talla M necesita reposición antes del viernes.</strong>
              </span>
              <ArrowRight size={16} />
            </div>
          </div>

          <Image
            className="fcl-hero-robot"
            src="/assets/robot/robot-hero.png"
            alt="PISH AI"
            width={360}
            height={420}
            priority
          />

          <Image
            className="fcl-hero-dog"
            src="/assets/dogs/golden/golden-hero.png"
            alt="Mascota PISH"
            width={260}
            height={260}
            priority
          />
        </div>
      </section>

      <section className="fcl-proof-strip" aria-label="Resumen de capacidades">
        <div><strong>7</strong><span>módulos conectados</span></div>
        <div><strong>1</strong><span>operación centralizada</span></div>
        <div><strong>24/7</strong><span>visibilidad del negocio</span></div>
        <div><strong>IA</strong><span>para anticipar y decidir</span></div>
      </section>

      <section className="fcl-problem" id="solucion">
        <div className="fcl-section-heading align-left">
          <span>EL RETO</span>
          <h2>Crecer no debería significar perder control.</h2>
          <p>
            Cuando ventas, atención, ecommerce, inventario y producción trabajan
            en herramientas separadas, el equipo pierde tiempo y la gerencia
            recibe información tarde.
          </p>
        </div>

        <div className="fcl-before-after">
          <article className="before">
            <span>HOY</span>
            <h3>Información dispersa</h3>
            {[
              "Pedidos registrados en distintos canales",
              "Datos duplicados o incompletos",
              "Stock que se actualiza tarde",
              "Reportes manuales para gerencia",
            ].map((item) => (
              <div key={item}><X size={15} /> {item}</div>
            ))}
          </article>

          <div className="fcl-transform-arrow">
            <ArrowRight size={24} />
          </div>

          <article className="after">
            <span>CON PISH BUSINESS OS</span>
            <h3>Una operación conectada</h3>
            {[
              "Todos los pedidos en un solo flujo",
              "Cliente y mascota en una ficha 360°",
              "Inventario y producción sincronizados",
              "Indicadores listos para decidir",
            ].map((item) => (
              <div key={item}><Check size={15} /> {item}</div>
            ))}
          </article>
        </div>
      </section>

      <section className="fcl-modules" id="modulos">
        <div className="fcl-section-heading">
          <span>PLATAFORMA MODULAR</span>
          <h2>Todo lo que PISH necesita, sin perder simplicidad.</h2>
          <p>
            Cada módulo resuelve una parte del negocio y comparte información
            con el resto de la plataforma.
          </p>
        </div>

        <div className="fcl-module-grid">
          {modules.map((module) => {
            const Icon = module.icon;

            return (
              <article className={`fcl-module tone-${module.tone}`} key={module.title}>
                <div className="fcl-module-icon"><Icon size={21} /></div>
                <span>{module.metric}</span>
                <h3>{module.title}</h3>
                <p>{module.text}</p>
                <a href="/demo">
                  Explorar en la demo
                  <ChevronRight size={15} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="fcl-ai-section" id="pish-ai">
        <div className="fcl-ai-copy">
          <div className="fcl-eyebrow light">
            <Sparkles size={15} />
            PISH AI INTELLIGENCE CENTER
          </div>

          <h2>No es un chatbot. Es el cerebro operativo de PISH.</h2>

          <p>
            PISH AI analiza ventas, clientes, inventario, producción, Shopify y
            WhatsApp para convertir datos en decisiones concretas.
          </p>

          <div className="fcl-ai-list">
            {[
              ["Detecta riesgos antes de que afecten la operación", ShieldCheck],
              ["Encuentra oportunidades de recompra y crecimiento", TrendingUp],
              ["Prioriza inventario y producción según la demanda", Factory],
              ["Prepara resúmenes ejecutivos para gerencia", BarChart3],
            ].map(([text, Icon]) => (
              <div key={String(text)}>
                <Icon size={18} />
                <span>{String(text)}</span>
              </div>
            ))}
          </div>

          <a className="fcl-button white" href="/demo">
            Conocer PISH AI
            <ArrowRight size={17} />
          </a>
        </div>

        <div className="fcl-ai-visual">
          <div className="fcl-ai-orbit orbit-a" />
          <div className="fcl-ai-orbit orbit-b" />

          <Image
            src="/assets/robot/robot-tablet.png"
            alt="PISH AI Intelligence Center"
            width={410}
            height={410}
          />

          <article className="fcl-ai-card card-risk">
            <span>RIESGO</span>
            <strong>Stock crítico</strong>
            <small>Arnés talla M · 4 días</small>
          </article>

          <article className="fcl-ai-card card-opportunity">
            <span>OPORTUNIDAD</span>
            <strong>184 clientes</strong>
            <small>Alta probabilidad de recompra</small>
          </article>

          <article className="fcl-ai-card card-prediction">
            <span>PREDICCIÓN</span>
            <strong>+18% utilidad</strong>
            <small>Produciendo antes del viernes</small>
          </article>
        </div>
      </section>

      <section className="fcl-impact" id="impacto">
        <div className="fcl-section-heading">
          <span>VALOR PARA CADA EQUIPO</span>
          <h2>Una plataforma, tres perspectivas del negocio.</h2>
        </div>

        <div className="fcl-role-grid">
          {roles.map((role) => {
            const Icon = role.icon;

            return (
              <article key={role.role}>
                <div className="fcl-role-head">
                  <div><Icon size={22} /></div>
                  <span>{role.role}</span>
                </div>
                <h3>{role.title}</h3>
                <p>{role.description}</p>
                <div className="fcl-role-items">
                  {role.items.map((item) => (
                    <span key={item}><CheckCircle2 size={14} /> {item}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="fcl-impact-banner">
          <div>
            <span>IMPACTO ESPERADO</span>
            <h3>Menos tareas manuales. Más velocidad. Mejor información.</h3>
          </div>
          <div className="fcl-impact-metrics">
            <span><strong>70%</strong><small>menos tareas repetitivas</small></span>
            <span><strong>1 vista</strong><small>para toda la operación</small></span>
            <span><strong>24/7</strong><small>información disponible</small></span>
          </div>
        </div>
      </section>

      <section className="fcl-implementation" id="implementacion">
        <div className="fcl-section-heading align-left">
          <span>IMPLEMENTACIÓN PROGRESIVA</span>
          <h2>Construimos primero lo que genera mayor impacto.</h2>
          <p>
            La plataforma se implementará por etapas, validando cada proceso con
            el equipo de PISH antes de avanzar.
          </p>
        </div>

        <div className="fcl-implementation-list">
          {implementation.map(([number, title, description]) => (
            <article key={number}>
              <strong>{number}</strong>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <CheckCircle2 size={19} />
            </article>
          ))}
        </div>
      </section>

      <section className="fcl-final-cta">
        <div className="fcl-final-glow" />
        <Image
          className="fcl-final-robot"
          src="/assets/robot/robot-icon.png"
          alt=""
          width={190}
          height={190}
        />

        <div>
          <span>LA VISIÓN YA SE PUEDE EXPLORAR</span>
          <h2>Veamos cómo se sentiría operar PISH desde una sola plataforma.</h2>
          <p>
            La demo utiliza datos simulados y servirá como base para validar
            prioridades, procesos y alcance del sistema funcional.
          </p>
          <a className="fcl-button white large" href="/demo">
            Abrir PISH Business OS
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <footer className="fcl-footer">
        <a className="fcl-brand footer-brand" href="#inicio">
          <span className="fcl-brand-logo">
            <Image src="/assets/logos/pish-logo.png" alt="PISH" width={44} height={44} />
          </span>
          <span><strong>PISH</strong><small>BUSINESS OS</small></span>
        </a>

        <p>
          Propuesta conceptual desarrollada por SOLINT Business Systems.
          Pantallas, indicadores y automatizaciones sujetos a validación.
        </p>

        <a href="/demo">Explorar demo <ArrowRight size={15} /></a>
      </footer>
    </main>
  );
}
