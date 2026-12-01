// Buscador del header (G2). ref: Main.dc.html:L1916-L2001 (INTEGR, IND_KW, SEC_ORDER, SYN, SEARCH_INDEX, searchRun, hlParts).
// Índice derivado del contenido (no hardcodeado): industrias (8 con ficha, C-1), soluciones, métricas, casos (7), oficinas y páginas visibles.
import ind8 from '@/data/ind8.json';
import inds from '@/data/inds.json';
import indKw from '@/data/ind_kw.json';
import integr from '@/data/integr.json';
import syn from '@/data/syn.json';
import secOrder from '@/data/sec_order.json';
import metrics from '@/data/metrics.json';
import offices from '@/data/offices.json';
import foot from '@/data/foot.json';
import { SOL_ITEMS } from './solutions';
import { CASES, caseSlug } from './cases';
import { INDUSTRY_SLUGS } from './slugs';
import { FOOT_ROUTES, ROUTES } from './routes';
export type Entry = { sec: string; title: string; text: string; kw: string; path: string; anchor?: string };
export const SEC_ORDER = secOrder as string[];
const SYN = syn as Record<string, string>;
export const norm = (t: string) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export const SEARCH_INDEX: Entry[] = [
  ...ind8.map((p, k): Entry => ({ sec: 'Industrias', title: p.label, text: `Experiencia en ${p.label.toLowerCase()} con Oracle NetSuite`, kw: (indKw as Record<string, string>)[inds[p.k]!.label] ?? '', path: `/industrias/${INDUSTRY_SLUGS[k]}` })),
  ...(integr as [string, string, string][]).map((x): Entry => ({ sec: 'Soluciones', title: x[0], text: x[1], kw: x[2], path: '/soluciones/conect' })),
  { sec: 'Soluciones', title: 'Localizaciones fiscales', text: 'Impuestos, facturación electrónica y reportes locales en cada país', kw: 'impuestos fiscal factura electronica reportes latinoamerica paises', path: '/soluciones' },
  { sec: 'Soluciones', title: 'Integraciones y evolución', text: 'Más allá del ERP: integraciones, automatizaciones y desarrollos específicos', kw: 'erp netsuite automatizacion desarrollo conectores', path: '/soluciones/conect' },
  { sec: 'Tekiio', title: 'Tecnología global, conocimiento de tu realidad', text: 'Go global. Act local. Implementamos soluciones y conectamos tu operación', kw: 'quienes somos nosotros tekiio go global act local', path: '' },
  ...SOL_ITEMS.map((it): Entry => ({ sec: 'Soluciones', title: it.name, text: it.brief, kw: `${it.g === 0 ? 'localizaciones fiscales latam' : 'soluciones especializadas'} soluciones oracle netsuite`, path: it.path })),
  ...metrics.map((m): Entry => ({ sec: 'Tekiio', title: `${m.sign}${m.v}${m.unit} ${m.label}`, text: 'Tekiio en cifras', kw: 'cifras numeros metricas', path: '', anchor: 'bar' })),
  ...CASES.map((c): Entry => ({ sec: 'Casos de éxito', title: c.name, text: c.sol, kw: `cliente caso resultado ${c.kw}`, path: `${ROUTES.cases}/${caseSlug(c)}` })),
  { sec: 'Tekiio', title: 'Hablemos sobre tu próximo paso', text: 'Hablar con un experto: entender tu contexto, diseñar la solución, impulsar resultados', kw: 'contacto experto consulta demo', path: ROUTES.contact },
  ...(offices as [string, string][]).map((o): Entry => ({ sec: 'Oficinas', title: `${o[0]} · ${o[1]}`, text: `Oficina de Tekiio en ${o[1]}`, kw: 'sede pais ciudad', path: '', anchor: 'ftr' })),
  ...(foot as string[]).filter((f) => FOOT_ROUTES[f]).map((f): Entry => ({ sec: 'Páginas', title: f, text: 'Página del sitio', kw: f === 'Contacto' ? 'contacto contactar escribinos formulario consulta direccion horarios telefono mapa' : '', path: ROUTES[FOOT_ROUTES[f]!] })),
];
const tokens = (q: string) => norm(q).split(/[^a-z0-9+]+/).filter(Boolean).map((t) => [t].concat((SYN[t] || '').split(' ').filter(Boolean)));
export function searchRun(q: string): Entry[] {
  const toks = tokens(q); if (!toks.length) return []; const out: { e: Entry; i: number; score: number }[] = [];
  SEARCH_INDEX.forEach((e, i) => {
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
