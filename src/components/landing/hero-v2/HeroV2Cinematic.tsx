"use client";

import {
  ArrowRight,
  BarChart3,
  Bot,
  Boxes,
  CheckCircle2,
  Factory,
  MessageCircle,
  PawPrint,
  Play,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  UsersRound,
  Zap,
} from "lucide-react";

const floatingSignals = [
  {
    className: "hero-v2-signal signal-whatsapp",
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Nueva consulta",
  },
  {
    className: "hero-v2-signal signal-shopify",
    icon: ShoppingBag,
    label: "Shopify",
    value: "Pedido #P-1068",
  },
  {
    className: "hero-v2-signal signal-inventory",
    icon: Boxes,
    label: "Inventario",
    value: "Stock validado",
  },
  {
    className: "hero-v2-signal signal-production",
    icon: Factory,
    label: "Producción",
    value: "Orden sugerida",
  },
];

export default function HeroV2Cinematic() {
  return (
    <section className="hero-v2-section" id="inicio">
      <div className="hero-v2-background">
        <div className="hero-v2-grid" />
        <div className="hero-v2-noise" />
        <div className="hero-v2-glow glow-one" />
        <div className="hero-v2-glow glow-two" />
        <div className="hero-v2-glow glow-three" />

        <div className="hero-v2-particles">
          {Array.from({ length: 26 }).map((_, index) => (
            <i key={index} />
          ))}
        </div>
      </div>

      <header className="hero-v2-navbar">
        <a className="hero-v2-brand" href="#inicio" aria-label="SOLINT ONE">
          <span className="hero-v2-brand-mark">
            <Zap size={21} />
          </span>

          <span>
            <strong>SOLINT ONE</strong>
            <small>PISH Business OS</small>
          </span>
        </a>

        <nav className="hero-v2-navlinks" aria-label="Navegación principal">
          <a href="#living-erp">Plataforma</a>
          <a href="#ai-command-connections">IA</a>
          <a href="#arquitectura">Arquitectura</a>
          <a href="#integraciones">Integraciones</a>
          <a href="#seguridad">Seguridad</a>
        </nav>

        <a className="hero-v2-nav-button" href="#digital-twin">
          Explorar sistema
          <ArrowRight size={17} />
        </a>
      </header>

      <div className="hero-v2-layout">
        <div className="hero-v2-copy">
          <div className="hero-v2-eyebrow">
            <span className="hero-v2-live-dot" />
            <Sparkles size={16} />
            BUSINESS OPERATING SYSTEM IMPULSADO POR IA
          </div>

          <h1>
            La operación de PISH,
            <span> conectada, visible e inteligente.</span>
          </h1>

          <p className="hero-v2-description">
            Clientes, mascotas, Shopify, WhatsApp, inventario, producción,
            despacho y reportes reunidos en una sola plataforma que aprende,
            alerta y recomienda.
          </p>

          <div className="hero-v2-actions">
            <a className="hero-v2-primary-action" href="#living-erp">
              Ver cómo funciona
              <ArrowRight size={18} />
            </a>

            <a className="hero-v2-secondary-action" href="#cinematic-ai">
              <span>
                <Play size={17} fill="currentColor" />
              </span>
              Vivir la experiencia
            </a>
          </div>

          <div className="hero-v2-trust">
            <div>
              <CheckCircle2 size={17} />
              Plataforma modular
            </div>
            <div>
              <ShieldCheck size={17} />
              Seguridad enterprise
            </div>
            <div>
              <Bot size={17} />
              PISH AI integrado
            </div>
          </div>

          <div className="hero-v2-mini-metrics">
            <article>
              <strong>+23.5%</strong>
              <span>Crecimiento visualizado</span>
            </article>

            <article>
              <strong>24/7</strong>
              <span>Inteligencia operativa</span>
            </article>

            <article>
              <strong>1</strong>
              <span>Visión integral</span>
            </article>
          </div>
        </div>

        <div className="hero-v2-visual">
          <div className="hero-v2-orbit orbit-large" />
          <div className="hero-v2-orbit orbit-medium" />
          <div className="hero-v2-orbit orbit-small" />

          <div className="hero-v2-robot-stage">
            <div className="hero-v2-robot-halo" />

            <div className="hero-v2-thinking-chip">
              <Sparkles size={16} />
              PISH AI está analizando
            </div>

            <img
              src="/assets/robot/robot-hero.png"
              alt="Robot PISH AI"
              className="hero-v2-robot"
            />

            <div className="hero-v2-robot-status">
              <Bot size={19} />
              <div>
                <strong>PISH AI</strong>
                <span>7 módulos conectados</span>
              </div>
              <i />
            </div>
          </div>

          {floatingSignals.map((signal) => (
            <article className={signal.className} key={signal.label}>
              <div>
                <signal.icon size={20} />
              </div>
              <span>
                <small>{signal.label}</small>
                <strong>{signal.value}</strong>
              </span>
              <i />
            </article>
          ))}

          <div className="hero-v2-dashboard">
            <div className="hero-v2-window-bar">
              <span />
              <span />
              <span />
              <b>SOLINT ONE · Executive Live</b>
            </div>

            <div className="hero-v2-dashboard-content">
              <div className="hero-v2-dashboard-kpis">
                <article>
                  <TrendingUp size={18} />
                  <span>Ventas</span>
                  <strong>S/ 78,540</strong>
                  <small>+23.5%</small>
                </article>

                <article>
                  <ShoppingBag size={18} />
                  <span>Pedidos</span>
                  <strong>1,482</strong>
                  <small>+18.2%</small>
                </article>

                <article>
                  <UsersRound size={18} />
                  <span>Clientes</span>
                  <strong>2,450</strong>
                  <small>+15.2%</small>
                </article>
              </div>

              <div className="hero-v2-dashboard-lower">
                <div className="hero-v2-chart">
                  <div className="hero-v2-chart-head">
                    <strong>Actividad comercial</strong>
                    <BarChart3 size={17} />
                  </div>

                  <div className="hero-v2-bars">
                    {[42, 60, 51, 76, 64, 88, 72, 100, 84].map(
                      (height, index) => (
                        <i key={index} style={{ height: `${height}%` }} />
                      )
                    )}
                  </div>
                </div>

                <div className="hero-v2-insight">
                  <PawPrint size={21} />
                  <span>PISH AI recomienda</span>
                  <strong>Activar recompra para 184 clientes.</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-v2-data-stream stream-one">
            <span />
            <span />
            <span />
          </div>

          <div className="hero-v2-data-stream stream-two">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>

      <div className="hero-v2-bottom-strip">
        <div>
          <MessageCircle size={18} />
          WhatsApp
        </div>
        <div>
          <ShoppingBag size={18} />
          Shopify
        </div>
        <div>
          <UsersRound size={18} />
          CRM
        </div>
        <div>
          <Boxes size={18} />
          Inventario
        </div>
        <div>
          <Factory size={18} />
          Producción
        </div>
        <div>
          <BarChart3 size={18} />
          BI
        </div>
      </div>

      <a className="hero-v2-scroll-indicator" href="#living-erp" aria-label="Desplazarse">
        <span>DESCUBRIR</span>
        <i />
      </a>
    </section>
  );
}
