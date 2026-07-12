"use client";

import Image from "next/image";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  ExternalLink,
  Filter,
  MessageCircle,
  PackageCheck,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  TrendingUp,
  UserRound,
  UsersRound,
} from "lucide-react";
import { useMemo, useState } from "react";

type ChannelWorkspaceName = "Shopify" | "WhatsApp";

type ShopifyOrder = {
  id: string;
  customer: string;
  product: string;
  total: string;
  payment: "Pagado" | "Pendiente";
  fulfillment: "Nuevo" | "Preparando" | "Listo" | "Despachado";
  createdAt: string;
};

type Conversation = {
  id: number;
  customer: string;
  pet: string;
  preview: string;
  time: string;
  unread: number;
  status: "Nuevo" | "Seguimiento" | "Venta";
  image: string;
  messages: Array<{ from: "customer" | "agent" | "ai"; text: string; time: string }>;
};

const shopifyOrders: ShopifyOrder[] = [
  { id: "#P-1074", customer: "Andrea Salazar", product: "Arnés ergonómico · M", total: "S/ 289.00", payment: "Pagado", fulfillment: "Nuevo", createdAt: "Hace 2 min" },
  { id: "#P-1073", customer: "María Torres", product: "Pañuelo clásico · S", total: "S/ 178.00", payment: "Pagado", fulfillment: "Preparando", createdAt: "Hace 18 min" },
  { id: "#P-1072", customer: "Carlos Mendoza", product: "Correa premium", total: "S/ 124.00", payment: "Pendiente", fulfillment: "Nuevo", createdAt: "Hace 33 min" },
  { id: "#P-1071", customer: "Lucía Paredes", product: "Fajín protector · M", total: "S/ 346.00", payment: "Pagado", fulfillment: "Listo", createdAt: "Hace 52 min" },
  { id: "#P-1070", customer: "Diego Ruiz", product: "Arnés ergonómico · L", total: "S/ 212.00", payment: "Pagado", fulfillment: "Despachado", createdAt: "Hace 1 h" },
];

const conversations: Conversation[] = [
  {
    id: 1,
    customer: "Andrea Salazar",
    pet: "Rocky · Golden Retriever",
    preview: "¿Tienen el arnés azul en talla M?",
    time: "10:42",
    unread: 2,
    status: "Nuevo",
    image: "/assets/dogs/golden/golden-hero.png",
    messages: [
      { from: "customer", text: "Hola, ¿tienen el arnés azul en talla M?", time: "10:40" },
      { from: "ai", text: "Stock detectado: 12 unidades disponibles. Rocky usa talla M.", time: "10:41" },
      { from: "customer", text: "Quisiera uno para recoger hoy.", time: "10:42" },
    ],
  },
  {
    id: 2,
    customer: "María Torres",
    pet: "Milo · Shih Tzu",
    preview: "Gracias, quedó perfecto.",
    time: "09:18",
    unread: 0,
    status: "Seguimiento",
    image: "/assets/dogs/shih/shih-hero.png",
    messages: [
      { from: "agent", text: "Hola María, ¿cómo le quedó el pañuelo a Milo?", time: "09:02" },
      { from: "customer", text: "Gracias, quedó perfecto.", time: "09:18" },
    ],
  },
  {
    id: 3,
    customer: "Carlos Mendoza",
    pet: "Luna · Border Collie",
    preview: "¿Me envían el link de pago?",
    time: "Ayer",
    unread: 1,
    status: "Venta",
    image: "/assets/dog-border.svg",
    messages: [
      { from: "customer", text: "¿Me envían el link de pago de la correa?", time: "18:30" },
      { from: "ai", text: "Pedido borrador creado por S/ 124.00.", time: "18:31" },
    ],
  },
  {
    id: 4,
    customer: "Lucía Paredes",
    pet: "Bruno · Bulldog Francés",
    preview: "Necesito cambiar la talla.",
    time: "Ayer",
    unread: 0,
    status: "Seguimiento",
    image: "/assets/black-dog-reference.png",
    messages: [
      { from: "customer", text: "Necesito cambiar la talla del fajín.", time: "16:12" },
      { from: "agent", text: "Claro, te ayudamos con el cambio.", time: "16:18" },
    ],
  },
];

function ChannelHeader({ icon: Icon, eyebrow, title, description, action }: { icon: typeof Store; eyebrow: string; title: string; description: string; action: string }) {
  return (
    <section className="pcw-header">
      <div>
        <span><Icon size={15} /> {eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <button type="button"><ExternalLink size={16} /> {action}</button>
    </section>
  );
}

function ChannelMetric({ icon: Icon, label, value, detail, tone = "blue" }: { icon: typeof Store; label: string; value: string; detail: string; tone?: string }) {
  return (
    <article className={`pcw-metric tone-${tone}`}>
      <div><Icon size={19} /></div>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

function ShopifyWorkspace() {
  const [filter, setFilter] = useState("Todos");
  const filteredOrders = filter === "Todos" ? shopifyOrders : shopifyOrders.filter((order) => order.fulfillment === filter);

  return (
    <>
      <ChannelHeader
        icon={Store}
        eyebrow="SHOPIFY COMMERCE HUB"
        title="La tienda online conectada con toda la operación."
        description="Pedidos, pagos, clientes, productos y stock sincronizados con PISH Business OS."
        action="Abrir Shopify"
      />

      <section className="pcw-metrics">
        <ChannelMetric icon={CircleDollarSign} label="Ventas Shopify" value="S/ 36,128" detail="+26.4% este mes" />
        <ChannelMetric icon={ShoppingBag} label="Pedidos hoy" value="68" detail="12 nuevos por atender" tone="purple" />
        <ChannelMetric icon={TrendingUp} label="Conversión" value="4.8%" detail="+0.7 puntos" tone="green" />
        <ChannelMetric icon={PackageCheck} label="Sincronización" value="99.9%" detail="Productos y stock" tone="orange" />
      </section>

      <section className="pcw-shopify-grid">
        <article className="pcw-panel pcw-shopify-orders">
          <div className="pcw-panel-head">
            <div><span>PEDIDOS EN TIEMPO REAL</span><h2>Shopify Orders</h2></div>
            <button type="button"><Filter size={16} /> Filtrar</button>
          </div>

          <div className="pcw-tabs">
            {["Todos", "Nuevo", "Preparando", "Listo", "Despachado"].map((item) => (
              <button type="button" key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>
            ))}
          </div>

          <div className="pcw-order-list">
            {filteredOrders.map((order) => (
              <div key={order.id}>
                <span className="pcw-order-id"><strong>{order.id}</strong><small>{order.createdAt}</small></span>
                <span><strong>{order.customer}</strong><small>{order.product}</small></span>
                <strong>{order.total}</strong>
                <span className={`pcw-chip payment-${order.payment.toLowerCase()}`}>{order.payment}</span>
                <span className={`pcw-chip fulfillment-${order.fulfillment.toLowerCase()}`}>{order.fulfillment}</span>
                <button type="button" aria-label={`Abrir ${order.id}`}><ArrowRight size={16} /></button>
              </div>
            ))}
          </div>
        </article>

        <aside className="pcw-shopify-side">
          <article className="pcw-panel pcw-sync-card">
            <div className="pcw-panel-head"><div><span>SINCRONIZACIÓN</span><h2>Estado de integración</h2></div><CheckCircle2 size={20} /></div>
            {[
              ["Pedidos", "En tiempo real", "Activo"],
              ["Productos", "Cada 5 minutos", "Activo"],
              ["Inventario", "En tiempo real", "Activo"],
              ["Clientes", "Automático", "Activo"],
            ].map(([service, cadence, status]) => (
              <div className="pcw-sync-row" key={service}><span><strong>{service}</strong><small>{cadence}</small></span><em><i />{status}</em></div>
            ))}
          </article>

          <article className="pcw-panel pcw-ai-action pish-ai-dark-card">
            <Image className="pish-ai-card-robot" src="/assets/robot/robot-official.png" alt="" width={110} height={110} />
            <Bot size={23} />
            <span>PISH AI · COMMERCE</span>
            <h2>La talla M concentra el 47% de las ventas de hoy.</h2>
            <p>El stock actual podría agotarse en menos de tres días.</p>
            <button type="button">Crear reposición sugerida <ArrowRight size={16} /></button>
          </article>
        </aside>
      </section>

      <section className="pcw-panel pcw-commerce-flow">
        <div className="pcw-panel-head"><div><span>FLUJO AUTOMÁTICO</span><h2>Del checkout al despacho</h2></div></div>
        <div className="pcw-flow-steps">
          {[
            { number: "01", label: "Pedido recibido", icon: ShoppingBag },
            { number: "02", label: "Pago validado", icon: CheckCircle2 },
            { number: "03", label: "Stock reservado", icon: Tag },
            { number: "04", label: "Preparación", icon: Clock3 },
            { number: "05", label: "Despacho", icon: PackageCheck },
          ].map((step) => {
            const StepIcon = step.icon;
            return <div key={step.number}><b>{step.number}</b><span><StepIcon size={18} /><strong>{step.label}</strong></span><i /></div>;
          })}
        </div>
      </section>
    </>
  );
}

function WhatsAppWorkspace() {
  const [selectedId, setSelectedId] = useState(1);
  const [query, setQuery] = useState("");
  const selected = conversations.find((item) => item.id === selectedId) ?? conversations[0];
  const visible = useMemo(() => conversations.filter((item) => `${item.customer} ${item.pet} ${item.preview}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <>
      <ChannelHeader
        icon={MessageCircle}
        eyebrow="WHATSAPP BUSINESS DESK"
        title="Cada conversación puede convertirse en una relación."
        description="Atención, historial, contexto de mascota, ventas y respuestas asistidas por PISH AI."
        action="Abrir WhatsApp"
      />

      <section className="pcw-metrics">
        <ChannelMetric icon={MessageCircle} label="Conversaciones hoy" value="156" detail="12 pendientes" tone="green" />
        <ChannelMetric icon={Clock3} label="Primera respuesta" value="1m 42s" detail="-38% este mes" />
        <ChannelMetric icon={ShoppingBag} label="Ventas asistidas" value="S/ 21,991" detail="28% del total" tone="purple" />
        <ChannelMetric icon={UsersRound} label="Satisfacción" value="96%" detail="+4.2 puntos" tone="orange" />
      </section>

      <section className="pcw-whatsapp-shell">
        <aside className="pcw-panel pcw-conversations">
          <div className="pcw-panel-head"><div><span>BANDEJA UNIFICADA</span><h2>Conversaciones</h2></div><button type="button"><Filter size={16} /></button></div>
          <label className="pcw-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar conversación..." /></label>
          <div className="pcw-conversation-list">
            {visible.map((conversation) => (
              <button type="button" key={conversation.id} className={selected.id === conversation.id ? "active" : ""} onClick={() => setSelectedId(conversation.id)}>
                <span className="pcw-contact-image"><Image src={conversation.image} alt={conversation.pet} fill sizes="48px" /></span>
                <span className="pcw-conversation-copy"><strong>{conversation.customer}</strong><small>{conversation.preview}</small></span>
                <span className="pcw-conversation-meta"><small>{conversation.time}</small>{conversation.unread > 0 && <b>{conversation.unread}</b>}</span>
              </button>
            ))}
          </div>
        </aside>

        <article className="pcw-panel pcw-chat">
          <header className="pcw-chat-head">
            <span className="pcw-contact-image"><Image src={selected.image} alt={selected.pet} fill sizes="48px" /></span>
            <div><strong>{selected.customer}</strong><small>{selected.pet}</small></div>
            <span className={`pcw-chat-status status-${selected.status.toLowerCase()}`}>{selected.status}</span>
          </header>

          <div className="pcw-chat-body">
            <div className="pcw-context-card"><Sparkles size={17} /><span><small>CONTEXTO PISH AI</small><strong>Cliente activo · 4 compras · Afinidad talla M</strong></span></div>
            {selected.messages.map((message, index) => (
              <div className={`pcw-message from-${message.from}`} key={`${message.time}-${index}`}>
                {message.from === "ai" && <Bot size={16} />}
                <span>{message.text}<small>{message.time}</small></span>
              </div>
            ))}
          </div>

          <footer className="pcw-composer">
            <button type="button" aria-label="Respuesta sugerida"><Sparkles size={17} /></button>
            <input aria-label="Escribir mensaje" placeholder="Escribe un mensaje..." />
            <button type="button" aria-label="Enviar"><Send size={17} /></button>
          </footer>
        </article>

        <aside className="pcw-whatsapp-side">
          <article className="pcw-panel pcw-contact-context">
            <div className="pcw-panel-head"><div><span>CONTEXTO 360°</span><h2>Cliente y mascota</h2></div><UserRound size={19} /></div>
            <div className="pcw-context-pet"><span className="pcw-contact-image large"><Image src={selected.image} alt={selected.pet} fill sizes="76px" /></span><div><strong>{selected.pet.split(" · ")[0]}</strong><small>{selected.pet.split(" · ")[1]}</small></div></div>
            <div className="pcw-context-stats"><div><strong>4</strong><span>Compras</span></div><div><strong>S/ 648</strong><span>Valor histórico</span></div></div>
            <button type="button">Abrir ficha CRM <ArrowRight size={15} /></button>
          </article>

          <article className="pcw-panel pcw-ai-action whatsapp-ai">
            <Bot size={23} />
            <span>RESPUESTA SUGERIDA</span>
            <h2>Confirmar stock y ofrecer recojo hoy.</h2>
            <p>La respuesta usa inventario y preferencias de la mascota.</p>
            <button type="button">Insertar respuesta <ArrowRight size={16} /></button>
          </article>
        </aside>
      </section>
    </>
  );
}

export default function ChannelWorkspace({ active }: { active: ChannelWorkspaceName }) {
  return active === "Shopify" ? <ShopifyWorkspace /> : <WhatsAppWorkspace />;
}
