// src/components/landing/sections/FooterSection.tsx
"use client";

import { CalendarDays } from "lucide-react";

export function FooterSection() {
  return (
    <footer className="footer-v235">
      <img src="/assets/logos/solint-logo.png" alt="SOLINT" />
      <p>SOLINT Business Systems · Plataforma ERP web profesional para PISH.</p>
      <a href="#demo">
        <CalendarDays size={18} />
        Agendar demo
      </a>
    </footer>
  );
}
