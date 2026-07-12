"use client";

import {
  Activity, BadgeCheck, CheckCircle2, Cloud, Database, Eye,
  FileClock, Fingerprint, KeyRound, LockKeyhole, Network,
  ShieldCheck, UserCheck, UsersRound
} from "lucide-react";

const controls = [
  ["Autenticación segura","Credenciales, sesiones protegidas y políticas de acceso.",Fingerprint,"blue"],
  ["Roles y permisos","Cada usuario ve únicamente las funciones que le corresponden.",UserCheck,"purple"],
  ["Trazabilidad","Registro de acciones, cambios y movimientos importantes.",FileClock,"orange"],
  ["Protección de datos","Separación de información y acceso controlado.",LockKeyhole,"green"],
  ["Monitoreo","Alertas y seguimiento del estado de los servicios.",Activity,"cyan"],
  ["Backups","Respaldo periódico para reducir riesgos de pérdida.",Database,"pink"],
];

export function SecurityTrustControlCenter() {
  return (
    <section className="security-control-section" id="seguridad">
      <div className="security-control-bg"><div className="security-control-grid"/><div className="security-glow a"/><div className="security-glow b"/></div>

      <div className="section-head security-control-head">
        <span>SEGURIDAD Y CONFIANZA</span>
        <h2>El sistema protege la operación sin hacerla complicada</h2>
        <p>SOLINT ONE incorpora controles para usuarios, datos, sesiones, auditoría, respaldos y crecimiento seguro.</p>
      </div>

      <div className="security-control-shell">
        <aside className="security-sidebar">
          <div className="security-brand"><div><ShieldCheck size={25}/></div><span><strong>SOLINT SECURE</strong><small>Trust Control Center</small></span></div>
          {[
            ["Resumen",ShieldCheck],["Usuarios",UsersRound],["Permisos",KeyRound],
            ["Auditoría",FileClock],["Monitoreo",Activity],["Infraestructura",Cloud]
          ].map(([label,Icon]:any,i)=>(
            <div className={`security-nav ${i===0?"active":""}`} key={label}><Icon size={17}/><span>{label}</span></div>
          ))}
        </aside>

        <main className="security-main">
          <div className="security-topbar">
            <div><span>ESTADO GENERAL</span><h3>Plataforma protegida</h3></div>
            <div className="security-live"><i/>Todos los controles activos</div>
          </div>

          <div className="security-kpis">
            <article><Fingerprint size={21}/><span>Sesiones seguras</span><strong>100%</strong><small>Control activo</small></article>
            <article><UserCheck size={21}/><span>Usuarios validados</span><strong>24</strong><small>Sin anomalías</small></article>
            <article><FileClock size={21}/><span>Eventos auditados</span><strong>1,284</strong><small>Últimos 30 días</small></article>
            <article><Database size={21}/><span>Último backup</span><strong>Hoy</strong><small>02:00 a. m.</small></article>
          </div>

          <div className="security-panels">
            <section className="security-panel risk">
              <div className="security-panel-head"><div><span>RIESGO OPERATIVO</span><h3>Actividad supervisada</h3></div><Eye size={21}/></div>
              <div className="risk-layout">
                <div className="risk-ring"><div><strong>Bajo</strong><span>Estado actual</span></div></div>
                <div className="risk-list">
                  <div><span>Accesos inusuales</span><strong>0</strong></div>
                  <div><span>Errores críticos</span><strong>0</strong></div>
                  <div><span>Alertas abiertas</span><strong>2</strong></div>
                </div>
              </div>
            </section>

            <section className="security-panel users">
              <div className="security-panel-head"><div><span>USUARIOS</span><h3>Control por rol</h3></div><UsersRound size={21}/></div>
              <div className="security-user-list">
                {[
                  ["Administrador","Acceso completo"],["Gerencia","Dashboard y reportes"],
                  ["Ventas","CRM, pedidos y clientes"],["Producción","Órdenes e inventario"]
                ].map(([role,access])=>(
                  <div className="security-user-row" key={role}><div>{role[0]}</div><span><strong>{role}</strong><small>{access}</small></span><em>Activo</em></div>
                ))}
              </div>
            </section>

            <section className="security-panel events">
              <div className="security-panel-head"><div><span>AUDITORÍA</span><h3>Eventos recientes</h3></div><FileClock size={21}/></div>
              <div className="security-event-list">
                {[
                  ["Inicio de sesión validado","Usuario Gerencia","Hace 2 min"],
                  ["Permiso actualizado","Rol Ventas","Hace 12 min"],
                  ["Backup completado","Base principal","Hoy 02:00"],
                  ["Integración verificada","Shopify","Ayer"]
                ].map(([title,detail,time],i)=>(
                  <div className="security-event-row" key={title}><i className={i===0?"active":""}/><span><strong>{title}</strong><small>{detail}</small></span><em>{time}</em></div>
                ))}
              </div>
            </section>

            <section className="security-panel infra">
              <div className="security-panel-head"><div><span>INFRAESTRUCTURA</span><h3>Servicios operativos</h3></div><Cloud size={21}/></div>
              <div className="security-service-list">
                {["Aplicación web","Base de datos","Backups","Integraciones"].map((service)=>(
                  <div key={service}><span>{service}</span><strong><i/>Operativo</strong></div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>

      <div className="security-control-cards">
        {controls.map(([title,text,Icon,tone]:any)=>(
          <article className={`security-control-card tone-${tone}`} key={title}>
            <div className="security-control-icon"><Icon size={22}/></div>
            <h3>{title}</h3><p>{text}</p>
            <div className="security-card-status"><CheckCircle2 size={16}/>Configurado</div>
          </article>
        ))}
      </div>

      <div className="security-trust-summary">
        <div className="security-trust-copy"><BadgeCheck size={29}/><span><b>CONFIANZA OPERATIVA</b><h3>Seguridad diseñada para acompañar el crecimiento de PISH.</h3><p>Nuevas empresas, usuarios, sedes e integraciones mantendrán control y trazabilidad.</p></span></div>
        <div className="security-trust-metrics"><div><strong>24/7</strong><span>Monitoreo</span></div><div><strong>100%</strong><span>Trazabilidad</span></div><div><strong>Multi</strong><span>Empresa y sede</span></div></div>
      </div>

      <div className="security-trust-strip">
        <div><LockKeyhole size={18}/>Cifrado</div><div><Fingerprint size={18}/>Identidad</div>
        <div><KeyRound size={18}/>Permisos</div><div><FileClock size={18}/>Auditoría</div>
        <div><Database size={18}/>Backups</div><div><Network size={18}/>Integraciones seguras</div>
      </div>
    </section>
  );
}
