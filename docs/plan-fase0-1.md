# Plan — Fase 0 (Base) y Fase 1 (Front fiel)
Estado: **propuesta, sin código.** Se ejecuta recién con tu aprobación de `INVENTARIO.md`, `ds-gaps.md`, `supabase-schema.sql` y este plan.
Cada entrega cierra con la tabla fila por fila del INVENTARIO (✔/✘ + evidencia). No se avanza de fase con ✘.

## 0. Decisiones (D-n)
Recomendación = lo que aplico si no objetás. **Respondidas por Gaston: D-2, D-3, D-4, D-7** (marcadas ✅).
| ID | Decisión | Recomendación | Afecta |
|---|---|---|---|
| D-1 | Cómo se «publica en Producción» si hay 2 proyectos Supabase | Publicar en Testing = escribir en la base de Testing; «Promover a Producción» = job (route handler + service role) que copia las **versiones publicadas** de Testing a Producción y revalida ISR. Sin sincronizar leads/usuarios. | Fase 2–3 |
| D-2 ✅ | Pausa del hero | **Decidido: el carrusel NO se pausa nunca** (sin botón, sin hover/foco, ni con `prefers-reduced-motion`). Las demás animaciones sí respetan reduced-motion. ⚠ Riesgo aceptado: contradice WCAG 2.2.2 (AA) y la regla de CLAUDE.md sobre reduced-motion; el prototipo sí se detenía con reduced-motion. No se construye `.pp`. | Fase 1 |
| D-3 ✅ | Consentimiento en el formulario | **Decidido:** 2 casillas: «Acepto la Política de privacidad» (obligatoria, para responder) + marketing **destildada**; ambas registradas en `consent_log` | Fase 1, 4 |
| D-4 ✅ | Banderas (242) en SVG | **Decidido:** set SVG con licencia abierta (a verificar: p. ej. *circle-flags*/*flag-icons*, MIT) servido desde Storage/estático; las 12 `FV` del prototipo se conservan | Fase 0–1 |
| D-5 | Videos del hero (3 mp4 ≈ 1 MB) vs «videos solo por URL» | mp4 locales con póster y carga diferida (como el prototipo); URL YouTube/Vimeo solo para casos | Fase 1 |
| D-6 | Reemplazar CSS propio por componentes DS equivalentes (Input, Select, Checkbox, Switch, Tabs, Card…) | Conservar el CSS derivado del front (fidelidad con capturas); migrar a DS solo si el test visual pasa | Fase 1 |
| D-7 ✅ | Destinos pendientes | **Decidido (mapa propuesto):** «Conocé Tekiio»→`/quienes-somos`; «Explorá las localizaciones»→`/soluciones` (pestaña fiscales); «Explorá nuestras soluciones»→`/soluciones` (pestaña especializadas); «Ver caso» del Home→ficha del caso; «Capacitaciones» y «Blog» ocultos hasta tener destino | Fase 1 |
| D-8 | Dirección/horarios/mapa en Contacto | No mostrar (como capturas); dejar campos en `offices` | Fase 1–3 |
| D-9 | Industria de los casos | Etiqueta libre editable + FK opcional | Fase 2 |
| D-10 | Acceso al CMS | Sin restricción de dominio en el esquema; invitación por Admin | Fase 3 |

## 1. Supuestos que aplico salvo objeción
- **Rutas:** `/{es|en|pt}` + `/soluciones`, `/soluciones/[slug]` (**misma maqueta** con la ficha preseleccionada: replica la captura), `/industrias`, `/industrias/[slug]`, `/casos-de-exito`, `/casos-de-exito/[slug]`, `/quienes-somos`, `/contacto`, `/legales` (anclas `#privacidad|cookies|accesibilidad`). Patrón del CMS v2 y del ayuda-memoria (`/soluciones/localizaciones-fiscales/chile`).
- **Slugs de las 8 industrias** (propuestos; el CMS v2 solo da logistica/retail/hospitalidad): `logistica`, `manufactura`, `retail`, `alimentos-y-bebidas`, `servicios-financieros`, `tecnologia`, `hospitalidad`, `salud`. Casos: id del prototipo (`telcomnfe`, `xtract`, `tecnoaccion`, `betwarrior`, `flybondi`, `fch`→`fundacion-chile`, `payjoy`).
- **Stack de pruebas:** Vitest (unit), Playwright (visual + a11y con axe), Lighthouse CI. Gestor `pnpm`. Tailwind **no**: CSS Modules + variables (los valores salen del CSS del prototipo; más fácil de citar por línea).
- **404/500:** el prototipo no las define → página mínima con componentes DS y sin copy nuevo hasta que lo apruebes.
- **Datos en Fase 1:** capa `lib/content` tipada que lee `reference/data/*.json` (+ los JSON nuevos extraídos); en Fase 2 cambia solo el adaptador.

## 2. Fase 0 — Base
| # | Tarea | Evidencia de salida |
|---|---|---|
| 0.1 | Repo GitHub, Next.js App Router + TS estricto, ESLint/Prettier, commits convencionales, estructura `app/[lang]`, `components/`, `lib/content`, `styles/` | repo + README |
| 0.2 | CI (GitHub Actions): lint, typecheck, unit, Playwright, Lighthouse CI en PR | PR verde |
| 0.3 | Vercel: proyecto, rama `testing` (preview/Testing) y `main` (Producción), variables; **Supabase Testing y Producción solo creados** (sin esquema aún) | preview desplegada |
| 0.4 | `tokens.css` único (unión de `reference/ds/tokens.css` + `design-system/tokens.css` + `bundle.css`); 5 fuentes woff2 con `next/font/local` y `font-display:swap`; reset y foco visible | página `/__ds/tokens` |
| 0.5 | Componentes DS en React/TS: `Button` (4 variantes × 3 tamaños + estados), `IconButton`, `Metrica`; utilidades `Icon` (clave→SVG, fallback `apps`), `Flag`, `Container`, `useReveal` (IO + reduced-motion), `VisuallyHidden` | página `/__ds` (no Storybook: más liviano) |
| 0.6 | Pipeline de assets: `/_blob/<id>` → nombres semánticos (`assets-manifest.json`), SVGO, sharp (AVIF/WebP + `srcset`); logo desde `design-system/assets` | manifest + informe de peso |
| 0.7 | Script que **extrae a JSON** lo que falta en `reference/data` (SLIDES, VIDEOS, INTEGR, CASOS, STEPS, SX, T, SIZES, IND_KW, SYN, IC, FV, GLAND, legales, cookies, cierres, copy de Quiénes somos) con verificación de conteos | JSON nuevos + diff vacío contra el prototipo |
| 0.8 | Arnés de `tests/visual`: 375/768/1440 (+1280 sin baseline), `prefers-reduced-motion`, `tk-cookies` cerrado, país fijo, idioma ES, máscara del logo; rutas con `flybondi` y `logistica` | `playwright test` corre (rojo esperado) |
| 0.9 | Auditoría de licencias: Clear Sans (Apache 2.0), Poppins, set de banderas (D-4) | nota en `docs/` |

**Puerta Fase 0:** preview desplegada + `/__ds` + CI verde + INVENTARIO aprobado.
**Necesito de vos:** nombre del repo/organización GitHub, acceso a Vercel y a crear 2 proyectos Supabase, y las decisiones pendientes D-1, D-5, D-6, D-8, D-9, D-10 (todas con recomendación).

## 3. Fase 1 — Front fiel (con `reference/data`)
Orden por dependencia; un PR pequeño por ítem; cada componente con `// ref: Main.dc.html:L#### · captura`.
| PR | Alcance (filas INVENTARIO) | Notas |
|---|---|---|
| 1.1 | Shell: layout, i18n por ruta, `Header` G1, `Footer` G3, `PageHero` G5, `CtaBand` G6 | menú móvil, subrayado activo, scroll 80 % |
| 1.2 | Home 1: `HeroCarousel` H1 (+ `IntegrationGraph` H2), autoplay ininterrumpible (D-2), swipe | videos con póster y `preload=metadata` |
| 1.3 | Home 2: `MetricsPanels` H3, `TrustMarquee` H4, `IndustriesCarousel` H5, `FeaturedCases` H6, cierre H7 | contador 1 vez; autoplay 4 s |
| 1.4 | Soluciones S1–S8 (catálogo, preview, ficha, pasos, P&P) | 20 fichas desde `sol_detail.json` |
| 1.5 | Industrias I1–I8 | 8 fichas |
| 1.6 | Casos K1–K11 (filtros, ficha, `VideoEmbed`, más casos) | 7 fichas; estado «en preparación» |
| 1.7 | Quiénes somos A1–A7 | |
| 1.8 | Contacto C1–C4: formulario completo (validación, comboboxes con banderas SVG, estados) **sin backend** + `PresenceGlobe` | submit simulado como el prototipo |
| 1.9 | Legales L1–L5 + `CookieBanner` G4 (UI + `tk-cookies`; Consent Mode se conecta en Fase 4/5) | |
| 1.10 | Buscador G2 (índice estático generado desde los datos) + `PointerNet` G7 | |
| 1.11 | Cierre: test visual completo, a11y (axe), sin scroll horizontal en 375/768/1280/1440, reduced-motion, SVG-only para íconos/banderas/logos, tabla ✔/✘ | |

**Puerta Fase 1 (CHECKLIST):** cada fila del INVENTARIO construida · `npx playwright test tests/visual` verde en 375/768/1440 · sin scroll horizontal · entrada animada + `prefers-reduced-motion` (excepto el autoplay del hero, D-2) · SVG para íconos/banderas/logos · selector ES/EN/PT (EN/PT caen a ES hasta Fase 2) · sin textos «a confirmar» · huecos del DS registrados en `ds-gaps.md`.
**Umbral visual:** a definir con la primera corrida (las capturas traen logo roto, país=EE.UU. y fuentes del runner; se enmascaran/fijan).

## 4. Riesgos
1. **Banderas SVG (242)** y **mapeo de íconos**: sin esos insumos, fidelidad parcial (D-4, C-17).
2. **Capturas incompletas** (C-28): estados sin baseline → se prueban por comportamiento.
3. **Prototipo `.dc`** usa render propio: el orden de pintado de animaciones puede diferir de React; se valida con capturas.
4. **Cifras sin validar** (C-14) viajan en el seed; no se publican sin tu OK.
5. **Hobby de Vercel** (C-39): riesgo contractual, ya asumido por el cliente.
