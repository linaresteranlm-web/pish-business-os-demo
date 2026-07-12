"use client";

import { Sparkles } from "lucide-react";

export function EnterpriseExperienceLayer() {
  return (
    <div className="eds-experience-layer" aria-hidden="true">
      <div className="eds-mesh eds-mesh-one" />
      <div className="eds-mesh eds-mesh-two" />
      <div className="eds-mesh eds-mesh-three" />

      <div className="eds-orb eds-orb-blue" />
      <div className="eds-orb eds-orb-violet" />
      <div className="eds-orb eds-orb-cyan" />

      <div className="eds-grid-overlay" />
      <div className="eds-noise-overlay" />

      <div className="eds-system-badge">
        <Sparkles size={13} />
        Enterprise Experience
      </div>
    </div>
  );
}
