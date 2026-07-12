FASE 4.7 — DEPLOYMENT & PRESENTATION PACKAGE

Incluye:

- Metadata completa.
- Open Graph dinámico.
- Twitter Card.
- Favicon SVG.
- Apple icon.
- Manifest.
- Robots privado para presentación preliminar.
- Cabeceras básicas de seguridad.
- Configuración Vercel.
- Configuración Netlify.
- Variables de entorno de ejemplo.
- Guía completa de despliegue.
- Checklist para compartir con el cliente.

ARCHIVOS PRINCIPALES

- src/app/layout.tsx
- src/app/icon.svg
- src/app/apple-icon.svg
- src/app/opengraph-image.tsx
- src/app/robots.ts
- public/manifest.webmanifest
- next.config.ts
- vercel.json
- netlify.toml
- .env.example

IMPORTANTE

En layout.tsx cambia:

https://pish-business-os.vercel.app

por la URL real cuando publiques.

La presentación queda configurada como NO INDEXABLE.
No cambies esta configuración hasta que el cliente apruebe la publicación pública.

COMANDOS

npm install
npm run lint
npm run build
npm run dev
