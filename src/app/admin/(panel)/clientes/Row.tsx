'use client';
import { useState, useTransition } from 'react';
import { saveClient, setStatus } from './actions';
export type Row = { code: string; name: string; logo: string | null; logo_state: string; scope: string; countries: string[]; countries_pending: string[]; country_status: string; use: string; status: string; blocked: boolean; orden: number; industry: string | null; size_range: string | null; size_status: string; size_note: string | null; case_code: string | null; white_logo: boolean; missing: string[]; note?: string };
const ST: Record<string, string> = { activo: 'ok', borrador: 'draft', archivado: '' };
export function ClientRow({ r, canEdit }: { r: Row; canEdit: boolean }) {
  const [msg, setMsg] = useState<string | null>(null); const [p, start] = useTransition();
  const act = (s: 'activo' | 'archivado' | 'borrador') => start(async () => setMsg(await setStatus(r.code, s)));
  return (
    <tr>
      <td><span className="chip">{r.code}</span></td>
      <td>{r.logo ? <img src={r.logo} alt="" width={64} height={28} style={{ objectFit: 'contain', background: r.white_logo ? '#0b2a3c' : '#fff', border: '1px solid #e3e6df', borderRadius: 4 }} /> : <span className="chip draft">{r.logo_state === 'enlace_pendiente' ? 'enlace' : 'sin logo'}</span>}</td>
      <td><b>{r.name}</b>{r.case_code && <> <span className="chip">caso</span></>}{r.blocked && <> <span className="chip new">bloqueo contractual</span></>}{r.use === 'solo_caso' && <> <span className="chip">solo caso</span></>}{r.white_logo && <> <span className="chip draft">logo blanco</span></>}<br /><small>{r.industry ?? '—'}</small></td>
      <td>{r.scope === 'global' ? 'Global' : r.countries.length ? r.countries.join(', ') : <i>{r.countries_pending.length ? `por validar: ${r.countries_pending.join(', ')}` : 'pendiente'}</i>}<br /><small>{r.country_status}</small></td>
      <td>{r.size_range ?? <i>por confirmar</i>}</td>
      <td><span className={`chip ${ST[r.status]}`}>{r.status}</span>{r.missing.length > 0 && r.status !== 'activo' && <><br /><small>Falta: {r.missing.join(', ')}</small></>}</td>
      <td>{canEdit && <details><summary>Editar</summary>
        <form action={(f) => start(async () => setMsg(await saveClient(r.code, f)))} className="adm-bar" style={{ marginTop: 8 }}>
          <label>Industria<input name="industry" defaultValue={r.industry ?? ''} /></label>
          <label>Tamaño<input name="size" defaultValue={r.size_range ?? ''} placeholder="51-200" /></label>
          <label>Alcance<select name="scope" defaultValue={r.scope}><option value="por_pais">Por país</option><option value="global">Global</option></select></label>
          <label>Países (ISO)<input name="countries" defaultValue={r.countries.join(', ')} /></label>
          <label>Verificación<select name="country_status" defaultValue={r.country_status}><option>verificado</option><option>parcial</option><option>pendiente</option></select></label>
          <label>Orden<input name="orden" type="number" defaultValue={r.orden} style={{ width: 70 }} /></label>
          <button className="btn" disabled={p}>Guardar</button>
        </form>
        {r.note && <small>{r.note}</small>}
        <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>{r.status !== 'activo' && <button className="btn" disabled={p} onClick={() => act('activo')}>Activar</button>}{r.status === 'activo' && <button className="btn sec" disabled={p} onClick={() => act('archivado')}>Archivar</button>}{r.status === 'archivado' && <button className="btn sec" disabled={p} onClick={() => act('borrador')}>A borrador</button>}</div>
      </details>}{msg && <small role="alert"> {msg}</small>}</td>
    </tr>
  );
}
