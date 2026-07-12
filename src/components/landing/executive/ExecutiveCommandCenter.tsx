"use client";

import {
  Activity, BarChart3, BellRing, Bot, BriefcaseBusiness,
  Building2, CheckCircle2, CircleDollarSign, Factory,
  PackageCheck, ShoppingBag, Target, TrendingUp,
  UsersRound, Warehouse, Zap
} from "lucide-react";

const kpis = [
  ["Ventas","S/ 78,540","+23.5%",CircleDollarSign],
  ["Pedidos","1,482","+18.2%",ShoppingBag],
  ["Clientes","2,450","+15.2%",UsersRound],
  ["Producción","85%","En curso",Factory],
  ["Inventario","12","Alertas",Warehouse],
  ["Recompra","31%","+8.4%",Target],
];

export function ExecutiveCommandCenter() {
  return (
    <section className="executive-command-section" id="executive-command">
      <div className="executive-bg"><div className="executive-grid"/><div className="executive-glow a"/><div className="executive-glow b"/></div>

      <div className="section-head executive-head">
        <span>EXECUTIVE COMMAND CENTER</span>
        <h2>La gerencia ve el negocio completo en una sola pantalla</h2>
        <p>Ventas, clientes, inventario, producción, alertas y recomendaciones de IA consolidadas para decidir con rapidez.</p>
      </div>

      <div className="executive-shell">
        <aside className="executive-sidebar">
          <div className="executive-brand"><div><BriefcaseBusiness size={25}/></div><span><strong>SOLINT EXECUTIVE</strong><small>Command Center</small></span></div>
          {[["Resumen",BarChart3],["Comercial",CircleDollarSign],["Clientes",UsersRound],["Operación",Factory],["Alertas",BellRing],["PISH AI",Bot]].map(([label,Icon]:any,i)=>(
            <div className={`executive-nav ${i===0?"active":""}`} key={label}><Icon size={17}/><span>{label}</span></div>
          ))}
        </aside>

        <main className="executive-main">
          <div className="executive-topbar">
            <div><span>VISIÓN EJECUTIVA</span><h3>Grupo PISH · Hoy</h3></div>
            <div className="executive-live"><i/>Datos actualizados</div>
          </div>

          <div className="executive-kpis">
            {kpis.map(([label,value,change,Icon]:any)=>(
              <article key={label}><div><Icon size={20}/></div><span>{label}</span><strong>{value}</strong><small>{change}</small></article>
            ))}
          </div>

          <div className="executive-panels">
            <section className="executive-panel sales">
              <div className="panel-head"><div><span>RENDIMIENTO</span><h3>Ventas y pedidos</h3></div><TrendingUp size={21}/></div>
              <div className="executive-bars">{[42,58,51,72,63,86,74,95,82,100,91,96].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div>
            </section>

            <section className="executive-panel ai">
              <div className="panel-head"><div><span>PISH AI</span><h3>Resumen ejecutivo</h3></div><Bot size={21}/></div>
              <div className="ai-card"><Bot size={27}/><p>Las ventas crecen 23.5%. Talla M concentra mayor demanda y requiere reposición prioritaria.</p><div><CheckCircle2 size={16}/>Recomendación lista</div></div>
            </section>

            <section className="executive-panel goals">
              <div className="panel-head"><div><span>OBJETIVOS</span><h3>Avance mensual</h3></div><Target size={21}/></div>
              <div className="goal-list">{[["Ventas",82],["Pedidos",76],["Recompra",68],["Producción",85]].map(([label,value]:any)=><div key={label}><span>{label}</span><b><i style={{width:`${value}%`}}/></b><strong>{value}%</strong></div>)}</div>
            </section>

            <section className="executive-panel alerts">
              <div className="panel-head"><div><span>ALERTAS</span><h3>Atención requerida</h3></div><BellRing size={21}/></div>
              <div className="alert-list">{[["Stock crítico","12 productos"],["Pedidos demorados","4 pedidos"],["Producción pendiente","2 órdenes"],["Recompra","184 clientes"]].map(([t,d],i)=><div key={t}><i className={`l${i}`}/><span><strong>{t}</strong><small>{d}</small></span></div>)}</div>
            </section>

            <section className="executive-panel operations">
              <div className="panel-head"><div><span>OPERACIÓN</span><h3>Estado general</h3></div><Activity size={21}/></div>
              <div className="operation-list">{[["Pedidos listos","68",PackageCheck],["Órdenes en proceso","14",Factory],["Empresas activas","3",Building2]].map(([l,v,Icon]:any)=><div key={l}><Icon size={18}/><span>{l}</span><strong>{v}</strong></div>)}</div>
            </section>
          </div>
        </main>
      </div>

      <div className="executive-benefits">
        <article><BarChart3 size={24}/><span>Visibilidad</span><h3>Una sola fuente de verdad</h3><p>Indicadores centrales sin cruces manuales.</p></article>
        <article><BellRing size={24}/><span>Control</span><h3>Alertas accionables</h3><p>La gerencia identifica rápidamente qué atender.</p></article>
        <article><Bot size={24}/><span>Inteligencia</span><h3>Resumen ejecutivo con IA</h3><p>PISH AI traduce datos en próximos pasos.</p></article>
        <article><Target size={24}/><span>Dirección</span><h3>Objetivos medibles</h3><p>Metas comerciales y operativas visibles.</p></article>
      </div>

      <div className="executive-summary">
        <div><Zap size={29}/><span><b>GERENCIA EN CONTROL</b><h3>Menos reportes tardíos, más decisiones oportunas.</h3><p>Resultados, operación y recomendaciones en una vista actualizada.</p></span></div>
        <aside><div><strong>6</strong><span>Áreas visibles</span></div><div><strong>24/7</strong><span>Indicadores</span></div><div><strong>1</strong><span>Visión integral</span></div></aside>
      </div>
    </section>
  );
}
