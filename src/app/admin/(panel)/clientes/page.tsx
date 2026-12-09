import { requireSession } from '@/lib/admin/auth';
import { supa } from '@/lib/supabase/server';
import { homeClients, inMarket, missingToActivate } from '@/lib/clients';
import type { Client } from '@/lib/data/types';
import { ClientRow, type Row } from './Row';
type SP = { q?: string; pais?: string; alcance?: string; estado?: string };
export default async function Clientes({ searchParams }: { searchParams: Promise<SP> }) {
  const s = await requireSession('contenidos'); const { q = '', pais = '', alcance = '', estado = '' } = await searchParams; const sb = await supa();
  const [{ data }, { data: ev }] = await Promise.all([sb.from('clients').select('*').order('orden').limit(500), sb.from('client_evidence').select('client_id,note')]);
  const note = new Map((ev ?? []).map((e) => [e.client_id as string, e.note as string]));
  const all = (data ?? []).map((d): Row => { const c: Client = { id: d.code, name: d.name, logo: d.logo_url, logoState: d.logo_state, scope: d.scope, countries: d.countries ?? [], countryStatus: d.country_status, use: d.use, status: d.status, blocked: d.blocked, order: d.orden, dark: d.dark_tone, industry: d.industry, size: d.size_range, sizeStatus: d.size_status };
    return { ...d, missing: missingToActivate(c), note: note.get(d.id) } as Row; });
  const asClient = (r: Row): Client => ({ id: r.code, name: r.name, logo: r.logo, logoState: r.logo_state as Client['logoState'], scope: r.scope as Client['scope'], countries: r.countries, countryStatus: r.country_status as Client['countryStatus'], use: r.use as Client['use'], status: r.status as Client['status'], blocked: r.blocked, order: r.orden, dark: false, industry: r.industry, size: r.size_range, sizeStatus: r.size_status });
  const rows = all.filter((r) => (!q || `${r.code} ${r.name}`.toLowerCase().includes(q.toLowerCase())) && (!alcance || r.scope === alcance) && (!estado || r.status === estado) && (!pais || inMarket(asClient(r), pais)));
  const prev = pais ? homeClients(all.map(asClient)).filter((c) => inMarket(c, pais)) : [];
  const n = (st: string) => all.filter((r) => r.status === st).length;
  return (<>
    <h1>Clientes (logos)</h1><p className="sub">{all.length} fichas · {n('activo')} activas · {n('borrador')} borradores · {n('archivado')} archivadas. La portada general muestra las activas del carrusel; el filtro por país queda listo para cuando haya selector de mercados.</p>
    <form className="adm-bar" method="get">
      <label>Buscar<input name="q" defaultValue={q} placeholder="Nombre o ID" /></label>
      <label>País<input name="pais" defaultValue={pais} placeholder="AR" maxLength={2} style={{ width: 70 }} /></label>
      <label>Alcance<select name="alcance" defaultValue={alcance}><option value="">Todos</option><option value="global">Global</option><option value="por_pais">Por país</option></select></label>
      <label>Estado<select name="estado" defaultValue={estado}><option value="">Todos</option><option value="activo">Activo</option><option value="borrador">Borrador</option><option value="archivado">Archivado</option></select></label>
      <button className="btn">Filtrar</button>
    </form>
    {pais && <div className="adm-card"><b>Vista previa en {pais.toUpperCase()}:</b> {prev.length} logos — {prev.map((c) => c.name).join(' · ') || 'ninguno'}</div>}
    <div className="adm-card tw"><table><thead><tr><th>ID</th><th>Logo</th><th>Cliente</th><th>Alcance / países</th><th>Empleados</th><th>Estado</th><th></th></tr></thead>
      <tbody>{rows.length === 0 ? <tr><td colSpan={7}>Sin fichas. Ejecutá la migración 006 y el seed (docs/SUPABASE.md).</td></tr> : rows.map((r) => <ClientRow key={r.code} r={r} canEdit={s.can('contenidos', 'editar')} />)}</tbody></table></div>
  </>);
}
