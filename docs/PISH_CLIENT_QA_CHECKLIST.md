# PISH Business OS — Checklist de QA final

## 1. Contenido

- [ ] El nombre del producto se muestra siempre como **PISH Business OS**.
- [ ] SOLINT aparece como desarrollador/proveedor, no como marca principal del cliente.
- [ ] Los siete módulos están explicados:
  - CRM Clientes + Mascotas
  - Ventas
  - Shopify
  - WhatsApp Business
  - Inventario
  - Producción
  - Reportes & BI
- [ ] PISH AI se presenta como apoyo al equipo, no como reemplazo.
- [ ] Las cifras mostradas se entienden como datos demostrativos.
- [ ] La implementación se presenta como progresiva y sujeta a validación.

## 2. Assets requeridos

Verificar que existan:

- `/public/assets/logos/pish-logo.png`
- `/public/assets/robot/robot-hero.png`
- `/public/assets/robot/robot-tablet.png`
- `/public/assets/robot/robot-phone.png`
- `/public/assets/robot/robot-icon.png`
- `/public/assets/dogs/golden/golden-hero.png`
- `/public/assets/dogs/shih/shih-hero.png`

## 3. Navegación

- [ ] El menú superior navega correctamente.
- [ ] La navegación sticky muestra la sección activa.
- [ ] El progreso de lectura avanza al desplazarse.
- [ ] “Volver al inicio” funciona.
- [ ] Los enlaces “Siguiente módulo” funcionan.

## 4. Responsive

Probar en:

- [ ] 1920 × 1080
- [ ] 1440 × 900
- [ ] 1366 × 768
- [ ] 1024 × 768
- [ ] 768 × 1024
- [ ] 390 × 844
- [ ] 360 × 800

## 5. Navegadores

- [ ] Chrome
- [ ] Edge
- [ ] Firefox
- [ ] Safari/iPhone, si está disponible

## 6. Presentación

- [ ] No existen textos superpuestos.
- [ ] No hay imágenes rotas.
- [ ] No hay scroll horizontal.
- [ ] Títulos completos y legibles.
- [ ] Las animaciones no distraen.
- [ ] El modo de impresión/PDF se ve ordenado.

## 7. Comandos finales

```bash
npm run lint
npm run build
npm run dev
```

No presentar al cliente si `npm run build` devuelve errores.
