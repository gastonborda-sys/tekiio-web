# TEKIIO WEB — Ayuda memoria técnica

> Uso interno (Deployday). Lenguaje técnico y llano.
> **Etapa 1:** sitio web (alcance MVP). **Etapa 2:** backend, integración con el CRM, embudo de conversiones, SEO/GEO y optimizaciones, actualización de contenido, bitácora de casos y videos de servicios.

---

# PÁG. 1 — MAPA DE SITIO Y DECISIONES DE PRODUCTO

### El sitio en números

| 6 | 7 | 8 | 7 | 8 | 3 |
|---|---|---|---|---|---|
| vistas principales | localizaciones fiscales | fichas de industria | casos con ficha | oficinas | idiomas (ES · EN · PT) |

### Mapa de sitio

```
HOME ─ hero (3 mensajes + video) · cifras · industrias · casos · CTA · contacto
│
├─ SOLUCIONES
│   ├─ Localizaciones fiscales ─ AR · CL · EC · GT · PA · PY · UY
│   ├─ Soluciones especializadas ─ ERP · Contabilidad · Gestión global · CRM · RR.HH. ·
│   │                              PSA · Conectores · Comercio · Analítica · Infraestructura · Suite Hospitality
│   └─ en cada ficha: bloque Plug and Play + CTA
├─ INDUSTRIAS ─ 8 fichas
├─ CASOS ─ buscador + filtros ─ 7 fichas
│          (TelcomNFe · Xtract · Tecno Acción · BetWarrior · Flybondi · Fundación Chile · PayJoy)
├─ QUIÉNES SOMOS ─ propuesta · 8 diferenciales (n.º 1 Plug and Play) · cifras · presencia global
├─ CONTACTO ─ formulario · datos · globo de presencia
└─ LEGAL ─ política de privacidad · política de cookies

Transversal: buscador interno · selector de idioma ES/EN/PT · banner de cookies · pie con 8 oficinas
```

**Navegación principal:** Soluciones · Industrias · Casos · Quiénes somos + "Hablar con un experto" + buscador + idioma.
**Oficinas:** Buenos Aires · São Paulo · Santiago de Chile · Bogotá · Madrid · Ciudad de México · Montevideo · Miami.

### Decisiones de producto

| Tema | Decisión |
|---|---|
| Catálogo | Un solo grupo "Soluciones especializadas" + localizaciones fiscales por país |
| Contacto | Buzón corporativo de contacto; sin teléfono público |
| Leads | Con BDR asignado → BDR + copia al buzón corporativo. Sin BDR → buzón corporativo *(Etapa 2)* |
| Diseño | Sistema visual propio de marca · íconos y banderas en SVG · ancho completo · mobile first |
| Legal | Privacidad + cookies (Aceptar / Rechazar / Configurar) |

---

# PÁG. 2 — FRONT-END Y CALIDAD TÉCNICA

### Capas del front

```
┌──────────────────────────────────────────────────────┐
│  PRESENTACIÓN   HTML5 semántico · CSS3 con variables │
│                 de diseño (tokens), grid y flex      │
├──────────────────────────────────────────────────────┤
│  COMPONENTES    Biblioteca propia de componentes y   │
│                 estilos CSS reutilizables (botones,  │
│                 tarjetas, métricas, formularios)     │
├──────────────────────────────────────────────────────┤
│  LÓGICA         JavaScript: vistas, filtros,         │
│                 buscador, formulario, estado         │
├──────────────────────────────────────────────────────┤
│  GRÁFICOS       SVG (íconos/banderas) · imágenes ·   │
│                 video · canvas (globo, red de puntos)│
└──────────────────────────────────────────────────────┘
```

### Calidad técnica

| Eje | Enfoque |
|---|---|
| **Responsive** | Mobile first, puntos de corte 768 / 1024 / 1280 / 1440 px, layouts fluidos a ancho completo |
| **Accesibilidad** | Semántica y roles ARIA, foco visible, navegación por teclado, objetivos táctiles ≥ 44 px, compatibilidad con lectores de pantalla, contraste AA |
| **Animación** | CSS + IntersectionObserver, solo `transform` y `opacity`, respeto de "reducir movimiento" |
| **Idiomas** | Español, inglés y portugués con selector y URLs por idioma (`hreflang`) |
| **Peso** | Imágenes AVIF/WebP con `srcset`, video con póster y carga diferida, fuentes WOFF2 con `font-display: swap`, íconos vectoriales |
| **Renderizado** | Páginas pre-generadas (SSG) o renderizadas en servidor (SSR), ver punto siguiente |

### Qué es SSG / SSR y qué es un framework

- **Framework:** conjunto de herramientas y reglas (estructura de carpetas, rutas, build, componentes) sobre el que se construye el sitio. Evita armar todo desde cero y estandariza el trabajo.
- **CSR (renderizado en el navegador):** el servidor entrega una página casi vacía y el navegador arma el contenido con JavaScript. Más lento al inicio y menos legible para buscadores e IA.
- **SSG (generación estática):** las páginas se arman **una vez al publicar** y se sirven como HTML listo desde un CDN. Muy rápido, barato, seguro y ideal para contenido que cambia poco (fichas, industrias, casos).
- **SSR (renderizado en servidor):** la página se arma **en cada visita** en el servidor. Útil para contenido dinámico o personalizado.
- **Híbrido:** SSG para el contenido editorial y SSR / funciones serverless solo donde hace falta (formulario, país del visitante).
- **Por qué importa:** el primer HTML ya trae el contenido completo → mejor SEO, mejor lectura por IA, menor LCP y menos carga en el dispositivo.

### Objetivos de performance (Core Web Vitals)

| LCP | INP | CLS | Lighthouse |
|---|---|---|---|
| < 2,5 s | < 200 ms | < 0,1 | ≥ 90 en las 4 áreas |

### SEO + GEO *(Etapa 2)*

| Capa | Qué incluye |
|---|---|
| **SEO técnico** | URLs limpias por ficha (`/soluciones/localizaciones-fiscales/chile`) · `sitemap.xml` · `robots.txt` · canonical · `hreflang` es/en/pt · metas y Open Graph por página · redirecciones 301 desde el sitio anterior |
| **Datos estructurados (JSON-LD)** | Organization · WebSite · BreadcrumbList · Service · FAQPage · Article (casos) · una entidad por oficina |
| **GEO** (Generative Engine Optimization) | Contenido "respuesta primero" · bloques de preguntas frecuentes · datos y cifras citables con fuente · consistencia de entidad (Tekiio / Oracle NetSuite) · `llms.txt` · política de crawlers de IA (GPTBot, Google-Extended, ClaudeBot, PerplexityBot) |
| **SEO internacional** | Una ficha por país y por industria = intención de búsqueda local ("localización fiscal Chile NetSuite") |
| **Medición** | Google Analytics 4 + Google Tag Manager + Search Console · **Consent Mode v2** (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`) conectado al banner de cookies |
| **Eventos GA4** | `generate_lead` · `cta_click` · `view_solution` · `view_industry` · `view_case` · `search` · `language_change` · `cookie_consent` |

---

# PÁG. 3 — BACKEND Y DATOS *(ETAPA 2)*

> Todo lo de esta página corresponde a la **segunda etapa** del proyecto.

```
 VISITANTE ──► CDN / EDGE (caché + país del visitante en servidor)
                  │
                  ▼
           SITIO (SSG/SSR)
             │                      │
   contenido │                      │ POST /api/leads
             ▼                      ▼
     CMS HEADLESS            API DE LEADS (serverless)
   (textos, fichas,           validación · anti-spam · consentimiento
    casos, oficinas,                │
    idiomas, SEO)                   ▼
                          MOTOR DE RUTEO POR PAÍS
                   (tabla país → BDR + copia al buzón corporativo)
                      │            │             │
                      ▼            ▼             ▼
                    CRM        MAIL / CHAT     BASE DE DATOS
                              (aviso al BDR)   (registro + auditoría)
```

| Pieza | Qué hace |
|---|---|
| **CMS headless** | Contenido editable sin tocar código: soluciones, industrias, casos y su bitácora, oficinas, motivos de contacto, redes, hero por página, textos por idioma y SEO |
| **API de leads** | Recibe el formulario: nombre y apellido separados, teléfono con código de país, **consentimiento registrado** (respuesta y marketing), idioma y página de origen |
| **Ruteo por país** | Tabla editable país → BDR; sin BDR → buzón corporativo |
| **País del visitante** | Se obtiene en el servidor desde el encabezado del CDN: sin servicio de terceros y sin latencia extra |
| **Teléfono del BDR por país** | Se muestra según el país detectado |
| **Integración con el CRM** | La API crea o actualiza el contacto en el CRM; el ruteo es independiente del CRM elegido |
| **Base de datos** | Leads, consentimientos con fecha y versión de política, auditoría |
| **Embudo de conversiones** | Eventos GA4 + registro de origen/campaña (UTM) en cada lead |

### Seguridad y cumplimiento

| Tema | Medida |
|---|---|
| Formulario | Honeypot + captcha invisible, *rate limiting*, validación en servidor |
| Transporte | HTTPS + HSTS · cabeceras de seguridad (CSP, X-Frame-Options, Referrer-Policy) |
| Datos | Cifrado en reposo · mínimo privilegio · secretos fuera del código · copias de seguridad |
| Privacidad | Consentimiento versionado · plazos de conservación · circuito de derechos del titular |
| Normativa | LGPD (Brasil), GDPR (España), Ley 25.326 (Argentina) y equivalentes por país |
| Operación | Entornos dev / staging / producción · CI/CD con revisión · monitoreo y alertas |

---

# PÁG. 4 — PREGUNTAS PROBABLES Y RESPUESTAS CORTAS

| # | Pregunta | Respuesta corta |
|---|---|---|
| 1 | ¿En qué está hecho el sitio? | HTML5, CSS3 y JavaScript sobre una biblioteca propia de componentes y estilos reutilizables. Para producción, un framework con SSG/SSR |
| 2 | ¿Por qué SSG/SSR? | El primer HTML trae el contenido completo: mejor SEO, mejor lectura por IA y menor tiempo de carga |
| 3 | ¿Cómo se administra el contenido? | Con un CMS headless: textos, fichas, casos, oficinas e idiomas sin tocar código *(Etapa 2)* |
| 4 | ¿Qué pasa con el posicionamiento actual? | Mapa de URLs, redirecciones 301 y Search Console desde el día 1 |
| 5 | ¿Cómo se mide? | GA4 + GTM con eventos de conversión, siempre sujeto al consentimiento del banner *(Etapa 2)* |
| 6 | ¿Cumple con privacidad y cookies? | Política propia, banner con 3 categorías y Consent Mode v2; consentimientos guardados con fecha y versión |
| 7 | ¿Qué es GEO? | Optimizar para ser citado por buscadores con IA: contenido "respuesta primero", FAQ, datos estructurados y `llms.txt` |
| 8 | ¿Cómo llega un lead al BDR correcto? | Se detecta el país en el servidor y se consulta la tabla país → BDR, con copia al buzón corporativo *(Etapa 2)* |
| 9 | ¿Qué pasa si el país no tiene BDR? | El lead va al buzón corporativo |
| 10 | ¿Por qué el país se detecta en el servidor? | Evita servicios de terceros, reduce latencia y mantiene la IP dentro de la infraestructura |
| 11 | ¿Cómo evitan el spam? | Honeypot, captcha invisible, *rate limiting* y validación en servidor |
| 12 | ¿Es accesible? | Semántica, ARIA, teclado, foco y objetivos táctiles; objetivo WCAG 2.2 AA |
| 13 | ¿Cómo funciona en celulares? | Mobile first con layouts fluidos y cortes en 768/1024/1280/1440 |
| 14 | ¿Cómo se maneja el multi-idioma? | ES/EN/PT con `hreflang` y contenido por idioma desde el CMS |
| 15 | ¿Qué tan rápido va a ser? | Meta: LCP < 2,5 s, INP < 200 ms, CLS < 0,1, con imágenes AVIF/WebP y video diferido |
| 16 | ¿Con qué CRM se integra? | La integración es de la Etapa 2 y el ruteo es independiente del CRM elegido (NetSuite CRM, HubSpot o Salesforce) |
| 17 | ¿Qué diferencia hay entre Etapa 1 y Etapa 2? | Etapa 1: sitio completo. Etapa 2: backend, CRM, embudo, SEO/GEO, actualización de contenido, bitácora de casos y videos de servicios |
| 18 | ¿Cómo se escala a más países o industrias? | Se agrega una ficha en el CMS; plantilla, SEO y ruteo se heredan |
| 19 | ¿Dónde se aloja y cuánto cuesta mantenerlo? | CDN + sitio estático + funciones serverless: se paga por uso y se reducen costos de infraestructura |
| 20 | ¿Cómo se organiza el trabajo? | Por etapas: primero el sitio, después potenciarlo con datos, integraciones y contenido continuo |
| 21 | ¿Qué es el embudo de conversiones? | El recorrido visita → ficha → formulario → lead, con eventos GA4 en cada paso para ver dónde se pierde gente *(Etapa 2)* |
| 22 | ¿Qué diferencia hay entre SSG, SSR y CSR? | SSG: HTML generado al publicar. SSR: HTML generado en cada visita. CSR: lo arma el navegador con JavaScript |
| 23 | ¿Funciona sin JavaScript o en navegadores viejos? | El contenido base va en HTML y las mejoras se suman encima (*progressive enhancement*); se soportan las últimas versiones de los navegadores principales |
| 24 | ¿Dónde se guardan los datos del formulario y por cuánto tiempo? | En base de datos cifrada, con plazo de conservación definido y circuito para ejercer derechos *(Etapa 2)* |
| 25 | ¿Cómo se actualizan los casos de éxito y las cifras? | Desde el CMS, con una bitácora por caso, sin publicar código nuevo *(Etapa 2)* |
| 26 | ¿Qué pasa si falla el correo o el CRM al enviar un lead? | El lead se guarda primero en la base y se reintenta la notificación; nunca se pierde un contacto *(Etapa 2)* |
| 27 | ¿Aguanta picos de tráfico? | Páginas estáticas en CDN y funciones serverless que escalan solas |
| 28 | ¿Se pueden sumar videos por sección? | Sí: video con póster, carga diferida, subtítulos y transcripción, alojados en una plataforma de streaming *(Etapa 2)* |
| 29 | ¿Cómo se versiona y se publica? | Git con revisión de cambios, CI/CD, entorno de pruebas (staging) y *rollback* inmediato |
| 30 | ¿Cómo se mantiene la coherencia visual al crecer? | Biblioteca de componentes y tokens de diseño: colores, tipografías y espaciados definidos una sola vez |
