"use client";

import Image from "next/image";
import {
  AlertTriangle, ArrowRight, BarChart3, Boxes, CalendarDays,
  CheckCircle2, ChevronRight, CircleDollarSign, Factory, Gauge,
  PackageCheck, Pause, Play, Plus, RotateCcw, Sparkles, Target,
  TrendingDown, TrendingUp, UsersRound, Zap
} from "lucide-react";
import { useMemo, useState } from "react";

type ActiveWorkspace = "Producción" | "Reportes BI";
type Status = "En proceso" | "Planificada" | "Pausada" | "Control de calidad";
type Priority = "Alta" | "Media" | "Normal";

type ProductionOrder = {
  id: string;
  product: string;
  variant: string;
  quantity: number;
  completed: number;
  priority: Priority;
  status: Status;
  due: string;
  cost: string;
};

const initialOrders: ProductionOrder[] = [
  { id:"OP-214", product:"Arnés ergonómico", variant:"Azul · Talla M", quantity:80, completed:54, priority:"Alta", status:"En proceso", due:"Hoy · 17:00", cost:"S/ 1,984" },
  { id:"OP-215", product:"Fajín protector", variant:"Beige · Talla M", quantity:40, completed:0, priority:"Alta", status:"Planificada", due:"Mañana · 12:00", cost:"S/ 920" },
  { id:"OP-211", product:"Pañuelo clásico", variant:"Rojo · Talla S", quantity:120, completed:120, priority:"Normal", status:"Control de calidad", due:"Hoy · 15:30", cost:"S/ 1,140" },
  { id:"OP-209", product:"Correa premium", variant:"Negro · Talla única", quantity:60, completed:31, priority:"Media", status:"Pausada", due:"Viernes · 10:00", cost:"S/ 1,680" },
];

const materials = [
  ["Tela impermeable azul","42.5 m","68%","Disponible"],
  ["Hebilla reforzada M","126 und.","44%","Reponer"],
  ["Cinta nylon 25 mm","85 m","72%","Disponible"],
  ["Etiqueta PISH bordada","218 und.","81%","Disponible"],
] as const;

const periods = ["Este mes","Últimos 90 días","Este año"] as const;
type Period = typeof periods[number];

const reports: Record<Period, {
  revenue:string; orders:string; customers:string; loyalty:string; growth:string;
  chart:number[]; comparison:Array<[string,string,string,"up"|"down"]>;
}> = {
  "Este mes": {
    revenue:"S/ 78,540", orders:"1,482", customers:"2,450", loyalty:"96%", growth:"+23.5%",
    chart:[44,58,52,70,63,82,74,94,86,100,91,97],
    comparison:[["Ventas","S/ 78,540","+23.5%","up"],["Ticket promedio","S/ 186","+7.8%","up"],["Costo operativo","S/ 24,820","-4.2%","down"],["Margen estimado","42.6%","+3.1%","up"]]
  },
  "Últimos 90 días": {
    revenue:"S/ 218,960", orders:"4,126", customers:"2,284", loyalty:"93%", growth:"+18.4%",
    chart:[38,45,51,55,61,68,72,79,83,88,92,96],
    comparison:[["Ventas","S/ 218,960","+18.4%","up"],["Ticket promedio","S/ 179","+5.1%","up"],["Costo operativo","S/ 72,410","-1.8%","down"],["Margen estimado","40.8%","+2.4%","up"]]
  },
  "Este año": {
    revenue:"S/ 684,320", orders:"12,804", customers:"3,126", loyalty:"91%", growth:"+31.7%",
    chart:[28,35,43,50,57,62,70,76,82,89,95,100],
    comparison:[["Ventas","S/ 684,320","+31.7%","up"],["Ticket promedio","S/ 172","+9.6%","up"],["Costo operativo","S/ 226,640","+8.7%","up"],["Margen estimado","39.9%","+4.8%","up"]]
  }
};

function Header({eyebrow,title,description,action}:{eyebrow:string;title:string;description:string;action?:string}) {
  return <section className="pow-header">
    <div><span><Sparkles size={14}/>{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>
    {action && <button type="button"><Plus size={17}/>{action}</button>}
  </section>;
}

function Metric({label,value,detail,icon:Icon,tone="blue"}:{label:string;value:string;detail:string;icon:typeof Factory;tone?:string}) {
  return <article className={`pow-metric tone-${tone}`}><div><Icon size={19}/></div><span>{label}</span><strong>{value}</strong><small>{detail}</small></article>;
}

function Production() {
  const [orders,setOrders] = useState(initialOrders);
  const [selectedId,setSelectedId] = useState(initialOrders[0].id);
  const selected = orders.find(item=>item.id===selectedId) ?? orders[0];
  const overall = Math.round(orders.reduce((sum,item)=>sum+item.completed,0)/orders.reduce((sum,item)=>sum+item.quantity,0)*100);

  const setStatus = (status:Status) => setOrders(current=>current.map(order=>order.id===selected.id?{...order,status}:order));

  return <>
    <Header eyebrow="PRODUCCIÓN Y PLANIFICACIÓN" title="Fabricar lo correcto, en el momento correcto." description="Órdenes, materiales, avance, costos y calidad conectados con la demanda real." action="Nueva orden"/>
    <section className="pow-metrics">
      <Metric label="Órdenes activas" value="14" detail="4 con prioridad alta" icon={Factory}/>
      <Metric label="Eficiencia" value={`${overall}%`} detail="+6.2% esta semana" icon={Gauge} tone="green"/>
      <Metric label="Unidades en proceso" value="286" detail="154 terminadas hoy" icon={Boxes} tone="purple"/>
      <Metric label="Costo proyectado" value="S/ 12,840" detail="-3.4% vs. presupuesto" icon={CircleDollarSign} tone="orange"/>
    </section>

    <section className="pow-production-grid">
      <article className="pow-panel pow-orders">
        <div className="pow-panel-head"><div><span>ÓRDENES DE PRODUCCIÓN</span><h2>Plan de trabajo</h2></div><button type="button"><CalendarDays size={16}/>Esta semana</button></div>
        <div className="pow-orders-list">
          {orders.map(order=>{
            const progress=Math.round(order.completed/order.quantity*100);
            return <button type="button" key={order.id} className={selected.id===order.id?"active":""} onClick={()=>setSelectedId(order.id)}>
              <span className="pow-order-icon"><Factory size={18}/></span>
              <span className="pow-order-main"><small>{order.id} · {order.variant}</small><strong>{order.product}</strong><i><em style={{width:`${progress}%`}}/></i></span>
              <span className={`pow-priority priority-${order.priority.toLowerCase()}`}>{order.priority}</span>
              <span className="pow-order-progress"><strong>{progress}%</strong><small>{order.completed}/{order.quantity}</small></span>
              <ChevronRight size={16}/>
            </button>;
          })}
        </div>
      </article>

      <article className="pow-panel pow-order-detail">
        <div className="pow-detail-top">
          <div><span>ORDEN SELECCIONADA</span><h2>{selected.id}</h2><p>{selected.product} · {selected.variant}</p></div>
          <span className={`pow-status status-${selected.status.toLowerCase().replaceAll(" ","-")}`}>{selected.status}</span>
        </div>
        <div className="pow-detail-kpis"><div><strong>{selected.quantity}</strong><span>Unidades</span></div><div><strong>{selected.completed}</strong><span>Terminadas</span></div><div><strong>{selected.cost}</strong><span>Costo estimado</span></div><div><strong>{selected.due}</strong><span>Entrega</span></div></div>
        <div className="pow-detail-progress"><div><span>Avance general</span><strong>{Math.round(selected.completed/selected.quantity*100)}%</strong></div><i><em style={{width:`${Math.round(selected.completed/selected.quantity*100)}%`}}/></i></div>
        <div className="pow-process-flow">
          {[
            ["Materiales",true],["Corte",selected.completed>0],["Confección",selected.completed>=selected.quantity*.3],["Calidad",selected.status==="Control de calidad"],["Terminado",selected.completed===selected.quantity]
          ].map(([label,complete],index)=><div className={complete?"complete":""} key={String(label)}><span>{complete?<CheckCircle2 size={15}/>:index+1}</span><small>{String(label)}</small></div>)}
        </div>
        <div className="pow-control-actions"><button type="button" onClick={()=>setStatus("En proceso")}><Play size={16}/>Iniciar</button><button type="button" onClick={()=>setStatus("Pausada")}><Pause size={16}/>Pausar</button><button type="button" onClick={()=>setStatus("Planificada")}><RotateCcw size={16}/>Reprogramar</button></div>
      </article>
    </section>

    <section className="pow-lower-grid">
      <article className="pow-panel pow-materials">
        <div className="pow-panel-head"><div><span>MATERIALES</span><h2>Disponibilidad para producción</h2></div><Boxes size={20}/></div>
        <div className="pow-material-head"><span>Material</span><span>Disponible</span><span>Nivel</span><span>Estado</span></div>
        {materials.map(([material,available,level,state])=><div className="pow-material-row" key={material}><strong>{material}</strong><span>{available}</span><span><i><em style={{width:level}}/></i><small>{level}</small></span><em className={state==="Reponer"?"warning":""}>{state}</em></div>)}
      </article>
      <article className="pow-panel pow-ai pish-ai-dark-card"><Image className="pish-ai-card-robot" src="/assets/robot/robot-official.png" alt="" width={110} height={110}/><Zap size={23}/><span>PISH AI · PLANIFICACIÓN</span><h2>Prioriza OP-214 antes de iniciar OP-215.</h2><p>La demanda proyectada de arnés talla M supera el stock disponible para los próximos 5 días.</p><div><AlertTriangle size={16}/>Riesgo de quiebre en 72 horas</div><button type="button">Aplicar recomendación <ArrowRight size={16}/></button></article>
    </section>
  </>;
}

function Reports() {
  const [period,setPeriod] = useState<Period>("Este mes");
  const data=reports[period];
  const channels=useMemo(()=>[["Shopify",46,"S/ 36,128"],["WhatsApp",28,"S/ 21,991"],["Tienda",18,"S/ 14,137"],["Instagram",8,"S/ 6,284"]] as const,[]);

  return <>
    <section className="pow-header">
      <div><span><Sparkles size={14}/>BUSINESS INTELLIGENCE</span><h1>Decisiones claras a partir de toda la operación.</h1><p>Ventas, clientes, canales, inventario y producción convertidos en indicadores comparables.</p></div>
      <select value={period} onChange={event=>setPeriod(event.target.value as Period)}>{periods.map(item=><option key={item}>{item}</option>)}</select>
    </section>

    <section className="pow-metrics">
      <Metric label="Ingresos" value={data.revenue} detail={`${data.growth} vs. periodo anterior`} icon={CircleDollarSign}/>
      <Metric label="Pedidos" value={data.orders} detail="+18.2% de crecimiento" icon={PackageCheck} tone="purple"/>
      <Metric label="Clientes activos" value={data.customers} detail="184 con alta recompra" icon={UsersRound} tone="green"/>
      <Metric label="Fidelidad" value={data.loyalty} detail="+4.8 puntos" icon={Target} tone="orange"/>
    </section>

    <section className="pow-report-grid">
      <article className="pow-panel pow-main-chart">
        <div className="pow-panel-head"><div><span>RENDIMIENTO</span><h2>Ingresos y crecimiento</h2></div><BarChart3 size={20}/></div>
        <div className="pow-chart-summary"><div><strong>{data.revenue}</strong><span>Facturación acumulada</span></div><span><TrendingUp size={15}/>{data.growth}</span></div>
        <div className="pow-bars">{data.chart.map((height,index)=><div key={index}><i style={{height:`${height}%`}}/><span>{["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"][index]}</span></div>)}</div>
      </article>
      <article className="pow-panel pow-comparison">
        <div className="pow-panel-head"><div><span>COMPARATIVO</span><h2>Indicadores clave</h2></div></div>
        {data.comparison.map(([label,value,change,direction])=><div className="pow-comparison-row" key={label}><span><strong>{label}</strong><small>{value}</small></span><em className={direction==="down"?"down":""}>{direction==="down"?<TrendingDown size={14}/>:<TrendingUp size={14}/>} {change}</em></div>)}
      </article>
    </section>

    <section className="pow-report-lower">
      <article className="pow-panel pow-channels"><div className="pow-panel-head"><div><span>CANALES</span><h2>Participación en ventas</h2></div></div>{channels.map(([channel,percentage,amount])=><div className="pow-channel" key={channel}><span><strong>{channel}</strong><small>{amount}</small></span><div><i style={{width:`${percentage}%`}}/></div><em>{percentage}%</em></div>)}</article>
      <article className="pow-panel pow-customer-insights"><div className="pow-panel-head"><div><span>CLIENTES</span><h2>Comportamiento y valor</h2></div><UsersRound size={20}/></div><div className="pow-donut"><div><strong>31%</strong><span>Recompra</span></div></div><div className="pow-legend"><span><i/>Alta recompra <strong>184</strong></span><span><i/>Activos <strong>2,224</strong></span><span><i/>Riesgo de abandono <strong>42</strong></span></div></article>
      <article className="pow-panel pow-executive-ai pish-ai-dark-card"><Image className="pish-ai-card-robot" src="/assets/robot/robot-official.png" alt="" width={110} height={110}/><Sparkles size={23}/><span>RESUMEN EJECUTIVO PISH AI</span><h2>El crecimiento es saludable, pero la talla M necesita reposición.</h2><p>Shopify lidera la facturación y la recompra representa la oportunidad comercial más inmediata.</p><ul><li><CheckCircle2 size={15}/>Activar campaña para 184 clientes.</li><li><CheckCircle2 size={15}/>Producir 80 arneses talla M.</li><li><CheckCircle2 size={15}/>Revisar 4 pedidos con riesgo de demora.</li></ul><button type="button">Generar informe ejecutivo <ArrowRight size={16}/></button></article>
    </section>
  </>;
}

export default function OperationsWorkspace({active}:{active:ActiveWorkspace}) {
  return active==="Producción"?<Production/>:<Reports/>;
}
