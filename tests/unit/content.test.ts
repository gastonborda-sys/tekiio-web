import { describe, expect, it } from 'vitest';
import { filterCases } from '@/lib/cases';
import { buildIndex, searchRun } from '@/lib/search';
import { localData } from '@/lib/data/local';
// Conteos de docs/INVENTARIO.md §3 (si cambian los datos semilla, estos tests avisan)
const d = localData();
describe('semilla', () => {
  it('conteos', () => {
    expect(d.trust.length).toBe(44); expect(d.industries.length).toBe(8); expect(d.cases.length).toBe(7); expect(d.solItems.length).toBe(20); expect(d.countries.length).toBe(242);
    expect(d.legal.map((l) => l.articles.length)).toEqual([12, 4, 5]); expect(d.metrics.length).toBe(5); expect(d.hero.length).toBe(3);
  });
  it('filtros de casos', () => {
    const f = { q: '', ind: '', cty: '', size: '', sol: '' };
    expect(filterCases(d.cases, f).length).toBe(7);
    expect(filterCases(d.cases, { ...f, cty: 'Brasil' }).map((c) => c.id)).toEqual(['telcomnfe']);
    expect(filterCases(d.cases, { ...f, q: 'facturas proveedores' }).length).toBeGreaterThan(0);
  });
  it('búsqueda con sinónimos', () => {
    const idx = buildIndex(d);
    expect(searchRun(idx, d.syn, 'banco').some((e) => /banca/i.test(e.title))).toBe(true);
    expect(searchRun(idx, d.syn, 'zzzz')).toEqual([]);
  });
});
