# Supabase — cómo queda conectado (instrucciones para Gaston: 3 pasos)
Orden en CADA proyecto (Testing y Producción), en SQL Editor → New query → pegar → Run (sin RLS automático):
1. `docs/supabase-schema.sql` (ya aplicado en ambos)
2. `supabase/migrations/002_ajustes_front.sql` (nuevo: videos del hero, foto/logo del Home por caso, orden del globo)
3. `supabase/seed.sql` (nuevo: carga TODO el contenido del front; se puede volver a correr sin duplicar)
Luego en Vercel → Settings → Environment Variables (por entorno; sin pasarme las claves):
- `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Production → proyecto `tekiio.web`; Preview/rama `testing` → `tekiio.web-testing`)
Después: Redeploy. Sin las variables el sitio sigue funcionando con la semilla local.

## Cómo funciona
- `src/lib/data/index.ts` → `getSiteData()` lee 31 tablas por la API REST de Supabase (clave anon, RLS: solo lectura pública de contenido) con ISR de 60 s; si falla o faltan variables usa `src/lib/data/local.ts`.
- `src/lib/data/db.ts` convierte filas → la misma forma que consumen los componentes. `tests/unit/db-parity.test.ts` verifica que seed.sql + db.ts == semilla local (`PG_TEST_URL=postgres://… npx vitest run`).
- `scripts/seed.mjs` regenera `supabase/seed.sql` desde `src/data/*.json`.
- Imágenes: `media_assets.storage_path` apunta a `/img/…` del propio sitio; pasan a Supabase Storage cuando exista el CMS de multimedia.
- Copy fijo de cada página (títulos de secciones, CTAs, textos de formulario) sigue en el código; pasa a `page_sections` al construir el editor del CMS.
