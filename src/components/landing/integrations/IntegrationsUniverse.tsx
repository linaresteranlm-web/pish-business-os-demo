"use client";

import {
  ArrowRightLeft,
  BarChart3,
  Bot,
  Boxes,
  CheckCircle2,
  Cloud,
  CreditCard,
  Database,
  Globe2,
  Mail,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
  Webhook,
} from "lucide-react";

const integrations = [
  ["Shopify", "Pedidos y catálogo", ShoppingBag, "shopify"],
  ["WhatsApp", "Conversaciones y ventas", MessageCircle, "whatsapp"],
  ["Pagos", "Cobros y conciliación", CreditCard, "payments"],
  ["Correo", "Alertas y notificaciones", Mail, "email"],
  ["Logística", "Despacho y tracking", Truck, "logistics"],
  ["Marketplaces", "Canales externos", Store, "marketplaces"],
  ["Analítica", "Datos y BI", BarChart3, "analytics"],
  ["Cloud", "Infraestructura y backups", Cloud, "cloud"],
];

export function IntegrationsUniverse() {
  return (
    <section className="integrations-universe-section" id="integraciones">
      <div className="integrations-bg">
        <div className="integrations-grid" />
        <div className="integrations-glow glow-left" />
        <div className="integrations-glow glow-right" />
      </div>

      <div className="section-head integrations-head">
        <span>UNIVERSO DE INTEGRACIONES</span>
        <h2>Una plataforma abierta para conectar todo lo que PISH necesite</h2>
        <p>
          SOLINT ONE intercambiará información con ecommerce, mensajería, pagos,
          logística, analítica y futuros servicios externos.
        </p>
      </div>

      <div className="integrations-stage">
        <svg className="integrations-lines" viewBox="0 0 1200 820" preserveAspectRatio="none">
          <defs>
            <linearGradient id="integrationLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#48a3ff" />
              <stop offset="50%" stopColor="#7b4dff" />
              <stop offset="100%" stopColor="#ff8a3d" />
            </linearGradient>
          </defs>
          <path d="M600 410 C430 320 300 210 140 150" />
          <path d="M600 410 C470 230 420 120 320 70" />
          <path d="M600 410 C560 220 550 120 520 70" />
          <path d="M600 410 C650 220 700 120 790 70" />
          <path d="M600 410 C770 320 920 210 1060 150" />
          <path d="M600 410 C430 500 300 610 150 690" />
          <path d="M600 410 C600 550 600 650 600 730" />
          <path d="M600 410 C780 500 930 610 1050 690" />
        </svg>

        <div className="integrations-core">
          <div className="integrations-orbit orbit-a" />
          <div className="integrations-orbit orbit-b" />
          <div className="integrations-orbit orbit-c" />
          <div className="integrations-core-icon"><Webhook size={34} /></div>
          <span>SOLINT CONNECT</span>
          <h3>Integration Hub</h3>
          <p>Datos entrando y saliendo de forma segura.</p>
          <div className="integrations-core-status">
            <RefreshCw size={17} />
            Sincronización activa
          </div>
        </div>

        {integrations.map(([name, subtitle, Icon, key], index) => (
          <article className={`integration-node integration-${key}`} key={name as string}>
            <div className="integration-node-icon"><Icon size={24} /></div>
            <div className="integration-node-copy">
              <span>{name as string}</span>
              <p>{subtitle as string}</p>
            </div>
            <div className="integration-live"><i />Conectado</div>
          </article>
        ))}
      </div>

      <div className="integrations-flow-panel">
        <div className="flow-panel-copy">
          <span>FLUJO DE DATOS</span>
          <h3>Una venta puede activar varios procesos automáticamente</h3>
          <p>
            Un pedido entra desde Shopify, actualiza al cliente, reserva stock,
            activa despacho y modifica los KPIs.
          </p>
        </div>

        <div className="integration-flow-steps">
          <div><ShoppingBag size={20} /><span>Pedido</span></div>
          <ArrowRightLeft size={18} />
          <div><Database size={20} /><span>CRM</span></div>
          <ArrowRightLeft size={18} />
          <div><Boxes size={20} /><span>Stock</span></div>
          <ArrowRightLeft size={18} />
          <div><Truck size={20} /><span>Despacho</span></div>
          <ArrowRightLeft size={18} />
          <div><BarChart3 size={20} /><span>BI</span></div>
        </div>
      </div>

      <div className="integrations-benefits">
        <article><ShieldCheck size={24}/><span>Seguridad</span><h3>Conexiones controladas</h3><p>Tokens, permisos y trazabilidad.</p></article>
        <article><RefreshCw size={24}/><span>Automatización</span><h3>Menos doble digitación</h3><p>Sincronización y menos trabajo manual.</p></article>
        <article><Globe2 size={24}/><span>Escalabilidad</span><h3>Nuevos canales</h3><p>Conecta plataformas sin rehacer el ERP.</p></article>
        <article><Bot size={24}/><span>Inteligencia</span><h3>PISH AI conectado</h3><p>La IA usa datos de todos los canales.</p></article>
      </div>

      <div className="integrations-trust-strip">
        <div><CheckCircle2 size={18}/> API preparada</div>
        <div><CheckCircle2 size={18}/> Webhooks</div>
        <div><CheckCircle2 size={18}/> Sincronización</div>
        <div><CheckCircle2 size={18}/> Auditoría</div>
        <div><CheckCircle2 size={18}/> Integraciones futuras</div>
      </div>
    </section>
  );
}
