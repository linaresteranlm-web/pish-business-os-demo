"use client";

import { CheckCircle2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

type WorkspaceTransitionProps = {
  workspace: string;
  children: React.ReactNode;
};

export function WorkspaceTransition({
  workspace,
  children,
}: WorkspaceTransitionProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className={`eds-workspace-transition ${ready ? "is-ready" : ""}`}
      data-workspace={workspace}
    >
      <div className="eds-route-progress" aria-hidden="true">
        <i />
      </div>

      <div className="eds-transition-label" aria-hidden="true">
        <Sparkles size={12} />
        <span>{workspace}</span>
        <CheckCircle2 size={12} />
      </div>

      <div className="eds-workspace-content">{children}</div>

      <span className="eds-sr-only" role="status" aria-live="polite">
        Módulo {workspace} cargado
      </span>
    </div>
  );
}
