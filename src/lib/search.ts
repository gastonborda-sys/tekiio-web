// Buscador del header (G2). ref: Main.dc.html:L1916-L2001. Índice derivado del contenido (getSiteData): industrias (8), soluciones, métricas, casos, oficinas y páginas visibles.
import type { SiteData } from './data/types';
import { caseSlug } from './cases';
import { tu } from './ui-core';
export type Entry = { sec: string; title: string; text: string; kw: string; path: string; anchor?: string };
export const SEC_ORDER = ['Industrias', 'Servicios', 'Casos de Éxito', 'Tekiio', 'Oficinas', 'Páginas']; // ref: L1933
export const norm = (t: string) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export function buildIndex(d: SiteData, lang = 'es'): Entry[] {
  const t = (x: string) => tu(lang, x);
  return [
    ...d.industries.map((p): Entry => ({ sec: 'Industrias', title: p.label, text: lang === 'es' ? `Experiencia en ${p.label.toLowerCase()} con Oracle NetSuite` : lang === 'en' ? `Experience in ${p.label.toLowerCase()} with Oracle NetSuite` : `Experiência em ${p.label.toLowerCase()} com Oracle NetSuite`, kw: p.kw, path: `/industrias/${p.slug}` })),
    ...d.integr.map((x): Entry => ({ sec: 'Servicios', title: x[0], text: x[1], kw: x[2], path: '/servicios/conect' })),
    { sec: 'Servicios', title: t('Localizaciones'), text: t('Impuestos, facturación electrónica y reportes locales en cada país'), kw: 'impuestos fiscal factura electronica reportes latinoamerica paises', path: '/servicios' },
    { sec: 'Servicios', title: t('Integraciones y evolución'), text: t('Más allá del ERP: integraciones, automatizaciones y desarrollos específicos'), kw: 'erp netsuite automatizacion desarrollo conectores', path: '/servicios/conect' },
    { sec: 'Tekiio', title: t('Tecnología global, conocimiento de tu realidad'), text: t('Go global. Act local. Implementamos soluciones y conectamos tu operación'), kw: 'quienes somos nosotros tekiio go global act local', path: '' },
    ...d.solItems.map((it): Entry => ({ sec: 'Servicios', title: it.name, text: it.brief, kw: `${it.g === 0 ? 'localizaciones latam' : 'soluciones especializadas'} soluciones oracle netsuite`, path: it.path })),
    ...d.metrics.map((m): Entry => ({ sec: 'Tekiio', title: `${m.sign}${m.v}${m.unit} ${m.label}`, text: t('Tekiio en cifras'), kw: 'cifras numeros metricas', path: '', anchor: 'bar' })),
    ...d.cases.map((c): Entry => ({ sec: 'Casos de Éxito', title: c.name, text: c.sol, kw: `cliente caso resultado ${c.kw}`, path: `/casos-de-exito/${caseSlug(c)}` })),
    { sec: 'Tekiio', title: t('Hablemos sobre tu próximo paso'), text: t('Hablar con un experto: entender tu contexto, diseñar la solución, impulsar resultados'), kw: 'contacto experto consulta demo', path: '/contacto' },
    ...d.offices.map((o): Entry => ({ sec: 'Oficinas', title: `${o[0]} · ${o[1]}`, text: lang === 'es' ? `Oficina de Tekiio en ${o[1]}` : lang === 'en' ? `Tekiio office in ${o[1]}` : `Escritório da Tekiio em ${o[1]}`, kw: 'sede pais ciudad', path: '', anchor: 'ftr' })),
    ...d.nav.footer.filter((f) => f.visible && !f.url.startsWith('/legales')).map((f): Entry => ({ sec: 'Páginas', title: f.label, text: t('Página del sitio'), kw: f.url === '/contacto' ? 'contacto contactar escribinos formulario consulta direccion horarios telefono mapa' : '', path: f.url })),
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
