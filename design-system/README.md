# Tekiio Design System

Sistema visual de Tekiio, derivado de la presentación institucional y del brandbook.

**La presentación institucional es la fuente principal** de dirección visual, composición, jerarquía y datos. El brandbook aporta las reglas vigentes de marca: paleta, logotipo y lockups.

## Tipografías

- **Clear Sans** (Apache 2.0) para títulos y textos, en Light 300, Regular 400, Medium 500 y Bold 700. Los títulos van en mayúsculas, sin tracking extra.
- **Poppins Bold**, declarada como `Tekiio Cifras`, exclusivamente para la composición numérica de las métricas.

Los archivos están en `fonts/` y se declaran en `tokens.json`. Clear Sans no se publica en WOFF2: estos archivos se generaron desde los TTF originales.

## Color y fondos

- Fondo principal: **blanco**. Las secciones alternas van en **cream** `#F0F2E2`.
- Proporción **90/10** claro/oscuro: el navy se reserva para momentos puntuales, como el bloque de cifras, el reconocimiento y el pie.
- Un solo cian para texto, signos y rayas: **`#27B7C7`**. El cian no es color de texto sobre fondos claros (2,4:1); se usa en puntos, líneas, nodos y rellenos con texto navy encima.
- Texto secundario: `#4E5B5A`, derivado de teal para cumplir 4,5:1 sobre blanco y sobre cream.
- Excepción registrada: el diagrama de ecosistema conserva los tres azules de la presentación.

## Iconografía

Los íconos de concepto salen **exclusivamente del paquete v2** (`assets/Iconos/`), como imagen y sin recolorear, a 96 px o más. Son 47: los 41 originales más seis incorporados en 2026 —manufactura, startups, alimentos y bebidas, hospitality, salud y desafío— que extienden el SVG original conservando órbitas, degradados, nodo y viewBox, y solo cambian el símbolo central. Los íconos funcionales —flecha, cerrar, check, chevron, menú, más— son un set neutro propio, dibujado en SVG dentro de los componentes, separado del v2.

## Imágenes

Tres bancos en `assets/`:

- **`Banco/`** — fotografía de uso general para secciones, apaisada.
- **`Industrias/`** — fotografía vertical por industria, ya en uso.
- **`Fotos/metrica-*.jpg`** — las 5 fotos del panel de métricas (casos de éxito, tasa de permanencia, cobertura en América Latina, países con presencia local, talento humano), horizontales, para usar con velo navy bajo el componente `Metrica` / `Paneles`. Se usan en la web (Home y Quiénes somos).
- **`Fondos/`** — texturas abstractas. Las claras se usan al **20% de opacidad** sobre blanco, para evitar fondos planos. Las oscuras —envolvente oscuro, horizonte petróleo y velo diagonal— van al **100%** y cuentan dentro del 10% oscuro.

El componente `Fondo` aplica esa regla de opacidad según el tono.

- **`Fondos-Slides/`** — los 13 fondos limpios de la presentación institucional 2026, a 16:9. Ya vienen compuestos para usarse **al 100%, sin capa de opacidad encima**, y traen solo curvas, luces y texturas. El 05, 06 y 11 incluyen las ii decorativas grandes; el 08, el mapa con sus nodos. Van como imagen fija en la capa inferior, con `cover` centrado.

## Datos oficiales

Las métricas se usan siempre con esta redacción: **+300 casos de éxito**, **93% tasa de permanencia**, **+82% cobertura en América Latina**, **9 países con presencia local**. No se reinterpreta permanencia como satisfacción, cobertura como profesionales certificados ni casos de éxito como proyectos.

## Reglas de composición

Doce reglas aprobadas definen cómo se componen las piezas de marca. Cada una está medida sobre el archivo original de la presentación y expresada en proporciones del cuerpo tipográfico, no en píxeles fijos.

1. **Cifras con signo y unidad.** Cifra en Poppins Bold `#162149`; signo al 0,81 del cuerpo y unidad al 0,67, en cian; etiqueta en Clear Sans Light y mayúsculas; barra cian de 1,02 del cuerpo debajo. El componente `Metrica` la implementa.
2. **Título en dos colores.** Clear Sans Bold en mayúsculas, interlineado 1,08; primera línea en teal, segunda en cian con su punto; raya cian corta arriba. Variante de la slide 9: raya debajo y primera línea en `#252939`.
3. **Título principal con bajada.** Título en Clear Sans Bold, interlineado 1,03, segunda línea en cian; raya cian arriba; bajada en Clear Sans Light al 0,59 del título.
4. **Rótulo con raya y punto.** Clear Sans Bold en mayúsculas, con raya cian de 4,06 del cuerpo terminada en un punto lleno. En serie, siempre escalonado en diagonal. El lado depende de la composición.
5. **Ícono con verbo y bajada.** Ícono v2 sin círculo de fondo; verbo en Clear Sans Bold y bajada en Regular al mismo cuerpo, ambos en mayúsculas y centrados en el eje del ícono.
6. **Velo ondulado sobre foto.** Forma blanca de proporción 1,4:1 con un borde en onda de una sola cresta y degradado de 100% a 0% desde el lado del texto. Orientación libre.
7. **Hito de línea de tiempo.** Punto cian con halo, asta vertical, año en Clear Sans Bold y bajada en Regular. En serie, los puntos se apoyan sobre una línea curva ondulada.
8. **Ecosistema.** Tres anillos concéntricos con rayos y puntos, centro oscuro con el isotipo, y nodos con disco crema que tapa el fondo más el ícono v2 encima.
9. **Ítem con disco, raya y rótulo.** Disco crema con el ícono v2 encima; rótulo alineado a la izquierda en el inicio de la raya cian. En arco o en columna según el contexto.
10. **Composición de reconocimiento.** Sobre foto oscura: lockup, raya crema, antetítulo en Light, título en Bold crema y año en cian.
11. **Botones y campos.** Sin referencia en la presentación. El nodo circular a la derecha lleva la flecha y responde al hover; la etiqueta no se mueve. Estados: normal, hover, foco, pulsado, deshabilitado y carga.
12. **Fondo del título principal.** Velo sólido, variante de la Regla 6 sin la onda, para que el título funcione sobre cualquier foto.
13. **Panel por número.** Fila de paneles encabezados por un número grande en Poppins Bold, con raya cian que crece. El panel activo se ensancha, muestra su foto con velo navy e invierte el texto a blanco. Reemplaza a las pestañas; el componente `Paneles` la implementa.
14. **Card con ícono y motivo.** Ícono v2 arriba a la derecha, motivo de círculos translúcidos, arcos finos y punto de órbita abajo a la derecha, y flecha en círculo de 44 px. Versión clara y oscura. El componente `Card` la implementa.
15. **Fondos de sección.** Textura clara al 20% de opacidad sobre blanco; textura oscura al 100%, contando dentro del 10%. El componente `Fondo` la implementa.

## Movimiento

Salida `cubic-bezier(.22,1,.36,1)` en 160 / 320 / 640 ms; recorrido `cubic-bezier(.65,0,.35,1)` en escenas de 1,2 a 2 s. Con `prefers-reduced-motion` las duraciones se anulan y los estados finales quedan visibles desde el inicio. La tecnología concreta de las escenas se decide al construir cada pieza.

## Alcance

La presentación fija el estilo gráfico, las tipografías, la iconografía, el color y los criterios de composición. No dicta cómo se resuelve un sitio o una aplicación: esas piezas readaptan el estilo al soporte y al medio. Las animaciones y gráficas de la presentación son base de estilo, no especificación técnica.


---

## Consuming this system (generated — do not edit)

Every path named below is under `project/` in this design system: read `project/api/tokens.md`, not `api/tokens.md`.

`components/bundle.js` defines `window.TekiioDesignSystem_6d691f` (16 components); `components/bundle.css` is its stylesheet; `tokens.css` is every token as a CSS variable plus `@font-face` for the fonts. `components/bundle.css` reads its variables from `tokens.css`. The bundle needs react 18 (not packed in this system: bring your own copy) (`window.React`), react-dom 18 (not packed in this system: bring your own copy) (`window.ReactDOM`), loaded before it. Build any UI by mounting these components; never hand-build a control or draw an icon the system provides.

- **Standalone page:** inline `tokens.css` and `components/bundle.css` in a `<style>`, then the library files and `components/bundle.js` as classic scripts (a file containing `</style`, `</script` or `<!--` breaks an inline element: write the sequence `<\/style`, `<\/script` or `\x3C!--` in your copy, or load that file by URL).
- **Design canvas:** bring `tokens.css`, `components/bundle.css`, `components/bundle.js` and `components/index.d.ts` (for the editor’s props panel) onto the canvas in full, as the canvas type’s design-system components reference says (a server-side copy first where it offers one); in each artboard that uses this system, right after the `support.js` line, load `tokens.css` first, then the stylesheet, then the script; skip the library files (the artboard supplies React); mount with `<x-import component-from-global-scope="TekiioDesignSystem_6d691f.<Comp>" …>`.
- **Slides deck, or any surface that cannot run the bundle:** tokens and fonts — the values are on `api/tokens.md`; the deck takes `tokens.json` by file path for its colour pickers, and fonts as “Fonts” below says.

Fonts: `tokens.css` loads each font from its file, by path.

- **Design canvas:** copy `fonts/ClearSans-Light.woff2`, `fonts/ClearSans-Regular.woff2`, `fonts/ClearSans-Medium.woff2`, `fonts/ClearSans-Bold.woff2` and `fonts/Poppins-Bold.woff2` to the same paths under the canvas’s `project/ds/<folder>/` (`<folder>` is the folder you install this system under; `fonts/ClearSans-Light.woff2` lands on `project/ds/<folder>/fonts/ClearSans-Light.woff2`), in the same call that installs this system; the copy of `tokens.css` that each artboard links loads them from there. If the install’s reply leaves a font out, bring that font in as for any other page.
- **Slides deck:** for each family you use in the deck (`faces` holds at most the number of typefaces Slides’ `deck-files.md` gives), install its file with the system and name the path it lands on as that family’s `src` in `project/deck.json` `faces`, under the key in the Slides column. A deck takes a font as a file only under the rule in Slides’ `fonts.md` (no space or leading underscore in its path, for two): any other font, or one kept by id, is uploaded as `fonts.md` says.
- **Any other page:** one file per family is enough (below: the upright face nearest regular weight; bold and italic synthesize). Fetch it as the fetch column says (Artifact tool `read`, that id or path as `path`), upload it as an asset (`publish`, `file_path`, `asset:true`) and declare it with an `@font-face { font-family: "<family>"; src: url(<uploaded>) }` rule.

| family | file | fetch | CSS | Slides `faces` key |
| --- | --- | --- | --- | --- |
| Clear Sans | `fonts/ClearSans-Regular.woff2` (weight 400) | `read` the file with `project/` in front | `var(--font-display)` | `clear-sans` |
| Tekiio Cifras | `fonts/Poppins-Bold.woff2` (weight 700) | `read` the file with `project/` in front | `var(--font-figure)` | `tekiio-cifras` |

**Read, per thing:** a component’s props, parts and examples: `api/components/<Comp>.md`; token values: `api/tokens.md`; stored assets and their paths: `api/assets/<Group>.md`. After this README, fetch the cards and fonts you need in ONE message as parallel calls — none depends on another.

**Two rules.** Before you use a thing — a component, a token group, an icon, an asset — read its card from the index below; a value you did not read from a card is a guess. `tokens.json`, `manifest.json`, `components/index.d.ts` and `design-system.json` are sources for tools: hand them over. `components/<Comp>/README.md` is the long-form second read a card links to; `SKILL.md` and `artifact-type/` beside them are authoring guidance, not needed to consume the system.

## Index (generated — do not edit)

**Tokens**

- `api/tokens.md` — Every token: surface, text, fill, border, palette, type, spacing, radius, shadow, letter-spacing. (13.5k)

**Icons and assets**

- `api/assets/Industrias.md` — 6 files, by asset id. (1.1k)

**Components** (`api/components/<Comp>.md`, 19; 3 of them showcase pages)

- **Core**: `Badge` — Etiqueta breve en mayúsculas para estados y categorías · `Button` — Botón de acción en píldora, con el nodo circular a la derecha que contiene la flecha (Regla 11) · `Card` — Card con ícono v2, motivo de órbitas y flecha (Regla 14) · `IconButton` — Botón circular de solo ícono, con objetivo táctil de 44 px y label obligatorio · `Metrica` — Composición de signo, cifra, unidad y etiqueta (Regla 01) · `Tag` — Etiqueta removible para filtros y listas de socios
- **Feedback**: `Dialog` — Diálogo modal · `Toast` — Aviso breve con role="status" · `Tooltip` — Etiqueta emergente
- **Forms**: `Checkbox` — Casilla con input nativo, objetivo táctil de 44 px y tilde dibujada en SVG, no un carácter de texto · `Input` — Campo de texto con contorno 1,5 px (5,1:1) y foco de dos capas: contorno teal más halo cian · `Radio` — Opción única con input nativo y objetivo táctil de 44 px · `Select` — Lista desplegable nativa con el mismo contorno y foco que Input · `Switch` — Interruptor con input nativo y role="switch"
- **Navigation**: `Paneles` — Fila de paneles encabezados por un número grande, en reemplazo de las pestañas (Regla 13) · `Tabs` — Pestañas con teclado completo: flechas, Home y End mueven el foco y la selección, y el panel queda enlazado por aria-controls
- **Brand**: `Favicon` (showcase page) — Favicon · `Lockups` (showcase page) — Lockups · `Logo` (showcase page) — Logo
