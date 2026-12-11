-- ABM de clientes (logos del carrusel). Ver docs/abm/README_CLIENTES.md. Idempotente.
create table if not exists clients (
  id            uuid primary key default gen_random_uuid(),
  code          text not null unique,                       -- ID estable C01–C120 (no se regenera)
  name          text not null,
  logo_url      text,                                       -- ruta pública del asset aprobado (null = sin archivo)
  logo_state    text not null default 'sin_archivo' check (logo_state in ('archivo','enlace_pendiente','sin_archivo')),
  logo_candidate text,                                      -- enlace candidato/fuente (referencia de revisión, no se publica)
  white_logo    boolean not null default false,
  scope         text not null default 'por_pais' check (scope in ('global','por_pais')),
  countries     text[] not null default '{}',               -- ISO-2 confirmados; global = lista vacía
  countries_pending text[] not null default '{}',           -- propuestos / «dato por validar» (evidencia interna)
  country_status text not null default 'pendiente' check (country_status in ('verificado','parcial','pendiente')),
  use           text not null default 'carrusel_home' check (use in ('carrusel_home','solo_caso')),
  case_code     text,                                       -- vínculo aparte al caso de éxito (no se infiere)
  status        text not null default 'borrador' check (status in ('borrador','activo','archivado')),  -- baja = archivado (lógica)
  blocked       boolean not null default false,             -- bloqueo contractual (C03): nunca público
  orden         int not null default 0,
  dark_tone     boolean not null default false,
  industry      text,
  size_range    text,                                       -- rango numérico; null si «por confirmar» (no se usa en filtros)
  size_status   text not null default '',
  size_note     text,
  updated_at    timestamptz not null default now()
);
create table if not exists client_evidence (                -- interno: fuentes y notas de revisión (sin lectura pública)
  client_id uuid primary key references clients(id) on delete cascade,
  note text, sources text[] not null default '{}', size_source text
);
alter table clients enable row level security; alter table client_evidence enable row level security;
drop policy if exists clients_read on clients;  create policy clients_read  on clients for select using (status = 'activo' and not blocked);
drop policy if exists clients_write on clients; create policy clients_write on clients for all to authenticated using (app.can_content('editar')) with check (app.can_content('editar'));
drop policy if exists clients_staff_read on clients; create policy clients_staff_read on clients for select to authenticated using (app.can_content('ver'));
drop policy if exists evidence_staff on client_evidence; create policy evidence_staff on client_evidence for all to authenticated using (app.can_content('editar')) with check (app.can_content('editar'));

grant select on clients to anon, authenticated;
grant insert, update, delete on clients to authenticated;
grant select, insert, update, delete on client_evidence to authenticated;
notify pgrst, 'reload schema';
