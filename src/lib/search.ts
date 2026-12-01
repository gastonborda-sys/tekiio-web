// Buscador del header (G2). ref: Main.dc.html:L1916-L2001. Índice derivado del contenido (getSiteData): industrias (8), soluciones, métricas, casos, oficinas y páginas visibles.
import type { SiteData } from './data/types';
import { caseSlug } from './cases';
export type Entry = { sec: string; title: string; text: string; kw: string; path: string; anchor?: string };
export const SEC_ORDER = ['Industrias', 'Soluciones', 'Casos de éxito', 'Tekiio', 'Oficinas', 'Páginas']; // ref: L1933
export const norm = (t: string) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export function buildIndex(d: SiteData): Entry[] {
  return [
    ...d.industries.map((p): Entry => ({ sec: 'Industrias', title: p.label, text: `Experiencia en ${p.label.toLowerCase()} con Oracle NetSuite`, kw: p.kw, path: `/industrias/${p.slug}` })),
    ...d.integr.map((x): Entry => ({ sec: 'Soluciones', title: x[0], text: x[1], kw: x[2], path: '/soluciones/conect' })),
    { sec: 'Soluciones', title: 'Localizaciones fiscales', text: 'Impuestos, facturación electrónica y reportes locales en cada país', kw: 'impuestos fiscal factura electronica reportes latinoamerica paises', path: '/soluciones' },
    { sec: 'Soluciones', title: 'Integraciones y evolución', text: 'Más allá del ERP: integraciones, automatizaciones y desarrollos específicos', kw: 'erp netsuite automatizacion desarrollo conectores', path: '/soluciones/conect' },
    { sec: 'Tekiio', title: 'Tecnología global, conocimiento de tu realidad', text: 'Go global. Act local. Implementamos soluciones y conectamos tu operación', kw: 'quienes somos nosotros tekiio go global act local', path: '' },
    ...d.solItems.map((it): Entry => ({ sec: 'Soluciones', title: it.name, text: it.brief, kw: `${it.g === 0 ? 'localizaciones fiscales latam' : 'soluciones especializadas'} soluciones oracle netsuite`, path: it.path })),
    ...d.metrics.map((m): Entry => ({ sec: 'Tekiio', title: `${m.sign}${m.v}${m.unit} ${m.label}`, text: 'Tekiio en cifras', kw: 'cifras numeros metricas', path: '', anchor: 'bar' })),
    ...d.cases.map((c): Entry => ({ sec: 'Casos de éxito', title: c.name, text: c.sol, kw: `cliente caso resultado ${c.kw}`, path: `/casos-de-exito/${caseSlug(c)}` })),
    { sec: 'Tekiio', title: 'Hablemos sobre tu próximo paso', text: 'Hablar con un experto: entender tu contexto, diseñar la solución, impulsar resultados', kw: 'contacto experto consulta demo', path: '/contacto' },
    ...d.offices.map((o): Entry => ({ sec: 'Oficinas', title: `${o[0]} · ${o[1]}`, text: `Oficina de Tekiio en ${o[1]}`, kw: 'sede pais ciudad', path: '', anchor: 'ftr' })),
    ...d.nav.footer.filter((f) => f.visible && !f.url.startsWith('/legales')).map((f): Entry => ({ sec: 'Páginas', title: f.label, text: 'Página del sitio', kw: f.url === '/contacto' ? 'contacto contactar escribinos formulario consulta direccion horarios telefono mapa' : '', path: f.url })),
  ];
}
const tokens = (q: string, syn: Record<string, string>) => norm(q).split(/[^a-z0-9+]+/).filter(Boolean).map((t) => [t].concat((syn[t] || '').split(' ').filter(Boolean)));
export function searchRun(index: Entry[], syn: Record<string, string>, q: string): Entry[] {
  const toks = tokens(q, syn); if (!toks.length) return []; const out: { e: Entry; i: number; score: number }[] = [];
  index.forEach((e, i) => {
    const T = norm(e.title), X = norm(e.text), K = norm(e.kw); let total = 0;
    for (const alts of toks) {
      let best = 0;
      for (const t of alts) {
        let sc = 0;
        if (T.split(/[^a-z0-9+]+/).some((w) => w.indexOf(t) === 0)) sc = 12; else if (T.includes(t)) sc = 7; else if (K.split(' ').some((w) => w.indexOf(t) === 0)) sc = 5; else if (K.includes(t)) sc = 3; else if (X.includes(t)) sc = 2;
        if (alts[0] !== t) sc = Math.max(0, sc - 2); if (sc > best) best = sc;
      }
      if (!best) return; total += best;
    }
    out.push({ e, i, score: total });
  });
  return out.sort((a, b) => b.score - a.score || a.i - b.i).map((o) => o.e);
}
export function hlParts(text: string, q: string) {
  const n = norm(text), toks = norm(q).split(/[^a-z0-9+]+/).filter(Boolean), mark = new Array(text.length).fill(false);
  toks.forEach((t) => { let i = n.indexOf(t); while (i >= 0) { for (let k = i; k < i + t.length && k < mark.length; k++) mark[k] = true; i = n.indexOf(t, i + t.length); } });
  const parts: { t: string; c: string }[] = []; let cur = '', m = false;
  for (let i = 0; i < text.length; i++) { if (mark[i] !== m && cur) { parts.push({ t: cur, c: m ? 'm' : '' }); cur = ''; } m = mark[i]; cur += text[i]; }
  if (cur) parts.push({ t: cur, c: m ? 'm' : '' }); return parts.length ? parts : [{ t: text, c: '' }];
}
