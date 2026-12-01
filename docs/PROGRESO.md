# PROGRESO (actualizar al cerrar cada tarea)
## Fase 0
- [x] 0.1 Scaffold Next.js 16 (App Router, TS estricto, ESLint, Vitest, Playwright) — build OK
- [x] 0.4 `src/styles/tokens.css` único + 5 fuentes woff2 en `public/fonts`
- [~] 0.5 Button, IconButton, Metrica hechos y verificados en `/ds`; faltan Icon, Flag, Container, useReveal
- [x] 0.6 `scripts/assets.mjs`: 116 assets → `public/img|video` con nombres semánticos + `src/data/assets.json` (4,4 MB → 3,5 MB)
- [x] 0.7 `scripts/extract.mjs` → `src/data/*.json` (40 archivos; conteos coinciden con INVENTARIO)
- [x] 0.8 Arnés `tests/visual` + `playwright.config.ts` (corre contra capturas)
- [ ] 0.2/0.3 CI + Vercel + Supabase (requieren cuentas de Gaston)

## Fase 1 (CSS del prototipo portado por `scripts/css.mjs` → `src/styles/prototype.css`, mismas clases)
- [x] G1 Header · G3 Footer · G4 Banner de cookies · G5 PageHero · G6 CtaBand · Reveal · SiteShell
- [x] L1–L5 Legales (`/[lang]/legales`) — visual 375/768/1440 verde (diff ≈0,1 %)
- [x] Home H1–H7 — visual 375/768/1440 verde
- [x] Industrias I1–I8 · Casos K1–K11 · Quiénes somos A1–A7 — visual 375/768/1440 verde
- [ ] Soluciones S1–S8 · Contacto C1–C4 · Buscador G2 · PointerNet G7
- Pendiente D-4: banderas SVG (el sprite PNG sigue en el CSS hasta construir Contacto)
