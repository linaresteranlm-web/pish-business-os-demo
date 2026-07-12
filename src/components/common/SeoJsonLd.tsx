// src/components/common/SeoJsonLd.tsx
"use client";

export function SeoJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SOLINT ONE · PISH Edition",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Plataforma ERP web para conectar Shopify, WhatsApp, CRM, pedidos, producción, inventario y reportes con Inteligencia Artificial.",
    provider: {
      "@type": "Organization",
      name: "SOLINT Business Systems",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
