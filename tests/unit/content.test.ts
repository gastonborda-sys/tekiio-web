import { describe, expect, it } from 'vitest';
import { filterCases, CASES } from '@/lib/cases';
import { SOL_ITEMS } from '@/lib/solutions';
import { searchRun } from '@/lib/search';
import trust from '@/data/trust.json';
import ind8 from '@/data/ind8.json';
import countries from '@/data/countries.json';
import legal from '@/data/legal.json';
// Conteos de docs/INVENTARIO.md §3 (si cambian los datos semilla, estos tests avisan)
describe('semilla', () => {
  it('conteos', () => {
    expect(trust.length).toBe(44); expect(ind8.length).toBe(8); expect(CASES.length).toBe(7); expect(SOL_ITEMS.length).toBe(20); expect(countries.length).toBe(242);
    expect(legal.map((l) => l.articles.length)).toEqual([12, 4, 5]);
  });
  it('filtros de casos', () => {
    expect(filterCases({ q: '', ind: '', cty: '', size: '', sol: '' }).length).toBe(7);
    expect(filterCases({ q: '', ind: '', cty: 'Brasil', size: '', sol: '' }).map((c) => c.id)).toEqual(['telcomnfe']);
    expect(filterCases({ q: 'facturas proveedores', ind: '', cty: '', size: '', sol: '' }).length).toBeGreaterThan(0);
  });
  it('búsqueda con sinónimos', () => {
    expect(searchRun('banco').some((e) => /banca/i.test(e.title))).toBe(true);
    expect(searchRun('zzzz')).toEqual([]);
  });
});
