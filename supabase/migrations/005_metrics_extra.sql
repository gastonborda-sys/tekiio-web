-- Indicadores: texto descriptivo (hover) y marca «va primero» (p. ej. «+20 Años de experiencia»).
alter table metrics add column if not exists description i18n;
alter table metrics add column if not exists featured boolean not null default false;
-- Hero: tipo de slide (ai | map | photo | graph); el slide de IA no tiene imagen ni video.
alter table hero_slides add column if not exists kind text not null default 'photo';
alter table hero_slides alter column image_id drop not null;
alter table hero_slides alter column video_id drop not null;
