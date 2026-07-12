// src/components/landing/command/CinematicAIExperience.tsx
"use client";

import { useMemo, useRef } from "react";
import {
  Bot,
  Boxes,
  ChartNoAxesCombined,
  CheckCircle2,
  Factory,
  MessageCircle,
  PackageCheck,
  PawPrint,
  ShoppingBag,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const STEPS = [
  {
    kicker: "01 · ENTRADA",
    title: "El cliente escribe por WhatsApp",
    description:
      "PISH AI detecta intención, producto, talla y urgencia sin perder el contexto de la conversación.",
    icon: MessageCircle,
    tone: "green",
    metric: "Consulta detectada",
    value: "Talla M",
  },
  {
    kicker: "02 · CONTEXTO",
    title: "El CRM reconoce al cliente y su mascota",
    description:
      "El sistema encuentra historial, raza, talla, preferencias, última compra y probabilidad de recompra.",
    icon: PawPrint,
    tone: "orange",
    metric: "Cliente recurrente",
    value: "Rocky",
  },
  {
    kicker: "03 · VENTA",
    title: "Shopify y pedidos preparan la operación",
    description:
      "La oportunidad se convierte en pedido con productos, precio, disponibilidad y estado de pago.",
    icon: ShoppingBag,
    tone: "purple",
    metric: "Pedido creado",
    value: "#P-1052",
  },
  {
    kicker: "04 · CONTROL",
    title: "Inventario valida stock y activa alertas",
    description:
      "Se confirma disponibilidad y se anticipa el quiebre de stock antes de afectar nuevas ventas.",
    icon: Boxes,
    tone: "blue",
    metric: "Stock disponible",
    value: "12 unid.",
  },
  {
    kicker: "05 · PRODUCCIÓN",
    title: "La planta recibe una orden sugerida",
    description:
      "PISH AI propone producir la cantidad necesaria según demanda, pedidos y tendencia de recompra.",
    icon: Factory,
    tone: "orange",
    metric: "Orden sugerida",
    value: "80 unid.",
  },
  {
    kicker: "06 · ENTREGA",
    title: "Despacho prepara y sigue el envío",
    description:
      "Preparación, empaque, salida y entrega quedan visibles en un único flujo operativo.",
    icon: Truck,
    tone: "green",
    metric: "Estado",
    value: "Listo",
  },
  {
    kicker: "07 · DECISIÓN",
    title: "El dashboard cambia en tiempo real",
    description:
      "Ventas, pedidos, stock, producción y recompra se actualizan para la gerencia.",
    icon: ChartNoAxesCombined,
    tone: "purple",
    metric: "Ventas",
    value: "+23.5%",
  },
];

export function CinematicAIExperience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
  });

  const robotY = useTransform(smoothProgress, [0, 1], [18, -22]);
  const robotRotate = useTransform(smoothProgress, [0, 0.5, 1], [-1.5, 1.5, -0.5]);
  const backgroundY = useTransform(smoothProgress, [0, 1], ["0%", "-12%"]);
  const dashboardRotate = useTransform(smoothProgress, [0, 1], [2.5, -1.5]);
  const progressHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const ranges = useMemo(
    () =>
      STEPS.map((_, index) => {
        const start = index / STEPS.length;
        const center = (index + 0.5) / STEPS.length;
        const end = (index + 1) / STEPS.length;
        return { start, center, end };
      }),
    []
  );

  return (
    <section ref={sectionRef} className="cinematic-ai-section" id="cinematic-ai">
      <motion.div
        className="cinematic-parallax-bg"
        style={reduceMotion ? undefined : { y: backgroundY }}
      >
        <div className="cinematic-grid" />
        <div className="cinematic-noise" />
        <div className="cinematic-light light-one" />
        <div className="cinematic-light light-two" />
        <div className="cinematic-light light-three" />
        <div className="cinematic-stars">
          {Array.from({ length: 28 }).map((_, index) => (
            <i key={index} />
          ))}
        </div>
      </motion.div>

      <div className="cinematic-intro">
        <span>SCROLL CINEMATOGRÁFICO</span>
        <h2>Observa cómo una conversación recorre todo el negocio</h2>
        <p>
          Desplázate para seguir el flujo de información desde WhatsApp hasta el
          dashboard ejecutivo.
        </p>
      </div>

      <div className="cinematic-sticky">
        <div className="cinematic-progress-rail">
          <motion.span style={{ height: progressHeight }} />
        </div>

        <div className="cinematic-copy-column">
          {STEPS.map((step, index) => {
            const { start, center, end } = ranges[index];
            const opacity = useTransform(
              smoothProgress,
              [Math.max(0, start - 0.05), center, Math.min(1, end + 0.05)],
              [0.18, 1, 0.18]
            );
            const y = useTransform(
              smoothProgress,
              [start, center, end],
              [34, 0, -34]
            );
            const scale = useTransform(
              smoothProgress,
              [start, center, end],
              [0.97, 1, 0.97]
            );

            return (
              <motion.article
                className={`cinematic-step tone-${step.tone}`}
                key={step.title}
                style={reduceMotion ? undefined : { opacity, y, scale }}
              >
                <div className="cinematic-step-icon">
                  <step.icon size={24} />
                </div>

                <div className="cinematic-step-content">
                  <span>{step.kicker}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>

                  <div className="cinematic-step-metric">
                    <small>{step.metric}</small>
                    <strong>{step.value}</strong>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="cinematic-visual-column">
          <div className="cinematic-orbit orbit-large" />
          <div className="cinematic-orbit orbit-medium" />
          <div className="cinematic-orbit orbit-small" />

          <motion.div
            className="cinematic-robot-wrap"
            style={
              reduceMotion
                ? undefined
                : { y: robotY, rotate: robotRotate }
            }
          >
            <div className="cinematic-robot-halo" />
            <div className="cinematic-thinking-chip">
              <Sparkles size={16} />
              Analizando flujo...
            </div>
            <img src="/assets/robot/robot-hero.png" alt="PISH AI" />
            <div className="cinematic-core-status">
              <Bot size={18} />
              <div>
                <strong>PISH AI</strong>
                <span>7 módulos conectados</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="cinematic-dashboard"
            style={
              reduceMotion ? undefined : { rotateZ: dashboardRotate }
            }
          >
            <div className="cinematic-window-bar">
              <i />
              <i />
              <i />
              <b>SOLINT ONE · Live Executive</b>
            </div>

            <div className="cinematic-dashboard-body">
              <div className="cinematic-dashboard-kpis">
                <div>
                  <small>Ventas</small>
                  <strong>S/ 78,540</strong>
                  <span>+23.5%</span>
                </div>
                <div>
                  <small>Pedidos</small>
                  <strong>1,482</strong>
                  <span>+18.2%</span>
                </div>
                <div>
                  <small>Stock crítico</small>
                  <strong>12</strong>
                  <span className="warning">IA revisando</span>
                </div>
              </div>

              <div className="cinematic-dashboard-grid">
                <div className="cinematic-chart-panel">
                  <div className="cinematic-panel-head">
                    <strong>Actividad en vivo</strong>
                    <Zap size={17} />
                  </div>
                  <div className="cinematic-bars">
                    {[42, 66, 51, 84, 63, 94, 73, 100, 82].map(
                      (height, index) => (
                        <i key={index} style={{ height: `${height}%` }} />
                      )
                    )}
                  </div>
                </div>

                <div className="cinematic-mini-panel">
                  <PackageCheck size={22} />
                  <strong>Pedido #P-1052</strong>
                  <span>Listo para preparar</span>
                </div>

                <div className="cinematic-mini-panel">
                  <CheckCircle2 size={22} />
                  <strong>Acción IA</strong>
                  <span>Producción sugerida</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="cinematic-data-stream stream-a">
            <span />
            <span />
            <span />
          </div>
          <div className="cinematic-data-stream stream-b">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>

      <div className="cinematic-outro">
        <div>
          <BrainCircuitFallback />
          <span>RESULTADO</span>
          <h3>Una operación que responde, aprende y se actualiza sola.</h3>
        </div>

        <div className="cinematic-outro-kpis">
          <div>
            <strong>-60%</strong>
            <span>Trabajo manual</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>Asistente IA</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Información conectada</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function BrainCircuitFallback() {
  return (
    <div className="cinematic-outro-icon">
      <Sparkles size={24} />
    </div>
  );
}
