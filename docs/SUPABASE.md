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

## Leads (Fase 4) — variables de entorno del servidor (Vercel, solo Production)
- `SUPABASE_SERVICE_ROLE_KEY` — clave **secret** de `tekiio.web` (NUNCA con prefijo NEXT_PUBLIC). Sin ella `/api/leads` responde 503.
- `RESEND_API_KEY` + `LEADS_FROM` (remitente de un dominio verificado) — email a BDR/marketing/Magdalena. Sin ellas el lead se guarda y la entrega queda `pending` en `lead_deliveries`.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` — Cloudflare Turnstile (decidido); sin las dos, el formulario funciona solo con honeypot + límite por IP.
- `IP_HASH_SALT` — texto aleatorio largo para hashear IPs.
Flujo: valida → honeypot → captcha → rate limit (5/hora/IP) → guarda lead + consent_log → rutea (BDR del país o marketing + Magdalena) → email → registra entrega.

## Herramienta de feedback (solo Testing)
- Migración `supabase/migrations/004_feedback.sql` (tablas `feedback_*`, RLS sin políticas: solo vía API con service role).
- Se activa con `NEXT_PUBLIC_FEEDBACK=true` (variable de build). **Ahora**: activarla en el proyecto actual. **Al crear Testing**: dejarla solo en Preview/rama `testing` y borrarla de Production.
- Quién valida: por dominio del email. `FEEDBACK_TK_DOMAINS` (por defecto `tekiio.com`) y `FEEDBACK_DD_DOMAINS` (dominio de Deployday; sin valor = nadie valida DD). Varios separados por coma.
- Logo Deployday: `public/feedback/dd.svg` (solo la «d» y el punto, 1 color).
- Aviso: el ingreso es solo por email, sin verificación (decisión de Gaston); cualquiera puede escribir un email ajeno.

## ABM de clientes (logos) — migración 006
Orden en Supabase: `docs/supabase-schema.sql` → `migrations/002…006` → `seed.sql` (regenerado con `node scripts/seed.mjs`).
- Tablas `clients` (120 fichas C01–C120, ID estable) y `client_evidence` (fuentes/notas internas, sin lectura pública). El público solo lee `status='activo' and not blocked`.
- Fuente: `docs/abm/` (README, CSV de industria/tamaño, manifiesto). Regenerar JSON local: `node scripts/clients.mjs` → `src/data/clients.json`. Logos nuevos en `public/img/clients/` (48).
- Panel: `/admin/clientes` (buscar, filtrar país/alcance/estado, vista previa por mercado, editar, activar/archivar). Activar exige industria + tamaño + logo + países confirmados.
- Si la tabla no existe todavía, el sitio usa el carrusel legado (`trust_logos`).
