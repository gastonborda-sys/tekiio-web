// Punto único de lectura del contenido (servidor). Supabase si hay credenciales; si no (o si falla), semilla local del prototipo.
import { cache } from 'react';
import { localData } from './local';
import { fromRows, TABLES, type Rows } from './db';
import type { SiteData } from './types';
export type * from './types';
const REVALIDATE = 60; // segundos (ISR); la publicación desde el CMS revalida por etiqueta `content`
async function fromSupabase(url: string, key: string): Promise<SiteData> {
  const rows: Rows = {};
  await Promise.all(TABLES.map(async (t) => {
    const r = await fetch(`${url}/rest/v1/${t}?select=*&limit=5000`, { headers: { apikey: key, Authorization: `Bearer ${key}` }, next: { revalidate: REVALIDATE, tags: ['content'] } });
    if (!r.ok) throw new Error(`${t}: HTTP ${r.status}`); rows[t] = await r.json();
  }));
  return fromRows(rows);
}
export const getSiteData = cache(async (): Promise<SiteData> => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return localData();
  try { const d = await fromSupabase(url, key); if (!d.metrics.length || !d.solItems.length) throw new Error('base vacía'); return d; }
  catch (e) { console.error('[Tekiio] Supabase no disponible, uso la semilla local:', e); return localData(); }
});
