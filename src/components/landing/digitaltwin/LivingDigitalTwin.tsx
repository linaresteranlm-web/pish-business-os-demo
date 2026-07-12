"use client";

import {
  Activity,
  Boxes,
  Building2,
  CheckCircle2,
  Factory,
  MapPin,
  PackageCheck,
  PawPrint,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
  UsersRound,
  Warehouse,
  Zap,
} from "lucide-react";

const twinNodes = [
  ["Tienda online", ShoppingBag, "28 pedidos", "blue"],
  ["CRM", UsersRound, "184 clientes activos", "purple"],
  ["Inventario", Boxes, "1,452 unidades", "cyan"],
  ["Producción", Factory, "14 órdenes", "orange"],
  ["Despacho", Truck, "68 pedidos listos", "green"],
  ["Tiendas", Store, "3 puntos activos", "pink"],
];

export function LivingDigitalTwin() {
  return (
    <section className="digital-twin-section" id="digital-twin">
      <div className="digital-twin-bg">
        <div className="digital-twin-grid" />
        <div className="digital-twin-glow glow-a" />
        <div className="digital-twin-glow glow-b" />
      </div>

      <div className="section-head digital-twin-head">
        <span>LIVING DIGITAL TWIN</span>
        <h2>Una réplica viva de la operación de PISH</h2>
        <p>
          El sistema representa pedidos, clientes, stock, producción, tiendas y
          despachos en una vista conectada que cambia con el negocio real.
        </p>
      </div>

      <div className="digital-twin-shell">
        <div className="digital-twin-topbar">
          <div>
            <span>MODELO OPERATIVO</span>
            <h3>PISH Digital Twin</h3>
          </div>

          <div className="digital-twin-live">
            <i />
            Sincronización en vivo
          </div>
        </div>

        <div className="digital-twin-stage">
          <svg className="digital-twin-lines" viewBox="0 0 1200 760" preserveAspectRatio="none">
            <defs>
              <linearGradient id="twinLine" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#48a3ff" />
                <stop offset="50%" stopColor="#7b4dff" />
                <stop offset="100%" stopColor="#ff8a3d" />
              </linearGradient>
            </defs>
            <path d="M600 380 C430 310 300 190 160 130" />
            <path d="M600 380 C500 220 430 130 350 70" />
            <path d="M600 380 C700 220 770 130 850 70" />
            <path d="M600 380 C770 310 900 190 1040 130" />
            <path d="M600 380 C430 470 310 590 170 650" />
            <path d="M600 380 C770 470 890 590 1030 650" />
          </svg>

          <div className="digital-twin-core">
            <div className="digital-twin-orbit orbit-one" />
            <div className="digital-twin-orbit orbit-two" />

            <div className="digital-twin-building">
              <Building2 size={42} />
            </div>

            <span>PISH BUSINESS OS</span>
            <h3>Operación digital</h3>
            <p>Todos los procesos reflejados en tiempo real.</p>

            <div className="digital-twin-core-status">
              <RefreshCw size={17} />
              Modelo actualizado
            </div>
          </div>

          {twinNodes.map(([title, Icon, value, tone], index) => (
            <article className={`digital-twin-node node-${index + 1} tone-${tone}`} key={title as string}>
              <div className="digital-twin-node-icon">
                <Icon size={23} />
              </div>
              <div>
                <span>{title as string}</span>
                <strong>{value as string}</strong>
              </div>
              <i />
            </article>
          ))}
        </div>

        <div className="digital-twin-dashboard">
          <section className="digital-twin-panel map">
            <div className="digital-twin-panel-head">
              <div>
                <span>MAPA OPERATIVO</span>
                <h3>Sedes y puntos activos</h3>
              </div>
              <MapPin size={21} />
            </div>

            <div className="digital-map">
              <div className="digital-map-grid" />
              <div className="map-point p1"><i /><span>Tienda Principal</span></div>
              <div className="map-point p2"><i /><span>Producción</span></div>
              <div className="map-point p3"><i /><span>Almacén</span></div>
              <div className="map-point p4"><i /><span>Punto Retail</span></div>
            </div>
          </section>

          <section className="digital-twin-panel activity">
            <div className="digital-twin-panel-head">
              <div>
                <span>ACTIVIDAD</span>
                <h3>Eventos del gemelo digital</h3>
              </div>
              <Activity size={21} />
            </div>

            <div className="digital-twin-feed">
              {[
                ["Pedido #P-1061 creado", "Shopify", "Hace 1 min"],
                ["Stock actualizado", "Inventario", "Hace 3 min"],
                ["Orden OP-214 iniciada", "Producción", "Hace 5 min"],
                ["Despacho confirmado", "Logística", "Hace 8 min"],
              ].map(([title, area, time], index) => (
                <div className="digital-twin-feed-row" key={title}>
                  <i className={index === 0 ? "active" : ""} />
                  <div>
                    <strong>{title}</strong>
                    <span>{area}</span>
                  </div>
                  <small>{time}</small>
                </div>
              ))}
            </div>
          </section>

          <section className="digital-twin-panel status">
            <div className="digital-twin-panel-head">
              <div>
                <span>ESTADO</span>
                <h3>Operación general</h3>
              </div>
              <CheckCircle2 size={21} />
            </div>

            <div className="digital-twin-status-list">
              {[
                ["Pedidos", "Operativo", ShoppingBag],
                ["Inventario", "Sincronizado", Warehouse],
                ["Producción", "En ejecución", Factory],
                ["Despacho", "Operativo", PackageCheck],
              ].map(([label, state, Icon]: any) => (
                <div key={label}>
                  <Icon size={18} />
                  <span>{label}</span>
                  <strong><i />{state}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="digital-twin-panel pet">
            <div className="digital-twin-panel-head">
              <div>
                <span>CLIENTE + MASCOTA</span>
                <h3>Contexto conectado</h3>
              </div>
              <PawPrint size={21} />
            </div>

            <div className="digital-twin-pet-card">
              <div className="pet-avatar">R</div>
              <div>
                <strong>Rocky</strong>
                <span>Golden Retriever · Talla M</span>
                <small>Última compra: hace 28 días</small>
              </div>
            </div>

            <div className="digital-twin-recommendation">
              <Sparkles size={17} />
              Recomendar recompra
            </div>
          </section>
        </div>
      </div>

      <div className="digital-twin-benefits">
        <article><Activity size={24}/><span>Tiempo real</span><h3>La operación se refleja al instante</h3><p>Cada movimiento actualiza el modelo digital.</p></article>
        <article><Building2 size={24}/><span>Visión integral</span><h3>Todo el negocio conectado</h3><p>Empresas, sedes, módulos y usuarios en una misma lectura.</p></article>
        <article><Sparkles size={24}/><span>IA</span><h3>Simulación y recomendación</h3><p>PISH AI puede detectar patrones y sugerir acciones.</p></article>
        <article><Zap size={24}/><span>Respuesta rápida</span><h3>Menos tiempo para entender</h3><p>El estado operativo se interpreta visualmente.</p></article>
      </div>

      <div className="digital-twin-summary">
        <div className="digital-twin-summary-copy">
          <RefreshCw size={29}/>
          <div>
            <span>NEGOCIO VIVO</span>
            <h3>La operación física y digital trabajando como una sola.</h3>
            <p>
              El gemelo digital ofrece una lectura continua del negocio para detectar
              cambios, riesgos y oportunidades.
            </p>
          </div>
        </div>

        <div className="digital-twin-summary-metrics">
          <div><strong>6</strong><span>Áreas conectadas</span></div>
          <div><strong>24/7</strong><span>Sincronización</span></div>
          <div><strong>1</strong><span>Modelo vivo</span></div>
        </div>
      </div>

      <div className="digital-twin-trust-strip">
        <div><CheckCircle2 size={18}/>Tiempo real</div>
        <div><CheckCircle2 size={18}/>Sedes</div>
        <div><CheckCircle2 size={18}/>Inventario</div>
        <div><CheckCircle2 size={18}/>Producción</div>
        <div><CheckCircle2 size={18}/>IA conectada</div>
      </div>
    </section>
  );
}
