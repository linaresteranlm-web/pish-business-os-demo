# PISH Business OS — Guía de despliegue

## Recomendación principal: Vercel

### 1. Validación local

```bash
npm install
npm run lint
npm run build
npm run dev
```

No publiques mientras `npm run build` tenga errores.

### 2. Publicación en Vercel

1. Sube el proyecto a GitHub.
2. Crea un proyecto nuevo en Vercel.
3. Selecciona el repositorio.
4. Framework: Next.js.
5. Build command: `npm run build`.
6. Output: automático.
7. Agrega:

```env
NEXT_PUBLIC_SITE_URL=https://tu-dominio.vercel.app
NEXT_PUBLIC_ENVIRONMENT=presentation
```

8. Publica.

### 3. Privacidad de la presentación

La metadata entregada usa:

- `index: false`
- `follow: false`
- `robots.ts` bloqueando rastreo

Esto evita que la presentación preliminar se indexe normalmente.

Para convertirla en web pública comercial:

1. Cambia `robots.index` y `robots.follow` a `true`.
2. Cambia `robots.ts` para permitir `/`.
3. Actualiza `metadataBase`.
4. Reemplaza cifras demostrativas por datos aprobados.
5. Agrega contacto y formulario definitivo.

## Netlify

El paquete incluye `netlify.toml`.

Instala el plugin si Netlify no lo hace automáticamente:

```bash
npm install -D @netlify/plugin-nextjs
```

Luego publica conectando el repositorio.

## Dominio sugerido

- demo.pish.pe
- business.pish.pe
- os.pish.pe
- pish-business-os.vercel.app

## Revisión final

- Abrir la URL en modo incógnito.
- Probar móvil.
- Verificar imágenes.
- Revisar consola del navegador.
- Comprobar enlaces internos.
- Generar una impresión a PDF.
