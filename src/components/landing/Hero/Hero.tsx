// src/components/landing/Hero/Hero.tsx
"use client";

import { useRef } from "react";
import {
  ArrowDown,
  Bell,
  Bot,
  CalendarDays,
  CheckCircle2,
  Cloud,
  Heart,
  LineChart,
  MessageCircle,
  PackageCheck,
  Play,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
  UsersRound,
  Warehouse,
  Zap,
} from "lucide-react";
import { useMouseParallax } from "@/hooks/useMouseParallax";

export default function Hero() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  useMouseParallax(stageRef, 16);

  return (
    <section className="hero-v233 motion-safe" id="inicio">
      <header className="hero-nav-v233">
        <a href="#inicio" className="brand-v233">
          <img src="/assets/logos/solint-logo.png" alt="SOLINT" />
        </a>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#modulos">Módulos</a>
          <a href="#demo">Demo</a>
          <a href="#inversion">Inversión</a>
        </nav>

        <a href="#demo" className="nav-cta-v233 motion-shimmer">
          <CalendarDays size={17} />
          Agendar demo
        </a>
      </header>

      <div className="hero-bg-v233">
        <div className="hero-dot-grid-v233" />
        <div className="motion-particles">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="orb-v233 orb-blue-v233" />
        <div className="orb-v233 orb-orange-v233" />
        <div className="orb-v233 orb-pink-v233" />
        <div className="hero-light-ring" />
      </div>

      <div className="hero-layout-v233">
        <div className="hero-copy-v233 reveal is-visible">
          <div className="hero-pill-v233">
            <Sparkles size={16} />
            SOLINT ONE · PISH Edition
          </div>

          <h1>
            Todo tu negocio.
            <br />
            <span>Una sola plataforma.</span>
          </h1>

          <p>
            Ventas, clientes, mascotas, Shopify, WhatsApp, producción, inventario
            y reportes conectados por Inteligencia Artificial.
          </p>

          <div className="hero-actions-v233">
            <a href="#demo" className="hero-primary-v233 motion-shimmer glow-pulse">
              <Rocket size={18} />
              Ver demo
            </a>
            <a href="#modulos" className="hero-secondary-v233">
              <Play size={18} />
              Conocer módulos
            </a>
          </div>

          <div className="integration-strip-v233">
            <span>Shopify</span>
            <span>WhatsApp</span>
            <span>CRM</span>
            <span>IA</span>
            <span>Analytics</span>
          </div>

          <div className="trust-v233-row">
            <Trust icon={CheckCircle2} text="Datos en tiempo real" />
            <Trust icon={Cloud} text="100% en la nube" />
            <Trust icon={ShieldCheck} text="Seguro y escalable" />
          </div>
        </div>

        <div ref={stageRef} className="hero-product-scene-v233">
          <div className="scene-depth-layer layer-back" />
          <FloatingCards />

          <div className="dashboard-tilt-v233">
            <EnterpriseDashboard />
          </div>

          <div className="robot-assistant-v233">
            <div className="robot-msg-v233">
              <strong>PISH AI</strong>
              <span>Detecté stock crítico en talla M. Recomiendo producir 80 unidades.</span>
            </div>
            <img src="/assets/robot/robot-icon.png" alt="PISH AI" />
          </div>

          <img
            src="/assets/dogs/shih/shih-hero.png"
            alt="Shih Tzu PISH"
            className="scene-dog-v233 scene-shih-v233"
          />

          <img
            src="/assets/dogs/golden/golden-hero.png"
            alt="Golden Retriever PISH"
            className="scene-dog-v233 scene-golden-v233"
          />

          <div className="dog-kpi-platform">
            <span>Pedidos listos</span>
            <strong>247</strong>
            <small>+18.2%</small>
          </div>
        </div>
      </div>

      <a href="#modulos" className="scroll-v233">
        <ArrowDown size={18} />
      </a>
    </section>
  );
}

function Trust({ icon: Icon, text }: any) {
  return (
    <div className="trust-v233 hover-premium">
      <Icon size={18} />
      <span>{text}</span>
    </div>
  );
}

function FloatingCards() {
  return (
    <>
      <div className="float-card-v233 sales-card-v233">
        <div className="float-icon-v233 orange">
          <TrendingUp size={20} />
        </div>
        <div>
          <strong>+35%</strong>
          <span>Ventas organizadas</span>
        </div>
      </div>

      <div className="float-card-v233 orders-card-v233">
        <div className="float-icon-v233 blue">
          <PackageCheck size={20} />
        </div>
        <div>
          <strong>1,482</strong>
          <span>Pedidos del mes</span>
        </div>
      </div>

      <div className="float-card-v233 stars-card-v233">
        <div className="stars-v233">
          <Star size={14} fill="currentColor" />
          <Star size={14} fill="currentColor" />
          <Star size={14} fill="currentColor" />
          <Star size={14} fill="currentColor" />
          <Star size={14} fill="currentColor" />
        </div>
        <span>Clientes felices</span>
      </div>

      <div className="float-card-v233 alert-card-v233">
        <Bell size={18} />
        <div>
          <strong>12</strong>
          <span>Stock crítico</span>
        </div>
      </div>
    </>
  );
}

function EnterpriseDashboard() {
  const bars = [46, 72, 55, 91, 64, 80, 100, 86, 67, 92, 74, 88];
  const products = [
    ["Fajín PUL", "S/ 18,420", "+22%"],
    ["Calzón PUL", "S/ 12,890", "+16%"],
    ["Matpad", "S/ 9,780", "+12%"],
    ["Pañal ecológico", "S/ 8,210", "+9%"],
  ];

  return (
    <div className="enterprise-dashboard-v233 reveal-scale is-visible">
      <aside className="dash-sidebar-v233">
        <div className="dash-brand-v233">
          <div className="brand-mark-v233">S</div>
          <div>
            <b>SOLINT ONE</b>
            <small>PISH Edition</small>
          </div>
        </div>

        {[
          ["Dashboard", Zap],
          ["Clientes", UsersRound],
          ["Mascotas", Heart],
          ["Pedidos", ShoppingBag],
          ["Inventario", Warehouse],
          ["Reportes", LineChart],
          ["PISH AI", Bot],
        ].map(([label, Icon]: any, i) => (
          <div className={`dash-link-v233 ${i === 0 ? "active" : ""}`} key={label}>
            <Icon size={16} />
            <span>{label}</span>
          </div>
        ))}
      </aside>

      <section className="dash-content-v233">
        <div className="dash-header-v233">
          <div>
            <h3>Resumen Ejecutivo</h3>
            <p>Ventas, pedidos, clientes, producción e inventario.</p>
          </div>
          <div className="dash-search-v233">Buscar en SOLINT ONE...</div>
          <img src="/assets/logos/pish-logo.png" alt="PISH" />
        </div>

        <div className="mini-kpi-row-v233">
          <MiniKpi label="Ventas del mes" value="S/ 78,540" status="+23.5%" />
          <MiniKpi label="Pedidos" value="1,482" status="+18.2%" />
          <MiniKpi label="Clientes" value="2,450" status="+15.2%" />
          <MiniKpi label="Producción hoy" value="85%" status="Completado" green />
          <MiniKpi label="Stock crítico" value="12" status="Revisar" warning />
          <MiniKpi label="Recompra" value="31%" status="+8.4%" />
        </div>

        <div className="dashboard-grid-v233">
          <div className="panel-v233 sales-panel-v233">
            <div className="panel-head-v233">
              <strong>Ventas últimos 12 días</strong>
              <span>+21.8%</span>
            </div>
            <div className="bars-v233 animate-bars">
              {bars.map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>

          <div className="panel-v233 donut-panel-v233">
            <strong>Ventas por canal</strong>
            <div className="donut-v233 animate-donut" />
            <div className="legend-v233">
              <span>Shopify 55%</span>
              <span>WhatsApp 25%</span>
              <span>Tienda 20%</span>
            </div>
          </div>

          <div className="panel-v233 ai-panel-v233">
            <div className="ai-orb-v233">
              <Bot size={22} />
            </div>
            <strong>PISH AI</strong>
            <p>La talla M puede agotarse en 5 días. Recomiendo producir 80 unidades.</p>
          </div>

          <div className="panel-v233 products-panel-v233">
            <div className="panel-head-v233">
              <strong>Top productos</strong>
              <span>Actualizado</span>
            </div>

            {products.map(([name, amount, growth]) => (
              <div className="product-row-v233" key={name}>
                <div className="product-dot-v233" />
                <b>{name}</b>
                <span>{amount}</span>
                <em>{growth}</em>
              </div>
            ))}
          </div>

          <div className="panel-v233 activity-panel-v233">
            <strong>Actividad reciente</strong>
            <div className="timeline-v233">
              <span />
              <div>
                <b>Nuevo pedido</b>
                <small>#1005 · Shopify</small>
              </div>
            </div>
            <div className="timeline-v233">
              <span />
              <div>
                <b>WhatsApp atendido</b>
                <small>Consulta talla P</small>
              </div>
            </div>
          </div>

          <div className="panel-v233 spark-panel-v233">
            <strong>Clientes recurrentes</strong>
            <div className="sparkline-v233 animate-bars">
              {[34, 56, 40, 70, 61, 92, 76].map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
            <span>+28.4%</span>
          </div>
        </div>
      </section>
    </div>
  );
}

function MiniKpi({ label, value, status, warning = false, green = false }: any) {
  return (
    <div className={`mini-kpi-v233 hover-premium ${warning ? "warning" : ""} ${green ? "green" : ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{status}</small>
    </div>
  );
}
