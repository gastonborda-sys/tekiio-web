# Huecos del Design System — clasificado
Regla: si algo falta en el DS (`design-system/`, `reference/ds/`), se **deriva del front** (`reference/Main.dc.html` + capturas) y se registra acá. Nunca se inventa.
Generado de las **372 clases** definidas en el `<style>` del prototipo (L13–L1063). Número = línea de la primera definición en `Main.dc.html`.

## 1. Resumen de la clasificación
| Clase | Qué significa | Cantidad |
|---|---|---|
| **DS-cubierto** | El front usa el componente del DS tal cual (`Button`, `IconButton`, `Metrica`) | 3 componentes (sus clases viven en `reference/ds/bundle.css`, no en el CSS del prototipo) |
| **DS-equivalente** | El DS tiene componente, pero el front lo reimplementa con CSS propio → **decidir en Fase 0 si se migra al DS o se conserva la versión derivada** (la regla es fidelidad con las capturas) | familias marcadas ⚠ abajo |
| **Derivado del front** | No existe en el DS: se construye desde el prototipo y queda registrado acá | resto |
| **Huérfano** | CSS definido pero **no usado** en template ni en JS → **no se construye** | 37 clases |

`reference/ds/bundle.css` (447 KB) contiene **solo** `@font-face` embebidos, tokens de movimiento y atajos tipográficos; los componentes del DS se estilan *inline* desde `bundle.js`. Por eso ninguna de las 372 clases del prototipo existe en el DS: no hay choques de nombre.

## 2. Hallazgos sobre el DS (a decidir)
1. **Dos copias de tokens:** `reference/ds/tokens.css` (1,8 KB: trae `--duration-*`, `--ease-*`, `--text-*`; sin `@font-face`, que viven en `bundle.css`) y `design-system/tokens.css` (10 KB: trae `@font-face` y más colores; **sin** `--duration-*`/`--ease-*`). El prototipo declara su propio `:root` (L13–L28) con el comentario «tokens.css del sistema quedó desactualizado: Space Grotesk». → En Fase 0 se genera un `tokens.css` único = unión de ambos y se verifica contra `design-system/tokens.json`.
2. **Variante `accent` de Button** (usada en cierres) existe en el DS (`primary|accent|secondary|ghost`) ✔. `size` `sm|md|lg` ✔ (el front usa `md`/`lg` según viewport ≥1024).
3. **Componentes DS no usados por el front:** `Card`, `Paneles`, `Tabs`, `Tag`, `Badge`, `Input`, `Select`, `Checkbox`, `Radio`, `Switch`, `Dialog`, `Toast`, `Tooltip`. Candidatos a reemplazar CSS propio, **sujetos a comparación visual** (ver ⚠).
4. **Fotos del DS**: el README cita `Fotos/metrica-*.jpg` y `Banco/Fondos/Industrias`, que **no están en el paquete** (excluidos por peso). El front usa copias en `reference/assets/<id>`; ver mapeo en INVENTARIO §5.
5. **Íconos:** el DS trae 47 íconos v2 (`design-system/assets/Iconos`); el front usa 13 claves `IC` cuyos SVG **no coinciden byte a byte** con ninguno de los 47 (md5) y el código los declara «asignados provisoriamente… los definitivos se encargan en el MD 02» (L1785). → Pedir a Gaston el mapeo clave→ícono DS definitivo.
6. **Banderas:** el selector de país/teléfono usa un **sprite PNG** (`/_blob/354db8…png`, 640×480) → contradice «banderas en SVG». Solo 12 países tienen SVG circular (`FV`). Ver decisión D4.
7. **Pie:** `.ftr` usa `#627170` (= `--color-teal-light` del DS); el README del DS dice que el pie va navy (regla 90/10). Se respeta la captura.
8. **Footer/Header logo:** se ve roto en capturas (limitación del standalone). Usar `design-system/assets/logo-*.svg` (`reference/ds/logo-*.svg` son equivalentes).
9. **Breakpoints del prototipo:** 600 / 768 / 1024 / 1280 (no hay 1440 como corte: es el `max-width` del contenedor).

## 3. Clases por familia

### Utilidades, estados y animación de entrada
- **Componente React propuesto:** `useReveal` + utilidades CSS
- **Relación con el DS:** No hay en el DS (solo tokens de movimiento)
- **Estado:** Derivado del front

| Clase | Línea | Usada |
|---|---|---|
| `.sr-only` | L34 | ✔ |
| `.scrolled` | L40 | ✔ |
| `.on` | L56 | ✔ |
| `.t` | L56 | ✔ |
| `.dash` | L60 | ✔ |
| `.open` | L64 | ✔ |
| `.t2` | L95 | ✔ |
| `.pre` | L122 | ✔ |
| `.mx` | L136 | ✔ |
| `.rv-on` | L202 | ✔ |
| `.rv-in` | L203 | ✔ |
| `.sel` | L275 | ✔ |
| `.m` | L279 | ✔ |
| `.c2` | L316 | ✔ |
| `.sub` | L317 | ✔ |
| `.rv` | L336 | ✔ |
| `.eb` | L343 | ✔ |
| `.city` | L415 | ✔ |
| `.is-ind` | L476 | ✔ |
| `.is-cases` | L476 | ✔ |
| `.is-about` | L476 | ✔ |
| `.is-legal` | L479 | ✔ |
| `.tag` | L497 | ✔ |
| `.d` | L513 | ✔ |
| `.bg` | L529 | ✔ |
| `.ph-n` | L543 | ✔ |
| `.veil` | L552 | ✔ |
| `.wrap` | L553 | ✔ |
| `.dk` | L554 | ✔ |
| `.pg` | L555 | ✔ |
| `.in` | L556 | ✔ |
| `.n` | L563 | ✔ |
| `.ic` | L564 | ✔ |
| `.st` | L571 | ✔ |
| `.num` | L572 | ✔ |
| `.lg` | L584 | ✔ |
| `.is-case` | L638 | ✔ |
| `.alt` | L667 | ✔ |
| `.bk` | L702 | ✔ |
| `.big` | L723 | ✔ |
| `.body` | L730 | ✔ |
| `.fl44` | L763 | ✔ |
| `.is-contact` | L772 | ✔ |
| `.home-only` | L773 | ✔ |
| `.full` | L794 | ✔ |
| `.err` | L801 | ✔ |
| `.fl` | L805 | ✔ |
| `.has-fl` | L808 | ✔ |
| `.nm` | L812 | ✔ |
| `.chev` | L813 | ✔ |
| `.bx` | L833 | ✔ |
| `.tick` | L838 | ✔ |
| `.drag` | L896 | ✔ |
| `.is-sol` | L918 | ✔ |
| `.soon` | L940 | ✔ |
| `.g` | L951 | ✔ |
| `.nn` | L1028 | ✔ |

### Botones (envoltorios del DS) ⚠
- **Componente React propuesto:** `<Button>` / `<IconButton>` del DS
- **Relación con el DS:** **DS existe** (Button, IconButton). Aquí solo hay envoltorios/overrides con `!important` que el DS no trae
- **Estado:** DS-equivalente (decidir)

| Clase | Línea | Usada |
|---|---|---|
| `.hdr-cta` | L48 | ✔ |
| `.ds-btn` | L51 | ✔ |
| `.btns` | L54 | ✔ |
| `.menu-cta` | L69 | ✔ |
| `.controls-wrap` | L101 | ✔ |
| `.controls` | L105 | ✔ |
| `.dots` | L106 | ✔ |
| `.dot` | L107 | ✔ |
| `.ind-arrows` | L194 | ✔ |
| `.ind-ctl` | L321 | ✔ |
| `.ck-acts` | L506 | ✔ |
| `.rel-ar` | L593 | ✔ |
| `.mc-ar` | L676 | ✔ |
| `.sl-cta-row` | L924 | ✔ |
| `.sl-btns` | L955 | ✔ |

### Header, menú móvil, selector de idioma
- **Componente React propuesto:** `Header`, `MobileMenu`, `LangSelect`
- **Relación con el DS:** No hay en el DS
- **Estado:** Derivado del front

| Clase | Línea | Usada |
|---|---|---|
| `.hdr` | L38 | ✔ |
| `.hdr-in` | L44 | ✔ |
| `.logo` | L45 | ✔ |
| `.nav` | L47 | ✔ |
| `.menu-host` | L49 | ✔ |
| `.menu` | L63 | ✔ |
| `.scrim` | L65 | ✔ |
| `.m-link` | L67 | ✔ |
| `.n-link` | L70 | ✔ |
| `.hdr-search` | L253 | ✔ |
| `.lang` | L460 | ✔ |
| `.lang-b` | L461 | ✔ |
| `.lang-l` | L465 | ✔ |
| `.lang-o` | L467 | ✔ |

### Buscador (diálogo)
- **Componente React propuesto:** `SearchDialog`
- **Relación con el DS:** DS tiene `Dialog` (genérico); el buscador es compuesto → derivado
- **Estado:** Derivado del front

| Clase | Línea | Usada |
|---|---|---|
| `.srch` | L254 | ✔ |
| `.srch-panel` | L256 | ✔ |
| `.srch-bar` | L258 | ✔ |
| `.srch-in` | L260 | ✔ |
| `.srch-x` | L263 | ✔ |
| `.srch-chips` | L265 | ✔ |
| `.chip` | L267 | ✔ |
| `.srch-body` | L271 | ✔ |
| `.srch-h` | L272 | ✔ |
| `.srch-list` | L273 | ✔ |
| `.srch-r` | L274 | ✔ |
| `.srch-sec` | L276 | ✔ |
| `.srch-t` | L277 | ✔ |
| `.srch-d` | L278 | ✔ |
| `.srch-empty` | L280 | ✔ |
| `.srch-hint` | L281 | ✔ |

### Hero Home + grafo de integraciones
- **Componente React propuesto:** `HeroCarousel`, `IntegrationGraph`
- **Relación con el DS:** No hay en el DS
- **Estado:** Derivado del front

| Clase | Línea | Usada |
|---|---|---|
| `.slide` | L56 | ✔ |
| `.eyebrow` | L56 | ✔ |
| `.lead` | L56 | ✔ |
| `.hero` | L79 | ✔ |
| `.stage` | L80 | ✔ |
| `.media` | L83 | ✔ |
| `.orbits` | L86 | ✔ |
| `.copy` | L87 | ✔ |
| `.copy-in` | L89 | ✔ |
| `.s3` | L210 | ✔ |
| `.graph` | L212 | ✔ |
| `.glabel` | L215 | ✔ |
| `.g-t` | L217 | ✔ |
| `.g-p` | L218 | ✔ |
| `.g-spin1` | L219 | ✔ |
| `.g-spin2` | L219 | ✔ |
| `.g-ring1` | L222 | ✔ |
| `.g-hub` | L223 | ✔ |
| `.g-halo` | L224 | ✔ |
| `.g-ico` | L225 | ✔ |
| `.g-node` | L226 | ✔ |
| `.g-lab` | L228 | ✔ |

### Métricas (barra de paneles) ⚠
- **Componente React propuesto:** `MetricsPanels` (usa `Metrica`)
- **Relación con el DS:** **DS existe** `Metrica` y `Paneles` (Regla 13). El front reimplementa Paneles con CSS propio por el contador animado y el hover
- **Estado:** DS-equivalente (decidir)

| Clase | Línea | Usada |
|---|---|---|
| `.metrics` | L118 | ✔ |
| `.bar-in` | L119 | ✔ |
| `.bar` | L120 | ✔ |
| `.cell` | L121 | ✔ |
| `.c-img` | L127 | ✔ |
| `.c-veil` | L129 | ✔ |
| `.c-body` | L131 | ✔ |
| `.m-stack` | L132 | ✔ |
| `.m-sizer` | L133 | ✔ |
| `.m-live` | L134 | ✔ |

### Confían en nosotros (marquee)
- **Componente React propuesto:** `TrustMarquee`
- **Relación con el DS:** No hay en el DS
- **Estado:** Derivado del front

| Clase | Línea | Usada |
|---|---|---|
| `.trust` | L693 | ✔ |
| `.trust-h` | L694 | ✔ |
| `.trust-vp` | L696 | ✔ |
| `.trust-tr` | L697 | ✔ |
| `.trust-l` | L699 | ✔ |

### Industrias: carrusel Home, listado y ficha ⚠
- **Componente React propuesto:** `IndustriesCarousel`, `IndustryCard`, `ChallengeCards`, `ProposalList`, `RelatedSolutions`
- **Relación con el DS:** `Card` del DS (Regla 14) es equivalente a `.caso`/`.idt-c`; el front usa CSS propio
- **Estado:** DS-equivalente (decidir)

| Clase | Línea | Usada |
|---|---|---|
| `.ind-head` | L144 | ✔ |
| `.ind-vp` | L145 | ✔ |
| `.ind` | L146 | ✔ |
| `.ind-in` | L312 | ✔ |
| `.ind-list` | L319 | ✔ |
| `.ind-c` | L323 | ✔ |
| `.ind-img` | L327 | ✔ |
| `.ind-veil` | L329 | ✔ |
| `.ind-body` | L330 | ✔ |
| `.ind-disc` | L331 | ✔ |
| `.ind-t` | L333 | ✔ |
| `.ind-raya` | L334 | ✔ |
| `.ivw` | L475 | ✔ |
| `.hx` | L525 | ✔ |
| `.idt-hero` | L529 | ✔ |
| `.vx` | L534 | ✔ |
| `.vg` | L538 | ✔ |
| `.vdisc` | L541 | ✔ |
| `.vtags` | L545 | ✔ |
| `.vtag` | L546 | ✔ |
| `.vback` | L547 | ✔ |
| `.idt` | L549 | ✔ |
| `.idt-s` | L559 | ✔ |
| `.idt-g` | L560 | ✔ |
| `.idt-p` | L560 | ✔ |
| `.idt-c` | L562 | ✔ |
| `.idt-band` | L568 | ✔ |
| `.rel` | L590 | ✔ |
| `.rel-hd` | L591 | ✔ |
| `.rel-vp` | L594 | ✔ |
| `.rel-c` | L596 | ✔ |
| `.vdisc2` | L598 | ✔ |
| `.vfin` | L602 | ✔ |
| `.vfin-in` | L603 | ✔ |
| `.vempty` | L614 | ✔ |

### Casos: tarjetas, filtros, ficha, “más casos” ⚠
- **Componente React propuesto:** `CaseCard`, `CaseFilters`, `CaseHero`, `CaseKpis`, `CaseBlocks`, `MoreCases`
- **Relación con el DS:** `Card`, `Select`, `Input`, `Badge` existen en el DS; el front usa CSS propio
- **Estado:** DS-equivalente (decidir)

| Clase | Línea | Usada |
|---|---|---|
| `.caso-ph` | L285 | ✔ |
| `.caso` | L286 | ✔ |
| `.caso-logo` | L287 | ✔ |
| `.casos` | L340 | ✔ |
| `.casos-in` | L341 | ✔ |
| `.casos-head` | L342 | ✔ |
| `.casos-list` | L349 | ✔ |
| `.caso-b` | L357 | ✔ |
| `.caso-n` | L358 | ✔ |
| `.caso-d` | L360 | ✔ |
| `.caso-l` | L361 | ✔ |
| `.csw` | L475 | ✔ |
| `.csf` | L607 | ✔ |
| `.csf-q` | L611 | ✔ |
| `.csf-r` | L612 | ✔ |
| `.csf-x` | L613 | ✔ |
| `.cdw` | L637 | ✔ |
| `.cx-back` | L639 | ✔ |
| `.cx-hero` | L641 | ✔ |
| `.cx-kpi` | L643 | ✔ |
| `.cx-ic` | L645 | ✔ |
| `.cx-wrap` | L649 | ✔ |
| `.cx-b` | L650 | ✔ |
| `.cx-cards` | L651 | ✔ |
| `.cx-intro` | L652 | ✔ |
| `.cx-res` | L652 | ✔ |
| `.cx-banner` | L653 | ✔ |
| `.cx-pend` | L672 | ✔ |
| `.mc` | L673 | ✔ |
| `.mc-hd` | L674 | ✔ |
| `.mc-vp` | L677 | ✔ |
| `.mc-c` | L679 | ✔ |

### Cierre / CTA final
- **Componente React propuesto:** `ClosingCta`, `FinalCta`
- **Relación con el DS:** No hay en el DS
- **Estado:** Derivado del front

| Clase | Línea | Usada |
|---|---|---|
| `.close` | L382 | ✔ |
| `.close-bg` | L383 | ✔ |
| `.close-in` | L385 | ✔ |
| `.close-copy` | L386 | ✔ |
| `.close-rule` | L387 | ✔ |
| `.sl-fin` | L958 | ✔ |
| `.sl-fin-in` | L961 | ✔ |

### Contacto: formulario, país/teléfono, datos, globo ⚠
- **Componente React propuesto:** `ContactForm`, `CountryCombobox`, `PhoneDialCombobox`, `ContactInfoCard`, `PresenceGlobe`
- **Relación con el DS:** `Input`, `Select`, `Checkbox` del DS son equivalentes a `.ct-i`/`.ct-chk`; combobox con banderas no existe en el DS
- **Estado:** DS-equivalente (decidir)

| Clase | Línea | Usada |
|---|---|---|
| `.gcaps` | L230 | ✔ |
| `.ct-gsub` | L231 | ✔ |
| `.gcap` | L232 | ✔ |
| `.ct-globe` | L235 | ✔ |
| `.gf` | L235 | ✔ |
| `.gcap-AR` | L236 | — |
| `.gcap-UY` | L237 | — |
| `.gcap-BR` | L238 | — |
| `.gcap-CL` | L239 | — |
| `.gcap-CO` | L240 | — |
| `.gcap-MX` | L241 | — |
| `.gcap-US` | L242 | — |
| `.gcap-ES` | L243 | — |
| `.ct-bg` | L529 | ✔ |
| `.ct-in` | L532 | ✔ |
| `.ct-sub` | L533 | ✔ |
| `.contact` | L770 | ✔ |
| `.ct-hero` | L774 | ✔ |
| `.ct-eb` | L779 | ✔ |
| `.ct-grid` | L784 | ✔ |
| `.ct-card` | L785 | ✔ |
| `.ct-side` | L788 | ✔ |
| `.ct-form` | L789 | ✔ |
| `.ct-send` | L791 | ✔ |
| `.ct-grid2` | L792 | ✔ |
| `.ct-f` | L793 | ✔ |
| `.ct-l` | L795 | ✔ |
| `.ct-i` | L797 | ✔ |
| `.ct-e` | L804 | ✔ |
| `.ct-cb` | L806 | ✔ |
| `.ct-o` | L811 | ✔ |
| `.ct-pop` | L814 | ✔ |
| `.ct-ls` | L816 | ✔ |
| `.ct-none` | L821 | ✔ |
| `.ct-ph` | L822 | ✔ |
| `.ct-pc` | L823 | ✔ |
| `.ct-ps` | L830 | ✔ |
| `.ct-chk` | L831 | ✔ |
| `.ct-ok` | L837 | ✔ |
| `.ct-li` | L841 | ✔ |
| `.ct-soc` | L848 | ✔ |
| `.ct-h3b` | L889 | ✔ |
| `.ct-info` | L890 | ✔ |
| `.gscene` | L894 | ✔ |
| `.gcv` | L895 | ✔ |
| `.gfl` | L898 | ✔ |

### Soluciones: tabs, catálogo, ficha, Plug & Play ⚠
- **Componente React propuesto:** `SolutionTabs`, `SolutionGrid`, `SolutionPreview`, `SolutionFicha`, `ProcessSteps`, `PlugAndPlay`
- **Relación con el DS:** `Tabs` del DS equivale a `.sl-tab`; el resto no existe en el DS
- **Estado:** DS-equivalente (decidir)

| Clase | Línea | Usada |
|---|---|---|
| `.sol` | L771 | ✔ |
| `.sl-deco` | L923 | ✔ |
| `.sl-cat` | L925 | ✔ |
| `.sl-tabs` | L926 | ✔ |
| `.sl-tab` | L927 | ✔ |
| `.sl-head` | L932 | ✔ |
| `.sl-body` | L935 | ✔ |
| `.sl-grid` | L936 | ✔ |
| `.sl-card` | L937 | ✔ |
| `.sl-ico` | L943 | ✔ |
| `.sl-pv` | L948 | ✔ |
| `.sl-link` | L956 | ✔ |
| `.sl-link-in` | L957 | ✔ |
| `.sd-badge` | L970 | ✔ |
| `.sd-val` | L973 | ✔ |
| `.sd-col` | L973 | ✔ |
| `.sd-cols` | L976 | ✔ |
| `.sl-fic` | L977 | ✔ |
| `.sd-svc` | L985 | ✔ |
| `.sd-chip` | L986 | ✔ |
| `.sd-note` | L989 | ✔ |
| `.sl-fic-h` | L992 | ✔ |
| `.sl-fic-t` | L993 | ✔ |
| `.sl-fic-b` | L996 | ✔ |
| `.pnp` | L998 | ✔ |
| `.pnp-in` | L999 | ✔ |
| `.pnp-h` | L1000 | ✔ |
| `.pnp-tx` | L1004 | ✔ |
| `.pnp-g` | L1007 | ✔ |
| `.pnp-c` | L1008 | ✔ |
| `.sl-fic-c` | L1017 | ✔ |
| `.fc-g` | L1018 | ✔ |
| `.stp` | L1018 | ✔ |
| `.fc` | L1019 | ✔ |
| `.chs` | L1024 | ✔ |
| `.fl-r` | L1026 | ✔ |

### Quiénes somos
- **Componente React propuesto:** `AboutIntro`, `PillarCards`, `Differentiators`, `MetricCards`, `PresencePanel`
- **Relación con el DS:** No hay en el DS (`Metrica` se reutiliza)
- **Estado:** Derivado del front

| Clase | Línea | Usada |
|---|---|---|
| `.abw` | L475 | ✔ |
| `.ab-s` | L710 | ✔ |
| `.ab-in` | L712 | ✔ |
| `.ab-lead` | L715 | ✔ |
| `.ab-intro` | L716 | ✔ |
| `.ab-chips` | L717 | ✔ |
| `.ab-ph` | L720 | ✔ |
| `.ab-gl2` | L724 | ✔ |
| `.ab-dg` | L724 | ✔ |
| `.ab-mg` | L724 | ✔ |
| `.ab-gc` | L725 | ✔ |
| `.ab-mc` | L725 | ✔ |
| `.ab-dc` | L733 | ✔ |
| `.ab-pn` | L742 | ✔ |
| `.fls` | L749 | ✔ |

### Legales
- **Componente React propuesto:** `LegalDoc`, `LegalToc`, `CookieCards`
- **Relación con el DS:** No hay en el DS
- **Estado:** Derivado del front

| Clase | Línea | Usada |
|---|---|---|
| `.lgw` | L478 | ✔ |
| `.lg-wrap` | L480 | ✔ |
| `.lg-toc` | L481 | ✔ |
| `.lg-doc` | L484 | ✔ |
| `.lg-sec` | L485 | ✔ |
| `.lg-upd` | L487 | ✔ |
| `.lg-art` | L488 | ✔ |
| `.lg-link` | L492 | ✔ |
| `.lg-ck` | L493 | ✔ |

### Banner de cookies ⚠
- **Componente React propuesto:** `CookieBanner`, `CookiePreferences`
- **Relación con el DS:** DS tiene `Switch` (equivale a `.ck-sw`); el banner no existe en el DS
- **Estado:** DS-equivalente (decidir)

| Clase | Línea | Usada |
|---|---|---|
| `.ck` | L500 | ✔ |
| `.ck-top` | L501 | ✔ |
| `.ck-row` | L503 | ✔ |
| `.ck-link` | L508 | ✔ |
| `.ck-rows` | L510 | ✔ |
| `.ck-sw` | L514 | ✔ |

### Footer
- **Componente React propuesto:** `Footer`
- **Relación con el DS:** No hay en el DS (la regla 90/10 del DS pide pie navy; el front usa `#627170` = `--color-teal-light`)
- **Estado:** Derivado del front

| Clase | Línea | Usada |
|---|---|---|
| `.ftr` | L400 | ✔ |
| `.ftr-in` | L401 | ✔ |
| `.ftr-top` | L402 | ✔ |
| `.ftr-logo` | L403 | ✔ |
| `.ftr-soc` | L405 | ✔ |
| `.ftr-claim` | L408 | ✔ |
| `.ftr-links` | L411 | ✔ |
| `.ftr-legal` | L411 | ✔ |
| `.ftr-off` | L413 | ✔ |
| `.ftr-bot` | L416 | ✔ |

## 4. Huérfanos — NO construir (CSS sin uso en template ni JS)
Indicios de funciones que existieron o se retiraron del prototipo. Los marcados con ❓ abren una pregunta de producto.
| Clase(s) | Línea | Pista | Acción |
|---|---|---|---|
| `wave` | L86 | Hero: ola decorativa retirada | no construir |
| `arrow, a-prev, a-next` | L98, L102, L103 | Flechas del hero retiradas (queda solo el selector 01/02/03) | no construir |
| `pp, pp-t` | L113, L115 | **Botón pausar/reanudar del hero**: el JS aún tiene `togglePause`/`ppLabel` pero el template no lo renderiza. Decisión D-2: el carrusel no se pausa nunca → se descarta | no construir |
| `steps, step, disc, step-t` | L392, L393, L394, L396 | Reemplazado por `.stp` (Cómo trabajamos) | no construir |
| `vdet, vdet-m, vdet-a, vwhy` | L576, L577, L582, L586 | Detalle de vista antiguo | no construir |
| `ab-g, ab-n, ab-gl, ab-m, ab-o, ab-rg, ab-rc, hd` | L615, L619, L620, L624, L628, L724, L755, L756 | Quiénes somos v1 (reemplazado por `ab-gl2`, `ab-dg`, `ab-mg`, `ab-pn`) | no construir |
| `ct-hrs, ct-map, ct-mapnote, ct-mapimg, mp, ct-pin, glb` | L846, L851, L852, L853, L855, L858, L828 | ❓ **Horarios y mapa en Contacto**: había estilos, hoy no se renderizan (brechas 1 y 9) → decisión D8 | no construir |
| `is-sold, sold, fl-d` | L918, L771, L945 | Vista `sold` antigua | no construir |
| `sd-crumb, sd-hero-in, sd-body, sd-nav, sl-fic-o` | L965, L969, L972, L988, L1031 | Ficha de solución v1 | no construir |

## 5. Componentes React a crear en Fase 0 (base del DS)
`Button`, `IconButton`, `Metrica` (reimplementados desde `reference/ds/bundle.js` + `design-system/components/*.jsx`), más `useReveal` (IntersectionObserver + `prefers-reduced-motion`), `Flag` (SVG), `Icon` (clave → SVG, fallback `apps`) y `Section`/`Container` (ancho completo, `max-width:1440px`). El resto de familias se construye en Fase 1 citando `// ref: Main.dc.html:L####` + captura.

## 6. Ajustes de contraste AA (decisión de Gaston, 1-dic-2026)
El diseño aprobado no cumple AA en textos chicos: se aplicó un ajuste mínimo en `src/styles/globals.css`: turquesa de texto `#1b98a6` → `#157683` (etiquetas h3, `.g`, `.lg-upd`, enlaces legales/privacidad), textos del pie → `#e4f6f8` (4,6:1 sobre `#627170`), números decorativos 01/02 → `#7c8887`. `Metrica`: `role="img"` en la cifra (aria-label no válido en `<p>`).
