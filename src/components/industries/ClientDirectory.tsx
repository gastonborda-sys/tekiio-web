'use client';
import { useT } from '@/lib/ui';
// Directorio de clientes por industria (ABM). Búsqueda + industria + empleados, mismo patrón que Casos de Éxito (.csf).
import { useState } from 'react';
import { clientOptions, filterClients, type ClientFilters } from '@/lib/clients';
import type { Client } from '@/lib/data/types';
const EMPTY: ClientFilters = { q: '', ind: '', size: '' };
export function ClientDirectory({ clients }: { clients: Client[] }) {
  const tl = useT();
  const [f, setF] = useState<ClientFilters>(EMPTY); const list = filterClients(clients, f); const o = clientOptions(clients);
  const set = (k: keyof ClientFilters) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="vx cdir">
      <h2 className="cdir-h">{tl("Empresas que ya confían en Tekiio")}</h2>
      <form className="csf" role="search" aria-label={tl("Buscar clientes")} onSubmit={(e) => e.preventDefault()}>
        <label className="csf-q" htmlFor="cd-q">{tl("Buscar por empresa o industria")}<input id="cd-q" type="search" placeholder={tl("Ej.: pagos, logística, Rappi…")} value={f.q} onChange={set('q')} /></label>
        <label>{tl("Industria")}<select value={f.ind} onChange={set('ind')}><option value="">{tl("Todas")}</option>{o.ind.map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
        <label>{tl("Cantidad de empleados")}<select value={f.size} onChange={set('size')}><option value="">{tl("Todos")}</option>{o.size.map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
        <div className="csf-r" style={{ gridColumn: '1/-1' }}><span aria-live="polite">{list.length} {list.length === 1 ? tl('empresa') : tl('empresas')}</span><button type="button" className="csf-x" onClick={() => setF(EMPTY)}>{tl("Limpiar filtros")}</button></div>
      </form>
      <ul className="cdir-g">{list.map((c) => (<li key={c.id}><img className={c.dark ? 'bk' : ''} src={c.logo!} alt={c.name} loading="lazy" /><span>{c.industry}</span></li>))}</ul>
      {list.length === 0 && <p className="vempty">{tl("No encontramos empresas con esos criterios. Probá con otras palabras o limpiá los filtros.")}</p>}
    </div>
  );
}
