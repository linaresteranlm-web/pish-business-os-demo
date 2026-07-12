# Publicación urgente en Vercel

## Opción recomendada: Vercel CLI

```bash
npm install
npm run release:check
npx vercel
```

Respuestas sugeridas:

- Set up and deploy: `Y`
- Scope: tu cuenta
- Link to existing project: `N`
- Project name: `pish-business-os-demo`
- Directory: `./`
- Override settings: `N`

Para publicar en producción:

```bash
npx vercel --prod
```

## Variable de entorno

En Vercel agrega:

```env
NEXT_PUBLIC_SITE_URL=https://TU-DOMINIO.vercel.app
NEXT_PUBLIC_ENVIRONMENT=presentation
```

Luego vuelve a desplegar:

```bash
npx vercel --prod
```

## Revisión final

- `/`
- `/demo`
- Command Center
- PISH AI
- Dashboard
- CRM Mascotas
- Ventas
- Shopify
- WhatsApp
- Inventario
- Producción
- Reportes BI
