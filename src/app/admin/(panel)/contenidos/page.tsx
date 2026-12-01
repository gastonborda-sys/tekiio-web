import { requireSession } from '@/lib/admin/auth';
import { supa } from '@/lib/supabase/server';
export default async function Contenidos({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  await requireSession('contenidos'); const { cat } = await searchParams; const sb = await supa();
  let q = sb.from('contents').select('id,kind,category,name,path,status,hidden,lang_state,updated_at').order('category').order('orden').limit(500); if (cat) q = q.eq('category', cat);
  const { data } = await q; const rows = data ?? []; const cats = [...new Set(rows.map((r) => r.category))];
  return (<>
    <h1>Contenidos</h1><p className="sub">{rows.length} contenidos. La edición por sección llega en la próxima etapa.</p>
    <form className="adm-bar" method="get"><label>Categoría<select name="cat" defaultValue={cat ?? ''}><option value="">Todas</option>{(cat ? [cat] : cats).map((c) => <option key={c}>{c}</option>)}</select></label><button className="btn">Filtrar</button></form>
    <div className="adm-card tw"><table><thead><tr><th>Nombre</th><th>Categoría</th><th>Ruta</th><th>ES</th><th>EN</th><th>PT</th><th>Estado</th></tr></thead>
      <tbody>{rows.length === 0 ? <tr><td colSpan={7}>Sin contenidos (la tabla se completa al publicar desde el CMS).</td></tr> : rows.map((r) => { const ls = (r.lang_state ?? {}) as Record<string, string>; return (
        <tr key={r.id}><td><b>{r.name}</b>{r.hidden && <> <span className="chip">oculto</span></>}</td><td>{r.category}</td><td>{r.path ?? '—'}</td>{['es', 'en', 'pt'].map((l) => <td key={l}>{ls[l] === 'published' ? '●' : ls[l] === 'draft' ? '◐' : '—'}</td>)}<td><span className={`chip ${r.status === 'published' ? 'ok' : 'draft'}`}>{r.status === 'published' ? 'Publicado' : 'Borrador'}</span></td></tr>); })}</tbody></table></div>
  </>);
}
