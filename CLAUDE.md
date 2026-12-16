# CLAUDE.md — Tekiio Web

Sitio institucional de Tekiio (partner Oracle NetSuite, LATAM + España + EE.UU.). Cliente final: Tekiio. Desarrolla: Deployday.

## REGLA MAESTRA
Leer primero `docs/DECISIONES.md`. El front aprobado manda; el CMS/BD se adaptan a él. Gaston no lee documentación: reportar en pocas líneas y entregar archivos como clickeables.

## PROTOCOLO (obligatorio)
1. **Leer antes de actuar**, en orden: SPEC.md → docs/cms-alcance.md → docs/cms-brechas.md → docs/INVENTARIO.md → docs/CHECKLIST.md. Ver las 33 capturas de `reference/screens/`, `reference/ds/tokens.css`, `reference/Main.dc.html` y explorar `docs/cms-prototype/`.
2. **Modo plan primero.** Antes de código: INVENTARIO completo, `docs/ds-gaps.md` clasificado y esquema SQL. Esperar aprobación de Gaston.
3. **Cruzar siempre** front (prototipo + capturas) ↔ CMS v2 ↔ datos semilla. Si hay contradicción u omisión, listarla; no resolver en silencio.
4. **Cada componente cita su fuente** (`// ref: Main.dc.html:L####` y captura). Sin fuente, no se construye.
5. **Design system:** usar `design-system/` (copia completa del DS: leer su LEEME.md y README.md) y `reference/ds/` (bundle usado por el prototipo). Si falta algo, derivarlo del front y registrarlo en `docs/ds-gaps.md`. Nunca inventar estilos.
6. **Verificar:** `tests/visual` contra `reference/screens` y checklist por fase con evidencia. No avanzar de fase con ✘.
7. **Dudas:** preguntar a Gaston con opciones (multiple choice), concisas. No inventar datos.

## Enlace fijo de trabajo
Producción: https://tekiio-web.vercel.app/es (rama `main`). Al reportar, dar siempre el link directo a la página tratada.

## Stack decidido
- **Front:** Next.js (App Router, React, TypeScript) con SSG + ISR; SSR/route handlers solo donde hace falta.
- **Backend/CMS:** Supabase (Postgres + Auth + Storage + RLS) con **panel admin propio** basado en el prototipo "Tekiio CMS Prototipo v2" (ver docs/cms-prototype.md).
- **Hosting:** Vercel + Git. Dos entornos gratis: **Testing** (validar/presentar; rama `testing`, Supabase propio) y **Producción** (rama `main`, Supabase propio). Cron diario para que Supabase free no pause Testing. País del visitante por header `x-vercel-ip-country`.
- **Auth CMS:** email + contraseña, sin MFA (se agrega en el futuro). Roles Admin/Editor + personalizados con matriz.
- **Alcance:** esquema de datos completo desde el inicio; pantallas del CMS por etapas (ver docs/cms-alcance.md).
- **Repo:** GitHub. CI: lint + typecheck + tests + Lighthouse CI en PR.

## Fuente de verdad del diseño (NO es código de producción)
`reference/Main.dc.html` es un prototipo del lienzo de diseño (runtime `.dc`, plantilla `<sc-for>/<sc-if>`, clase `DCLogic`). **No se despliega.** Se usa como especificación visual y de comportamiento: layouts, copy, estados, animaciones, interacciones.
- Tokens, tipografías y CSS de componentes: `reference/ds/bundle.css` (+ `:root` dentro de `Main.dc.html`). Convertir a CSS variables / CSS Modules o Tailwind con los mismos valores.
- Componentes del sistema (Button, IconButton, Métrica…): `reference/ds/bundle.js` como referencia; reimplementar en React/TS.
- Assets referenciados como `/_blob/<id>`: están en `reference/assets/<id>.<ext>`. Renombrar con nombres semánticos y optimizar (AVIF/WebP, SVGO).
- Datos/contenido: `reference/data/*.json` (extraídos del prototipo; son el seed del CMS).
- Vista navegable offline: `reference/prototype-standalone-v65.html` (v65, igual que el `.dc.html`; el logo del header se ve roto solo en el standalone).
- Capturas: `reference/screens/{375,768,1440}-<vista>.webp`. Tokens: `reference/ds/tokens.css`.
- CMS v2 navegable: `docs/cms-prototype/` (login de demo del prototipo; el MFA se elimina).

## Reglas de diseño (innegociables)
- Solo el sistema visual de Tekiio: cyan `#27b7c7`, navy, cream; Clear Sans (cuerpo/display según tokens) y Poppins donde el sistema lo indica.
- Mobile first. Ancho completo, layouts fluidos; sin columnas angostas ni cortes de texto raros.
- Íconos, banderas y logos en **SVG** (nunca raster). Banderas circulares vectoriales.
- Animaciones de entrada (transform/opacity), botones con flecha y efecto "on top", hero con zoom lento (todas las páginas menos Home), subrayado en la sección activa del menú.
- Respetar `prefers-reduced-motion`. Accesibilidad objetivo WCAG 2.2 AA.
- Idiomas ES/EN/PT con selector (contenido ES hoy; EN/PT por CMS). Usar `hreflang` y rutas por idioma.
- Sin datos inventados. Cifras y resultados solo los declarados en el contenido fuente.

## Convenciones
- TypeScript estricto, ESLint + Prettier, commits convencionales, PRs pequeños.
- Contenido en BD, no hardcodeado; el front lee del CMS (con fallback a `reference/data` en dev).
- Secretos fuera del repo (`.env.local`, variables de Vercel).
- Cada ruta con metadata, Open Graph, canonical y JSON-LD.

## Cómo trabajar
1. Leer `SPEC.md` (alcance, rutas, modelo de datos, fases, criterios de aceptación).
2. Trabajar por fases (SPEC §8). No avanzar de fase sin cumplir los criterios.
3. Ante dudas de diseño, abrir `reference/Main.dc.html` y respetar lo que muestra; ante dudas de negocio, preguntar.
