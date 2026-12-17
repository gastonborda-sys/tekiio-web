// Traducción por texto: reemplaza en SiteData cada cadena en español que tenga traducción (src/i18n/content.json, generado de docs/i18n/traducciones.json).
// Si la BD ya trae el idioma (`{"en": …}`), db.ts lo usa primero; esto cubre lo que falte y la semilla local. Sin traducción → queda el español.
import dict from '@/i18n/content.json';
import type { SiteData } from './types';
import type { Lang } from '@/lib/i18n';
const D = dict as unknown as Record<string, [string, string]>;
const IDX: Record<string, 0 | 1> = { en: 0, pt: 1 };
export function translateStr(lang: Lang | string, s: string): string {
  const i = IDX[lang]; if (i === undefined) return s;
  const hit = D[s] ?? D[s.trim()]; return hit?.[i] ?? s;
}
// Claves cuyo valor NO se traduce (identificadores, URLs, rutas, códigos).
const SKIP = new Set(['id', 'url', 'target', 'path', 'slug', 'img', 'logo', 'icon', 'image', 'video', 'pos', 'iso', 'key', 'kw', 'rel', 'ic', 'k', 'g', 'name_raw']);
function walk(v: unknown, lang: string, key?: string): unknown {
  if (typeof v === 'string') return key && SKIP.has(key) ? v : translateStr(lang, v);
  if (Array.isArray(v)) return v.map((x) => walk(x, lang, key));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'icons' || k === 'syn' || k === 'trust' ? x : k === 'clients' ? (x as Array<Record<string, unknown>>).map((c) => ({ ...c, industry: typeof c.industry === 'string' ? translateStr(lang, c.industry) : c.industry })) : walk(x, lang, k)]));
  return v;
}
export function translateData(d: SiteData, lang: Lang | string): SiteData { return IDX[lang] === undefined ? d : (walk(d, lang) as SiteData); }
