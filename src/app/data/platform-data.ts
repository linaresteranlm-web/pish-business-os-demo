import {
  BarChart3,
  Boxes,
  Factory,
  MessageCircle,
  PawPrint,
  ShoppingBag,
} from "lucide-react";

export const modules = [
  {
    slug: "clientes-mascotas",
    icon: PawPrint,
    title: "Clientes & Mascotas",
    short: "Conoce mejor a cada cliente y sus mascotas. Historial, tallas, compras, preferencias y recompra.",
    color: "text-[#8057ff]",
    bg: "bg-[#f4efff]",
    visual: "crm",
    intro:
      "Este módulo será el corazón comercial de PISH. Permitirá entender a cada familia, cada mascota y cada oportunidad de recompra.",
    clientWillSee: [
      "Ficha 360° de cada cliente.",
      "Registro de una o varias mascotas por cliente.",
      "Talla recomendada, peso, raza, sexo y preferencias.",
      "Historial de compras, reclamos, cambios de talla y conversaciones.",
      "Segmentos como cliente nuevo, frecuente, VIP o inactivo.",
    ],
    howItWorks: [
      "Cuando un cliente compra en Shopify o escribe por WhatsApp, se crea o actualiza su ficha.",
      "El equipo podrá ver qué mascota tiene, qué talla usa y qué compró antes.",
      "La plataforma sugerirá productos relacionados y oportunidades de recompra.",
      "Gerencia podrá ver clientes más valiosos, clientes inactivos y comportamiento por tipo de mascota.",
    ],
  },
  {
    slug: "shopify",
    icon: ShoppingBag,
    title: "Shopify Integrado",
    short: "Todos los pedidos de tu tienda online se sincronizan automáticamente con la operación.",
    color: "text-[#6abf40]",
    bg: "bg-[#f1ffe9]",
    visual: "shopify",
    intro:
      "La tienda online seguirá siendo el canal de venta, pero SOLINT ONE será el centro operativo que organiza todo lo que ocurre después de la compra.",
    clientWillSee: [
      "Pedidos sincronizados desde Shopify.",
      "Clientes y datos de contacto centralizados.",
      "Productos como Fajín, Celo, Calzón PUL, Multibody, Matpad, Ropa y Accesorios.",
      "Estados del pedido visibles para el equipo.",
      "Stock conectado con inventario y producción.",
    ],
    howItWorks: [
      "Cuando entra un pedido, la plataforma lo registra automáticamente.",
      "El sistema verifica stock disponible y reserva el producto.",
      "Si falta stock, puede disparar una necesidad de producción.",
      "Luego el pedido pasa a despacho y postventa sin doble digitación.",
    ],
  },
  {
    slug: "whatsapp",
    icon: MessageCircle,
    title: "WhatsApp Business",
    short: "Centraliza conversaciones, responde más rápido y convierte consultas en ventas.",
    color: "text-[#22c55e]",
    bg: "bg-[#eafff4]",
    visual: "whatsapp",
    intro:
      "WhatsApp será una bandeja comercial conectada al CRM. El equipo atenderá con contexto, no a ciegas.",
    clientWillSee: [
      "Bandeja de conversaciones.",
      "Cliente asociado a cada chat.",
      "Mascota, talla y última compra visibles.",
      "Respuestas sugeridas por IA.",
      "Plantillas para seguimiento y postventa.",
    ],
    howItWorks: [
      "Cuando alguien escribe, se identifica si ya es cliente.",
      "El asesor ve su historial y puede responder más rápido.",
      "La consulta puede convertirse en pedido sin salir del flujo.",
      "El sistema registra la conversación para futuras atenciones.",
    ],
  },
  {
    slug: "produccion",
    icon: Factory,
    title: "Producción",
    short: "Planifica, produce y controla cada etapa. Menos errores, más eficiencia.",
    color: "text-[#8057ff]",
    bg: "bg-[#f4efff]",
    visual: "production",
    intro:
      "El módulo de producción ayudará a convertir la demanda real en órdenes claras de fabricación para productos PISH.",
    clientWillSee: [
      "Órdenes por producto: Fajín, Celo, Calzón PUL, Multibody, Matpad y Ropa.",
      "Estados: pendiente, corte, costura, control, terminado.",
      "Consumo de telas, PUL, broches, elásticos, etiquetas e insumos.",
      "Merma, tiempos y costos estimados.",
      "Ingreso automático de producto terminado al inventario.",
    ],
    howItWorks: [
      "El sistema detecta qué productos se venden más o están por agotarse.",
      "Se genera una orden de producción con cantidades sugeridas.",
      "El equipo registra avances y consumo de insumos.",
      "Al terminar, el producto entra al inventario listo para venderse.",
    ],
  },
  {
    slug: "inventario",
    icon: Boxes,
    title: "Inventario",
    short: "Stock en tiempo real, alertas inteligentes y control total de productos.",
    color: "text-[#ff6b00]",
    bg: "bg-[#fff3e8]",
    visual: "inventory",
    intro:
      "Inventario será el módulo que evita vender sin stock, perder productos o producir tarde.",
    clientWillSee: [
      "Stock por producto, talla y estado.",
      "Stock disponible, reservado y crítico.",
      "Movimientos de entrada, salida y ajuste.",
      "Materias primas e insumos.",
      "Alertas para reposición o producción.",
    ],
    howItWorks: [
      "Cada venta reserva o descuenta stock.",
      "Cada producción terminada suma stock.",
      "Cada compra de insumos actualiza materias primas.",
      "La IA puede sugerir qué comprar o producir antes de quedarse sin inventario.",
    ],
  },
  {
    slug: "reportes",
    icon: BarChart3,
    title: "Reportes & BI",
    short: "Toma decisiones con datos claros. Reportes automáticos y personalizables.",
    color: "text-[#0b74f6]",
    bg: "bg-[#eef6ff]",
    visual: "reports",
    intro:
      "Los reportes convertirán la operación diaria en información útil para tomar mejores decisiones.",
    clientWillSee: [
      "Ventas por canal, producto y periodo.",
      "Productos y tallas más vendidos.",
      "Clientes frecuentes, VIP e inactivos.",
      "Stock crítico y rotación.",
      "Producción, compras y postventa.",
    ],
    howItWorks: [
      "La información se alimenta automáticamente desde ventas, inventario, producción y CRM.",
      "Gerencia podrá filtrar, comparar y revisar tendencias.",
      "La IA podrá explicar resultados y sugerir acciones.",
      "Los reportes permitirán vender más, comprar mejor y reducir errores.",
    ],
  },
];

export function getModule(slug: string) {
  return modules.find((m) => m.slug === slug);
}
