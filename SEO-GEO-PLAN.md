# Plan de SEO y GEO — Nutrición Innovadora

Sitio: https://nutricioninnovadora.com.ar/
Profesional: Lic. Mariela Barruti
Modelo: nutrición online en toda Argentina + eBooks digitales con mini apps.

> Expectativa realista: ningún plan garantiza el primer puesto en “nutrición”. Google y las IA priorizan autoridad, contenido útil, señales externas y tiempo. Este plan busca posicionar fuerte en búsquedas específicas (“nutrición online Argentina”, “ebooks de nutrición”, “alimentación en la perimenopausia”, etc.) y construir autoridad para competir por términos amplios en 6-12 meses.

## 1. Objetivo y posicionamiento

- **Término principal:** nutrición online en Argentina.
- **Secundarios:** nutricionista holística, ebooks de nutrición, alimentación consciente, microbiota intestinal, perimenopausia, ansiedad por la comida, equilibrio metabólico.
- **Propuesta de valor:** más de 20 años de experiencia, enfoque holístico, material práctico y mini apps interactivas.
- **Diferencial:** educación nutricional sin dietas restrictivas, con acompañamiento digital.

## 2. Implementado en el sitio (base técnica)

- Title y meta description optimizados con keywords y propuesta de valor.
- Canonical absoluto a `https://nutricioninnovadora.com.ar/`.
- Open Graph y Twitter Cards completos con imagen absoluta (2752×1536).
- `lang="es-AR"`, robots `index, follow, max-image-preview:large`, geo.region AR.
- JSON-LD (`@graph`): Organization/ProfessionalService, Person, WebSite, WebPage, Service, FAQPage e ItemList de Product con precios ARS.
- `robots.txt` con allow explícito a GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended y Bingbot.
- `sitemap.xml`.
- `llms.txt` con resumen, datos clave, productos, FAQ y enlaces para asistentes de IA.
- Imágenes WebP optimizadas, `fetchPriority` en el hero y `width`/`height` para evitar CLS.
- Favicon, logo e imágenes con alt descriptivo.

## 3. Pendiente técnico (requiere deploy/cuentas)

1. Publicar en el dominio final con HTTPS y redirección 301 de `www` a sin `www` (o viceversa, una sola versión canónica).
2. Dar de alta el sitio en **Google Search Console** y **Bing Webmaster Tools**; enviar el sitemap.
3. Instalar analítica (GA4 o Plausible) y medir conversiones a WhatsApp y tienda.
4. Verificar que `https://nutricioninnovadora.com.ar/robots.txt`, `/sitemap.xml` y `/llms.txt` respondan 200 en producción.
5. Configurar **Google Business Profile** (aunque sea online): categoría “Nutricionista”, área de servicio Argentina, enlace al sitio y a WhatsApp.
6. Revisar Core Web Vitals en PageSpeed Insights tras el deploy.
7. Mantener actualizado `lastmod` del sitemap cuando cambie el contenido.

## 4. Estrategia de contenido (motor principal)

Crear una sección de blog/recursos (rutas nuevas) con artículos que respondan búsquedas reales. Cada artículo debe incluir:

- Título con intención de búsqueda.
- Introducción con respuesta directa en las primeras 2-3 líneas (clave para IA).
- Autoría visible: “Por la Lic. Mariela Barruti, Licenciada en Nutrición”.
- Secciones con H2/H3 en formato pregunta.
- FAQ final (con schema FAQPage).
- Enlaces internos a productos y a otros artículos.
- Imagen con alt descriptivo.

Calendario sugerido (primeros 3 meses, 1-2 por semana):

1. Qué es la nutrición holística y en qué se diferencia de una dieta.
2. Cómo mejorar la microbiota intestinal sin suplementos innecesarios.
3. Alimentación en la perimenopausia: qué cambia y qué comer.
4. Ansiedad por la comida: estrategias prácticas para el hambre emocional.
5. Equilibrio metabólico: señales de que tu metabolismo necesita atención.
6. Nutrición online en Argentina: cómo funcionan las consultas a distancia.
7. Alimentación consciente para principiantes.
8. Hinchazón y digestión pesada: causas frecuentes y qué observar.
9. Cómo leer etiquetas sin obsesionarse.
10. Mitos sobre dietas restrictivas.
11. Qué incluye la Colección Bienestar y para quién es.
12. Cómo sostener hábitos cuando no tenés tiempo.

## 5. GEO (posicionamiento en IA)

- Mantener `llms.txt` actualizado con datos verificables (servicios, precios, zona, contacto).
- Escribir respuestas claras y citables: definiciones cortas, listas y pasos.
- Usar datos consistentes en todo el sitio (nombre, profesión, años de experiencia, contacto).
- Publicar contenido original y con experiencia real (casos, criterios profesionales).
- Incluir FAQ y schema en cada página relevante.
- Buscar menciones en medios, directorios de nutricionistas, notas y podcast (las IA citan fuentes de terceros).
- Cuidar reseñas reales y respuestas públicas en Google/Instagram.
- Evitar contradicciones entre tienda, web e Instagram.

## 6. Off-page y autoridad

- Google Business Profile + reseñas.
- Directorios profesionales de nutrición en Argentina.
- Colaboraciones con nutricionistas, medios locales y cuentas de bienestar.
- Notas de prensa o artículos invitados con enlace al sitio.
- Contenido en Instagram/Reels que derive al sitio (no solo a la tienda).
- Backlinks de calidad por encima de cantidad.

## 7. SEO local (online con foco Argentina)

Aunque la atención sea online, conviene mencionar zonas donde ya hay comunidad (Córdoba, Villa Dolores, Mina Clavero, Traslasierra) en contenido y en Google Business Profile como área de servicio, sin canibalizar la propuesta nacional.

## 8. Medición

- Search Console: impresiones, clics, CTR y consultas.
- Posiciones para el set de keywords.
- Tráfico orgánico y conversiones a WhatsApp/tienda.
- Páginas que generan más consultas.
- Menciones/citas en respuestas de IA (monitoreo manual mensual de prompts).

## 9. Roadmap

**Mes 1**
- Deploy, Search Console, sitemap, analítica, Google Business Profile.
- 4 artículos base + enlaces internos.

**Mes 2**
- 4-6 artículos long-tail.
- Optimización de títulos según Search Console.
- Primeras reseñas y menciones.

**Mes 3**
- 4-6 artículos más.
- Link building inicial.
- Revisión de Core Web Vitals y conversión.

**Meses 4-6**
- Consolidar clústeres (microbiota, perimenopausia, ansiedad, metabolismo).
- Actualizar contenido con datos y casos.
- Buscar menciones en medios y colaboraciones.
