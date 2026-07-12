"use client";

import {
  Bot,
  Boxes,
  Braces,
  CheckCircle2,
  Clock3,
  Database,
  GitBranch,
  Mail,
  MessageCircle,
  Play,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Truck,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";

const automations = [
  ["Nuevo pedido", ShoppingBag, "Shopify"],
  ["Validar cliente", Database, "CRM"],
  ["Revisar stock", Boxes, "Inventario"],
  ["Crear tarea", Workflow, "Operación"],
  ["Notificar", MessageCircle, "WhatsApp"],
  ["Despachar", Truck, "Logística"],
];

export function APIAutomationFabric() {
  return (
    <section className="api-fabric-section" id="automatizacion">
      <div className="api-fabric-bg">
        <div className="api-fabric-grid" />
        <div className="api-fabric-glow glow-a" />
        <div className="api-fabric-glow glow-b" />
      </div>

      <div className="section-head api-fabric-head">
        <span>API & AUTOMATION FABRIC</span>
        <h2>Procesos que se ejecutan solos cuando ocurre algo importante</h2>
        <p>
          SOLINT ONE puede conectar eventos, reglas y acciones para reducir tareas manuales
          y acelerar la operación de PISH.
        </p>
      </div>

      <div className="api-fabric-shell">
        <aside className="api-fabric-sidebar">
          <div className="api-fabric-brand">
            <div><Braces size={25} /></div>
            <span>
              <strong>SOLINT FLOW</strong>
              <small>Automation Fabric</small>
            </span>
          </div>

          {[
            ["Flujos", Workflow],
            ["Webhooks", Webhook],
            ["Reglas", GitBranch],
            ["Ejecuciones", Play],
            ["Integraciones", RefreshCw],
            ["IA", Bot],
          ].map(([label, Icon]: any, index) => (
            <div className={`api-fabric-nav ${index === 0 ? "active" : ""}`} key={label}>
              <Icon size={17} />
              <span>{label}</span>
            </div>
          ))}
        </aside>

        <main className="api-fabric-main">
          <div className="api-fabric-topbar">
            <div>
              <span>FLUJO PRINCIPAL</span>
              <h3>Pedido Shopify → Operación PISH</h3>
            </div>

            <div className="api-fabric-live">
              <i />
              Automatización activa
            </div>
          </div>

          <div className="api-fabric-kpis">
            <article>
              <Zap size={21} />
              <span>Flujos activos</span>
              <strong>12</strong>
              <small>Operativos</small>
            </article>

            <article>
              <Play size={21} />
              <span>Ejecuciones hoy</span>
              <strong>248</strong>
              <small>Sin errores</small>
            </article>

            <article>
              <Clock3 size={21} />
              <span>Tiempo ahorrado</span>
              <strong>18 h</strong>
              <small>Estimado mensual</small>
            </article>

            <article>
              <CheckCircle2 size={21} />
              <span>Tasa de éxito</span>
              <strong>99.8%</strong>
              <small>Últimos 30 días</small>
            </article>
          </div>

          <div className="api-fabric-flow">
            {automations.map(([title, Icon, area], index) => (
              <div className="api-flow-step" key={title as string}>
                <div className="api-flow-icon">
                  <Icon size={22} />
                </div>

                <span>{area as string}</span>
                <strong>{title as string}</strong>

                {index < automations.length - 1 && (
                  <div className="api-flow-link">
                    <i />
                    <i />
                    <i />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="api-fabric-dashboard">
            <section className="api-fabric-panel automation-log">
              <div className="api-fabric-panel-head">
                <div>
                  <span>EJECUCIONES</span>
                  <h3>Actividad reciente</h3>
                </div>
                <RefreshCw size={20} />
              </div>

              <div className="api-log-list">
                {[
                  ["Pedido #P-1058", "Flujo completado", "Hace 1 min"],
                  ["Pedido #P-1057", "Stock reservado", "Hace 3 min"],
                  ["Cliente actualizado", "CRM sincronizado", "Hace 6 min"],
                  ["Alerta enviada", "WhatsApp notificado", "Hace 9 min"],
                ].map(([title, detail, time], index) => (
                  <div className="api-log-row" key={title}>
                    <i className={index === 0 ? "active" : ""} />
                    <div>
                      <strong>{title}</strong>
                      <span>{detail}</span>
                    </div>
                    <small>{time}</small>
                  </div>
                ))}
              </div>
            </section>

            <section className="api-fabric-panel api-status">
              <div className="api-fabric-panel-head">
                <div>
                  <span>API</span>
                  <h3>Servicios disponibles</h3>
                </div>
                <Braces size={20} />
              </div>

              <div className="api-status-list">
                {[
                  ["Pedidos", "Operativa"],
                  ["Clientes", "Operativa"],
                  ["Inventario", "Operativa"],
                  ["Producción", "Operativa"],
                  ["Reportes", "Operativa"],
                ].map(([service, status]) => (
                  <div key={service}>
                    <span>{service}</span>
                    <strong><i />{status}</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className="api-fabric-panel ai-rules">
              <div className="api-fabric-panel-head">
                <div>
                  <span>REGLAS IA</span>
                  <h3>Decisiones automáticas</h3>
                </div>
                <Sparkles size={20} />
              </div>

              <div className="api-rule-card">
                <Bot size={24} />
                <p>
                  Si el stock de talla M baja de 15 unidades, sugerir producción y
                  notificar al responsable.
                </p>
                <div><CheckCircle2 size={16} /> Regla activa</div>
              </div>
            </section>
          </div>
        </main>
      </div>

      <div className="api-fabric-capabilities">
        <article>
          <Webhook size={24} />
          <span>Webhooks</span>
          <h3>Eventos en tiempo real</h3>
          <p>El sistema puede reaccionar cuando llega un pedido, pago o mensaje.</p>
        </article>

        <article>
          <GitBranch size={24} />
          <span>Reglas</span>
          <h3>Decisiones configurables</h3>
          <p>Condiciones y acciones para adaptar procesos sin rehacer el sistema.</p>
        </article>

        <article>
          <Mail size={24} />
          <span>Notificaciones</span>
          <h3>Alertas automáticas</h3>
          <p>Correo, WhatsApp o avisos internos según cada evento.</p>
        </article>

        <article>
          <Bot size={24} />
          <span>IA</span>
          <h3>Automatización asistida</h3>
          <p>PISH AI recomienda acciones y ayuda a priorizar decisiones.</p>
        </article>
      </div>

      <div className="api-fabric-summary">
        <div className="api-fabric-summary-copy">
          <Zap size={29} />
          <div>
            <span>OPERACIÓN AUTOMATIZADA</span>
            <h3>Menos clics, menos errores y más velocidad.</h3>
            <p>
              Los flujos conectan módulos, integraciones y usuarios para convertir
              eventos en acciones concretas.
            </p>
          </div>
        </div>

        <div className="api-fabric-summary-metrics">
          <div><strong>12</strong><span>Flujos activos</span></div>
          <div><strong>248</strong><span>Ejecuciones hoy</span></div>
          <div><strong>99.8%</strong><span>Éxito</span></div>
        </div>
      </div>

      <div className="api-fabric-trust-strip">
        <div><CheckCircle2 size={18} /> Webhooks</div>
        <div><CheckCircle2 size={18} /> Reglas</div>
        <div><CheckCircle2 size={18} /> Notificaciones</div>
        <div><CheckCircle2 size={18} /> Auditoría</div>
        <div><CheckCircle2 size={18} /> IA integrada</div>
      </div>
    </section>
  );
}
