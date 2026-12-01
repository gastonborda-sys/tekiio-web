-- 002 · Ajustes del esquema detectados al sembrar el front aprobado (aplicar DESPUÉS de docs/supabase-schema.sql)
-- 1) Los 3 videos del hero son mp4 locales (D-5): nuevo tipo de media.
alter type media_kind add value if not exists 'video_file';
alter table media_assets drop constraint if exists media_assets_check;
alter table media_assets add constraint media_assets_check check ((kind = 'video_url') = (external_url is not null));
-- 2) Casos: el Home usa foto y logo distintos a los del listado (contradicción C-11).
alter table cases add column if not exists home_image_id uuid references media_assets(id);
alter table cases add column if not exists home_logo_id  uuid references media_assets(id);
-- 3) Oficinas: el globo tiene un orden distinto al del footer.
alter table offices add column if not exists globe_order int not null default 0;
-- 4) Estado visible de «Última actualización» por documento legal (texto libre ES/EN/PT).
alter table legal_docs add column if not exists updated_label i18n;
