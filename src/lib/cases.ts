// Casos: tipos y helpers puros (los datos vienen de getSiteData()). ref: Main.dc.html:L2020-L2104, csFiltered L2794, cxVals L2851
import { CASE_SLUGS } from './slugs';
import type { Case, SiteData } from './data/types';
export type { Case, CaseBlock, CaseDet } from './data/types';
export const caseSlug = (c: Case) => CASE_SLUGS[c.id] ?? c.id;
export const caseBySlug = (cases: Case[], slug: string) => cases.find((c) => caseSlug(c) === slug);
export const caseImage = (d: Pick<SiteData, 'cases' | 'metrics'>, c: Case) => c.img || d.metrics[(d.cases.indexOf(c) + 1) % d.metrics.length]!.img;
export const norm = (t: string) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const uniq = (a: string[]) => a.filter((v, i) => v && a.indexOf(v) === i);
export const solTagsOf = (cases: Case[]) => uniq(cases.flatMap((c) => [c.sol.includes('NetSuite') ? 'NetSuite' : '', c.sol.includes('localización') ? 'localización' : '', c.sol.includes('integración') ? 'integración' : '', c.sol.includes('cuentas a pagar') ? 'cuentas a pagar' : '']));
export const filterOptionsOf = (cases: Case[]) => ({ ind: uniq(cases.map((c) => c.ind)), cty: uniq(cases.map((c) => c.cty)) });
export type Filters = { q: string; ind: string; cty: string; size: string; sol: string };
export function filterCases(cases: Case[], f: Filters): Case[] {
  const q = norm(f.q).split(/\s+/).filter((w) => w.length > 2); const min = +(f.size || 0);
  return cases.filter((c) => {
    if (f.ind && c.ind !== f.ind) return false; if (f.cty && c.cty !== f.cty) return false;
    if (f.sol && !c.sol.includes(f.sol)) return false; if (min && !(c.emp > min)) return false;
    if (q.length) { const h = norm([c.name, c.ind, c.cty, c.sol, c.kw].join(' ')); if (!q.some((w) => h.includes(w.slice(0, Math.max(4, w.length - 2))))) return false; }
    return true;
  });
}
