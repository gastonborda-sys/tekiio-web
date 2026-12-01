-- Alta de usuarios del CMS. Uso:
-- 1) Supabase → Authentication → Users → Add user (email + contraseña, "Auto confirm").
-- 2) Ejecutar:  select app.make_admin('tu@email.com', 'Nombre Apellido');           -- Administrador
--               select app.make_user('editor@email.com', 'Nombre', 'Editor');        -- otro rol
create or replace function app.make_user(p_email text, p_name text, p_role text) returns text
language plpgsql security definer set search_path = public as $$
declare u uuid; r uuid;
begin
  select id into u from auth.users where lower(email) = lower(p_email);
  if u is null then raise exception 'No existe %, crealo primero en Authentication → Users', p_email; end if;
  select id into r from roles where name = p_role;
  if r is null then raise exception 'No existe el rol %', p_role; end if;
  insert into profiles (id, full_name, email, role_id, state) values (u, p_name, lower(p_email), r, 'active')
  on conflict (id) do update set full_name = excluded.full_name, role_id = excluded.role_id, state = 'active';
  return 'ok: ' || p_email || ' → ' || p_role;
end $$;
create or replace function app.make_admin(p_email text, p_name text) returns text
language sql security definer set search_path = public as $$ select app.make_user(p_email, p_name, 'Administrador') $$;
revoke all on function app.make_user(text,text,text), app.make_admin(text,text) from public, anon, authenticated;
