import Link from 'next/link';
import { requireSession } from '@/lib/admin/auth';
import { supa } from '@/lib/supabase/server';
const PER = 25;
export default async function Leads({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  await requireSession('leads'); const sp = await searchParams; const sb = await supa();
  const page = Math.max(1, Number(sp.p) || 1);
  let q = sb.from('leads').select('id,first_name,last_name,company,email,country_iso,interest,status,created_at', { count: 'exact' }).order('created_at', { ascending: false }).range((page - 1) * PER, page * PER - 1);
  if (sp.estado === 'new' || sp.estado === 'read') q = q.eq('status', sp.estado);
  if (sp.pais) q = q.eq('country_iso', sp.pais.toUpperCase().slice(0, 2));
  if (sp.q) { const t = sp.q.replace(/[,()%*]/g, ' ').trim(); if (t) q = q.or(`first_name.ilike.%${t}%,last_name.ilike.%${t}%,company.ilike.%${t}%,email.ilike.%${t}%`); }
  const { data, count } = await q; const rows = data ?? []; const pages = Math.max(1, Math.ceil((count ?? 0) / PER));
  const qs = (o: Record<string, string | number | undefined>) => { const u = new URLSearchParams(); Object.entries({ ...sp, ...o }).forEach(([k, v]) => v && u.set(k, String(v))); return u.toString(); };
  return (<>
    <h1>Leads</h1><p className="sub">{count ?? 0} resultados</p>
    <form className="adm-bar" method="get">
      <label>Buscar<input name="q" defaultValue={sp.q} placeholder="Nombre, empresa o email" /></label>
      <label>Estado<select name="estado" defaultValue={sp.estado ?? ''}><option value="">Todos</option><option value="new">Sin leer</option><option value="read">Leídos</option></select></label>
      <label>País (ISO)<input name="pais" defaultValue={sp.pais} maxLength={2} placeholder="AR" style={{ minWidth: 80, width: 80 }} /></label>
      <button className="btn">Filtrar</button>
      <a className="btn sec" href={`/admin/leads-export?${qs({ p: undefined })}`}>Exportar CSV</a>
    </form>
    <div className="adm-card tw"><table>
      <thead><tr><th>Fecha</th><th>Contacto</th><th>Empresa</th><th>País</th><th>Interés</th><th>Estado</th></tr></thead>
      <tbody>{rows.length === 0 ? <tr><td colSpan={6}>Sin leads.</td></tr> : rows.map((r) => (
        <tr key={r.id} className={r.status}><td>{new Date(r.created_at).toLocaleDateString('es-AR')}</td>
          <td><Link href={`/admin/leads/${r.id}`}><b>{r.first_name} {r.last_name}</b></Link><br />{r.email}</td><td>{r.company}</td><td>{r.country_iso ?? '—'}</td><td>{r.interest ?? '—'}</td>
          <td><span className={`chip ${r.status}`}>{r.status === 'new' ? 'Nuevo' : 'Leído'}</span></td></tr>))}</tbody>
    </table></div>
    <div className="pager">{page > 1 && <Link href={`/admin/leads?${qs({ p: page - 1 })}`}>← Anterior</Link>}<span>Página {page} de {pages}</span>{page < pages && <Link href={`/admin/leads?${qs({ p: page + 1 })}`}>Siguiente →</Link>}</div>
  </>);
}
