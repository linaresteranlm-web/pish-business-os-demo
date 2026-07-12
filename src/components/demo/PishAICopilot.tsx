"use client";

import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Boxes,
  CheckCircle2,
  Clock3,
  Download,
  Factory,
  FileText,
  Gauge,
  MessageCircle,
  PackageSearch,
  PawPrint,
  Play,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  UsersRound,
  WandSparkles,
  Zap,
} from "lucide-react";
import type { CSSProperties } from "react";
import { useMemo, useState } from "react";

import { PremiumSparkline } from "@/design-system/charts/PremiumCharts";

type IntelligenceTone = "risk" | "opportunity" | "prediction";
type IntelligenceState = "ready" | "thinking" | "complete";

type IntelligenceCard = {
  id: string;
  category: string;
  title: string;
  value: string;
  description: string;
  reason: string;
  action: string;
  impact: string;
  confidence: number;
  urgency: "Alta" | "Media" | "Baja";
  tone: IntelligenceTone;
  icon: typeof TrendingUp;
  sparkline: number[];
};

type AssistantMessage = {
  id: number;
  role: "assistant" | "user";
  content: string;
};

const intelligenceCards: IntelligenceCard[] = [
  {
    id: "reorder",
    category: "Oportunidad",
    title: "Campaña de recompra",
    value: "184 clientes",
    description: "Segmento con alta afinidad y más de 28 días desde su última compra.",
    reason: "Historial de compra, talla de mascota y frecuencia de reposición.",
    action: "Crear campaña",
    impact: "+S/ 12,400",
    confidence: 94,
    urgency: "Alta",
    tone: "opportunity",
    icon: UsersRound,
    sparkline: [24, 31, 29, 44, 52, 61, 74],
  },
  {
    id: "inventory",
    category: "Riesgo",
    title: "Quiebre de stock talla M",
    value: "4 días",
    description: "El arnés ergonómico talla M podría agotarse antes del viernes.",
    reason: "12 unidades disponibles, 8 reservadas y demanda semanal acelerada.",
    action: "Programar producción",
    impact: "Riesgo S/ 8,900",
    confidence: 97,
    urgency: "Alta",
    tone: "risk",
    icon: Boxes,
    sparkline: [78, 69, 58, 46, 35, 24, 14],
  },
  {
    id: "shopify",
    category: "Predicción",
    title: "Crecimiento Shopify",
    value: "+28%",
    description: "El canal mantendría crecimiento durante los próximos 10 días.",
    reason: "Conversión, recurrencia, campaña activa y comportamiento por producto.",
    action: "Ver escenario",
    impact: "+S/ 18,600",
    confidence: 91,
    urgency: "Media",
    tone: "prediction",
    icon: ShoppingBag,
    sparkline: [22, 28, 34, 41, 55, 66, 82],
  },
  {
    id: "production",
    category: "Oportunidad",
    title: "Optimización OP-214",
    value: "1 día antes",
    description: "La orden puede adelantarse reorganizando corte y confección.",
    reason: "Disponibilidad de materiales y capacidad libre en el segundo turno.",
    action: "Simular plan",
    impact: "Ahorro S/ 1,280",
    confidence: 89,
    urgency: "Media",
    tone: "opportunity",
    icon: Factory,
    sparkline: [36, 44, 39, 52, 61, 68, 77],
  },
  {
    id: "whatsapp",
    category: "Riesgo",
    title: "Atención pendiente",
    value: "9 chats",
    description: "Tres conversaciones corresponden a clientes de alto valor.",
    reason: "Tiempo de espera, valor histórico y probabilidad de conversión.",
    action: "Abrir bandeja",
    impact: "S/ 2,140 potencial",
    confidence: 96,
    urgency: "Alta",
    tone: "risk",
    icon: MessageCircle,
    sparkline: [18, 26, 22, 35, 48, 57, 63],
  },
  {
    id: "vip",
    category: "Predicción",
    title: "Clientes VIP en riesgo",
    value: "3 clientes",
    description: "Andrea, María y Carlos muestran señales tempranas de abandono.",
    reason: "Caída de frecuencia, ausencia de respuesta y tiempo desde última compra.",
    action: "Contactar clientes",
    impact: "S/ 2,360 histórico",
    confidence: 88,
    urgency: "Media",
    tone: "prediction",
    icon: PawPrint,
    sparkline: [76, 71, 64, 58, 49, 43, 37],
  },
];

const timeline = [
  ["08:20", "Shopify sincronizado", "56 pedidos y 124 actualizaciones"],
  ["08:21", "Ventas analizadas", "Tendencias y márgenes comparados"],
  ["08:22", "Clientes segmentados", "184 oportunidades de recompra"],
  ["08:23", "Inventario evaluado", "12 productos requieren atención"],
  ["08:24", "Producción optimizada", "OP-214 priorizada"],
  ["08:25", "Predicciones generadas", "7 recomendaciones ejecutivas"],
] as const;

const suggestedActions = [
  ["Contactar clientes VIP", "3 clientes", UsersRound],
  ["Crear campaña de recompra", "184 clientes", WandSparkles],
  ["Programar producción", "80 arneses M", Factory],
  ["Reponer inventario", "12 productos", PackageSearch],
  ["Revisar WhatsApp", "9 pendientes", MessageCircle],
] as const;

const promptResponses: Record<string, string> = {
  "clientes vip":
    "Detecté tres clientes VIP con señales de abandono: Andrea Salazar, María Torres y Carlos Mendoza. Recomiendo contacto personalizado durante las próximas 24 horas.",
  "inventario":
    "El riesgo principal está en el arnés talla M. Quedan 12 unidades, 8 están reservadas y el quiebre proyectado ocurriría en cuatro días.",
  "producción":
    "La orden OP-214 puede adelantarse un día reorganizando corte y confección. El ahorro estimado es S/ 1,280 y la confianza del modelo es 89%.",
  "shopify":
    "Shopify representa el 46% de la facturación del periodo y mantiene una tendencia de crecimiento de 28%. El arnés talla M lidera la aceleración.",
  "whatsapp":
    "Hay nueve conversaciones pendientes. Tres corresponden a clientes de alto valor y deberían priorizarse por su probabilidad de conversión.",
};

function responseFor(value: string) {
  const normalized = value.toLowerCase();
  const result = Object.entries(promptResponses).find(([key]) => normalized.includes(key));
  return result?.[1] ?? "Puedo analizar clientes VIP, inventario, producción, Shopify y WhatsApp usando los datos simulados de esta demo.";
}

function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
}: {
  label: string;
  value: string;
  detail: string;
  icon: typeof Gauge;
}) {
  return (
    <article className="paic-metric">
      <div><Icon size={18} /></div>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
      <PremiumSparkline
        data={[18, 28, 24, 38, 46, 58, 72].map((point, index) => ({
          label: String(index),
          value: point,
        }))}
      />
    </article>
  );
}

function IntelligenceInsight({
  insight,
  onSelect,
}: {
  insight: IntelligenceCard;
  onSelect: (item: IntelligenceCard) => void;
}) {
  const Icon = insight.icon;

  return (
    <article className={`paic-insight tone-${insight.tone}`}>
      <header>
        <div><Icon size={20} /></div>
        <span>{insight.category}</span>
        <em>{insight.urgency}</em>
      </header>

      <h3>{insight.title}</h3>
      <strong>{insight.value}</strong>
      <p>{insight.description}</p>

      <div className="paic-insight-chart">
        <PremiumSparkline
          data={insight.sparkline.map((point, index) => ({
            label: String(index),
            value: point,
          }))}
          direction={insight.tone === "risk" ? "down" : "up"}
        />
      </div>

      <div className="paic-insight-meta">
        <span><small>Impacto</small><strong>{insight.impact}</strong></span>
        <span><small>Confianza</small><strong>{insight.confidence}%</strong></span>
      </div>

      <button type="button" onClick={() => onSelect(insight)}>
        {insight.action}
        <ArrowRight size={15} />
      </button>
    </article>
  );
}

export default function PishAICopilot() {
  const [state, setState] = useState<IntelligenceState>("complete");
  const [selected, setSelected] = useState<IntelligenceCard>(intelligenceCards[0]);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Buenos días, Miriam. Analicé 7 módulos, 18 procesos y 2,450 clientes. La operación mantiene un estado saludable y encontré tres oportunidades prioritarias.",
    },
  ]);

  const summary = useMemo(
    () => ({
      opportunities: intelligenceCards.filter((item) => item.tone === "opportunity").length,
      risks: intelligenceCards.filter((item) => item.tone === "risk").length,
      predictions: intelligenceCards.filter((item) => item.tone === "prediction").length,
    }),
    []
  );

  const simulateAnalysis = () => {
    setState("thinking");
    window.setTimeout(() => setState("complete"), 1200);
  };

  const simulateAction = (label: string) => {
    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        role: "assistant",
        content: `Simulación preparada: ${label}. La acción queda pendiente de confirmación porque esta versión utiliza datos demostrativos.`,
      },
    ]);
  };

  const submit = (prompt?: string) => {
    const value = (prompt ?? input).trim();
    if (!value || state === "thinking") return;

    setMessages((current) => [
      ...current,
      { id: Date.now(), role: "user", content: value },
    ]);
    setInput("");
    setState("thinking");

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { id: Date.now() + 1, role: "assistant", content: responseFor(value) },
      ]);
      setState("complete");
    }, 700);
  };

  return (
    <section className="paic-shell">
      <header className="paic-hero">
        <div className="paic-hero-copy">
          <span><Sparkles size={15} /> PISH AI INTELLIGENCE CENTER</span>
          <h1>El cerebro ejecutivo de PISH Business OS.</h1>
          <p>
            Analiza clientes, ventas, inventario, producción, Shopify y WhatsApp para convertir datos en decisiones concretas.
          </p>

          <div className="paic-hero-actions">
            <button type="button" onClick={simulateAnalysis}><Play size={16} /> Ejecutar análisis</button>
            <button type="button"><FileText size={16} /> Ver reporte</button>
            <button type="button"><Download size={16} /> Exportar</button>
          </div>
        </div>

        <div className="paic-robot-stage">
          <div className="paic-halo halo-one" />
          <div className="paic-halo halo-two" />
          <div className="paic-particles"><i /><i /><i /><i /><i /></div>
          <div className="paic-robot-image">
            <Image
              src="/assets/robot/robot-official.png"
              alt="PISH AI"
              fill
              priority
              sizes="(max-width: 900px) 260px, 380px"
            />
          </div>
          <div className={`paic-ai-state state-${state}`}>
            <i />
            <span>
              <small>PISH AI</small>
              <strong>{state === "thinking" ? "Analizando..." : state === "complete" ? "Análisis completo" : "Listo"}</strong>
            </span>
            <CheckCircle2 size={16} />
          </div>
        </div>

        <div className="paic-health-card">
          <ShieldCheck size={22} />
          <span><small>Estado general</small><strong>Saludable</strong></span>
          <div><strong>98%</strong><small>confianza</small></div>
        </div>
      </header>

      <section className="paic-metrics">
        <MetricCard label="Precisión" value="98.7%" detail="Modelo ejecutivo" icon={Target} />
        <MetricCard label="Tiempo de análisis" value="3.4 s" detail="Promedio actual" icon={Clock3} />
        <MetricCard label="Procesos" value="18" detail="Evaluados hoy" icon={Gauge} />
        <MetricCard label="Módulos" value="7" detail="Conectados" icon={Boxes} />
        <MetricCard label="Predicciones" value="24" detail="Generadas" icon={BarChart3} />
        <MetricCard label="Automatizaciones" value="12" detail="Sugeridas" icon={Zap} />
      </section>

      <section className="paic-summary-grid">
        <article className="paic-executive-summary">
          <div className="paic-summary-title">
            <div><Bot size={24} /></div>
            <span><small>RESUMEN EJECUTIVO</small><strong>PISH AI concluye</strong></span>
            <em>Actualizado ahora</em>
          </div>

          <h2>La operación mantiene crecimiento sostenido y no presenta alertas críticas.</h2>
          <p>
            Se identificaron {summary.opportunities} oportunidades comerciales, {summary.risks} riesgos operativos y {summary.predictions} predicciones de alto valor. La acción inmediata recomendada es asegurar stock talla M y activar la campaña de recompra.
          </p>

          <div className="paic-summary-stats">
            <div><strong>{summary.opportunities}</strong><span>Oportunidades</span></div>
            <div><strong>{summary.risks}</strong><span>Riesgos</span></div>
            <div><strong>{summary.predictions}</strong><span>Predicciones</span></div>
            <div><strong>1</strong><span>Acción inmediata</span></div>
          </div>

          <div className="paic-summary-actions">
            <button type="button"><FileText size={16} /> Análisis completo</button>
            <button type="button"><Download size={16} /> Generar PDF</button>
          </div>
        </article>

        <article className="paic-explainability">
          <span><Sparkles size={14} /> EXPLICABILIDAD</span>
          <h2>¿Por qué recomienda esto?</h2>
          <p>{selected.reason}</p>

          <div className="paic-confidence-ring" style={{ "--confidence": `${selected.confidence * 3.6}deg` } as CSSProperties}>
            <div><strong>{selected.confidence}%</strong><span>Confianza</span></div>
          </div>

          <div className="paic-selected-impact">
            <span><small>Hallazgo activo</small><strong>{selected.title}</strong></span>
            <span><small>Impacto</small><strong>{selected.impact}</strong></span>
          </div>
        </article>
      </section>

      <section className="paic-intelligence-section">
        <header className="paic-section-head">
          <div><span>INTELIGENCIA EJECUTIVA</span><h2>Riesgos, oportunidades y predicciones</h2></div>
          <div><Sparkles size={15} /> Ordenado por impacto</div>
        </header>

        <div className="paic-intelligence-grid">
          {intelligenceCards.map((item) => (
            <IntelligenceInsight key={item.id} insight={item} onSelect={setSelected} />
          ))}
        </div>
      </section>

      <section className="paic-operations-grid">
        <article className="paic-timeline">
          <header><span>ANÁLISIS EN TIEMPO REAL</span><h2>Timeline de inteligencia</h2></header>
          <div className="paic-timeline-list">
            {timeline.map(([time, title, detail], index) => (
              <div key={time}>
                <time>{time}</time>
                <span className={index === timeline.length - 1 ? "active" : "complete"}>
                  {index === timeline.length - 1 ? <Sparkles size={14} /> : <CheckCircle2 size={14} />}
                </span>
                <div><strong>{title}</strong><small>{detail}</small></div>
              </div>
            ))}
          </div>
        </article>

        <article className="paic-actions-panel">
          <header><span>COPILOT EXECUTIVE</span><h2>Acciones sugeridas</h2></header>
          <div className="paic-action-list">
            {suggestedActions.map(([label, detail, Icon]) => (
              <button type="button" key={label} onClick={() => simulateAction(label)}>
                <div><Icon size={17} /></div>
                <span><strong>{label}</strong><small>{detail}</small></span>
                <em>Simular</em>
                <ArrowRight size={15} />
              </button>
            ))}
          </div>
        </article>

        <article className="paic-copilot-panel">
          <header>
            <div><Sparkles size={18} /><span><small>COPILOT</small><strong>Consulta ejecutiva</strong></span></div>
            <em><i /> Disponible</em>
          </header>

          <div className="paic-messages">
            {messages.slice(-4).map((message) => (
              <div className={`paic-message ${message.role}`} key={message.id}>
                <span>{message.role === "assistant" ? <Bot size={16} /> : <UsersRound size={16} />}</span>
                <p>{message.content}</p>
              </div>
            ))}
            {state === "thinking" && (
              <div className="paic-message assistant">
                <span><Bot size={16} /></span>
                <div className="paic-typing"><i /><i /><i /> Analizando la operación...</div>
              </div>
            )}
          </div>

          <div className="paic-quick-prompts">
            {["Clientes VIP", "Inventario crítico", "Producción", "Ventas Shopify"].map((prompt) => (
              <button type="button" key={prompt} onClick={() => submit(prompt)}>{prompt}</button>
            ))}
          </div>

          <form onSubmit={(event) => { event.preventDefault(); submit(); }} className="paic-prompt-bar">
            <Sparkles size={18} />
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Pregúntale a PISH AI..." />
            <button type="submit" aria-label="Enviar consulta"><Send size={17} /></button>
          </form>
        </article>
      </section>

      <footer className="paic-footer">
        <div><Image className="paic-footer-robot" src="/assets/robot/robot-official.png" alt="PISH AI" width={42} height={42} /><span><strong>Powered by PISH AI</strong><small>Business Intelligence Engine</small></span></div>
        <p>Demo conceptual con datos simulados. Las acciones no modifican información real.</p>
      </footer>
    </section>
  );
}
