# SPEC — Tekiio Web (Next.js + Supabase + Vercel)

## 1. Alcance
- **Etapa 1 (MVP):** front completo fiel a `reference/Main.dc.html`, contenido servido desde el CMS, formulario de contacto, banner de cookies, páginas legales, SEO técnico base, GA4 con Consent Mode, deploy en Vercel.
- **Etapa 2:** backend completo (leads API, enrutamiento por país/BDR, integración CRM, embudo de conversiones), SEO/GEO avanzado, bitácora de casos de éxito, videos de servicios, actualización de contenido.

## 2. Stack y decisiones
Next.js App Router + TS · Supabase (Postgres, Auth, Storage, RLS) · panel admin propio (spec: prototipo CMS v2, con los cambios de `docs/cms-alcance.md`) · Vercel + Git · 2 entornos (Testing/Producción) · GA4 + GTM + Consent Mode v2. Auth email+contraseña, sin MFA.
Renderizado: páginas de contenido SSG/ISR (revalidación on-demand desde el CMS); formulario y país por route handlers/edge.

## 3. Rutas (por idioma `/es`, `/en`, `/pt`; `/` redirige según idioma/preferencia)
Home · Soluciones (listado + detalle) · Industrias (listado + detalle) · Casos de éxito (listado + detalle) · Nosotros · Contacto · Legal (privacidad, cookies) · Declaración de accesibilidad (placeholder).
Servicios: oculto en el front y fuera del CMS por ahora (flag `SHOW_SERVICES=false`).
Mapear `view` del prototipo: home|contact|sol|ind|cases|case|about|legal.

## 4. Modelo de datos (seed: `reference/data/*.json`)
Tablas sugeridas, cada una con campos i18n (`es`,`en`,`pt`) y `orden`, `activo`:
`nav`, `footer`, `solution_groups`, `solutions` (+detail), `industries` (8 fichas; Home carrusel 11), `cases` (+`case_det`: intro, blocks{h,t,items[icono,texto]}, res, cta), `why`, `about_diff`, `plug_and_play`, `metrics`, `trust`, `offices` (dirección, horarios, mail, mapa), `contact_reasons`, `countries` (nombre, ISO, dial, bandera SVG), `languages`, `social_links`, `legal_docs`, `site_settings`.
Casos de éxito: campo `video_url` opcional por caso (reemplaza el banner `.cx-banner`; vacío = banner actual). Industrias: 8 fichas, el carrusel del Home las usa.
Mapeo archivo→tabla: fiscal, ns, sol_groups, sol_items, sol_detail, ind8, inds, cases, case_det, why, ab_dif, pnp, metrics, trust, offices, reasons, langs, nav, foot, countries, globe.
Íconos: claves (`apps, banca, calidad, clientes, crm, desarrollo, ecom, exp, fiscal, logi, oper, sop, wms`) → componentes SVG; clave inexistente → `apps`.
Roles CMS: admin, editor, viewer (RLS). Historial de cambios y publicar/borrador.

## 5. Brechas front↔CMS
Ver `docs/cms-brechas.md` (9 puntos) — resolver en el esquema.

## 6. Leads / formularios (Etapa 2 completa; en Etapa 1 guardar y notificar)
Formularios: módulo `forms` (varios por sección) → `form_reasons` (ES/EN/PT, orden, activo) → `reason_routes` (casillas y/o BDR por país + copias). Tabla `bdr_by_country`. Campos del lead: nombre, apellido, empresa, email, país (+ISO), teléfono (+dial), interés, mensaje, consentimiento, marketing, idioma, landing.
- Guardar en `leads` + `consent_log` (texto, versión, timestamp, IP hash).
- Enrutamiento: país con BDR asignado → BDR + copia a marketing@tekiio.com y Magdalena (magdalena.chinetti@tekiio.com); sin BDR → marketing/Magdalena. Tabla `bdr_by_country` (datos pendientes del ABM; no inventar).
- Anti-spam: honeypot + rate limit + Turnstile/hCaptcha (a definir).
- País por header de Vercel (server-side); no depender de ipapi.co del prototipo.
- Futuro: teléfono del BDR mostrado según país detectado (no implementar aún).
- Email público de contacto: marketing@tekiio.com. Teléfono oculto por ahora.

## 7. Cookies, analítica, legal
Banner compacto (una línea; centrado en mobile): Aceptar / Rechazar / Configurar; categorías analítica y marketing; persistencia `tk-cookies` {an,mk,t}; reabrir desde footer. GA4/GTM con Consent Mode v2 (default denied). Políticas de privacidad (12 artículos) y cookies (4 + 3 categorías) en `reference/Main.dc.html`; no indicar "borrador" en el sitio.
SEO: metadata por ruta, canonical, hreflang, OG, sitemap, robots, JSON-LD (Organization, WebSite, Article/CaseStudy), llms.txt, 301 desde URLs del sitio anterior (lista pendiente del cliente).

## 8. Fases y criterios de aceptación
0. Repo, CI, Vercel, tokens/DS portados. Aceptación: preview desplegada, Storybook/página de componentes.
1. Front estático fiel al prototipo con `reference/data`. Aceptación: comparación visual por breakpoint (375/768/1280/1440), sin scroll horizontal, animaciones de entrada y reduced-motion.
2. Supabase: esquema, RLS, seed, front leyendo del CMS con ISR.
3. Panel admin (según prototipo CMS v2).
4. Contacto/leads + cookies + GA4.
5. SEO, performance (Lighthouse ≥90 móvil, LCP<2.5s, CLS<0.1), accesibilidad AA, QA, go-live.
6. Etapa 2.

## 9. Pendientes de contenido (no inventar)
Tecno Acción (logo/foto/país, se carga desde el CMS); BetWarrior y Flybondi se mantienen cualitativos (sin cifras); validar métricas/timeline con el cliente; videos de casos por URL (aún no existen); datos de BDR por país (ABM); lista de 301 del sitio anterior.
Redes: Instagram https://www.instagram.com/tekiio.oficial/ · Facebook https://www.facebook.com/grupo.tekiio/ · LinkedIn https://www.linkedin.com/company/tekiio-netsuite-global/ · YouTube https://www.youtube.com/@netsuite-tekiio
