"use client";

import {
  Activity,
  Building2,
  CheckCircle2,
  Cloud,
  Database,
  Globe2,
  HardDrive,
  Network,
  RefreshCw,
  ServerCog,
  ShieldCheck,
  Store,
  UsersRound,
  Warehouse,
  Workflow,
} from "lucide-react";

const companies = [
  {
    name: "PISH Perú",
    type: "Empresa principal",
    users: "18 usuarios",
    sites: "2 sedes",
    tone: "blue",
  },
  {
    name: "PISH Retail",
    type: "Canal comercial",
    users: "8 usuarios",
    sites: "3 puntos",
    tone: "purple",
  },
  {
    name: "PISH Producción",
    type: "Operación",
    users: "12 usuarios",
    sites: "1 planta",
    tone: "orange",
  },
];

const cloudServices = [
  ["Aplicación web", "Operativa", Cloud],
  ["Base de datos", "Sincronizada", Database],
  ["Backups", "Completados", HardDrive],
  ["Monitoreo", "Activo", Activity],
  ["Integraciones", "Conectadas", Network],
  ["Escalabilidad", "Disponible", ServerCog],
];

export function MultiCompanyCloudOperations() {
  return (
    <section className="multi-cloud-section" id="multiempresa">
      <div className="multi-cloud-bg">
        <div className="multi-cloud-grid" />
        <div className="multi-cloud-glow glow-a" />
        <div className="multi-cloud-glow glow-b" />
      </div>

      <div className="section-head multi-cloud-head">
        <span>MULTIEMPRESA + CLOUD</span>
        <h2>Una sola plataforma para varias empresas, sedes y operaciones</h2>
        <p>
          SOLINT ONE puede organizar compañías, unidades, almacenes, usuarios y datos
          separados, manteniendo una visión consolidada para la gerencia.
        </p>
      </div>

      <div className="multi-cloud-shell">
        <aside className="multi-cloud-sidebar">
          <div className="multi-cloud-brand">
            <div><Building2 size={25} /></div>
            <span>
              <strong>SOLINT CLOUD</strong>
              <small>Multi-company Operations</small>
            </span>
          </div>

          {[
            ["Resumen", Activity],
            ["Empresas", Building2],
            ["Sedes", Store],
            ["Usuarios", UsersRound],
            ["Almacenes", Warehouse],
            ["Cloud", Cloud],
          ].map(([label, Icon]: any, index) => (
            <div className={`multi-cloud-nav ${index === 0 ? "active" : ""}`} key={label}>
              <Icon size={17} />
              <span>{label}</span>
            </div>
          ))}
        </aside>

        <main className="multi-cloud-main">
          <div className="multi-cloud-topbar">
            <div>
              <span>VISIÓN CONSOLIDADA</span>
              <h3>Grupo PISH</h3>
            </div>

            <div className="multi-cloud-live">
              <i />
              Operación sincronizada
            </div>
          </div>

          <div className="multi-cloud-kpis">
            <article>
              <Building2 size={21} />
              <span>Empresas</span>
              <strong>3</strong>
              <small>Consolidadas</small>
            </article>

            <article>
              <Store size={21} />
              <span>Sedes</span>
              <strong>6</strong>
              <small>Operativas</small>
            </article>

            <article>
              <UsersRound size={21} />
              <span>Usuarios</span>
              <strong>38</strong>
              <small>Controlados</small>
            </article>

            <article>
              <Warehouse size={21} />
              <span>Almacenes</span>
              <strong>4</strong>
              <small>Con stock visible</small>
            </article>
          </div>

          <div className="multi-cloud-dashboard">
            <section className="multi-cloud-panel companies">
              <div className="multi-cloud-panel-head">
                <div>
                  <span>EMPRESAS</span>
                  <h3>Operación por unidad</h3>
                </div>
                <Building2 size={21} />
              </div>

              <div className="company-list">
                {companies.map((company) => (
                  <article className={`company-row tone-${company.tone}`} key={company.name}>
                    <div className="company-icon">
                      <Building2 size={21} />
                    </div>

                    <div>
                      <strong>{company.name}</strong>
                      <span>{company.type}</span>
                    </div>

                    <div className="company-meta">
                      <small>{company.users}</small>
                      <small>{company.sites}</small>
                    </div>

                    <div className="company-status">
                      <i />
                      Activa
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="multi-cloud-panel cloud-map">
              <div className="multi-cloud-panel-head">
                <div>
                  <span>CLOUD</span>
                  <h3>Servicios conectados</h3>
                </div>
                <Cloud size={21} />
              </div>

              <div className="cloud-orbit">
                <div className="cloud-orbit-ring ring-one" />
                <div className="cloud-orbit-ring ring-two" />

                <div className="cloud-center">
                  <Cloud size={34} />
                  <strong>SOLINT Cloud</strong>
                  <span>Online</span>
                </div>

                <div className="cloud-node node-app"><Globe2 size={19} /><span>Web</span></div>
                <div className="cloud-node node-db"><Database size={19} /><span>BD</span></div>
                <div className="cloud-node node-backup"><HardDrive size={19} /><span>Backup</span></div>
                <div className="cloud-node node-monitor"><Activity size={19} /><span>Monitor</span></div>
              </div>
            </section>

            <section className="multi-cloud-panel activity">
              <div className="multi-cloud-panel-head">
                <div>
                  <span>ACTIVIDAD</span>
                  <h3>Sincronización reciente</h3>
                </div>
                <RefreshCw size={21} />
              </div>

              <div className="multi-cloud-activity-list">
                {[
                  ["PISH Perú", "Stock sincronizado", "Hace 1 min"],
                  ["PISH Retail", "Pedido consolidado", "Hace 4 min"],
                  ["PISH Producción", "Orden actualizada", "Hace 7 min"],
                  ["Grupo PISH", "Reporte consolidado", "Hace 12 min"],
                ].map(([company, action, time], index) => (
                  <div className="multi-cloud-activity-row" key={company}>
                    <i className={index === 0 ? "active" : ""} />
                    <div>
                      <strong>{company}</strong>
                      <span>{action}</span>
                    </div>
                    <small>{time}</small>
                  </div>
                ))}
              </div>
            </section>

            <section className="multi-cloud-panel services">
              <div className="multi-cloud-panel-head">
                <div>
                  <span>SERVICIOS</span>
                  <h3>Estado de infraestructura</h3>
                </div>
                <ServerCog size={21} />
              </div>

              <div className="cloud-service-list">
                {cloudServices.map(([name, status, Icon]: any) => (
                  <div key={name}>
                    <Icon size={18} />
                    <span>{name}</span>
                    <strong>
                      <i />
                      {status}
                    </strong>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>

      <div className="multi-cloud-capabilities">
        <article>
          <Building2 size={24} />
          <span>Multiempresa</span>
          <h3>Datos separados por compañía</h3>
          <p>Cada empresa mantiene usuarios, permisos, operaciones y reportes propios.</p>
        </article>

        <article>
          <Store size={24} />
          <span>Multisede</span>
          <h3>Control por ubicación</h3>
          <p>Sedes, tiendas, plantas y almacenes pueden gestionarse individualmente.</p>
        </article>

        <article>
          <Workflow size={24} />
          <span>Consolidación</span>
          <h3>Gerencia con visión global</h3>
          <p>Indicadores consolidados sin perder el detalle de cada unidad.</p>
        </article>

        <article>
          <Cloud size={24} />
          <span>Escalabilidad</span>
          <h3>Capacidad que crece con PISH</h3>
          <p>La infraestructura puede ampliarse conforme aumentan usuarios y operaciones.</p>
        </article>
      </div>

      <div className="multi-cloud-summary">
        <div className="multi-cloud-summary-copy">
          <ShieldCheck size={29} />
          <div>
            <span>OPERACIÓN CENTRALIZADA</span>
            <h3>Más empresas y sedes sin perder control.</h3>
            <p>
              La arquitectura mantiene separación, seguridad y trazabilidad mientras
              ofrece una lectura consolidada para la toma de decisiones.
            </p>
          </div>
        </div>

        <div className="multi-cloud-summary-metrics">
          <div>
            <strong>3</strong>
            <span>Empresas</span>
          </div>
          <div>
            <strong>6</strong>
            <span>Sedes</span>
          </div>
          <div>
            <strong>1</strong>
            <span>Plataforma</span>
          </div>
        </div>
      </div>

      <div className="multi-cloud-trust-strip">
        <div><CheckCircle2 size={18} /> Datos separados</div>
        <div><CheckCircle2 size={18} /> Reportes consolidados</div>
        <div><CheckCircle2 size={18} /> Backups</div>
        <div><CheckCircle2 size={18} /> Monitoreo</div>
        <div><CheckCircle2 size={18} /> Escalabilidad</div>
      </div>
    </section>
  );
}
