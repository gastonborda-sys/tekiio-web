# PROGRESO (actualizar al cerrar cada tarea)
## Fase 0
- [x] 0.1 Scaffold Next.js 16 (App Router, TS estricto, ESLint, Vitest, Playwright) — build OK
- [x] 0.4 `src/styles/tokens.css` único + 5 fuentes woff2 en `public/fonts`
- [~] 0.5 Button, IconButton, Metrica hechos y verificados en `/ds`; faltan Icon, Flag, Container, useReveal
- [x] 0.6 `scripts/assets.mjs`: 116 assets → `public/img|video` con nombres semánticos + `src/data/assets.json` (4,4 MB → 3,5 MB)
- [x] 0.7 `scripts/extract.mjs` → `src/data/*.json` (40 archivos; conteos coinciden con INVENTARIO)
- [x] 0.8 Arnés `tests/visual` + `playwright.config.ts` (corre contra capturas)
- [x] 0.2 CI (`.github/workflows/ci.yml`: lint, typecheck, unit, build, Playwright, Lighthouse) · 0.3 repo + Vercel (Testing/Producción) + Supabase con esquema aplicado en ambos

## Fase 1 (CSS del prototipo portado por `scripts/css.mjs` → `src/styles/prototype.css`, mismas clases)
- [x] Todas las vistas construidas: Home, Soluciones (20 fichas), Industrias (8), Casos (7), Quiénes somos, Contacto, Legales + Header, Footer, Banner de cookies, Buscador, PointerNet
- [x] Tests: 30 visuales (10 vistas × 375/768/1440) + 3 banner + 40 «sin scroll horizontal» (10 rutas × 375/768/1280/1440) — verdes
- [x] D-4 banderas: 242 SVG (flag-icons, MIT) en `public/flags`; sprite PNG descartado
- [x] D-3: casilla de privacidad obligatoria + marketing destildada (copy derivado: «Acepto la Política de privacidad», error «Aceptá la Política de privacidad para continuar.»)
- [ ] Pendiente Fase 1: a11y (axe), reduced-motion, revisión de textos EN/PT (caen a ES), hreflang/metadata (Fase 5)
- Conocido: `<img>` en vez de next/image (el CSS del prototipo lo requiere) → optimizar en Fase 5; `react-hooks/set-state-in-effect` en warning (sincronización con APIs del navegador)

## Fase 2 — Datos (en curso)
- [x] Migración 002 + `supabase/seed.sql` (31 tablas, 115 assets, 20 soluciones, 7 casos, 242 países…) verificados en Postgres 16 local, idempotentes
- [x] Capa `getSiteData()` (Supabase REST + ISR 60 s, fallback local) y refactor de TODAS las vistas para leer de ella; paridad seed↔semilla testeada; 83 tests visuales verdes
- [ ] Gaston: correr 002 + seed.sql en ambos Supabase y cargar variables en Vercel (docs/SUPABASE.md)
- [ ] Verificar en vivo (Testing) tras cargar variables · cron anti-pausa (GitHub Action) · leads (Fase 4) · panel CMS (Fase 3)

## Cierre del front (1-dic)
- [x] SEO: metadata + canonical + hreflang (solo ES) + OG, JSON-LD (Organization, WebSite, BreadcrumbList, Article en casos), sitemap, robots (noindex hasta `NEXT_PUBLIC_ALLOW_INDEXING=true`), `/llms.txt`, favicon, 404, headers de seguridad
- [x] GA4/GTM con Consent Mode v2 (se activa con `NEXT_PUBLIC_GA_ID` o `NEXT_PUBLIC_GTM_ID`); eventos `generate_lead`, `cookie_consent`
- [x] Accesibilidad: axe WCAG 2.2 AA sin violaciones serias/críticas en 10 rutas × 1440/375 (ajuste mínimo de contraste aprobado)
- [x] 94 tests verdes (visual, layout, títulos, a11y)
- Para el go-live (config, no código): Resend, Turnstile, GA4/GTM, dominio + `NEXT_PUBLIC_SITE_URL` + `NEXT_PUBLIC_ALLOW_INDEXING=true`, 301 del sitio anterior, textos EN/PT, validar cifras, BDR por país
