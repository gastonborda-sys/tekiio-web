# INVENTARIO — matriz Front → Datos → Componente → CMS

**Estado: COMPLETO, PENDIENTE DE APROBACIÓN DE GASTON.** No se escribe código de producción hasta aprobarlo.
Fuente de líneas: `reference/Main.dc.html` (v65, 2.965 líneas: CSS L13–1063 · template L1064–1753 · script L1754–2963).
Capturas: `reference/screens/{375,768,1440}-<vista>.webp`. CMS: `docs/cms-prototype/` (CMS v2, extraído y leído: 12 pantallas `cms2-*`).
Contradicciones/omisiones citadas como **C-n** → `docs/contradicciones.md`. Decisiones pendientes **D-n** → `docs/plan-fase0-1.md`.

Leyenda «¿En CMS v2?»: ✔ existe equivalente · ◐ parcial (hay que extenderlo) · ✘ **NO figura en el CMS v2** (hay que diseñarlo).

## 1. Vistas y bloques

### 1.1 Global (todas las vistas)
| ID | Bloque | Línea | Captura | Datos (const → tabla) | Componente React | Tipo de sección CMS | ¿En CMS v2? | Etapa UI CMS |
|---|---|---|---|---|---|---|---|---|
| G1 | Header: logo, nav (4), buscador, CTA «Hablar con un experto», selector idioma, menú móvil (burger). Sticky; fondo 80 % al scroll; subrayado en sección activa | 1068–1109 | todas | `NAV`, `LANGS`, `SHOW_SERVICES` → `nav_items(area=header)`, `languages`, `site_settings.header_cta` | `Header`, `NavLinks`, `MobileMenu`, `LangSelect` | config Navegación / Idiomas | ◐ (CMS v2 trae Servicios y Blog en el menú: C-2, C-8) | 2 |
| G2 | Buscador (diálogo): input, chips por sección con contador, resultados resaltados, teclado ↑↓ Enter Esc | 1721–1752; lógica 1933–2001, 2467–2501 | — (sin captura: C-28) | `SEARCH_INDEX` (derivado de `INDS`, `INTEGR`, `SOL_ITEMS`, `METRICS`, `CASOS`, `OFFICES`, `FOOT` + 4 entradas fijas), `SYN`, `IND_KW`, `SEC_ORDER` → build-time desde lo publicado + `search_synonyms` | `SearchDialog` | — (derivado) | ✘ (omisión 10 del INVENTARIO base) | 2 (sinónimos) |
| G3 | Footer: logo, claim, redes (4), menú (7), oficinas (8), © y legales (4) | 1662–1703 | todas | `FOOT`, `OFFICES`, redes → `nav_items(footer_menu, footer_legal)`, `offices`, `social_links`, `site_settings.footer_claim/copyright` | `Footer` | config Navegación/footer | ◐ (CMS v2: columnas Soluciones/Empresa/Legales, «Términos», sin oficinas: C-8) | 2 |
| G4 | Banner de cookies (Aceptar todas / Rechazar / Configurar → 3 filas con switch → Guardar). `tk-cookies {an,mk,t}`; reabrir desde footer y política | 1704–1720; lógica `ckSave` 2787 | `*-banner-cookies` (solo viewport; sin estado «Configurar»: C-28) | `cookie_categories` (3), `site_settings.cookie_banner` | `CookieBanner`, `CookiePreferences` | config Cookies | ◐ (CMS v2: 1 texto + posición + toggles; falta Rechazar/Configurar y 3 categorías: C-23) | 2 |
| G5 | Hero de página interna (eyebrow con raya y punto, H1 en 2 tonos, subtítulo, imagen de fondo por página, zoom lento) | 1280, 1360, 1451, 1512, 1549, 1610, 1624 | cada vista | `T`, `SX` + `pages.hero_media_id` | `PageHero` | `hero_page` | ◐ (CMS v2 `hero` trae kicker/título/desc/CTA/imagen; la mayoría de las páginas no llevan CTA) | 1 |
| G6 | Banda CTA final (variantes oscuro/accent) | 1266 (home), 1441 (sol), 1501/1540/1599/1653 (`.vfin`) | cada vista | texto por vista / por caso (`CASE_DET.cta`) → `page_sections` / `cases.cta_title` | `CtaBand` | `cta_band` | ✔ (`cta`: título, texto, botón, destino) | 1 |
| G7 | Efectos globales: red de puntos que sigue al mouse (solo `hover:hover`, sin reduced-motion), entrada `data-rv`, `rise/settle/drop` | 2120, `initNet` 2346–2425 | — | `NET` (constantes) | `PointerNet`, `useReveal` | — (código) | ✘ no aplica al CMS; **no está en CLAUDE.md/SPEC** → confirmar que se construye | — |
| G8 | Idioma y país por defecto: `tk-lang`, `navigator.languages`, zona horaria → ISO, `ipapi.co` | 2755–2786 (`initLangGeo`, `setLang`) | — | `TZC`, `LANGS` → reemplazar por rutas `/es|en|pt` + header Vercel (C-21, C-26) | `LangProvider` | — | ✘ | 2 |

### 1.2 Home (`/`)
| ID | Bloque | Línea | Captura | Datos | Componente React | Tipo de sección CMS | ¿En CMS v2? | Etapa |
|---|---|---|---|---|---|---|---|---|
| H1 | Hero carrusel 3 slides (autoplay 5 s, puntos 01/02/03, swipe, video de fondo por slide, pausa por reduced-motion/fuera de pantalla). **Copy hardcodeado en el template** | 1110–1165; lógica 2173–2175, `sync` 2426–2438, `syncVideos` 2512 | `*-home` | `VIDEOS` (3 mp4 0,2–0,6 MB), `INTERVAL`, props `videoSrc1..3` → `hero_slides` | `HeroCarousel`, `HeroSlide` | `hero_carousel` | ✘ (hero único; sin carrusel ni video; C-15, C-16, C-20) | 1 |
| H2 | Slide 3: grafo de integraciones (SVG, 7 nodos, anillos giratorios) | 1146 | `*-home` (no visible: slide 1 activa) | `INTEGR` (7) = nodos del grafo = chips de «Conectores» → `integration_groups` | `IntegrationGraph` | `integration_graph` | ✘ | 1 |
| H3 | Métricas: barra de 5 paneles (contador animado, panel activo avanza cada 4 s, foto con velo) | 1167–1192; `startCount` 2527 | `*-home` | `METRICS` → `metrics` | `MetricsPanels` + `Metrica` (DS) | `metrics_panels` | ◐ (existe el *recurso* «Métricas de impacto», no el bloque; C-14) | 1 |
| H4 | «Confían en nosotros»: marquee de 44 logos (2 copias, 2.ª `aria-hidden`) | 1194–1201 | `*-home` | `TRUST` (44; flag `bk` en 5) → `trust_logos` | `TrustMarquee` | `logos_marquee` | ◐ (`logos` del CMS v2 es lista de nombres: falta imagen y tono) | 1 |
| H5 | Industrias: carrusel (autoplay 4 s, flechas, 7,5→2,3 visibles) sobre **IND8 (8)** | 1203–1237; `indGeom` 2439 | `*-home` | `IND8` + `INDS[k]` (imagen/ícono) → `industries(in_home_carousel)` (C-1) | `IndustriesCarousel` | `industries_carousel` | ◐ (hay contenidos «Industrias»; no hay bloque de carrusel) | 1 |
| H6 | Casos de éxito: cabecera + 3 tarjetas con logo sobre foto | 1239–1263 | `*-home` | `CASOS` (3: BetWarrior, PayJoy, Tecno Acción) → `cases(home_featured, home_order, home_tagline)` (C-11, C-12) | `FeaturedCases`, `CaseCard` | `featured_cases` | ◐ (`cases` «hasta 3»; falta frase propia por caso) | 1 |
| H7 | Cierre «Hablemos sobre tu próximo paso» | 1265–1276 | `*-home` | texto fijo | `CtaBand` | `cta_band` | ✔ | 1 |

### 1.3 Contacto (`/contacto`)
| ID | Bloque | Línea | Captura | Datos | Componente React | Tipo CMS | ¿En CMS v2? | Etapa |
|---|---|---|---|---|---|---|---|---|
| C1 | Hero | 1279–1284 | `*-contacto` | `T.es` (eyebrow, h1a/h1b, sub) | `PageHero` | `hero_page` | ◐ | 1 |
| C2 | Formulario: nombre, apellido, empresa, país (combobox con bandera), email, teléfono (selector de código con búsqueda), motivo, mensaje, check marketing, Enviar; errores `role=alert`; estado «¡Gracias!» + «Enviar otra consulta» | 1285–1327; lógica `submit` 2903–2923 | `*-contacto` (solo estado vacío; sin error/éxito: C-28) | `T` (textos/errores), `REASONS`, `COUNTRIES` (242), `OFFICE` → `forms`, `form_reasons`, `reason_routes`, `countries`, `leads`, `consent_log` | `ContactForm`, `CountryCombobox`, `PhoneDialCombobox`, `Checkbox`, `FormSuccess` | `contact_form` | ✘ (brecha 5; CMS v2 solo tiene 6 «formularios» de otro modelo: C-4, C-5, C-6) | 1 (+ módulo Formularios en 2) |
| C3 | Datos de contacto (email) + Redes (4, con Facebook) | 1329–1337 | `*-contacto` | `OFFICE`, redes → `site_settings.contact_email`, `social_links` | `ContactInfoCard` | `contact_info` | ◐ (sin Facebook: C-7; dirección/horarios/mapa NO se muestran hoy: C-25) | 1 |
| C4 | Presencia global: globo 3D en canvas con 8 banderas, arrastre, rotación por velocidad | 1338–1349; `initGlobe` 2292–2345 | `*-contacto` | `GLOBE` (8), `GLAND` (puntos de tierra, 2 arrays) → `offices(show_in_globe, lat, lon)`; `GLAND` queda como asset estático | `PresenceGlobe` | `presence_globe` | ✘ | 1 |

### 1.4 Soluciones (`/soluciones`, ficha inline). Capturas `solucion-ficha` ≡ `soluciones` (idénticas, C-28)
| ID | Bloque | Línea | Captura | Datos | Componente React | Tipo CMS | ¿En CMS v2? | Etapa |
|---|---|---|---|---|---|---|---|---|
| S1 | Hero (+ decoración de órbitas) con 2 CTAs (ir al catálogo / contacto) | 1360–1377 | `*-soluciones` | `SX` | `PageHero` | `hero_page` | ◐ | 1 |
| S2 | Pestañas de grupo (Localizaciones fiscales LATAM 7 · Soluciones especializadas 13) + título del grupo | 1379–1385 | `*-soluciones` | `SOL_GROUPS` → `solution_groups` | `SolutionTabs` (DS `Tabs` ⚠) | `solution_catalog` | ✘ (los grupos no son editables; C-40: ayuda-memoria dice 11 especializadas, el front 13) | 1 |
| S3 | Grilla de tarjetas (bandera SVG circular o ícono; «Próximamente») | 1386–1394 | `*-soluciones` | `SOL_ITEMS` (20) → `solutions` | `SolutionGrid`, `SolutionCard` | `solution_catalog` | ◐ (Contenidos > Soluciones ✔; CMS v2 siembra MX/CO en vez de EC/GT/PA/PY/UY: C-13) | 1 |
| S4 | Panel lateral de vista previa (grupo, nombre, brief, «Ver ficha», contacto) | 1395–1408 | `*-soluciones` | `SOL_ITEMS` | `SolutionPreview` | `solution_catalog` | ✘ | 1 |
| S5 | Ficha inline: kicker, H2, descripción, CTAs (demo opcional), insignia; bloque de valor; columnas de viñetas; «Qué incluye» (tarjetas con ícono + chips); flujo numerado + nota; «Cómo trabajamos» (4 pasos) | 1396–1425; `SOL_DETAIL` 1834–1884 | `*-soluciones` (solo Argentina) | `SOL_DETAIL` (20: 7 fiscales + 12 NS + Suite Hospitality), `FIS_GEN`, `FIS`, `NSD`, `STEPS` → `solution_details`, `solution_blocks`, `solution_block_items`, `process_steps` | `SolutionFicha`, `ValueBlock`, `BulletColumns`, `FeatureCards`, `FlowSteps`, `ProcessSteps` | `solution_ficha` (+ sub-bloques) | ✘ (el editor solo ofrece listas de texto: `benefits`/`capabilities`) | 1 |
| S6 | Enlace a Servicios + chips «Servicios asociados» | 1426–1430, 1415 | — (oculto) | `SHOW_SERVICES=false`, `SX.svcList` | — | — | fuera de alcance (C-2) | — |
| S7 | Plug and Play: título, 2 párrafos, 4 beneficios, CTA a Conectores | 1431–1440 | `*-soluciones` | `PNP` → `pnp_items` + texto en `page_sections` | `PlugAndPlay` | `plug_and_play` | ✘ (parcial con `benefits`) | 1 |
| S8 | CTA final «Contanos qué necesitás resolver» | 1441–1446 | `*-soluciones` | `SX.finA/finB` | `CtaBand` | `cta_band` | ✔ | 1 |

### 1.5 Industrias (`/industrias`, `/industrias/[slug]`)
| ID | Bloque | Línea | Captura | Datos | Componente React | Tipo CMS | ¿En CMS v2? | Etapa |
|---|---|---|---|---|---|---|---|---|
| I1 | Hero del listado | 1451–1457 | `*-industrias` | texto fijo + imagen | `PageHero` | `hero_page` | ◐ | 1 |
| I2 | Grilla de 8 tarjetas (foto, disco de ícono, nombre, bajada, «Ver más») | 1470–1478 | `*-industrias` | `IND8`, `INDS` → `industries` | `IndustryGrid`, `IndustryCard` | `industry_grid` | ◐ | 1 |
| I3 | Hero de ficha (etiqueta «Industria», H1, `need`, CTA accent) | 1458–1466 | `*-industria-ficha` (Logística) | `IND8[].need`, imagen | `IndustryHero` | `hero_industry` | ◐ | 1 |
| I4 | «El desafío» (3 tarjetas numeradas con ícono asignado por índice) | 1481–1483 | idem | `IND8[].des` → `industry_items(kind=challenge)` | `ChallengeCards` | `industry_challenge` | ✘ | 1 |
| I5 | «Por qué Tekiio» (3, banda crema) | 1484–1486 | idem | `WHY` → `why_items` | `WhyBand` | `why_band` | ✘ | 1 |
| I6 | «Nuestra propuesta» (lista oscura numerada) | 1487–1489 | idem | `IND8[].prop` → `industry_items(kind=proposal)` | `ProposalList` | `industry_proposal` | ✘ | 1 |
| I7 | «Soluciones relacionadas» (carrusel por scroll) | 1491–1500 | idem | `IND8[].rel` → `industry_solutions` | `RelatedSolutions` | `related_solutions` | ◐ (el CMS v2 menciona «relaciones de las verticales», sin pantalla) | 1 |
| I8 | CTA final (variante lista vs ficha) | 1501–1508 | idem | texto fijo | `CtaBand` | `cta_band` | ✔ | 1 |

### 1.6 Casos de éxito (`/casos-de-exito`, `/casos-de-exito/[slug]`)
| ID | Bloque | Línea | Captura | Datos | Componente React | Tipo CMS | ¿En CMS v2? | Etapa |
|---|---|---|---|---|---|---|---|---|
| K1 | Hero del listado | 1512–1517 | `*-casos` | texto fijo | `PageHero` | `hero_page` | ◐ | 1 |
| K2 | Buscador y filtros: texto libre, Industria, País, Tamaño, Solución, contador, «Limpiar filtros» | 1519–1530; `csFiltered` 2794 | `*-casos` | `CASES`, `SIZES` → derivados de `cases`, `tags`, `site_settings.company_size_buckets` (C-9, C-10, C-36) | `CaseFilters` (DS `Select`/`Input` ⚠) | `case_catalog` | ✘ | 1 |
| K3 | Grilla de 7 tarjetas (foto + logo o nombre, chips industria/empleados, solución) + estado vacío | 1531–1538 | `*-casos` | `CASES` → `cases` | `CaseGrid`, `CaseCard` | `case_catalog` | ◐ (Contenidos > Casos ✔; CMS v2 siembra casos distintos: C-13) | 1 |
| K4 | CTA final «¿Tu empresa enfrenta un desafío similar?» | 1540–1545 | `*-casos` | texto fijo | `CtaBand` | `cta_band` | ✔ | 1 |
| K5 | Hero de ficha (volver, eyebrow, nombre, solución, imagen) | 1624–1629 | `*-caso-ficha` (**Flybondi**) | `CASES` | `CaseHero` | `hero_case` | ◐ | 1 |
| K6 | Fila de KPI (Industria · Empresa · País/región · Solución; se omiten vacíos) | 1630–1632 | idem | `cxVals` 2851 | `CaseKpis` | `case_kpis` | ✘ | 1 |
| K7 | Intro + banner (foto + logo). **`video_url` opcional lo reemplaza** | 1634–1638 | idem | `CASE_DET.intro`, `cases.video_url` | `CaseIntro`, `VideoEmbed` | `case_intro` | ◐ (`video` del CMS v2: YouTube/Vimeo ✔) | 1 |
| K8 | Bloques (desafío / solución / resultados… 2–5 por caso; tarjetas con ícono; alternan fondo) | 1639–1642 | idem | `CASE_DET[].blocks` → `case_blocks`, `case_block_items` | `CaseBlocks` | `case_blocks` | ✘ | 1 |
| K9 | Resultado (tarjeta oscura) y estado «ficha en preparación» | 1643, 1636 | idem | `CASE_DET.res`, `cases.detail_pending` | `CaseResult` | `case_result` | ✘ | 1 |
| K10 | «Más casos de éxito» (carrusel con autoplay 3,5 s) | 1645–1652 | idem | `CASES` | `MoreCases` | `more_cases` | ◐ (`cases`) | 1 |
| K11 | CTA final por caso (`CASE_DET.cta`) | 1653–1659 | idem | `cases.cta_title` | `CtaBand` | `cta_band` | ✔ | 1 |

### 1.7 Quiénes somos (`/quienes-somos`)
| ID | Bloque | Línea | Captura | Datos | Componente React | Tipo CMS | ¿En CMS v2? | Etapa |
|---|---|---|---|---|---|---|---|---|
| A1 | Hero | 1549–1553 | `*-quienes-somos` | texto fijo | `PageHero` | `hero_page` | ◐ | 1 |
| A2 | Intro «Consultoría, implementación y evolución…» + 3 chips + foto | 1554–1563 | idem | `abChips`, `abImg` (= foto de métrica 3) | `AboutIntro` | `intro_chips` | ✘ | 1 |
| A3 | «Go global / Act local» (2 tarjetas con foto) | 1564–1571 | idem | `abGL` | `PillarCards` | `pillars` | ✘ | 1 |
| A4 | «Por qué Tekiio» (8 diferenciales numerados; n.º 1 Plug and Play) | 1572–1579 | idem | `AB_DIF` → `differentiators` | `Differentiators` | `differentiators` | ✘ | 1 |
| A5 | «Tekiio en cifras» (5 tarjetas) | 1580–1588 | idem | `METRICS` | `MetricCards` + `Metrica` | `metrics_cards` | ◐ (recurso Métricas) | 1 |
| A6 | «Presencia global» (foto + 8 banderas con ciudad) | 1589–1598 | idem | `GLOBE` → `offices` | `PresencePanel` | `presence_panel` | ✘ | 1 |
| A7 | CTA final | 1599–1604 | idem | texto fijo | `CtaBand` | `cta_band` | ✔ | 1 |

### 1.8 Legal (`/legales`, anclas por documento)
| ID | Bloque | Línea | Captura | Datos | Componente React | Tipo CMS | ¿En CMS v2? | Etapa |
|---|---|---|---|---|---|---|---|---|
| L1 | Hero «Privacidad y cookies.» (cubre 3 documentos: C-24) | 1610–1614 | `*-legal` | texto fijo | `PageHero` | `hero_page` | ◐ | 1 |
| L2 | TOC (3 enlaces) | 1616 | idem | `lgToc` → `legal_docs` | `LegalToc` | `legal_doc` | ✘ | 1 |
| L3 | Política de privacidad (12 artículos, listas con negrita, mail) | 1618 | idem | `legal_articles` | `LegalDoc` | `legal_doc` | ✘ («Legales» es 1 página sin artículos) | 1 |
| L4 | Política de cookies (4 artículos + 3 tarjetas de categoría + botón «Configurar cookies») | 1619 | idem | `legal_articles`, `cookie_categories` | `LegalDoc`, `CookieCards` | `legal_doc` | ✘ | 1 |
| L5 | Declaración de accesibilidad (5 artículos; **el prototipo la trae completa**, no es placeholder: C-24) | 1619 | idem | `legal_articles` | `LegalDoc` | `legal_doc` | ✘ | 1 |

## 2. Tipos de sección del CMS (un tipo por bloque del front)
CMS v2 define 10 tipos en el editor: `hero, value, benefits, capabilities, cases, faq, logos, video, testimonial, cta` (campos en `cms2-editor`). Cubren ~25 % de los bloques anteriores.
- **Ya cubiertos (con ajustes):** `hero_page`, `cta_band`, `logos_marquee`, `featured_cases`/`more_cases`, `video`.
- **A crear (✘):** `hero_carousel`, `integration_graph`, `metrics_panels`, `metrics_cards`, `industries_carousel`, `industry_grid`, `industry_challenge`, `why_band`, `industry_proposal`, `related_solutions`, `solution_catalog`, `solution_ficha` (con `value`, `bullets`, `cards`, `flow`, `steps`), `plug_and_play`, `case_catalog`, `case_kpis`, `case_intro`, `case_blocks`, `case_result`, `contact_form`, `contact_info`, `presence_globe`, `presence_panel`, `intro_chips`, `pillars`, `differentiators`, `legal_doc`.
- **En CMS v2 sin bloque equivalente en el front:** `faq`, `testimonial`, `benefits`, `capabilities`, `value` (genérico). `faq` sirve a GEO/FAQPage (ayuda-memoria, Etapa 2); no se construyen en Etapa 1 salvo orden contraria.
- El catálogo se guarda en `section_types` (con `in_cms_v2`) y el editor genera sus campos desde `schema`.

## 3. Mapa de datos semilla → tablas
| Archivo (`reference/data/`) | Tabla(s) | Notas |
|---|---|---|
| `nav.json`, `foot.json` | `nav_items` | nav = 4; footer = 7 (+ 4 legales fuera del JSON) |
| `langs.json` | `languages` | PT inactivo |
| `fiscal.json`, `ns.json`, `sol_groups.json`, `sol_items.json` | `solution_groups`, `solutions` | 7 + 12 + 1 = 20 |
| `sol_detail.json` | `solution_details`, `solution_blocks`, `solution_block_items` | 20 fichas (`flow`, `blocks`, `cards`) |
| `ind8.json`, `inds.json`, `why.json` | `industries`, `industry_items`, `industry_solutions`, `why_items` | `inds.json` = 11 (3 sin ficha: C-1) |
| `cases.json`, `case_det.json` | `cases`, `case_blocks`, `case_block_items` | 7 casos, 7 fichas |
| `metrics.json`, `trust.json`, `pnp.json`, `ab_dif.json` | `metrics`, `trust_logos` (44), `pnp_items`, `differentiators` | |
| `offices.json`, `globe.json`, `countries.json` | `offices`, `countries` (242) | `offices` fusiona ambos archivos |
| `reasons.json` | `form_reasons` (6) | |
| **No extraído a JSON (hay que extraerlo en Fase 1)** | | `SLIDES` (copy del hero, en el template), `VIDEOS`, `INTEGR`, `CASOS` (3 del home + `text`), `STEPS`, `SX`, `T`, `SIZES`, `IND_KW`, `SYN`, `IC`, `FV` (12 banderas SVG), `GLAND`, `TZC`, textos legales (3 docs), textos de cookies, textos de cierres/CTA, copy de Quiénes somos (`abChips`, `abGL`) |

## 4. Assets
- 116 `/_blob/<id>` referenciados, **todos presentes** en `reference/assets/` (83 SVG, 29 JPG, 3 MP4, 1 PNG; 4,4 MB). Renombrar con nombres semánticos y optimizar (AVIF/WebP, SVGO); el PNG (`354db8…`) es el **sprite de banderas** (C-18).
- `ds/tekiio/...` (rutas del prototipo para logo, bundle y `Fotos/`) **no existe** en el paquete: usar `design-system/assets/logo-*.svg` y `reference/ds/` (C-29).
- Íconos `IC` (13 claves): provisorios (L1785) y sin correspondencia byte a byte con los 47 del DS (C-17).

## 5. Omisiones: lo que NO figura en el CMS v2
Hero carrusel y video · grafo de integraciones · bloque de métricas · carrusel de industrias · fichas de solución estructuradas · Plug and Play · desafío/propuesta/relacionadas de industria · filtros y fichas de caso · KPI de caso · formulario de contacto (campos, motivos, ruteo, BDR) · datos de contacto/oficinas/mapa · globo · bloques de Quiénes somos · legales por artículos + TOC · buscador y sinónimos · Facebook · cookies (Rechazar/Configurar/3 categorías) · países (242) · oficinas · banderas.
Y a la inversa, **el CMS v2 trae cosas que el alcance excluye**: MFA, Servicios, Blog, «Términos y condiciones», 6 formularios con casillas de otro modelo, publicar «en Testing/Producción» dentro de un solo CMS (C-19), cuota de 10 GB (C-20), restricción `@tekiio.com`.

## 6. Estados sin captura (no habrá baseline visual)
Menú móvil abierto · buscador abierto · selector de idioma abierto · combobox de país/teléfono abierto · errores de validación · éxito «¡Gracias!» · cookies «Configurar» · caso «en preparación» · vista vacía de filtros · 1280 px (el SPEC lo exige, no hay captura) · EN/PT. → Fase 1 documenta cada uno derivándolo del código y lo prueba con Playwright sin comparar píxeles (C-28).
