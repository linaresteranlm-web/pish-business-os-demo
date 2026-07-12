"use client";

import { CheckCircle2, ImageOff } from "lucide-react";
import { useEffect, useState } from "react";

const PRESENTATION_TITLE = "PISH Business OS | Propuesta SOLINT ONE";
const PRESENTATION_DESCRIPTION =
  "Propuesta de plataforma integral para conectar clientes, mascotas, ventas, Shopify, WhatsApp, inventario, producción, reportes e inteligencia artificial.";

export function ClientFinalPolish() {
  const [assetWarning, setAssetWarning] = useState<string | null>(null);

  useEffect(() => {
    document.title = PRESENTATION_TITLE;

    let description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.content = PRESENTATION_DESCRIPTION;

    const onImageError = (event: Event) => {
      const image = event.target as HTMLImageElement;

      if (!image || image.dataset.fallbackApplied === "true") return;

      const failedSource = image.currentSrc || image.src;
      image.dataset.fallbackApplied = "true";
      image.classList.add("client-asset-missing");
      image.alt = image.alt || "Recurso visual pendiente";

      const parent = image.parentElement;

      if (parent) {
        parent.classList.add("client-asset-missing-container");

        if (!parent.querySelector(".client-asset-fallback")) {
          const fallback = document.createElement("div");
          fallback.className = "client-asset-fallback";
          fallback.innerHTML = `
            <span aria-hidden="true">✦</span>
            <strong>Recurso visual pendiente</strong>
            <small>La presentación continúa funcionando.</small>
          `;
          parent.appendChild(fallback);
        }
      }

      setAssetWarning(
        failedSource.split("/").pop() || "Se detectó un recurso visual pendiente."
      );

      console.warn("[PISH QA] No se pudo cargar el asset:", failedSource);
    };

    document.addEventListener("error", onImageError, true);

    return () => {
      document.removeEventListener("error", onImageError, true);
    };
  }, []);

  return (
    <>
      <a className="client-skip-link" href="#inicio">
        Ir al contenido principal
      </a>

      {assetWarning && (
        <div className="client-qa-warning" role="status" aria-live="polite">
          <ImageOff size={17} />
          <span>
            <strong>Asset pendiente:</strong> {assetWarning}
          </span>
          <button type="button" onClick={() => setAssetWarning(null)}>
            Entendido
          </button>
        </div>
      )}

      <div className="client-presentation-ready" aria-hidden="true">
        <CheckCircle2 size={15} />
        Presentación optimizada
      </div>
    </>
  );
}
