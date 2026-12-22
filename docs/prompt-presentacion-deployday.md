# Prompt para generar la presentación de avance (pegar en una sesión con acceso al sistema de diseño de Deployday)

Armá una **presentación de cierre de avance** del sitio institucional de Tekiio, con el **sistema de diseño de Deployday** y el estilo de nuestras presentaciones habituales (usá como referencia las presentaciones anteriores de Deployday y su design system). Incluí el **logo de Tekiio** (cliente) y el de Deployday (autor).

**Reglas**
- Español, directa, pocas palabras por slide, sin párrafos.
- Solo lo **hecho**: lista con ✔. No incluir pendientes, backlog, comentarios ni pedidos del PO, ni cifras inventadas.
- Una slide de portada, una por bloque (3–5 ítems con ✔ por slide) y una de cierre con el enlace: https://tekiio-web.vercel.app/es
- Si aparecen capturas, usar las de `reference/screens` o del sitio en producción.

**Contenido (todo entregado y verificado en producción)**

1. **Base técnica**
   - ✔ Sitio en Next.js (SSG + ISR) sobre Vercel, con Supabase (base, auth, storage)
   - ✔ Código en GitHub con CI: lint, typecheck, tests y Lighthouse
   - ✔ 94 pruebas automáticas verdes (visual, layout, títulos y accesibilidad)

2. **Páginas y diseño**
   - ✔ Home: hero animado con 4 slides, métricas, logos, industrias, casos y cierre
   - ✔ Servicios (localizaciones y soluciones), Productos, Industrias, Casos de éxito, Quiénes somos, Alianzas, Contacto y Legales
   - ✔ Header con mega-menú, buscador, pie, banner de cookies y página 404
   - ✔ Diseño mobile first, íconos y banderas en SVG, animaciones con respeto a `prefers-reduced-motion`
   - ✔ Logo Tekiio a un color en heros y bandas de llamado a la acción
   - ✔ Directorio de clientes con búsqueda y filtros por industria y empleados

3. **Multi-idioma**
   - ✔ Español, inglés y portugués (BR) con selector de idioma
   - ✔ Contenido e interfaz traducidos y cargados en la base
   - ✔ Rutas por idioma, `hreflang` y sitemap por idioma

4. **Contenido y administración**
   - ✔ Contenido en base de datos, no en el código
   - ✔ Panel admin: acceso, leads y contenidos
   - ✔ ABM de logos de clientes con filtro por país
   - ✔ Formulario de contacto con consentimiento, ruteo por país y protección anti-spam

5. **SEO, analítica y accesibilidad**
   - ✔ Metadata, canonical, Open Graph y JSON-LD en cada ruta
   - ✔ `llms.txt` y `robots` listos
   - ✔ GA4/GTM con consentimiento de cookies (Consent Mode v2)
   - ✔ Accesibilidad WCAG 2.2 AA verificada

6. **Herramienta de feedback (Deployday)**
   - ✔ Comentarios anclados a cada elemento de la página, con estado resuelto
   - ✔ Funciona sobre el carrusel del hero: el comentario queda en el slide correcto
   - ✔ Acceso solo para dominios autorizados de Tekiio y Deployday
