-- ============================================================================
-- Tekiio Web — Esquema Supabase PROPUESTO (Fase 2). NO ejecutar hasta aprobación.
-- Cubre todas las filas de docs/INVENTARIO.md + brechas de docs/cms-brechas.md.
-- Convenciones:
--   * i18n: columnas tipo `i18n` = jsonb {"es":"..","en":"..","pt":".."} (ES obligatorio al publicar).
--   * `orden` (int) y `activo` (bool) en todo lo ordenable/ocultable (SPEC §4).
--   * Dos entornos = dos proyectos Supabase con ESTE mismo esquema (Testing / Producción).
--     El "estado" por entorno del CMS v2 (En Testing / Publicado) se reduce a draft|published|changed
--     dentro de cada base; la promoción Testing→Producción es un proceso aparte (ver plan, decisión D1).
--   * Lectura pública del front: SOLO lo publicado (snapshots) + configuración global activa.
-- Fuente de líneas: reference/Main.dc.html (v65).
-- ============================================================================

-- ---------- 0. Tipos y utilidades --------------------------------------------
create schema if not exists app;

create or replace function app.i18n_ok(j jsonb) returns boolean
language sql immutable as $$
  select j is null or (jsonb_typeof(j) = 'object'
         and not exists (select 1 from jsonb_object_keys(j) k where k not in ('es','en','pt')))
$$;
create domain i18n as jsonb check (app.i18n_ok(value));
create domain lang as text check (value in ('es','en','pt'));

create type content_kind    as enum ('page','solution','industry','case','resource');
create type content_status  as enum ('draft','published','changed');       -- 'changed' = "Cambios sin publicar"
create type lang_state      as enum ('none','draft','ok','old');           -- 'old' = traducción desactualizada
create type media_kind      as enum ('image','svg','pdf','video_url');
create type nav_area        as enum ('header','footer_menu','footer_legal');
create type lead_status     as enum ('new','read');
create type delivery_status as enum ('pending','sent','failed');
create type user_state      as enum ('active','invited','suspended','revoked');

create or replace function app.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ---------- 1. Acceso: usuarios, roles, auditoría (CMS: Usuarios y permisos) ---
create table roles (
  id          uuid primary key default gen_random_uuid(),
  name        text not null unique,
  description text,
  is_system   boolean not null default false,        -- Administrador: no editable
  activo      boolean not null default true,
  -- matriz de CMS v2: {"leads":{"ver":true,"editar":true,"eliminar":false},"c_pag":{...},"multimedia":{...},"config":{...}}
  perms       jsonb not null default '{}'::jsonb
);

create table profiles (                                -- 1:1 con auth.users (email + contraseña, SIN MFA)
  id            uuid primary key references auth.users(id) on delete cascade,
  full_name     text not null,
  email         text not null unique,
  role_id       uuid not null references roles(id),
  state         user_state not null default 'invited',
  last_login_at timestamptz,
  created_at    timestamptz not null default now()
  -- NOTA: el CMS v2 restringe a @tekiio.com y tenía columna MFA: se elimina MFA (decisión cerrada). Dominio: ver pregunta D6.
);

create or replace function app.can(p_module text, p_action text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select (r.perms -> p_module ->> p_action)::boolean
                   from profiles p join roles r on r.id = p.role_id
                   where p.id = auth.uid() and p.state = 'active' and r.activo), false)
         or exists (select 1 from profiles p join roles r on r.id = p.role_id
                    where p.id = auth.uid() and p.state = 'active' and r.is_system and r.name = 'Administrador')
$$;

create or replace function app.can_content(p_action text) returns boolean
language sql stable as $$
  select app.can('c_pag',p_action) or app.can('c_sol',p_action) or app.can('c_ser',p_action)
      or app.can('c_ind',p_action) or app.can('c_cas',p_action) or app.can('c_rec',p_action)
$$;

create table audit_log (
  id         bigserial primary key,
  at         timestamptz not null default now(),
  user_id    uuid references profiles(id),
  action     text not null,                           -- create|update|delete|publish|login|export...
  entity     text not null,
  entity_id  text,
  detail     jsonb
);

-- ---------- 2. Configuración global -----------------------------------------
create table languages (                                -- LANGS (L1767). Brecha 7
  code        lang primary key,
  name        text not null,                           -- Español / English / Português
  short       text not null,                           -- ES / EN / PT
  is_main     boolean not null default false,
  activo      boolean not null default false,          -- PT inactivo hoy
  orden       int not null default 0
);

create table site_settings (                            -- clave/valor: lo que no justifica tabla
  key         text primary key,
  value       jsonb not null,
  updated_at  timestamptz not null default now()
);
-- Claves previstas: contact_email (marketing@tekiio.com), show_lang_selector, header_cta{label,url},
-- footer_claim, copyright, show_services (SHOW_SERVICES=false), company_size_buckets [100,200,500,1000],
-- cookie_banner{text,labels,policy_url}, consent_mode_default, ga4_id, gtm_id,
-- email_confirmation{sender_name,reply_to,subject,body}, turnstile{site_key}, storage_quota_mb.

create table social_links (                              -- Brecha 3: Instagram, LinkedIn, YouTube, FACEBOOK
  id        uuid primary key default gen_random_uuid(),
  network   text not null check (network in ('instagram','linkedin','youtube','facebook')),
  url       text not null check (url ~ '^https://'),
  orden     int not null default 0,
  activo    boolean not null default true
);

create table countries (                                 -- countries.json (242). Brecha 6
  iso         char(2) primary key,
  name        i18n not null,                           -- ES hoy; EN/PT por CMS
  dial        text not null,                           -- sin '+'
  flag_path   text,                                    -- SVG en Storage (regla: banderas SVG, nunca raster) — ver D4
  orden       int not null default 0
);

create table offices (                                   -- OFFICES + GLOBE (L1889–1893). Brecha 1 y 9
  id          uuid primary key default gen_random_uuid(),
  country_iso char(2) not null references countries(iso),
  city        i18n not null,                           -- "Santiago de Chile", "Miami, FL"
  address     i18n,
  hours       jsonb,                                   -- por día; hoy NO se muestra en el front
  email       text,
  phone       text,                                    -- OCULTO por ahora (flag phone_public)
  phone_public boolean not null default false,
  lat         numeric(8,4) not null,                   -- globo
  lon         numeric(8,4) not null,
  map_url     text,                                    -- embed/imagen (hoy NO se muestra)
  show_in_footer boolean not null default true,
  show_in_globe  boolean not null default true,
  show_in_about  boolean not null default true,
  orden       int not null default 0,
  activo      boolean not null default true
);

create table nav_items (                                 -- NAV (L1886) + FOOT (L1888) + legales del footer
  id        uuid primary key default gen_random_uuid(),
  area      nav_area not null,
  label     i18n not null,
  url       text not null check (url ~ '^(/|https://)'),
  col_key   text,                                      -- solo CMS v2 footer en columnas (ver contradicción C-12)
  orden     int not null default 0,
  visible   boolean not null default true,
  action    text check (action in ('open_cookie_settings')) -- "Configurar cookies" abre el banner, no una ruta
);

-- ---------- 3. Multimedia ----------------------------------------------------
create table media_folders (
  id    uuid primary key default gen_random_uuid(),
  name  text not null unique check (char_length(name) <= 40),
  orden int not null default 0
);

create table media_assets (                              -- Storage (límite free 1 GB) + videos por URL
  id            uuid primary key default gen_random_uuid(),
  folder_id     uuid references media_folders(id) on delete set null,
  kind          media_kind not null,
  name          text not null,                         -- nombre semántico (renombrado desde /_blob/<id>)
  storage_path  text,                                  -- bucket 'media'
  external_url  text check (external_url is null or external_url ~ '^https://(www\.)?(youtube\.com|youtu\.be|vimeo\.com)/'),
  alt           i18n,                                  -- máx 125 en CMS v2
  width         int, height int, bytes bigint,
  sha256        text,
  legacy_blob   text,                                  -- id del prototipo (/_blob/<id>) para el seed
  created_at    timestamptz not null default now(),
  created_by    uuid references profiles(id),
  check ((kind = 'video_url') = (external_url is not null))
);
-- Hero videos del Home son mp4 de 0,2–0,6 MB (reference/assets): ver decisión D5 (SPEC dice "videos solo por URL").

create table icons (                                     -- claves IC → SVG (apps, banca, calidad, clientes, crm, desarrollo, ecom, exp, fiscal, logi, oper, sop, wms)
  key       text primary key,
  media_id  uuid references media_assets(id),
  label     text
);
-- Regla SPEC: clave inexistente → 'apps'. El caso PayJoy usa 'crecimiento' (no existe) — ver C-17.

-- ---------- 4. Registro de contenidos, SEO, versiones y publicación -----------
create table contents (                                  -- CMS v2 "Contenidos": 1 fila por contenido routable/reutilizable
  id          uuid primary key default gen_random_uuid(),
  kind        content_kind not null,
  category    text not null,                           -- Página principal|Institucional|Conversión|Legal|Localización fiscal|Familia NetSuite|Producto Tekiio|Industria|Caso de éxito|Logos y clientes|Métricas...
  name        text not null,
  slug        text,                                    -- null en recursos compartidos
  path        text unique,                             -- '/soluciones/localizaciones-fiscales/chile'
  status      content_status not null default 'draft',
  hidden      boolean not null default false,          -- "Ocultar del sitio"
  lang_state  jsonb not null default '{"es":"draft","en":"none","pt":"none"}', -- por idioma (publicación independiente)
  seo         jsonb not null default '{}'::jsonb,      -- {"es":{"title":"<=60","desc":"<=160","index":true},"en":{..}}
  og_media_id uuid references media_assets(id),
  orden       int not null default 0,
  created_by  uuid references profiles(id),
  updated_by  uuid references profiles(id),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger trg_contents_touch before update on contents for each row execute function app.touch_updated_at();

create table content_versions (                          -- historial / restaurar (CMS v2 editor)
  id          uuid primary key default gen_random_uuid(),
  content_id  uuid not null references contents(id) on delete cascade,
  lang        lang not null,
  note        text,
  snapshot    jsonb not null,                          -- contenido completo denormalizado (entidad + hijos)
  created_by  uuid references profiles(id),
  created_at  timestamptz not null default now()
);

create table content_publications (                      -- versión vigente por idioma: lo que lee el front (ISR)
  content_id   uuid not null references contents(id) on delete cascade,
  lang         lang not null,
  version_id   uuid not null references content_versions(id),
  published_at timestamptz not null default now(),
  published_by uuid references profiles(id),
  primary key (content_id, lang)
);

create table redirects (                                 -- CMS: Redirecciones 301 (+ lista pendiente del sitio anterior)
  id        uuid primary key default gen_random_uuid(),
  from_path text not null unique check (from_path ~ '^/'),
  to_path   text not null check (to_path ~ '^(/|https://)' and to_path <> from_path),
  active    boolean not null default true,
  origin    text not null default 'manual' check (origin in ('manual','auto')),
  created_at timestamptz not null default now()
);

-- ---------- 5. Páginas y secciones (un tipo de sección por bloque del front) ----
create table section_types (                             -- catálogo de tipos; el editor deriva sus campos de `schema`
  key         text primary key,
  label       text not null,
  schema      jsonb not null default '{}'::jsonb,
  in_cms_v2   boolean not null default false           -- false = NO existe en el CMS v2 (hay que crearlo)
);

create table pages (
  content_id    uuid primary key references contents(id) on delete cascade,
  page_key      text not null unique check (page_key in ('home','solutions','industries','cases','about','contact','legal')),
  hero_media_id uuid references media_assets(id)       -- Brecha 8: hero por página (4:1, 1440×360)
);

create table page_sections (
  id          uuid primary key default gen_random_uuid(),
  page_id     uuid not null references pages(content_id) on delete cascade,
  type        text not null references section_types(key),
  key         text not null,                           -- ancla: hero, metrics, trust, industries, cases, close, form...
  name        text not null,
  data        jsonb not null default '{}'::jsonb,      -- {"es":{..campos..},"en":{..}}  (igual que CMS v2 data[lang][sec])
  visible     boolean not null default true,
  optional    boolean not null default false,
  locked      boolean not null default false,
  bg          text not null default 'claro' check (bg in ('claro','oscuro','cream')),
  anchor      text,
  orden       int not null default 0,
  unique (page_id, key)
);

-- ---------- 6. Home: hero, integraciones, métricas, logos, industrias, casos ---
create table integration_groups (                        -- INTEGR (L1916) = nodos del grafo del hero 3 (L1146) = chips de "Conectores" (NSD.conect)
  id          uuid primary key default gen_random_uuid(),
  name        i18n not null,                           -- "Banca + pagos"
  partners    text[] not null default '{}',            -- Mercado Pago, Santander, Itaú, Citibank
  icon_key    text references icons(key),
  keywords    text,                                    -- búsqueda
  orden       int not null default 0
);

create table hero_slides (                               -- 3 slides (L1111–1146). VIDEOS + props videoSrc1..3
  id          uuid primary key default gen_random_uuid(),
  eyebrow     i18n not null,
  title_1     i18n not null,
  title_2     i18n not null,
  lead        i18n not null,
  cta_label   i18n not null,
  cta_url     text,                                    -- hoy onClick=noop (destino pendiente, ver D7)
  image_id    uuid references media_assets(id),
  video_id    uuid references media_assets(id),
  object_pos  text default '60% 50%',                  -- --pos
  with_graph  boolean not null default false,          -- slide 3: grafo de integraciones (INTEGR)
  orden       int not null default 0,
  activo      boolean not null default true
);

create table metrics (                                   -- METRICS (L1758). Home (barra) + Quiénes somos (tarjetas)
  id        uuid primary key default gen_random_uuid(),
  sign      text not null default '',
  value     int  not null,
  unit      text not null default '',
  label     i18n not null,
  image_id  uuid references media_assets(id),
  pos       text default '50% 50%',
  show_home  boolean not null default true,
  show_about boolean not null default true,
  orden     int not null default 0,
  activo    boolean not null default true
);

create table trust_logos (                               -- TRUST (L2121) 43 logos
  id        uuid primary key default gen_random_uuid(),
  name      text not null,
  media_id  uuid not null references media_assets(id),
  dark_tone boolean not null default false,            -- flag 'bk' (logo oscuro)
  case_id   uuid,                                      -- FK abajo (a cases)
  orden     int not null default 0,
  activo    boolean not null default true
);

-- ---------- 7. Soluciones -----------------------------------------------------
create table solution_groups (                           -- SOL_GROUPS (L1796)
  id        text primary key check (id in ('fiscal','esp')),
  label     i18n not null,
  short     i18n not null,
  title     i18n not null,
  text      i18n not null,
  orden     int not null default 0
);

create table solutions (                                 -- SOL_ITEMS (L1815): 7 fiscales + 12 NS + Suite Hospitality = 20
  id          uuid primary key default gen_random_uuid(),
  content_id  uuid unique references contents(id) on delete cascade,
  group_id    text not null references solution_groups(id),
  code        text not null unique,                    -- 'fiscal-ar', 'ns-erp', 'esp-sh' (ids del prototipo)
  name        i18n not null,
  brief       i18n not null,
  country_iso char(2) references countries(iso),       -- solo fiscales (bandera)
  icon_key    text references icons(key),
  ready       boolean not null default true,           -- false → "Próximamente"
  search_keywords text,
  orden       int not null default 0,
  activo      boolean not null default true
);

create table solution_details (                          -- SOL_DETAIL (L1834–1884)
  solution_id  uuid primary key references solutions(id) on delete cascade,
  kicker       i18n, title i18n, descr i18n,
  show_demo    boolean not null default false,         -- botón "Solicitar una demo"
  value_title  i18n, value_text i18n,
  cards_title  i18n,                                   -- "Qué incluye en {país}"
  fin_a        i18n, fin_b i18n, fin_text i18n
);

create table solution_blocks (                           -- bloques de ficha: bullets | cards | flow
  id          uuid primary key default gen_random_uuid(),
  solution_id uuid references solutions(id) on delete cascade,
  group_id    text references solution_groups(id),     -- bloque compartido (FIS_GEN "Qué cubre toda localización")
  type        text not null check (type in ('bullets','cards','flow')),
  title       i18n,
  note        i18n,                                    -- nota del flow
  orden       int not null default 0,
  check ((solution_id is not null) <> (group_id is not null))
);

create table solution_block_items (
  id        uuid primary key default gen_random_uuid(),
  block_id  uuid not null references solution_blocks(id) on delete cascade,
  icon_key  text references icons(key),
  heading   i18n,                                      -- "Gestión de impuestos" (prefijo en negrita)
  body      i18n,
  chips     jsonb,                                     -- {"es":["Clientes",...]} o proveedores
  integration_group_id uuid references integration_groups(id),
  orden     int not null default 0
);

create table process_steps (                             -- STEPS "Cómo trabajamos" (4, globales a todas las fichas)
  id        uuid primary key default gen_random_uuid(),
  icon_key  text references icons(key),
  title     i18n not null, body i18n not null,
  orden     int not null default 0, activo boolean not null default true
);

create table pnp_items (                                 -- PNP "Plug and Play · Beneficios" (4). Texto de cabecera: page_sections(solutions/pnp)
  id        uuid primary key default gen_random_uuid(),
  icon_key  text references icons(key),
  title     i18n not null, body i18n not null,
  orden     int not null default 0, activo boolean not null default true
);

-- ---------- 8. Industrias -----------------------------------------------------
create table industries (                                -- IND8 (8 fichas) + INDS (imagen/ícono). Home carrusel
  id          uuid primary key default gen_random_uuid(),
  content_id  uuid unique references contents(id) on delete cascade,
  label       i18n not null,
  sub         i18n not null,                           -- tarjeta del listado
  need        i18n not null,                           -- bajada del hero de ficha
  image_id    uuid references media_assets(id),
  icon_media_id uuid references media_assets(id),
  in_home_carousel boolean not null default true,
  search_keywords text,                                -- IND_KW
  orden       int not null default 0,
  activo      boolean not null default true
);

create table industry_items (                            -- "El desafío" (des) y "Nuestra propuesta" (prop)
  id          uuid primary key default gen_random_uuid(),
  industry_id uuid not null references industries(id) on delete cascade,
  kind        text not null check (kind in ('challenge','proposal')),
  text        i18n not null,
  icon_key    text references icons(key),              -- hoy asignado por índice (sop,oper,clientes,wms / apps,desarrollo,sop,calidad)
  orden       int not null default 0
);

create table industry_solutions (                        -- "Soluciones relacionadas" (rel)
  industry_id uuid not null references industries(id) on delete cascade,
  solution_id uuid not null references solutions(id) on delete cascade,
  orden       int not null default 0,
  primary key (industry_id, solution_id)
);

create table why_items (                                 -- WHY (3) "Por qué Tekiio" de la ficha de industria
  id        uuid primary key default gen_random_uuid(),
  icon_key  text references icons(key),
  title     i18n not null, body i18n not null,
  orden     int not null default 0, activo boolean not null default true
);

-- ---------- 9. Casos de éxito -------------------------------------------------
create table cases (                                     -- CASES (L2020) + CASOS (home) + CASE_DET
  id            uuid primary key default gen_random_uuid(),
  content_id    uuid unique references contents(id) on delete cascade,
  code          text not null unique,                  -- telcomnfe, xtract, tecnoaccion, betwarrior, flybondi, fch, payjoy
  name          text not null,
  industry_id   uuid references industries(id),        -- ver C-9: el prototipo usa texto libre
  industry_label i18n not null,                        -- "Servicios financieros", "Startups", "Sin fines de lucro"...
  employees     int check (employees is null or employees > 0),   -- 0 del prototipo = desconocido → NULL
  country_iso   char(2) references countries(iso),
  region_label  i18n,                                  -- "América Latina" (no es país)
  solution_summary i18n not null,                      -- 'sol' (tarjeta, KPI y filtro)
  search_keywords text,
  logo_id       uuid references media_assets(id),
  logo_height   int default 30,                        -- lh
  image_id      uuid references media_assets(id),
  video_url     text check (video_url is null or video_url ~ '^https://(www\.)?(youtube\.com|youtu\.be|vimeo\.com)/'),
                                                       -- reemplaza .cx-banner; vacío = banner actual (SPEC §4)
  home_featured boolean not null default false,        -- CASOS home (3)
  home_order    int,
  home_tagline  i18n,                                  -- "Escalabilidad y control para un negocio global."
  intro         i18n,
  result        i18n,
  cta_title     i18n,
  detail_pending boolean not null default false,       -- "La ficha completa está en preparación"
  orden         int not null default 0,
  activo        boolean not null default true
);
alter table trust_logos add constraint trust_logos_case_fk foreign key (case_id) references cases(id);

create table case_blocks (                               -- blocks{h,t,items[icono,texto]}
  id        uuid primary key default gen_random_uuid(),
  case_id   uuid not null references cases(id) on delete cascade,
  heading   i18n not null,
  text      i18n,
  orden     int not null default 0
);
create table case_block_items (
  id        uuid primary key default gen_random_uuid(),
  block_id  uuid not null references case_blocks(id) on delete cascade,
  icon_key  text references icons(key),
  text      i18n not null,
  orden     int not null default 0
);

create table tags (                                      -- filtro "Solución" (hoy derivado por indexOf de texto: C-10)
  id    uuid primary key default gen_random_uuid(),
  name  i18n not null, orden int not null default 0
);
create table case_tags (
  case_id uuid not null references cases(id) on delete cascade,
  tag_id  uuid not null references tags(id) on delete cascade,
  primary key (case_id, tag_id)
);

-- ---------- 10. Quiénes somos -------------------------------------------------
create table differentiators (                           -- AB_DIF (8) "Por qué Tekiio"
  id        uuid primary key default gen_random_uuid(),
  icon_key  text references icons(key),
  title     i18n not null, body i18n not null,
  orden     int not null default 0, activo boolean not null default true
);
-- Chips (Consultoría/Implementación/Evolución), tarjetas Go global/Act local, panel "Presencia global":
-- page_sections de la página 'about' (tipos intro_chips, pillars, presence).

-- ---------- 11. Legales y cookies ----------------------------------------------
create table legal_docs (                                -- privacy | cookies | accessibility (3, con TOC)
  id          uuid primary key default gen_random_uuid(),
  content_id  uuid unique references contents(id) on delete cascade,
  doc_key     text not null unique check (doc_key in ('privacy','cookies','accessibility')),
  title       i18n not null,
  updated_on  date not null,                           -- "Última actualización"
  policy_version text not null,                        -- se registra en consent_log
  orden       int not null default 0
);
create table legal_articles (                            -- 12 artículos privacidad / 4 cookies / 5 accesibilidad
  id        uuid primary key default gen_random_uuid(),
  doc_id    uuid not null references legal_docs(id) on delete cascade,
  heading   i18n not null,
  body      jsonb not null,                            -- {"es":[{"p":".."},{"ul":[{"b":"..","t":".."}]},{"cards":[..]}]}
  orden     int not null default 0
);
create table cookie_categories (                         -- banner (3 filas) + tarjetas de la política de cookies
  key       text primary key check (key in ('essential','analytics','marketing')),
  title     i18n not null,
  banner_desc i18n not null,                           -- texto corto del banner
  policy_desc i18n not null,                           -- texto de la política
  always_on boolean not null default false,
  orden     int not null default 0
);

-- ---------- 12. Formularios, ruteo y leads --------------------------------------
create table forms (                                     -- módulo "Formularios de contacto" (uno por sección)
  id         uuid primary key default gen_random_uuid(),
  key        text not null unique,                     -- 'contact' (hoy); 'work_with_us' a futuro
  name       text not null,
  page_path  text,
  activo     boolean not null default true
);
create table form_reasons (                              -- REASONS (6) ES/EN/PT, ordenable
  id        uuid primary key default gen_random_uuid(),
  form_id   uuid not null references forms(id) on delete cascade,
  label     i18n not null,
  orden     int not null default 0,
  activo    boolean not null default true
);
create table bdr_by_country (                            -- datos PENDIENTES del ABM (no inventar)
  id          uuid primary key default gen_random_uuid(),
  country_iso char(2) not null references countries(iso),
  name        text not null,
  email       text not null,
  phone       text,                                    -- futuro: teléfono según país detectado
  activo      boolean not null default true,
  unique (country_iso, email)
);
create table reason_routes (                             -- destino por motivo: casillas fijas y/o BDR + copias
  id          uuid primary key default gen_random_uuid(),
  reason_id   uuid not null references form_reasons(id) on delete cascade,
  to_emails   text[] not null default '{}',
  cc_emails   text[] not null default '{marketing@tekiio.com,magdalena.chinetti@tekiio.com}',
  use_bdr     boolean not null default true,           -- sin BDR → solo to/cc
  unique (reason_id)
);

create table leads (                                     -- leads (brecha 4)
  id            uuid primary key default gen_random_uuid(),
  form_id       uuid references forms(id),
  reason_id     uuid references form_reasons(id),
  first_name    text not null,
  last_name     text not null,
  company       text not null,
  email         text not null,
  country_iso   char(2) references countries(iso),     -- país elegido en el formulario
  detected_country char(2),                            -- x-vercel-ip-country
  phone_dial    text,
  phone         text,
  interest      text,                                  -- snapshot del motivo
  message       text,
  consent_reply boolean not null,                      -- ver D3 (hoy el front no tiene checkbox de respuesta)
  consent_marketing boolean not null default false,
  lang          lang not null,
  landing       text,
  cta           text,
  utm           jsonb,                                 -- first/last source, campaign
  ip_hash       text,
  status        lead_status not null default 'new',
  routed_to     text[],
  created_at    timestamptz not null default now()
);
create table consent_log (                               -- consentimiento versionado
  id          bigserial primary key,
  lead_id     uuid references leads(id) on delete cascade,
  kind        text not null check (kind in ('reply','marketing','cookies')),
  accepted    boolean not null,
  text_shown  text not null,
  policy_version text not null,
  ip_hash     text,
  at          timestamptz not null default now()
);
create table lead_deliveries (                           -- outbox: el lead se guarda primero, se reintenta el aviso
  id          uuid primary key default gen_random_uuid(),
  lead_id     uuid not null references leads(id) on delete cascade,
  channel     text not null check (channel in ('email','crm')),
  recipient   text,
  status      delivery_status not null default 'pending',
  attempts    int not null default 0,
  last_error  text,
  sent_at     timestamptz
);

-- ---------- 13. Búsqueda del header y mantenimiento -----------------------------
create table search_synonyms (                           -- SYN (L1934); el índice se genera en build desde lo publicado
  term        text primary key,
  expands_to  text not null
);
create table keepalive_log (                             -- cron diario anti-pausa del Supabase free de Testing
  at timestamptz primary key default now()
);

-- ---------- 14. RLS ----------------------------------------------------------------
-- Público (anon): solo lectura de configuración activa y de lo publicado. Escritura: permisos de la matriz de roles.
do $$
declare t text; chk text;
begin
  for t, chk in
    select * from (values
      ('contents','app.can_content(''editar'')'),('content_publications','app.can_content(''publicar'')'),
      ('pages','app.can_content(''editar'')'),('page_sections','app.can_content(''editar'')'),
      ('solution_groups','app.can_content(''editar'')'),('solutions','app.can_content(''editar'')'),('solution_details','app.can_content(''editar'')'),
      ('solution_blocks','app.can_content(''editar'')'),('solution_block_items','app.can_content(''editar'')'),
      ('industries','app.can_content(''editar'')'),('industry_items','app.can_content(''editar'')'),('industry_solutions','app.can_content(''editar'')'),
      ('cases','app.can_content(''editar'')'),('case_blocks','app.can_content(''editar'')'),('case_block_items','app.can_content(''editar'')'),
      ('tags','app.can_content(''editar'')'),('case_tags','app.can_content(''editar'')'),
      ('hero_slides','app.can_content(''editar'')'),('metrics','app.can_content(''editar'')'),('trust_logos','app.can_content(''editar'')'),
      ('why_items','app.can_content(''editar'')'),('differentiators','app.can_content(''editar'')'),('pnp_items','app.can_content(''editar'')'),
      ('process_steps','app.can_content(''editar'')'),('integration_groups','app.can_content(''editar'')'),
      ('legal_docs','app.can_content(''editar'')'),('legal_articles','app.can_content(''editar'')'),
      ('media_assets','app.can(''multimedia'',''editar'')'),('icons','app.can(''multimedia'',''editar'')'),
      ('languages','app.can(''config'',''editar'')'),('site_settings','app.can(''config'',''editar'')'),('social_links','app.can(''config'',''editar'')'),
      ('countries','app.can(''config'',''editar'')'),('offices','app.can(''config'',''editar'')'),('nav_items','app.can(''config'',''editar'')'),
      ('cookie_categories','app.can(''config'',''editar'')'),('forms','app.can(''config'',''editar'')'),('form_reasons','app.can(''config'',''editar'')'),
      ('search_synonyms','app.can(''config'',''editar'')'),('section_types','app.can(''config'',''editar'')')
    ) v(t, chk)
  loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy %I on %I for select using (true)', t||'_read', t);
    execute format('create policy %I on %I for all to authenticated using (%s) with check (%s)', t||'_write', t, chk, chk);
  end loop;
end $$;
-- Refinar en Fase 2: en tablas con `activo`/`visible`/`hidden` la política `_read` debe filtrar lo oculto;
-- site_settings expone solo claves públicas (separar `site_settings_private` para ga/turnstile/emails si hace falta);
-- el front lee contenido por content_publications (snapshot), no por las tablas de trabajo.

-- Privadas (sin lectura pública): leads, consent_log, lead_deliveries, bdr_by_country, reason_routes, redirects (lectura vía edge),
-- profiles, roles, audit_log, content_versions, media_folders, keepalive_log.
do $$
declare t text;
begin
  foreach t in array array['leads','consent_log','lead_deliveries','bdr_by_country','reason_routes','redirects','profiles','roles',
                           'audit_log','content_versions','media_folders','keepalive_log']
  loop
    execute format('alter table %I enable row level security', t);
  end loop;
end $$;
create policy leads_staff_read   on leads for select to authenticated using (app.can('leads','ver'));
create policy leads_staff_update on leads for update to authenticated using (app.can('leads','editar')) with check (app.can('leads','editar'));
create policy leads_staff_delete on leads for delete to authenticated using (app.can('leads','eliminar'));
-- INSERT de leads: solo desde el route handler con service role (valida, anti-spam, enruta). No hay política anon.
create policy consent_staff_read on consent_log for select to authenticated using (app.can('leads','ver'));
create policy deliveries_staff   on lead_deliveries for select to authenticated using (app.can('leads','ver'));
create policy bdr_staff          on bdr_by_country for all to authenticated using (app.can('config','editar')) with check (app.can('config','editar'));
create policy routes_staff       on reason_routes for all to authenticated using (app.can('config','editar')) with check (app.can('config','editar'));
create policy redirects_staff    on redirects for all to authenticated using (app.can('config','editar')) with check (app.can('config','editar'));
create policy versions_staff     on content_versions for select to authenticated using (app.can('contenidos','ver'));
create policy folders_staff      on media_folders for all to authenticated using (app.can('multimedia','ver')) with check (app.can('multimedia','editar'));
create policy profiles_self      on profiles for select to authenticated using (id = auth.uid() or app.can('config','ver'));
create policy profiles_admin     on profiles for all to authenticated using (app.can('config','editar')) with check (app.can('config','editar'));
create policy roles_read         on roles for select to authenticated using (true);
create policy roles_admin        on roles for all to authenticated using (app.can('config','editar')) with check (app.can('config','editar'));
create policy audit_staff        on audit_log for select to authenticated using (app.can('config','ver'));

create view media_usage as                               -- "Dónde se usa" del CMS v2 (derivada; se amplía por tabla)
  select 'hero_slides' src, id::text ref_id, image_id media_id from hero_slides where image_id is not null
  union all select 'industries', id::text, image_id from industries where image_id is not null
  union all select 'cases', id::text, image_id from cases where image_id is not null
  union all select 'trust_logos', id::text, media_id from trust_logos
  union all select 'metrics', id::text, image_id from metrics where image_id is not null
  union all select 'pages', content_id::text, hero_media_id from pages where hero_media_id is not null;


-- ---------- 15. Seeds estructurales (los datos de contenido se cargan en Fase 2 desde reference/data/*.json) ----
insert into languages (code, name, short, is_main, activo, orden) values
  ('es','Español','ES',true,true,1), ('en','English','EN',false,true,2), ('pt','Português','PT',false,false,3);
insert into roles (name, description, is_system, perms) values
  ('Administrador','Acceso total al CMS y a la configuración',true,'{}'),
  ('Editor','Crea, edita y publica contenidos y multimedia',true,
   '{"inicio":{"ver":true},"leads":{"ver":true,"editar":true,"eliminar":false},"analitica":{"ver":true},
     "c_pag":{"ver":true,"crear":true,"editar":true,"eliminar":true,"publicar":true},
     "multimedia":{"ver":true,"crear":true,"editar":true,"eliminar":true},"config":{"ver":false,"editar":false}}');
-- section_types: ver tabla "Tipos de sección" en docs/INVENTARIO.md (se siembran en Fase 2).
