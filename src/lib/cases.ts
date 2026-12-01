// Casos (semilla: cases.json + case_det.json). ref: Main.dc.html:L2020-L2104
import cases from '@/data/cases.json';
import det from '@/data/case_det.json';
import metrics from '@/data/metrics.json';
import ic from '@/data/ic.json';
import { img } from './content';
import { CASE_SLUGS } from './slugs';
export type Case = { id: string; img?: string; logo?: string; lh?: number; name: string; ind: string; emp: number; cty: string; sol: string; kw: string };
export type CaseBlock = { h: string; t?: string; items: [string, string][] };
export type CaseDet = { intro?: string; blocks: CaseBlock[]; res?: string; cta?: string };
export const CASES = cases as Case[];
export const CASE_DET = det as unknown as Record<string, CaseDet>;
export const caseSlug = (c: Case) => CASE_SLUGS[c.id] ?? c.id;
export const caseBySlug = (slug: string) => CASES.find((c) => caseSlug(c) === slug);
export const iconOf = (k: string) => img((ic as Record<string, string>)[k] ?? (ic as Record<string, string>).apps); // clave inexistente → apps (SPEC §4)
export const caseImage = (c: Case) => c.img || metrics[(CASES.indexOf(c) + 1) % metrics.length]!.img; // ref: cxVals L2851
export const norm = (t: string) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const uniq = (a: string[]) => a.filter((v, i) => v && a.indexOf(v) === i);
export const solTags = uniq(CASES.flatMap((c) => [c.sol.includes('NetSuite') ? 'NetSuite' : '', c.sol.includes('localización') ? 'localización' : '', c.sol.includes('integración') ? 'integración' : '', c.sol.includes('cuentas a pagar') ? 'cuentas a pagar' : '']));
export const filterOptions = { ind: uniq(CASES.map((c) => c.ind)), cty: uniq(CASES.map((c) => c.cty)) };
export type Filters = { q: string; ind: string; cty: string; size: string; sol: string };
/** ref: csFiltered L2794 */
export function filterCases(f: Filters): Case[] {
  const q = norm(f.q).split(/\s+/).filter((w) => w.length > 2); const min = +(f.size || 0);
  return CASES.filter((c) => {
    if (f.ind && c.ind !== f.ind) return false; if (f.cty && c.cty !== f.cty) return false;
    if (f.sol && !c.sol.includes(f.sol)) return false; if (min && !(c.emp > min)) return false;
    if (q.length) { const h = norm([c.name, c.ind, c.cty, c.sol, c.kw].join(' ')); if (!q.some((w) => h.includes(w.slice(0, Math.max(4, w.length - 2))))) return false; }
    return true;
  });
}
