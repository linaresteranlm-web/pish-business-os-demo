"use client";

import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Factory,
  Megaphone,
  MessageCircle,
  PackageSearch,
  PawPrint,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  UsersRound,
  Zap,
} from "lucide-react";

const agents = [
  ["Ventas", ShoppingBag, "Detecta oportunidades y recompra", "blue"],
  ["CRM", UsersRound, "Analiza clientes y mascotas", "purple"],
  ["Inventario", PackageSearch, "Anticipa quiebres de stock", "orange"],
  ["Producción", Factory, "Sugiere órdenes y prioridades", "green"],
  ["Marketing", Megaphone, "Segmenta campañas y audiencias", "pink"],
  ["Atención", MessageCircle, "Asiste respuestas con contexto", "cyan"],
];

export function AIOperationsBrain() {
  return (
    <section className="ai-brain-section" id="ai-operations-brain">
      <div className="ai-brain-bg">
        <div className="ai-brain-grid" />
        <div className="ai-brain-glow glow-a" />
        <div className="ai-brain-glow glow-b" />
      </div>

      <div className="section-head ai-brain-head">
        <span>AI OPERATIONS BRAIN</span>
        <h2>El cerebro inteligente que conecta cada decisión del negocio</h2>
        <p>
          PISH AI analiza señales comerciales y operativas para detectar riesgos,
          anticipar demanda y recomendar acciones concretas.
        </p>
      </div>

      <div className="ai-brain-stage">
        <svg className="ai-brain-lines" viewBox="0 0 1200 820" preserveAspectRatio="none">
          <defs>
            <linearGradient id="brainLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#48a3ff" />
              <stop offset="50%" stopColor="#7b4dff" />
              <stop offset="100%" stopColor="#ff8a3d" />
            </linearGradient>
          </defs>
          <path d="M600 410 C430 330 320 220 165 145" />
          <path d="M600 410 C500 250 450 130 345 75" />
          <path d="M600 410 C700 250 750 130 855 75" />
          <path d="M600 410 C770 330 880 220 1035 145" />
          <path d="M600 410 C440 500 330 610 180 690" />
          <path d="M600 410 C760 500 870 610 1020 690" />
        </svg>

        <div className="ai-brain-core">
          <div className="ai-brain-orbit orbit-one" />
          <div className="ai-brain-orbit orbit-two" />
          <div className="ai-brain-orbit orbit-three" />

          <div className="ai-brain-icon">
            <BrainCircuit size={40} />
          </div>

          <span>PISH AI CORE</span>
          <h3>Thinking...</h3>
          <p>Analizando ventas, stock, clientes y producción.</p>

          <div className="ai-brain-core-status">
            <Sparkles size={17} />
            6 agentes activos
          </div>
        </div>

        {agents.map(([name, Icon, text, tone], index) => (
          <article className={`ai-agent ai-agent-${index + 1} tone-${tone}`} key={name as string}>
            <div className="ai-agent-icon">
              <Icon size={23} />
            </div>
            <div>
              <span>{name as string}</span>
              <p>{text as string}</p>
            </div>
            <i />
          </article>
        ))}
      </div>

      <div className="ai-brain-command">
        <div className="ai-brain-command-top">
          <div>
            <span>MISSION CONTROL</span>
            <h3>Decisiones inteligentes en tiempo real</h3>
          </div>
          <div className="ai-brain-live"><i />IA operativa</div>
        </div>

        <div className="ai-brain-kpis">
          <article><TrendingUp size={21}/><span>Demanda estimada</span><strong>+18%</strong><small>Próximos 30 días</small></article>
          <article><AlertTriangle size={21}/><span>Stock crítico</span><strong>12</strong><small>Revisión prioritaria</small></article>
          <article><PawPrint size={21}/><span>Recompra probable</span><strong>184</strong><small>Clientes detectados</small></article>
          <article><Zap size={21}/><span>Acciones sugeridas</span><strong>26</strong><small>Listas para ejecutar</small></article>
        </div>

        <div className="ai-brain-panels">
          <section className="ai-brain-panel recommendation">
            <div className="ai-brain-panel-head">
              <div><span>RECOMENDACIÓN</span><h3>Producción prioritaria</h3></div>
              <Bot size={21}/>
            </div>
            <p>
              Producir 80 unidades talla M y activar recompra para clientes con más
              de 28 días desde su última compra.
            </p>
            <div className="ai-brain-action"><CheckCircle2 size={17}/>Acción lista</div>
          </section>

          <section className="ai-brain-panel prediction">
            <div className="ai-brain-panel-head">
              <div><span>PREDICCIÓN</span><h3>Demanda proyectada</h3></div>
              <BarChart3 size={21}/>
            </div>
            <div className="ai-brain-bars">
              {[44,58,52,70,64,82,76,94,88,100].map((height, index)=>(
                <i key={index} style={{height:`${height}%`}} />
              ))}
            </div>
          </section>

          <section className="ai-brain-panel activity">
            <div className="ai-brain-panel-head">
              <div><span>ACTIVIDAD IA</span><h3>Señales recientes</h3></div>
              <Activity size={21}/>
            </div>
            <div className="ai-brain-feed">
              {[
                ["Demanda de talla M en aumento","Hace 1 min"],
                ["Cliente recurrente detectado","Hace 3 min"],
                ["Stock bajo en producto top","Hace 6 min"],
                ["Campaña de recompra sugerida","Hace 9 min"],
              ].map(([title,time],index)=>(
                <div key={title}><i className={index===0?"active":""}/><span><strong>{title}</strong><small>{time}</small></span></div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="ai-brain-benefits">
        <article><BrainCircuit size={24}/><span>Inteligencia</span><h3>Decisiones con contexto</h3><p>La IA conecta datos de distintos módulos antes de recomendar.</p></article>
        <article><AlertTriangle size={24}/><span>Prevención</span><h3>Alertas antes del problema</h3><p>Riesgos de stock, producción y atención se detectan temprano.</p></article>
        <article><TrendingUp size={24}/><span>Predicción</span><h3>Demanda futura</h3><p>Tendencias, recompra y comportamiento ayudan a anticipar ventas.</p></article>
        <article><Bot size={24}/><span>Asistencia</span><h3>Apoyo al equipo</h3><p>PISH AI explica datos y propone el siguiente paso.</p></article>
      </div>

      <div className="ai-brain-summary">
        <div className="ai-brain-summary-copy">
          <Sparkles size={29}/>
          <div>
            <span>NEGOCIO AUMENTADO POR IA</span>
            <h3>Un ERP que no solo registra: también interpreta y recomienda.</h3>
            <p>PISH AI convierte datos dispersos en alertas, predicciones y acciones útiles.</p>
          </div>
        </div>

        <div className="ai-brain-summary-metrics">
          <div><strong>6</strong><span>Agentes IA</span></div>
          <div><strong>26</strong><span>Acciones sugeridas</span></div>
          <div><strong>24/7</strong><span>Análisis continuo</span></div>
        </div>
      </div>

      <div className="ai-brain-trust-strip">
        <div><CheckCircle2 size={18}/>Predicción</div>
        <div><CheckCircle2 size={18}/>Alertas</div>
        <div><CheckCircle2 size={18}/>Recomendaciones</div>
        <div><CheckCircle2 size={18}/>Agentes especializados</div>
        <div><CheckCircle2 size={18}/>Datos conectados</div>
      </div>
    </section>
  );
}
