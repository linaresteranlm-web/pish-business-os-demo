"use client";

import {
  ArrowRight, BarChart3, Boxes, CheckCircle2, Factory,
  MessageCircle, PawPrint, ShoppingBag, Sparkles, Store
} from "lucide-react";

const modules = [
  {
    id: "detalle-crm",
    number: "01",
    title: "CRM Clientes + Mascotas",
    summary: "Centraliza la información del cliente y de cada mascota para brindar una atención realmente personalizada.",
    icon: PawPrint,
    image: "/assets/dogs/golden/golden-hero.png",
    tone: "blue",
    points: ["Ficha del cliente y la mascota", "Raza, talla, edad y preferencias", "Historial de compras y atención", "Recordatorios y recompra"],
    metrics: [["Ficha 360°","Cliente + mascota"],["Historial","Compras y conversaciones"],["Recompra","Oportunidades"]],
    result: "El equipo atiende con contexto, personaliza la comunicación y mejora la fidelización."
  },
  {
    id: "detalle-ventas",
    number: "02",
    title: "Ventas",
    summary: "Organiza cotizaciones, pedidos, promociones y seguimiento comercial en un solo flujo.",
    icon: ShoppingBag,
    image: "/assets/dogs/shih/shih-hero.png",
    tone: "green",
    points: ["Pedidos centralizados", "Cotizaciones y seguimiento", "Descuentos y promociones", "Estado comercial visible"],
    metrics: [["Pedidos","Centralizados"],["Cotizaciones","Con seguimiento"],["Canales","Una sola operación"]],
    result: "PISH vende con mayor orden y sabe exactamente qué oportunidad atender después."
  },
  {
    id: "detalle-shopify",
    number: "03",
    title: "Shopify Integrado",
    summary: "Conecta la tienda online con la operación para evitar el registro manual de pedidos y productos.",
    icon: Store,
    image: "/assets/robot/robot-tablet.png",
    tone: "emerald",
    points: ["Pedidos automáticos", "Productos sincronizados", "Clientes actualizados", "Stock conectado"],
    metrics: [["Pedidos","Ingreso automático"],["Productos","Sincronizados"],["Stock","Actualizado"]],
    result: "La venta digital llega a la operación interna con menos errores y menor trabajo manual."
  },
  {
    id: "detalle-whatsapp",
    number: "04",
    title: "WhatsApp Business",
    summary: "Transforma conversaciones en oportunidades, pedidos y relaciones duraderas con clientes.",
    icon: MessageCircle,
    image: "/assets/robot/robot-phone.png",
    tone: "whatsapp",
    points: ["Historial de conversaciones", "Respuestas asistidas por IA", "Seguimiento de oportunidades", "Campañas segmentadas"],
    metrics: [["Conversaciones","Centralizadas"],["Respuestas","Asistidas por IA"],["Campañas","Segmentadas"]],
    result: "La atención es más rápida, coherente y orientada a convertir consultas en ventas."
  },
  {
    id: "detalle-inventario",
    number: "05",
    title: "Inventario",
    summary: "Muestra qué productos existen, dónde están, cómo se mueven y qué necesita reposición.",
    icon: Boxes,
    image: "/assets/robot/robot-icon.png",
    tone: "blue",
    points: ["Stock por almacén", "Alertas de mínimos", "Entradas, salidas y ajustes", "Trazabilidad de movimientos"],
    metrics: [["Stock","En tiempo real"],["Alertas","Productos críticos"],["Movimientos","Trazables"]],
    result: "PISH reduce faltantes, sobrestock y diferencias entre el almacén y el sistema."
  },
  {
    id: "detalle-produccion",
    number: "06",
    title: "Producción",
    summary: "Planifica qué fabricar, con qué materiales, en qué cantidad y en qué momento.",
    icon: Factory,
    image: "/assets/dogs/golden/golden-hero.png",
    tone: "orange",
    points: ["Órdenes de producción", "Consumo de materiales", "Tiempos y costos", "Control de calidad"],
    metrics: [["Órdenes","Planificadas"],["Materiales","Controlados"],["Costos","Visibles"]],
    result: "La producción responde mejor a la demanda y mantiene control sobre tiempos y materiales."
  },
  {
    id: "detalle-reportes",
    number: "07",
    title: "Reportes & BI",
    summary: "Convierte la actividad diaria en indicadores claros para la gerencia y cada responsable.",
    icon: BarChart3,
    image: "/assets/robot/robot-tablet.png",
    tone: "purple",
    points: ["Dashboard ejecutivo", "Comparativos por periodo", "Indicadores de clientes y stock", "Reportes exportables"],
    metrics: [["KPIs","Actualizados"],["Tendencias","Comparables"],["Decisiones","Con datos"]],
    result: "La gerencia obtiene una lectura directa del negocio sin esperar reportes manuales."
  }
];

export function ModuleDeepDive() {
  return (
    <section className="mdd-section">
      <header className="mdd-intro">
        <span>RECORRIDO FUNCIONAL</span>
        <h2>Así funciona cada módulo dentro de PISH Business OS</h2>
        <p>Se presentan por separado para entender su utilidad, pero todos comparten información y trabajan como una sola plataforma.</p>
      </header>

      <div className="mdd-list">
        {modules.map((module, index) => (
          <article id={module.id} className={`mdd-story tone-${module.tone} ${index % 2 ? "reverse" : ""}`} key={module.id}>
            <div className="mdd-copy">
              <div className="mdd-eyebrow"><module.icon size={18}/> MÓDULO {module.number}</div>
              <h3>{module.title}</h3>
              <p>{module.summary}</p>

              <div className="mdd-points">
                {module.points.map(point => (
                  <div key={point}><CheckCircle2 size={17}/><span>{point}</span></div>
                ))}
              </div>

              <div className="mdd-result">
                <Sparkles size={19}/>
                <div><small>RESULTADO PARA PISH</small><strong>{module.result}</strong></div>
              </div>

              {index < modules.length - 1 && (
                <a href={`#${modules[index + 1].id}`}>Siguiente módulo <ArrowRight size={17}/></a>
              )}
            </div>

            <div className="mdd-visual">
              <div className="mdd-window">
                <div className="mdd-window-bar"><i/><i/><i/><span>PISH Business OS · {module.title}</span></div>
                <div className="mdd-window-body">
                  <div className="mdd-window-title">
                    <div><module.icon size={25}/></div>
                    <span><small>Módulo integrado</small><strong>{module.title}</strong></span>
                    <em>Activo</em>
                  </div>

                  <div className="mdd-metrics">
                    {module.metrics.map(([value,label]) => (
                      <div key={value}><strong>{value}</strong><span>{label}</span></div>
                    ))}
                  </div>

                  <div className="mdd-demo">
                    <div className="mdd-demo-lines"><i/><i/><i/><i/></div>
                    <img src={module.image} alt=""/>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
