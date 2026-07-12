# Urgent Release Fix 2.8.1.2

## Corregido

- Claves React duplicadas en los meses `M`, `J` y `A`.
- Advertencia de proporciones de `robot-official.png`.
- Rocky demasiado grande o recortado en dashboard, CRM, WhatsApp y landing.
- Tamaños del robot consistentes en tarjetas y footer.

## Validación obligatoria antes de publicar

```bash
npm install
npm run release:check
npm run dev
```

Abrir la consola del navegador y confirmar que ya no aparezcan:

- `Encountered two children with the same key`
- advertencias de `width or height modified`
- errores `ReferenceError`
- errores `Module not found`
- errores 500
