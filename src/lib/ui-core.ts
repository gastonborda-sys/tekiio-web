// Traducción de textos fijos (sin React: sirve en servidor y cliente). Clave = texto en español; valor = [en, pt].
import ui from '@/i18n/ui.json';
const D = ui as unknown as Record<string, [string, string]>;
export function tu(lang: string, s: string): string {
  if (lang !== 'en' && lang !== 'pt') return s;
  const core = s.trim(); if (!core) return s;
  const hit = D[core]; if (!hit) return s;
  const i = lang === 'en' ? 0 : 1; const lead = s.slice(0, s.indexOf(core)); const trail = s.slice(lead.length + core.length);
  return lead + hit[i] + trail;
}
