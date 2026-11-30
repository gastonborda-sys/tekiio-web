# Puertas de aceptación por fase
Claude Code no avanza de fase sin marcar todo y mostrar evidencia (capturas / salida de tests).
**Fase 0 — Base:** repo, CI, 2 entornos, tokens (`reference/ds/tokens.css`) portados, componentes DS (Button, IconButton, Métrica) en React. ☐ INVENTARIO completado y aprobado por Gaston.
**Fase 1 — Front fiel:** cada fila del INVENTARIO construida; `npx playwright test tests/visual` verde en 375/768/1440; sin scroll horizontal; entrada animada y `prefers-reduced-motion`; SVG para íconos/banderas/logos; ES/EN/PT con selector; sin textos "a confirmar"; huecos del DS en `docs/ds-gaps.md`.
**Fase 2 — Datos:** esquema completo (SPEC §4, `docs/cms-alcance.md`), RLS, seed desde `reference/data`, front leyendo de Supabase con ISR; Testing y Producción operativos; cron anti-pausa.
**Fase 3 — CMS Etapa 1:** login email+contraseña (sin MFA), contenidos y editor por tipo de sección, multimedia, SEO, leads, publicar Testing/Producción, roles. Cada pantalla contrastada con `docs/cms-prototype/`.
**Fase 4 — Formularios:** contacto con motivos, ruteo (casillas / BDR por país) y copias, consentimiento registrado, país por IP, anti-spam, email de confirmación.
**Fase 5 — Calidad:** SEO (metadata, hreflang, sitemap, JSON-LD, 301), GA4 + Consent Mode v2, Lighthouse móvil ≥ 90, WCAG 2.2 AA, QA cruzada contra INVENTARIO.
**Cierre de cada fase:** Claude Code lista fila por fila del INVENTARIO con ✔/✘ y evidencia. Lo que no esté ✔ se informa, no se omite.
