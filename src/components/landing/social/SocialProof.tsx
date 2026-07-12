// src/components/landing/social/SocialProof.tsx
"use client";

import { ChevronDown, Quote, Star } from "lucide-react";

export function TestimonialsSection() {
  const items = [
    ["Empresa Retail", "La operación ahora está centralizada y es mucho más rápida."],
    ["Cliente Ecommerce", "La integración con pedidos redujo errores notablemente."],
    ["Gerencia", "Los reportes permiten decidir en minutos."],
  ];

  return (
    <section className="social-section">
      <div className="section-head">
        <span>CASOS DE ÉXITO</span>
        <h2>Empresas que confían en SOLINT</h2>
      </div>

      <div className="testimonials-grid">
        {items.map(([title, quote]) => (
          <article className="testimonial-card hover-premium motion-shimmer" key={title}>
            <Quote size={28} />
            <p>“{quote}”</p>

            <div className="stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={14} fill="currentColor" />
              ))}
            </div>

            <strong>{title}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FAQSection() {
  const faqs = [
    ["¿Es un ERP en la nube?", "Sí, funciona completamente desde el navegador."],
    ["¿Se integra con Shopify?", "Sí, es uno de los módulos principales."],
    ["¿Incluye IA?", "Sí, mediante el asistente PISH AI."],
  ];

  return (
    <section className="faq-section">
      <div className="section-head">
        <span>PREGUNTAS FRECUENTES</span>
        <h2>Resolvemos las dudas más comunes</h2>
      </div>

      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details className="faq-item" key={question}>
            <summary>
              {question}
              <ChevronDown size={18} />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
