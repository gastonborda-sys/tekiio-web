'use client';
// ref: Main.dc.html:L1518-L1539 (filtros + grilla + vacío) · captura *-casos
import { useState } from 'react';
import { CaseCard } from './CaseCard';
import { filterCases, filterOptionsOf, solTagsOf, type Case, type Filters } from '@/lib/cases';
const EMPTY: Filters = { q: '', ind: '', cty: '', size: '', sol: '' };
export function CaseCatalog({ lang, cases, sizes }: { lang: string; cases: Case[]; sizes: [string, string][] }) {
  const [f, setF] = useState<Filters>(EMPTY); const list = filterCases(cases, f); const filterOptions = filterOptionsOf(cases); const solTags = solTagsOf(cases); const set = (k: keyof Filters) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="vx">
      <form className="csf" role="search" aria-label="Buscar casos de éxito" onSubmit={(e) => e.preventDefault()}>
        <label className="csf-q" htmlFor="cs-q">¿Qué querés resolver en tu empresa?<input id="cs-q" type="search" placeholder="Ej.: facturación electrónica en Brasil, automatizar cuentas a pagar…" value={f.q} onChange={set('q')} /></label>
        <label>Industria<select value={f.ind} onChange={set('ind')}><option value="">Todas</option>{filterOptions.ind.map((o) => <option key={o} value={o}>{o}</option>)}</select></label>
        <label>País<select value={f.cty} onChange={set('cty')}><option value="">Todos</option>{filterOptions.cty.map((o) => <option key={o} value={o}>{o}</option>)}</select></label>
        <label>Tamaño de empresa<select value={f.size} onChange={set('size')}><option value="">Todos</option>{sizes.map((z) => <option key={z[0]} value={z[0]}>{z[1]}</option>)}</select></label>
        <label>Solución<select value={f.sol} onChange={set('sol')}><option value="">Todas</option>{solTags.map((o) => <option key={o} value={o}>{o}</option>)}</select></label>
        <div className="csf-r" style={{ gridColumn: '1/-1' }}><span aria-live="polite">{list.length} {list.length === 1 ? 'caso' : 'casos'}</span><button type="button" className="csf-x" onClick={() => setF(EMPTY)}>Limpiar filtros</button></div>
      </form>
      <ul className="vg">{list.map((c, k) => <CaseCard key={c.id} c={c} lang={lang} k={k} />)}</ul>
      {list.length === 0 && <p className="vempty">No encontramos casos con esos criterios. Probá con otras palabras o limpiá los filtros.</p>}
    </div>
  );
}
