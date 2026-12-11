-- Herramienta de feedback (solo se activa con NEXT_PUBLIC_FEEDBACK=true). Acceso únicamente vía API con service role: RLS activa y sin políticas.
create table if not exists feedback_users (
  email      text primary key,
  first_seen timestamptz not null default now(),
  last_seen  timestamptz not null default now()
);
create table if not exists feedback_threads (
  id          uuid primary key default gen_random_uuid(),
  num         bigint generated always as identity,
  path        text not null,                                   -- /es/contacto
  lang        text not null,
  bucket      text not null check (bucket in ('m','t','d')),   -- móvil <640, tablet <1024, escritorio
  kind        text not null check (kind in ('pin','box')),
  x           real not null,                                   -- fracción del ancho del documento (0–1)
  y           real not null,                                   -- px desde el tope del documento
  w           real,                                            -- recuadro: fracción del ancho
  h           real,                                            -- recuadro: px
  created_by  text not null,
  created_at  timestamptz not null default now(),
  resolved_tk_by text, resolved_tk_at timestamptz,
  resolved_dd_by text, resolved_dd_at timestamptz
);
create index if not exists feedback_threads_path on feedback_threads(path);
create table if not exists feedback_comments (
  id         uuid primary key default gen_random_uuid(),
  thread_id  uuid not null references feedback_threads(id) on delete cascade,
  author     text not null,
  body       text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index if not exists feedback_comments_thread on feedback_comments(thread_id, created_at);
alter table feedback_users enable row level security;
alter table feedback_threads enable row level security;
alter table feedback_comments enable row level security;

-- Permisos del rol de servicio (proyectos nuevos de Supabase no los otorgan por defecto)
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
alter default privileges in schema public grant all on tables to service_role;
alter default privileges in schema public grant all on sequences to service_role;
notify pgrst, 'reload schema';
