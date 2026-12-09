// Punto único de lectura del contenido (servidor). Supabase si hay credenciales; si no (o si falla), semilla local del prototipo.
import { cache } from 'react';
import { localData } from './local';
import { fromRows, TABLES, type Rows } from './db';
import type { SiteData } from './types';
export type * from './types';
const REVALIDATE = 60; // segundos (ISR); la publicación desde el CMS revalida por etiqueta `content`
const OPTIONAL = new Set(['clients']); // tabla nueva (migración 006): si aún no existe, el sitio usa el carrusel de trust_logos
async function fromSupabase(url: string, key: string): Promise<SiteData> {
  const rows: Rows = {};
  // Las claves nuevas (`sb_publishable_…`) no son JWT: van solo en `apikey`. Las anon JWT clásicas también llevan Authorization.
  const headers: Record<string, string> = key.startsWith('sb_') ? { apikey: key } : { apikey: key, Authorization: `Bearer ${key}` };
  await Promise.all(TABLES.map(async (t) => {
    const r = await fetch(`${url}/rest/v1/${t}?select=*&limit=5000`, { headers, next: { revalidate: REVALIDATE, tags: ['content'] } });
    if (!r.ok) { if (OPTIONAL.has(t)) { rows[t] = []; return; } throw new Error(`${t}: HTTP ${r.status}`); } rows[t] = await r.json();
  }));
  return fromRows(rows);
}
async function load(): Promise<SiteData> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim(), key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) return localData();
  try { const d = await fromSupabase(url, key); if (!d.metrics.length || !d.solItems.length) throw new Error('base vacía'); return d; }
  catch (e) { console.error('[Tekiio] Supabase no disponible, uso la semilla local:', e instanceof Error ? e.message : e); return localData(); }
}
// Una sola lectura compartida por todas las páginas del proceso (evita 129 × 31 consultas en el build); se renueva cada REVALIDATE segundos.
let shared: { at: number; p: Promise<SiteData> } | null = null;
export const getSiteData = cache(async (): Promise<SiteData> => {
  if (!shared || Date.now() - shared.at > REVALIDATE * 1000) shared = { at: Date.now(), p: load() };
  return shared.p;
});
