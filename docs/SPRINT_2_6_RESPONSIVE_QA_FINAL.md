# Sprint 2.6 — Responsive, QA, Performance y Pulido Final

## Objetivo

Cerrar todos los detalles visibles antes del paquete Demo Ready.

## Mejoras aplicadas

- Safe areas para dispositivos móviles.
- Prevención de scroll horizontal.
- Focus visible.
- Mejoras de contraste.
- Layouts tablet y móvil.
- Tablas con scroll controlado.
- Ajustes para pantallas de 390 px.
- Compatibilidad con `prefers-reduced-motion`.
- Compatibilidad con `prefers-reduced-data`.
- Compatibilidad con `prefers-contrast`.
- Estilos de impresión/PDF.
- `content-visibility` para secciones extensas.
- Contención de layout y pintura en cards.
- Metadata base controlada por `NEXT_PUBLIC_SITE_URL`.
- Estado visual de calidad para la presentación.

## Resoluciones de prueba

- [ ] 1920 × 1080
- [ ] 1440 × 900
- [ ] 1366 × 768
- [ ] 1280 × 720
- [ ] 1024 × 768
- [ ] 820 × 1180
- [ ] 768 × 1024
- [ ] 430 × 932
- [ ] 390 × 844
- [ ] 360 × 800
- [ ] 320 × 568

## Validación funcional

- [ ] La landing abre en `/`.
- [ ] La demo abre en `/demo`.
- [ ] Todos los módulos del sidebar responden.
- [ ] Command Center abre correctamente.
- [ ] PISH AI abre desde el sidebar y desde su tarjeta.
- [ ] No existen imágenes rotas.
- [ ] No existe scroll horizontal.
- [ ] El menú móvil abre y cierra.
- [ ] Los CTA llevan a `/demo`.
- [ ] La impresión a PDF mantiene la jerarquía.

## Comandos finales

```bash
npm install
npm run lint
npx tsc --noEmit
npm run build
npm run dev
```

## Revisión de consola

No presentar si aparece:

- `ReferenceError`
- `Module not found`
- `Hydration failed`
- `Expected ','`
- `is not defined`
- errores 500
