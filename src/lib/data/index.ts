// Punto único de lectura del contenido (servidor). Supabase si hay credenciales; si no (o si falla), semilla local del prototipo.
import { cache } from 'react';
import { localData } from './local';
import { fromRows, TABLES, type Rows } from './db';
import { translateData } from './translate';
import type { SiteData } from './types';
import type { Lang } from '@/lib/i18n';
export type * from './types';
const REVALIDATE = 60; // segundos (ISR); la publicación desde el CMS revalida por etiqueta `content`
const OPTIONAL = new Set(['clients']); // tabla nueva (migración 006): si aún no existe, el sitio usa el carrusel de trust_logos
type Source = { rows: Rows } | { local: true };
async function fromSupabase(url: string, key: string): Promise<Rows> {
  const rows: Rows = {};
  // Las claves nuevas (`sb_publishable_…`) no son JWT: van solo en `apikey`. Las anon JWT clásicas también llevan Authorization.
  const headers: Record<string, string> = key.startsWith('sb_') ? { apikey: key } : { apikey: key, Authorization: `Bearer ${key}` };
  await Promise.all(TABLES.map(async (t) => {
    const r = await fetch(`${url}/rest/v1/${t}?select=*&limit=5000`, { headers, next: { revalidate: REVALIDATE, tags: ['content'] } });
    if (!r.ok) { if (OPTIONAL.has(t)) { rows[t] = []; return; } throw new Error(`${t}: HTTP ${r.status}`); } rows[t] = await r.json();
  }));
  return rows;
}
async function load(): Promise<Source> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim(), key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) return { local: true };
  try { const rows = await fromSupabase(url, key); const d = fromRows(rows); if (!d.metrics.length || !d.solItems.length) throw new Error('base vacía'); return { rows }; }
  catch (e) { console.error('[Tekiio] Supabase no disponible, uso la semilla local:', e instanceof Error ? e.message : e); return { local: true }; }
}
// Una sola lectura compartida por todas las páginas del proceso (evita 129 × 31 consultas en el build); se renueva cada REVALIDATE segundos.
let shared: { at: number; p: Promise<Source>; by: Map<string, SiteData> } | null = null;
/** Contenido en el idioma pedido (es por defecto). Lo que no tenga traducción cae al español. */
export const getSiteData = cache(async (lang: Lang | string = 'es'): Promise<SiteData> => {
  if (!shared || Date.now() - shared.at > REVALIDATE * 1000) shared = { at: Date.now(), p: load(), by: new Map() };
  const hit = shared.by.get(lang); if (hit) return hit;
  const src = await shared.p;
  const d = translateData('rows' in src ? fromRows(src.rows, lang) : localData(), lang);
  shared.by.set(lang, d); return d;
});
