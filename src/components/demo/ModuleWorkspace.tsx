"use client";

import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  ChevronRight,
  CircleDollarSign,
  Filter,
  Heart,
  Mail,
  MapPin,
  MoreHorizontal,
  PackageCheck,
  PawPrint,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  UserRound,
  UsersRound,
  Warehouse,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";

type WorkspaceName = "CRM Mascotas" | "Ventas" | "Inventario";

type PetCustomer = {
  id: number;
  name: string;
  pet: string;
  breed: string;
  size: string;
  lastPurchase: string;
  lifetimeValue: string;
  status: "VIP" | "Activo" | "Recompra";
  image: string;
  phone: string;
  email: string;
  district: string;
};

const customers: PetCustomer[] = [
  {
    id: 1,
    name: "Andrea Salazar",
    pet: "Rocky",
    breed: "Golden Retriever",
    size: "M",
    lastPurchase: "Hace 28 días",
    lifetimeValue: "S/ 648",
    status: "Recompra",
    image: "/assets/dogs/golden/golden-hero.png",
    phone: "+51 987 654 321",
    email: "andrea@correo.pe",
    district: "Miraflores",
  },
  {
    id: 2,
    name: "María Torres",
    pet: "Milo",
    breed: "Shih Tzu",
    size: "S",
    lastPurchase: "Hace 4 días",
    lifetimeValue: "S/ 1,240",
    status: "VIP",
    image: "/assets/dogs/shih/shih-hero.png",
    phone: "+51 922 118 630",
    email: "maria@correo.pe",
    district: "Santiago de Surco",
  },
  {
    id: 3,
    name: "Carlos Mendoza",
    pet: "Luna",
    breed: "Shih Tzu",
    size: "S",
    lastPurchase: "Hace 12 días",
    lifetimeValue: "S/ 472",
    status: "Activo",
    image: "/assets/dogs/shih/shih-hero.png",
    phone: "+51 945 221 208",
    email: "carlos@correo.pe",
    district: "San Borja",
  },
  {
    id: 4,
    name: "Lucía Paredes",
    pet: "Bruno",
    breed: "Bulldog Francés",
    size: "L",
    lastPurchase: "Hace 35 días",
    lifetimeValue: "S/ 890",
    status: "Recompra",
    image: "/assets/black-dog-reference.png",
    phone: "+51 933 114 902",
    email: "lucia@correo.pe",
    district: "Barranco",
  },
];

const orders = [
  { id: "P-1068", client: "Andrea Salazar", channel: "Shopify", total: "S/ 289.00", status: "Confirmado", date: "Hoy · 10:42" },
  { id: "P-1067", client: "María Torres", channel: "WhatsApp", total: "S/ 178.00", status: "Preparando", date: "Hoy · 09:18" },
  { id: "P-1066", client: "Carlos Mendoza", channel: "Tienda", total: "S/ 124.00", status: "Listo", date: "Ayer · 18:34" },
  { id: "P-1065", client: "Lucía Paredes", channel: "Shopify", total: "S/ 346.00", status: "Despachado", date: "Ayer · 16:20" },
  { id: "P-1064", client: "Diego Ruiz", channel: "Instagram", total: "S/ 96.00", status: "Pendiente", date: "Ayer · 14:08" },
];

const inventory = [
  { sku: "ARN-M-AZ", product: "Arnés ergonómico azul", variant: "Talla M", stock: 12, reserved: 8, minimum: 15, warehouse: "Almacén principal" },
  { sku: "PAN-S-RO", product: "Pañuelo clásico rojo", variant: "Talla S", stock: 46, reserved: 12, minimum: 20, warehouse: "Almacén principal" },
  { sku: "COR-UNI-NE", product: "Correa premium negra", variant: "Talla única", stock: 34, reserved: 6, minimum: 12, warehouse: "Tienda principal" },
  { sku: "FAJ-M-BE", product: "Fajín protector beige", variant: "Talla M", stock: 9, reserved: 7, minimum: 14, warehouse: "Producción" },
  { sku: "ARN-L-VE", product: "Arnés ergonómico verde", variant: "Talla L", stock: 27, reserved: 4, minimum: 10, warehouse: "Almacén principal" },
];

function WorkspaceHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action: string;
}) {
  return (
    <section className="pmw-header">
      <div>
        <span><Sparkles size={14} /> {eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <button type="button"><Plus size={17} /> {action}</button>
    </section>
  );
}

function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "blue",
}: {
  label: string;
  value: string;
  detail: string;
  icon: typeof UsersRound;
  tone?: string;
}) {
  return (
    <article className={`pmw-metric tone-${tone}`}>
      <div><Icon size={19} /></div>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

function CRMMascotas() {
  const [selectedId, setSelectedId] = useState(1);
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      customers.filter((item) =>
        `${item.name} ${item.pet} ${item.breed}`.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  const selected = customers.find((item) => item.id === selectedId) ?? customers[0];

  return (
    <>
      <WorkspaceHeader
        eyebrow="CRM CLIENTES + MASCOTAS"
        title="Relaciones que PISH puede conocer y desarrollar."
        description="Cada cliente, mascota, compra y conversación reunidos en una ficha única."
        action="Nuevo cliente"
      />

      <section className="pmw-metrics">
        <MetricCard label="Clientes activos" value="2,450" detail="+15.2% este mes" icon={UsersRound} />
        <MetricCard label="Mascotas registradas" value="2,784" detail="334 hogares con 2+" icon={PawPrint} tone="purple" />
        <MetricCard label="Alta recompra" value="184" detail="Oportunidades detectadas" icon={Heart} tone="green" />
        <MetricCard label="Valor promedio" value="S/ 286" detail="Por cliente activo" icon={CircleDollarSign} tone="orange" />
      </section>

      <section className="pmw-crm-grid">
        <article className="pmw-panel pmw-customer-list">
          <div className="pmw-panel-head">
            <div><span>BASE DE CLIENTES</span><h2>Clientes y mascotas</h2></div>
            <button type="button"><Filter size={16} /> Filtrar</button>
          </div>

          <label className="pmw-search">
            <Search size={17} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar cliente, mascota o raza..."
            />
          </label>

          <div className="pmw-customer-rows">
            {filtered.map((customer) => (
              <button
                type="button"
                key={customer.id}
                className={selected.id === customer.id ? "active" : ""}
                onClick={() => setSelectedId(customer.id)}
              >
                <span className="pmw-avatar-image">
                  <Image src={customer.image} alt={customer.pet} fill sizes="48px" />
                </span>
                <span className="pmw-customer-main">
                  <strong>{customer.name}</strong>
                  <small>{customer.pet} · {customer.breed}</small>
                </span>
                <span className={`pmw-status status-${customer.status.toLowerCase()}`}>{customer.status}</span>
                <ChevronRight size={16} />
              </button>
            ))}
          </div>
        </article>

        <article className="pmw-panel pmw-profile">
          <div className="pmw-profile-hero">
            <div className="pmw-profile-image">
              <Image src={selected.image} alt={selected.pet} fill sizes="190px" />
            </div>
            <div>
              <span>FICHA DE MASCOTA</span>
              <h2>{selected.pet}</h2>
              <p>{selected.breed} · Talla {selected.size}</p>
              <div className={`pmw-status status-${selected.status.toLowerCase()}`}>{selected.status}</div>
            </div>
          </div>

          <div className="pmw-profile-owner">
            <div><UserRound size={18} /><span><small>Responsable</small><strong>{selected.name}</strong></span></div>
            <div><Phone size={18} /><span><small>Teléfono</small><strong>{selected.phone}</strong></span></div>
            <div><Mail size={18} /><span><small>Correo</small><strong>{selected.email}</strong></span></div>
            <div><MapPin size={18} /><span><small>Distrito</small><strong>{selected.district}</strong></span></div>
          </div>

          <div className="pmw-profile-stats">
            <div><strong>4</strong><span>Compras</span></div>
            <div><strong>{selected.lifetimeValue}</strong><span>Valor histórico</span></div>
            <div><strong>{selected.lastPurchase}</strong><span>Última compra</span></div>
          </div>

          <div className="pmw-ai-suggestion">
            <Zap size={19} />
            <span><small>PISH AI SUGIERE</small><strong>Enviar recomendación de recompra de arnés talla {selected.size}.</strong></span>
            <button type="button">Preparar mensaje</button>
          </div>
        </article>
      </section>
    </>
  );
}

function Ventas() {
  const [status, setStatus] = useState("Todos");

  const visibleOrders = status === "Todos" ? orders : orders.filter((order) => order.status === status);

  return (
    <>
      <WorkspaceHeader
        eyebrow="VENTAS OMNICANAL"
        title="Cada pedido, sin importar dónde comenzó."
        description="Shopify, WhatsApp, tienda e Instagram conectados con una sola operación comercial."
        action="Nuevo pedido"
      />

      <section className="pmw-metrics">
        <MetricCard label="Ventas del mes" value="S/ 78,540" detail="+23.5% vs. anterior" icon={CircleDollarSign} />
        <MetricCard label="Pedidos activos" value="1,482" detail="156 registrados hoy" icon={ShoppingBag} tone="purple" />
        <MetricCard label="Ticket promedio" value="S/ 186" detail="+7.8% este mes" icon={TrendingUp} tone="green" />
        <MetricCard label="Por despachar" value="68" detail="4 requieren atención" icon={PackageCheck} tone="orange" />
      </section>

      <section className="pmw-sales-grid">
        <article className="pmw-panel pmw-orders">
          <div className="pmw-panel-head">
            <div><span>OPERACIÓN COMERCIAL</span><h2>Pedidos recientes</h2></div>
            <button type="button"><MoreHorizontal size={17} /></button>
          </div>

          <div className="pmw-filter-tabs">
            {["Todos", "Confirmado", "Preparando", "Listo", "Despachado", "Pendiente"].map((item) => (
              <button type="button" className={status === item ? "active" : ""} key={item} onClick={() => setStatus(item)}>
                {item}
              </button>
            ))}
          </div>

          <div className="pmw-order-table">
            <div className="pmw-table-head"><span>Pedido</span><span>Cliente</span><span>Canal</span><span>Total</span><span>Estado</span><span>Fecha</span></div>
            {visibleOrders.map((order) => (
              <div className="pmw-table-row" key={order.id}>
                <strong>{order.id}</strong>
                <span>{order.client}</span>
                <span>{order.channel}</span>
                <strong>{order.total}</strong>
                <span className={`pmw-order-status os-${order.status.toLowerCase()}`}>{order.status}</span>
                <small>{order.date}</small>
              </div>
            ))}
          </div>
        </article>

        <aside className="pmw-sales-side">
          <article className="pmw-panel pmw-channel-card">
            <div className="pmw-panel-head"><div><span>CANALES</span><h2>Origen de ventas</h2></div></div>
            {[
              ["Shopify", 46, "S/ 36,128"],
              ["WhatsApp", 28, "S/ 21,991"],
              ["Tienda", 18, "S/ 14,137"],
              ["Instagram", 8, "S/ 6,284"],
            ].map(([channel, percent, amount]) => (
              <div className="pmw-channel-row" key={channel}>
                <span><strong>{channel}</strong><small>{amount}</small></span>
                <div><i style={{ width: `${percent}%` }} /></div>
                <em>{percent}%</em>
              </div>
            ))}
          </article>

          <article className="pmw-panel pmw-next-action pish-ai-dark-card">
            <Image className="pish-ai-card-robot" src="/assets/robot/robot-official.png" alt="" width={110} height={110} />
            <Sparkles size={22} />
            <span>PISH AI</span>
            <h2>4 pedidos podrían retrasarse.</h2>
            <p>La carga de preparación supera el promedio de las últimas dos semanas.</p>
            <button type="button">Revisar prioridades <ArrowRight size={16} /></button>
          </article>
        </aside>
      </section>
    </>
  );
}

function Inventario() {
  const [onlyCritical, setOnlyCritical] = useState(false);
  const products = onlyCritical ? inventory.filter((item) => item.stock <= item.minimum) : inventory;

  return (
    <>
      <WorkspaceHeader
        eyebrow="INVENTARIO Y ABASTECIMIENTO"
        title="Stock visible antes de que se convierta en un problema."
        description="Existencias, reservas, mínimos y ubicaciones para decidir qué reponer o producir."
        action="Registrar movimiento"
      />

      <section className="pmw-metrics">
        <MetricCard label="Unidades disponibles" value="1,452" detail="4 almacenes conectados" icon={Boxes} />
        <MetricCard label="Stock crítico" value="12" detail="3 requieren acción hoy" icon={Zap} tone="orange" />
        <MetricCard label="Stock reservado" value="186" detail="Asociado a pedidos activos" icon={PackageCheck} tone="purple" />
        <MetricCard label="Exactitud" value="98.4%" detail="+2.1% este trimestre" icon={BadgeCheck} tone="green" />
      </section>

      <section className="pmw-inventory-grid">
        <article className="pmw-panel pmw-inventory-table">
          <div className="pmw-panel-head">
            <div><span>EXISTENCIAS</span><h2>Productos y ubicaciones</h2></div>
            <label className="pmw-switch">
              <input type="checkbox" checked={onlyCritical} onChange={(event) => setOnlyCritical(event.target.checked)} />
              <span />
              Solo críticos
            </label>
          </div>

          <div className="pmw-stock-head"><span>Producto</span><span>Ubicación</span><span>Disponible</span><span>Reservado</span><span>Nivel</span></div>
          {products.map((item) => {
            const available = item.stock - item.reserved;
            const percent = Math.min(100, Math.round((item.stock / Math.max(item.minimum * 3, 1)) * 100));
            const critical = item.stock <= item.minimum;
            return (
              <div className="pmw-stock-row" key={item.sku}>
                <span><strong>{item.product}</strong><small>{item.sku} · {item.variant}</small></span>
                <span><Warehouse size={15} /> {item.warehouse}</span>
                <strong>{available}</strong>
                <strong>{item.reserved}</strong>
                <span className="pmw-stock-level">
                  <i><em className={critical ? "critical" : ""} style={{ width: `${percent}%` }} /></i>
                  <small>{critical ? "Crítico" : "Saludable"}</small>
                </span>
              </div>
            );
          })}
        </article>

        <aside className="pmw-inventory-side">
          <article className="pmw-panel pmw-replenishment">
            <div className="pmw-panel-head"><div><span>REABASTECIMIENTO</span><h2>Sugerencias de hoy</h2></div></div>
            {[
              ["Arnés talla M", "Producir 80 unidades", "Alta"],
              ["Fajín talla M", "Producir 40 unidades", "Alta"],
              ["Pañuelo talla S", "Revisar en 7 días", "Media"],
            ].map(([product, action, priority]) => (
              <div key={product}>
                <div><Boxes size={17} /></div>
                <span><strong>{product}</strong><small>{action}</small></span>
                <em className={priority === "Alta" ? "high" : ""}>{priority}</em>
              </div>
            ))}
          </article>

          <article className="pmw-panel pmw-inventory-ai pish-ai-dark-card">
            <Image className="pish-ai-card-robot" src="/assets/robot/robot-official.png" alt="" width={110} height={110} />
            <Zap size={22} />
            <span>PISH AI</span>
            <h2>La talla M concentra el 42% de la demanda semanal.</h2>
            <p>Se recomienda priorizar producción antes del viernes.</p>
            <button type="button">Crear orden sugerida <ArrowRight size={16} /></button>
          </article>
        </aside>
      </section>
    </>
  );
}

export default function ModuleWorkspace({ active }: { active: WorkspaceName }) {
  if (active === "CRM Mascotas") return <CRMMascotas />;
  if (active === "Ventas") return <Ventas />;
  return <Inventario />;
}
