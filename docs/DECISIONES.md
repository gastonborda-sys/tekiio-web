# DECISIONES VIGENTES (leer esto primero; manda sobre todo lo demás)
Dueño: Gaston. Instrucción general (30-nov-2026): **hacer todo según el front aprobado** (`reference/Main.dc.html` + capturas). Relevar y adecuar el CMS y las tablas a ese front; dejar lista la estructura. Gaston no lee documentación larga: se informa en pocas líneas.

## Regla de resolución de conflictos
1. Front aprobado (prototipo + capturas) > 2. decisiones de abajo > 3. SPEC/CLAUDE/cms-alcance > 4. CMS v2 (solo guía de pantallas, nunca de contenido) > 5. ayuda-memoria.
Si el front no define algo: aplicar el default de `plan-fase0-1.md` y registrarlo; preguntar solo si bloquea.

## Decididas por Gaston
- Banderas: SVG de set abierto (MIT; verificar licencia). Conservar las 12 SVG del prototipo.
- Consentimiento: 2 casillas (privacidad obligatoria + marketing destildada), registradas en `consent_log`.
- Hero: el carrusel NO se pausa nunca (ni hover, foco ni reduced-motion). Sin botón de pausa. Resto de animaciones sí respetan reduced-motion.
- CTA hero: Conocé Tekiio→/quienes-somos · Explorá las localizaciones→/soluciones (fiscales) · Explorá nuestras soluciones→/soluciones (especializadas). «Capacitaciones» y «Blog» ocultos hasta tener destino.
- Archivos para Gaston: siempre entregar como archivo clickeable en la barra lateral (ruta dentro del directorio de trabajo, nunca rutas largas).

## Defaults aplicados (sin objeción)
Carrusel industrias = 8 · mp4 locales en el hero · sin dirección/horarios/mapa en Contacto (campos sí en BD) · sin MFA · Servicios oculto (flag) · industria de casos = etiqueta libre + FK opcional · CSS del front se conserva (no migrar a componentes DS salvo test visual) · rutas `/{es|en|pt}/…` con patrón del CMS v2.

## Dónde está cada cosa
INVENTARIO (qué construir) `docs/INVENTARIO.md` · esquema `docs/supabase-schema.sql` · clases/DS `docs/ds-gaps.md` · conflictos `docs/contradicciones.md` · plan `docs/plan-fase0-1.md` · progreso `docs/PROGRESO.md`.

## Copy derivado (no figura en el front aprobado; a validar con Gaston)
- Formulario (D-3): «Acepto la Política de privacidad.» (obligatoria) · error «Aceptá la Política de privacidad para continuar.»

## Flujo de ramas (1-dic-2026)
Se trabaja SOLO sobre `main` (Producción, Supabase `tekiio.web`). Cuando Gaston esté conforme se crea Testing: rama `testing` desde `main`, Supabase `tekiio.web-testing` con schema + 002 + seed, y variables de Preview en Vercel. Hasta entonces la rama `testing` y el proyecto Supabase de Testing quedan sin uso.
El sitio está con `noindex` hasta el go-live (src/app/layout.tsx).

## Cambios del Product Owner (2-dic-2026) — posteriores al front aprobado
- Menú: Servicios (antes Soluciones, ruta `/servicios`, 301 desde `/soluciones`), Productos, Industrias, Casos de Éxito, Alianzas, Quiénes somos.
- «Localizaciones fiscales» → «Localizaciones» en todo el contenido.
- Quiénes somos: «Por qué Tekiio» arriba; diferenciales Plug and Play / Operación multipaís / Productos e integraciones reescritos con contenido validado.
- Globo: tierra uniforme (Natural Earth, `scripts/land.mjs`), rotación rápida fuera de las zonas con presencia.
- Productos: solo contenido validado (Xtract, Suite Hospitality, Conectores). Alianzas: contenido de muestra (`DEMO_ALIANZAS` en `alianzas/page.tsx`); ocultar al delegar DNS.
- Tests visuales: `quienes-somos` se omite por píxeles (diverge a propósito). Pendientes por lotes: logos Oracle/POTY, indicadores, 20 años, banner IA, ABM por país/industria, globo en hero del Home.
- Tests visuales (3-dic-2026): línea base vigente en `tests/baselines/` (front con cambios del PO). `reference/screens` queda como captura aprobada original. Regenerar con `UPDATE_BASELINE=1 npx playwright test tests/visual/visual.spec.ts`.
- Lote 2 hecho: lockup Tekiio+NetSuite SP en header, NetSuite en pie/heros/bandas CTA, POTY 2025 (placeholder, falta archivo), +20 años (1.ª), indicadores con hover ampliado (texto descriptivo pendiente de Tekiio), slide de IA (borrador), globo en el hero con España y EE. UU. Migración `005_metrics_extra.sql`.

## Pendiente anotado (4-dic-2026) — NO implementado, a la espera de más devoluciones del PO
- **Industrias con buscador y filtros** (como Casos de Éxito; referencia: netsuite.com/portal/customer-testimonials.shtml): listado de industrias; dentro de cada una, las empresas de esa industria (según el ABM de logos por industria); filtros por industria, cantidad de empleados, servicios, productos, etc., para elegir la solución adecuada. De cada logo se desprenden casos de éxito.
- Depende del ABM (país / industria / tamaño) que pasará Gaston (`docs/ABM-clientes.csv`).
- Otros pendientes: logos por IP (ABM país), logos por industria, documento de datos estructurados para IA, metadata solo para motores de IA, textos definitivos de indicadores.

## ABM de clientes (2026-12-09)
- 120 fichas: C01–C45 activas (C03 Arcor con bloqueo contractual → fuera de toda vista pública; C45 Tecno Acción solo en su caso). C46–C120 en **borrador** (48 con logo, 27 sin archivo). Nada nuevo se publica hasta activarlo en el CMS.
- Filtro por país implementado en `src/lib/clients.ts` (global + países confirmados; «pendiente» no cuenta). **No se activó geolocalización**: el README del ABM pide esperar al selector real de mercados; la portada sigue general (43 logos). Contradice el pedido original «logos por IP» → a confirmar con Gaston.
- Industria y tamaño cargados del CSV; las 20+ fichas «Por confirmar con Tekiio» quedan sin rango (no filtrable). Pendiente de Tekiio: dotación, derechos de uso de logos, 7 logos en versión blanca (revisar contraste).
- Pendiente: Industrias con buscador/filtros (industria, empleados, servicios, productos). Falta el vínculo cliente↔servicio/producto.

## Cambios del PO · 10–11 dic 2026 (acumulados, sin deployar)
- Logo oficial único: lockup Tekiio + Oracle NetSuite Solution Provider Partner (`public/brand/lockup-sp.svg`). Header a color (+10 %); heros y pie a un solo color (negro sobre claro, blanco sobre oscuro). Eliminados los logos «NetSuite SPP» no oficiales.
- Banda de cierre: solo el sello Latin America Partner of the Year 2025 (`poty-latam-2025.svg`, convertido del EPS oficial; fuente en `docs/brand/`). Eliminado el POTY anterior.
- Quiénes somos: «Tekiio en cifras» reutiliza los paneles del Home (6 en una línea desde 1280 px); banner «Presencia global» bajo y en una línea.
- Home: etiquetas de indicadores en una sola línea; descripción +50 %; los indicadores arrancan al estar visibles (sin exigir scroll).
- Industrias: directorio de clientes (buscador + industria + empleados), logos a un color (negro).
- Servicios: catálogo compacto (chips en 1–2 filas, sin panel lateral; elegir uno baja a la ficha).
- Menú principal (desktop): árbol de subsecciones al pasar el cursor en Servicios, Productos, Industrias y Alianzas. Casos de Éxito sin árbol (la lista crecerá). Mobile sin cambios.
- Feedback: solo emails @tekiio.com (y países) y @deployday.com; corregido el blanco bajo el pie (la capa de marcas agrandaba el documento).

## Cambios del PO · 16 dic 2026
- Grilla común: contenido al 95 % del ancho (tope 1760 px), centrado (`--gx` en globals.css); header, heroes, banners y secciones alineados. Fondos de ancho completo sin cambios.
- Cifras del home: mismo tamaño para todas (se ajusta a la más ancha), alineadas arriba, etiqueta con 2 líneas reservadas y descripción fuera del flujo (nada se mueve al activar).
- Industrias (home): ≥1280 px las 8 en una fila pareja; <1280 conserva el carrusel.
- Quiénes somos: sección propia «Partner of the Year LATAM 2025» con el sello; el fundamento oficial queda marcado «pendiente de confirmación» (no hay material fuente).
- «Por qué Tekiio»: textos acortados/parejos (parafraseo del contenido existente; a validar). SQL para Producción: docs/sql-dif-textos.sql.
- Slide 3 del home: bloque con logo Oracle NetSuite + 8 banderas (a validar sobre la web).
- Presencia global: pendiente imagen nueva de Deployday.
- Feedback v3: panel abierto por defecto, «Agregar comentario» como acción principal, marcas ocultas (switch «Ver marcas»), «Mis comentarios», página /feedback con todos; sin audio, recuadros, respuestas ni resolución en la UI. El equipo Tekiio no ve comentarios de Deployday (filtro en servidor).
