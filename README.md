# Nutrición Innovadora

Sitio oficial de la Lic. Mariela Barruti: nutrición online en toda Argentina y eBooks digitales con mini apps interactivas.

## URLs

- **Sitio:** https://nutricioninnovadora.com.ar
- **Tienda:** https://tienda.nutricioninnovadora.com.ar
- **Panel de eBooks (Sanity Studio):** https://nutricion-innovadora.sanity.studio
- **Instagram:** https://www.instagram.com/marielabarruti.nutricionista
- **WhatsApp:** https://wa.me/5493544507975
- **Email:** contacto@nutricioninnovadora.com.ar

## Tecnologías

| Tecnología           | Para qué se usa                                                                               |
| -------------------- | --------------------------------------------------------------------------------------------- |
| TanStack Start       | Esqueleto del sitio: arma las páginas y las renderiza en el servidor para que carguen rápido. |
| React 19             | Librería con la que están construidas las interfaces.                                         |
| Vite 7               | Herramienta de desarrollo y de build.                                                         |
| Tailwind CSS 4       | Da los estilos visuales (colores, espacios, tipografías).                                     |
| shadcn/ui + Radix UI | Componentes ya hechos y accesibles (botones, menús, acordeones).                              |
| Nitro                | Empaqueta el sitio para publicarlo en producción.                                             |
| TypeScript           | JavaScript con tipos, para detectar errores antes de publicar.                                |
| Sanity CMS           | Gestiona el catálogo de eBooks y sus portadas desde un panel web sin tocar código.            |
| ESLint + Prettier    | Controlan la calidad y el formato del código.                                                 |

## Requisitos

- Node.js 20 o superior
- npm

## Scripts

```bash
npm install       # instala las dependencias
npm run dev       # inicia el servidor de desarrollo
npm run build     # genera la versión de producción
npm run preview   # previsualiza el build de producción
npm run lint      # revisa la calidad del código
npm run format    # formatea el código con Prettier
```

## Variables de entorno

Crear un archivo `.env` en la raíz (y cargarlas en Vercel):

```env
VITE_SANITY_PROJECT_ID=tu_project_id
VITE_SANITY_DATASET=production
```

## Estructura del proyecto

```
public/               Imágenes y archivos estáticos (robots.txt, sitemap.xml)
sanity/               Schemas de Sanity CMS (ebook.ts)
src/
  components/         Componentes reutilizables de la interfaz
  lib/                Cliente de Sanity (sanity.ts) y utilidades
  routes/             Páginas del sitio (__root.tsx e index.tsx)
  router.tsx          Configuración del router
  server.ts           Punto de entrada del servidor
  start.ts            Configuración de inicio de TanStack Start
  styles.css          Estilos globales
sanity.config.ts      Configuración de Sanity Studio
sanity.cli.ts         Configuración de CLI y deploy de Sanity Studio
vite.config.ts        Configuración de Vite y Nitro
```

## SEO y GEO

El sitio incluye:

- Título, descripción, keywords y canonical absoluto.
- Open Graph y Twitter Cards con imagen absoluta.
- `lang="es-AR"`, `robots` y `geo.region` para Argentina.
- Datos estructurados JSON-LD (`@graph`): Organization, ProfessionalService, Person, WebSite, WebPage, Service, FAQPage e ItemList de productos con precios en ARS.
- `public/robots.txt` con permiso explícito a buscadores y asistentes de IA.
- `public/sitemap.xml` con la página principal.
- `llms.txt` generado automáticamente desde Sanity (con caché de 7 días) con resumen, productos, preguntas frecuentes y enlaces para asistentes de IA.
- Imágenes en WebP con `width`/`height` y `alt` descriptivos.

## DNS

Cloudflare se usa únicamente para administrar el DNS del dominio: los registros que conectan `nutricioninnovadora.com.ar` con el hosting.

El subdominio `tienda.nutricioninnovadora.com.ar` se administra por separado; no se modifican sus registros.

## Mantenimiento

- Actualizar `lastmod` en `public/sitemap.xml` cuando cambie el contenido.
- `llms.txt` se genera solo desde Sanity (no editarlo a mano); tiene caché de 7 días.
- Revisar que `robots.txt`, `sitemap.xml` y `llms.txt` respondan correctamente en producción.
- Ejecutar `npm run lint` y `npm run build` antes de publicar cambios.

## Contacto

- **Profesional:** Lic. Mariela Barruti
- **Especialidad:** nutrición holística e integrativa
- **Modalidad:** online, en toda Argentina
