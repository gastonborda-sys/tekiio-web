-- Feedback v2: anclaje a elemento del DOM, audio, edición. Ejecutar en el SQL Editor de cada proyecto (Producción / Testing).
alter table feedback_threads  add column if not exists sel text;            -- selector CSS del elemento anclado
alter table feedback_threads  add column if not exists ax real;             -- posición dentro del elemento (fracción del ancho)
alter table feedback_threads  add column if not exists ay real;             -- (fracción del alto)
alter table feedback_threads  add column if not exists aw real;             -- recuadro: ancho como fracción del elemento
alter table feedback_threads  add column if not exists ah real;             -- recuadro: alto como fracción del elemento
alter table feedback_comments add column if not exists audio_path text;     -- archivo en Storage (bucket feedback-audio)
alter table feedback_comments add column if not exists edited_at timestamptz;
alter table feedback_comments drop constraint if exists feedback_comments_body_check;
alter table feedback_comments drop constraint if exists feedback_comments_body_len;
alter table feedback_comments add constraint feedback_comments_body_len check (char_length(body) <= 2000);
-- Bucket privado para audios (se accede solo desde la API con service role)
insert into storage.buckets (id, name, public) values ('feedback-audio', 'feedback-audio', false) on conflict (id) do nothing;
grant all on all tables in schema public to service_role;
notify pgrst, 'reload schema';
