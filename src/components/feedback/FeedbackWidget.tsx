'use client';
// Herramienta colaborativa de feedback (solo Testing). Marcas (pin / recuadro) sobre la página + comentarios + «RESUELTO TK / DD».
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import type { FbThread, Team } from '@/lib/feedback';
const LS_PW = 'tk-fb-pw', LS = 'tk-fb-email', LS_OPEN = 'tk-fb-open', LS_VIS = 'tk-fb-vis';
const bucketOf = () => (innerWidth < 640 ? 'm' : innerWidth < 1024 ? 't' : 'd') as 'm' | 't' | 'd';
const BN = { m: 'móvil', t: 'tablet', d: 'escritorio' };
const DD_LOGO: string | null = '/feedback/dd.svg'; // «d.» de Deployday (1 color)
const lsGet = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* sin storage */ } };
type Draft = { kind: 'pin' | 'box'; x: number; y: number; w?: number; h?: number };

function Mini({ team }: { team: 'tk' | 'dd' }) {
  const src = team === 'tk' ? '/feedback/tk.svg' : DD_LOGO;
  return src ? <span className={`fbk-mini ${team}`} style={{ WebkitMaskImage: `url(${src})`, maskImage: `url(${src})` }} aria-hidden="true" /> : <b className="fbk-mini-t" aria-hidden="true">{team.toUpperCase()}</b>;
}
const open = (t: FbThread) => !(t.resolved_tk_at && t.resolved_dd_at);

export function FeedbackWidget() {
  const path = usePathname(); const lang = path.split('/')[1] ?? 'es';
  const [email, setEmail] = useState<string | null>(null); const [team, setTeam] = useState<Team>(null); const [panel, setPanel] = useState(false);
  const [threads, setThreads] = useState<FbThread[]>([]); const [mode, setMode] = useState<'pin' | 'box' | null>(null); const [vis, setVis] = useState(true);
  const [sel, setSel] = useState<string | null>(null); const [draft, setDraft] = useState<Draft | null>(null); const [all, setAll] = useState(false); const [err, setErr] = useState('');
  const [dd, setDd] = useState(false); const [docH, setDocH] = useState(0); const [bucket, setBucket] = useState<'m' | 't' | 'd'>('d'); const drag = useRef<{ x0: number; y0: number } | null>(null); const [ghost, setGhost] = useState<Draft | null>(null);

  const api = useCallback(async (op: string, data: Record<string, unknown> = {}, em = email) => {
    const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op, email: em, pw: lsGet(LS_PW) ?? undefined, ...data }) });
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error ?? 'error'); return j;
  }, [email]);
  const load = useCallback(async () => { try { const r = await fetch('/api/feedback', { cache: 'no-store' }); if (r.ok) setThreads((await r.json()).threads); } catch { /* reintenta */ } }, []);

  useEffect(() => { const e = lsGet(LS); setPanel(lsGet(LS_OPEN) === '1'); setVis(lsGet(LS_VIS) !== '0'); setBucket(bucketOf()); if (e) { setEmail(e); fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'login', email: e, pw: lsGet(LS_PW) ?? undefined }) }).then((r) => r.json()).then((j) => setTeam(j.team ?? null)).catch(() => {}); } }, []);
  useEffect(() => { if (!email) return; load(); const id = setInterval(load, 15000); const f = () => { if (document.visibilityState === 'visible') load(); }; document.addEventListener('visibilitychange', f); return () => { clearInterval(id); document.removeEventListener('visibilitychange', f); }; }, [email, load]);
  useEffect(() => { const d = document.documentElement; const upd = () => { { const r = document.body.getBoundingClientRect(); setDocH(Math.ceil(r.height + r.top + window.scrollY)); } /* alto del contenido SIN la capa de marcas (si no, la capa agranda el documento y aparece un blanco bajo el pie) */ setBucket(bucketOf()); }; upd(); const ro = new ResizeObserver(upd); ro.observe(d); ro.observe(document.body); addEventListener('resize', upd); return () => { ro.disconnect(); removeEventListener('resize', upd); }; }, [path]);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMode(null); setDraft(null); setGhost(null); } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);

  const toggle = (v: boolean) => { setPanel(v); lsSet(LS_OPEN, v ? '1' : '0'); };
  const login = async (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const fd = new FormData(e.currentTarget); const em = String(fd.get('email') ?? '').trim().toLowerCase(); const pw = String(fd.get('pw') ?? ''); setErr(''); lsSet(LS_PW, pw); try { const j = await api('login', {}, em); lsSet(LS, j.email); setEmail(j.email); setTeam(j.team ?? null); } catch (x) { setErr(x instanceof Error && x.message === 'clave' ? 'Clave incorrecta.' : 'Ingrese un mail válido.'); } };
  const logout = () => { try { localStorage.removeItem(LS); localStorage.removeItem(LS_PW); } catch { /* */ } setEmail(null); setTeam(null); setThreads([]); };

  const W = () => document.documentElement.clientWidth;
  const pos = (e: React.PointerEvent) => ({ x: Math.min(1, Math.max(0, e.pageX / W())), y: Math.max(0, e.pageY) });
  const down = (e: React.PointerEvent) => { if (!mode) return; const p = pos(e); drag.current = { x0: p.x, y0: p.y }; (e.target as Element).setPointerCapture(e.pointerId); if (mode === 'box') setGhost({ kind: 'box', x: p.x, y: p.y, w: 0, h: 0 }); };
  const move = (e: React.PointerEvent) => { const d = drag.current; if (!d || mode !== 'box') return; const p = pos(e); setGhost({ kind: 'box', x: Math.min(d.x0, p.x), y: Math.min(d.y0, p.y), w: Math.abs(p.x - d.x0), h: Math.abs(p.y - d.y0) }); };
  const up = (e: React.PointerEvent) => { const d = drag.current; drag.current = null; if (!d || !mode) return; const p = pos(e);
    if (mode === 'pin' || (Math.abs(p.x - d.x0) * W() < 8 && Math.abs(p.y - d.y0) < 8)) setDraft({ kind: 'pin', x: p.x, y: p.y });
    else setDraft({ kind: 'box', x: Math.min(d.x0, p.x), y: Math.min(d.y0, p.y), w: Math.abs(p.x - d.x0), h: Math.abs(p.y - d.y0) });
    setGhost(null); setMode(null); };
  const send = async (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const body = String(new FormData(e.currentTarget).get('body') ?? '').trim(); if (!body || !draft) return; try { await api('thread', { path, lang, bucket, ...draft, body }); setDraft(null); await load(); setPanel(true); } catch { setErr('No se pudo guardar. Reintentá.'); } };
  const reply = async (e: React.FormEvent<HTMLFormElement>, id: string) => { e.preventDefault(); const f = e.currentTarget; const body = String(new FormData(f).get('body') ?? '').trim(); if (!body) return; try { await api('comment', { thread_id: id, body }); f.reset(); await load(); } catch { setErr('No se pudo enviar.'); } };
  const resolve = async (t: FbThread, tm: 'tk' | 'dd') => { try { await api('resolve', { thread_id: t.id, team: tm, value: !t[`resolved_${tm}_at`] }); await load(); } catch { setErr('No tenés permiso para validar por este equipo.'); } };

  const here = threads.filter((t) => t.path === path); const shown = all ? threads : here; const pending = threads.filter(open).length;
  const marks = vis ? here.filter((t) => t.bucket === bucket) : [];
  const style = (t: { x: number; y: number; w?: number | null; h?: number | null }, box = false) => ({ left: `${t.x * 100}%`, top: t.y, ...(box ? { width: `${(t.w ?? 0) * 100}%`, height: t.h ?? 0 } : {}) });

  return (
    <div className="fbk" data-fbk>
      <div className="fbk-layer" style={{ height: docH }} aria-hidden={!mode}>
        {marks.map((t) => (<button key={t.id} type="button" className={`fbk-m ${t.kind} ${open(t) ? '' : 'done'} ${sel === t.id ? 'sel' : ''}`} style={style(t, t.kind === 'box')} onClick={() => { setSel(t.id); toggle(true); }} aria-label={`Comentario ${t.num}`}><i>{t.num}</i>{!open(t) && <b className="fbk-tick" aria-hidden="true" />}</button>))}
        {ghost && <div className="fbk-m box ghost" style={style(ghost, true)} />}
        {draft && <div className={`fbk-m ${draft.kind} ghost`} style={style(draft, draft.kind === 'box')}><i>+</i></div>}
        {mode && <div className="fbk-cap" onPointerDown={down} onPointerMove={move} onPointerUp={up} style={{ cursor: 'crosshair' }} />}
      </div>
      {draft && (
        <form className="fbk-pop" onSubmit={send} style={{ left: `clamp(8px, calc(${draft.x * 100}% + 12px), calc(100% - 300px))`, top: Math.min(draft.y + (draft.h ?? 0) + 12, Math.max(docH - 180, 0)) }}>
          <textarea name="body" required maxLength={2000} rows={3} placeholder="Escribí tu comentario…" autoFocus aria-label="Comentario" />
          <div className="fbk-row"><button className="fbk-b pri">Enviar</button><button type="button" className="fbk-b" onClick={() => setDraft(null)}>Cancelar</button></div>
        </form>
      )}
      <div className="fbk-fix">
        {!panel ? (
          <button type="button" className="fbk-dot" onClick={() => toggle(true)} aria-label={`Abrir feedback${pending ? ` (${pending} abiertos)` : ''}`} title="Feedback">{email && pending > 0 ? <span>{pending > 9 ? '9+' : pending}</span> : null}</button>
        ) : (
          <section className="fbk-panel" aria-label="Feedback">
            <header><b>Feedback</b><span>{email ? <button type="button" className="fbk-lnk" onClick={logout} title="Cambiar de usuario">{email}</button> : null}<button type="button" className="fbk-x" onClick={() => toggle(false)} aria-label="Minimizar">–</button></span></header>
            {!email ? (
              <form onSubmit={login} className="fbk-body"><p>Ingresá tu email para comentar y ver los comentarios del equipo.</p><input name="email" type="email" required autoComplete="email" placeholder="tu@email.com" aria-label="Email" onChange={(ev) => setDd(ev.target.value.trim().toLowerCase().endsWith("@deployday.com"))} />{dd && <input name="pw" type="password" required autoComplete="current-password" placeholder="Clave" aria-label="Clave" />}{err && <p className="fbk-err" role="alert">{err}</p>}<button className="fbk-b pri">Ingresar</button></form>
            ) : (<>
              <div className="fbk-tools">
                <button type="button" className={`fbk-b ${mode === 'pin' ? 'pri' : ''}`} onClick={() => { setMode(mode === 'pin' ? null : 'pin'); setDraft(null); }}>● Marcar</button>
                <button type="button" className={`fbk-b ${mode === 'box' ? 'pri' : ''}`} onClick={() => { setMode(mode === 'box' ? null : 'box'); setDraft(null); }}>▭ Recuadro</button>
                <button type="button" className="fbk-b" aria-pressed={vis} onClick={() => { setVis(!vis); lsSet(LS_VIS, vis ? '0' : '1'); }}>{vis ? 'Ocultar marcas' : 'Ver marcas'}</button>
              </div>
              {mode && <p className="fbk-hint">{mode === 'pin' ? 'Hacé clic en la página para marcar un punto.' : 'Arrastrá sobre la página para dibujar un recuadro.'} Esc cancela.</p>}
              <div className="fbk-tabs" role="tablist"><button role="tab" aria-selected={!all} onClick={() => setAll(false)}>Esta página ({here.length})</button><button role="tab" aria-selected={all} onClick={() => setAll(true)}>Todas ({threads.length})</button></div>
              {err && <p className="fbk-err" role="alert">{err}</p>}
              <ul className="fbk-list">
                {shown.length === 0 && <li className="fbk-empty">Sin comentarios todavía.</li>}
                {shown.map((t) => (
                  <li key={t.id} className={`fbk-th ${sel === t.id ? 'sel' : ''} ${open(t) ? '' : 'done'}`}>
                    <button type="button" className="fbk-thh" onClick={() => setSel(sel === t.id ? null : t.id)} aria-expanded={sel === t.id}><i>{t.num}</i><span>{t.comments[0]?.body.slice(0, 60) ?? ''}</span>{(t.resolved_tk_at || t.resolved_dd_at) && <em>{t.resolved_tk_at && <Mini team="tk" />}{t.resolved_dd_at && <Mini team="dd" />}</em>}</button>
                    {sel === t.id && (
                      <div className="fbk-det">
                        <p className="fbk-meta">{t.path}{t.path !== path ? ' · ' : ''}{t.path !== path && <a href={t.path}>ir a la página</a>} · {BN[t.bucket]}</p>
                        {t.comments.map((c) => (<div key={c.id} className="fbk-c"><b>{c.author}</b><time>{new Date(c.created_at).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' })}</time><p>{c.body}</p></div>))}
                        <form onSubmit={(e) => reply(e, t.id)} className="fbk-rep"><input name="body" required maxLength={2000} placeholder="Responder…" aria-label="Responder" /><button className="fbk-b pri">Enviar</button></form>
                        <div className="fbk-res">
                          {(['tk', 'dd'] as const).map((tm) => { const at = t[`resolved_${tm}_at`], by = t[`resolved_${tm}_by`]; const mine = team === tm; if (!mine && !at) return null; const lb = at ? `Resuelto ${tm.toUpperCase()}` : `Resolver ${tm.toUpperCase()}`; return mine ? (
                            <button key={tm} type="button" className={`fbk-rs ${at ? 'on' : ''}`} onClick={() => resolve(t, tm)} title={at ? `Resuelto por ${by} (clic para deshacer)` : 'Marcar como resuelto'}>{at && <b className="fbk-tick" aria-hidden="true" />}{lb}</button>) : (
                            <span key={tm} className="fbk-rs on ro" title={`Resuelto por ${by}`}><b className="fbk-tick" aria-hidden="true" />{lb}</span>); })}
                        </div>
                      </div>)}
                  </li>))}
              </ul>
            </>)}
          </section>
        )}
      </div>
    </div>
  );
}
