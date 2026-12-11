'use client';
// Herramienta colaborativa de feedback (solo Testing). Marcas (pin / recuadro) sobre la página + comentarios + «RESUELTO TK / DD».
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import type { FbThread, Team } from '@/lib/feedback';
import { anchorAt, place, type Anchor, type Placed } from '@/lib/feedback-anchor';
import { Composer } from './Composer';
const LS_WIN = 'tk-fb-win', LS_PW = 'tk-fb-pw', LS = 'tk-fb-email', LS_OPEN = 'tk-fb-open', LS_VIS = 'tk-fb-vis';
const bucketOf = () => (innerWidth < 640 ? 'm' : innerWidth < 1024 ? 't' : 'd') as 'm' | 't' | 'd';
const BN = { m: 'móvil', t: 'tablet', d: 'escritorio' };
const DD_LOGO: string | null = '/feedback/dd.svg'; // «d.» de Deployday (1 color)
const lsGet = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* sin storage */ } };
type Draft = { kind: 'pin' | 'box'; x: number; y: number; w?: number; h?: number }; // px de documento
type Win = { x: number; y: number; w: number; h: number };
const SPEECH = { es: 'es-AR', en: 'en-US', pt: 'pt-BR' } as Record<string, string>;
const clampWin = (v: Win): Win => { const W = innerWidth, H = innerHeight; const w = Math.min(Math.max(v.w, 320), W - 8), h = Math.min(Math.max(v.h, 300), H - 8); return { w, h, x: Math.min(Math.max(v.x, 4), W - w - 4), y: Math.min(Math.max(v.y, 4), H - h - 4) }; };
const defWin = (): Win => { const w = innerWidth < 640 ? innerWidth * 0.94 : innerWidth * 0.7, h = innerHeight * (innerWidth < 640 ? 0.85 : 0.7); return clampWin({ w, h, x: (innerWidth - w) / 2, y: (innerHeight - h) / 2 }); };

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
  const [dd, setDd] = useState(false); const [lo, setLo] = useState<0 | 1 | 2>(0); const [win, setWin] = useState<Win | null>(null); const [placed, setPlaced] = useState<Record<string, Placed | null>>({}); const [pulse, setPulse] = useState<string | null>(null); const [editC, setEditC] = useState<string | null>(null); const [delC, setDelC] = useState<string | null>(null); const gest = useRef<{ m: string; sx: number; sy: number; w0: Win } | null>(null); const hash = useRef<string | null>(null); const [docH, setDocH] = useState(0); const [bucket, setBucket] = useState<'m' | 't' | 'd'>('d'); const drag = useRef<{ x0: number; y0: number } | null>(null); const [ghost, setGhost] = useState<Draft | null>(null);

  const api = useCallback(async (op: string, data: Record<string, unknown> = {}, em = email) => {
    const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op, email: em, pw: lsGet(LS_PW) ?? undefined, ...data }) });
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error ?? 'error'); return j;
  }, [email]);
  const load = useCallback(async () => { try { const r = await fetch('/api/feedback', { cache: 'no-store' }); if (r.ok) setThreads((await r.json()).threads); } catch { /* reintenta */ } }, []);

  useEffect(() => { const e = lsGet(LS); setPanel(lsGet(LS_OPEN) === '1'); setVis(lsGet(LS_VIS) !== '0'); setBucket(bucketOf()); try { const w = JSON.parse(lsGet(LS_WIN) ?? 'null') as { on?: boolean } & Win | null; if (w?.on) setWin(clampWin(w)); } catch { /* */ } hash.current = /^#fbk-[0-9a-f-]{36}$/.test(location.hash) ? location.hash.slice(5) : null; if (hash.current) setPanel(true); if (e) { setEmail(e); fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'login', email: e, pw: lsGet(LS_PW) ?? undefined }) }).then((r) => r.json()).then((j) => setTeam(j.team ?? null)).catch(() => {}); } }, []);
  useEffect(() => { if (!email) return; load(); const id = setInterval(load, 15000); const f = () => { if (document.visibilityState === 'visible') load(); }; document.addEventListener('visibilitychange', f); return () => { clearInterval(id); document.removeEventListener('visibilitychange', f); }; }, [email, load]);
  useEffect(() => { const d = document.documentElement; const upd = () => { { const r = document.body.getBoundingClientRect(); setDocH(Math.ceil(r.height + r.top + window.scrollY)); } /* alto del contenido SIN la capa de marcas (si no, la capa agranda el documento y aparece un blanco bajo el pie) */ setBucket(bucketOf()); }; upd(); const ro = new ResizeObserver(upd); ro.observe(d); ro.observe(document.body); addEventListener('resize', upd); return () => { ro.disconnect(); removeEventListener('resize', upd); }; }, [path]);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMode(null); setDraft(null); setGhost(null); } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);

  const toggle = (v: boolean) => { setPanel(v); lsSet(LS_OPEN, v ? '1' : '0'); };
  const saveWin = (w: Win | null) => lsSet(LS_WIN, JSON.stringify(w ? { ...w, on: true } : { on: false }));
  const login = async (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const fd = new FormData(e.currentTarget); const em = String(fd.get('email') ?? '').trim().toLowerCase(); const pw = String(fd.get('pw') ?? ''); setErr(''); lsSet(LS_PW, pw); try { const j = await api('login', {}, em); lsSet(LS, j.email); setEmail(j.email); setTeam(j.team ?? null); } catch (x) { setErr(x instanceof Error && x.message === 'clave' ? 'Clave incorrecta.' : 'Ingrese un mail válido.'); } };
  const logout = () => { try { localStorage.removeItem(LS); localStorage.removeItem(LS_PW); } catch { /* */ } setEmail(null); setTeam(null); setThreads([]); setLo(0); };

  // Posición actual de cada marca (anclada al elemento; si el elemento está oculto no se muestra). Se recalcula ante cambios de layout.
  const here = threads.filter((t) => t.path === path);
  useEffect(() => {
    const calc = () => { const W = document.documentElement.clientWidth; const m: Record<string, Placed | null> = {};
      for (const t of here) { if (t.sel) m[t.id] = place(t); else m[t.id] = t.bucket === bucket ? { left: Math.round(t.x * W), top: Math.round(t.y), ...(t.kind === 'box' ? { width: Math.round((t.w ?? 0) * W), height: Math.round(t.h ?? 0) } : {}) } : null; }
      setPlaced((o) => { const a = JSON.stringify(o), b = JSON.stringify(m); return a === b ? o : m; }); };
    calc(); const id = setInterval(calc, 600); const mo = new MutationObserver(calc); mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open'] });
    addEventListener('resize', calc); addEventListener('load', calc); document.addEventListener('transitionend', calc);
    return () => { clearInterval(id); mo.disconnect(); removeEventListener('resize', calc); removeEventListener('load', calc); document.removeEventListener('transitionend', calc); };
  }, [threads, path, bucket]); // eslint-disable-line react-hooks/exhaustive-deps

  // Llevar a una marca y resaltarla (clic en la lista o enlace «ir a la página»)
  const goTo = useCallback((id: string) => { const p = placed[id]; setVis(true); if (p) { const cy = p.top + (p.height ?? 0) / 2; window.scrollTo({ top: Math.max(0, cy - innerHeight * 0.4), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } setPulse(id); setTimeout(() => setPulse((c) => (c === id ? null : c)), 3200); }, [placed]);
  useEffect(() => { const id = hash.current; if (!id || !threads.length) return; const t = threads.find((x) => x.id === id); if (!t) { hash.current = null; return; } if (t.path !== path) return; setSel(id); setAll(false); if (placed[id]) { hash.current = null; goTo(id); history.replaceState(null, '', location.pathname + location.search); } }, [threads, placed, path, goTo]);

  const W = () => document.documentElement.clientWidth;
  const pos = (e: React.PointerEvent) => ({ x: Math.min(W(), Math.max(0, e.pageX)), y: Math.max(0, e.pageY) });
  const down = (e: React.PointerEvent) => { if (!mode) return; const p = pos(e); drag.current = { x0: p.x, y0: p.y }; (e.target as Element).setPointerCapture(e.pointerId); if (mode === 'box') setGhost({ kind: 'box', x: p.x, y: p.y, w: 0, h: 0 }); };
  const move = (e: React.PointerEvent) => { const d = drag.current; if (!d || mode !== 'box') return; const p = pos(e); setGhost({ kind: 'box', x: Math.min(d.x0, p.x), y: Math.min(d.y0, p.y), w: Math.abs(p.x - d.x0), h: Math.abs(p.y - d.y0) }); };
  const up = (e: React.PointerEvent) => { const d = drag.current; drag.current = null; if (!d || !mode) return; const p = pos(e);
    if (mode === 'pin' || (Math.abs(p.x - d.x0) < 8 && Math.abs(p.y - d.y0) < 8)) setDraft({ kind: 'pin', x: p.x, y: p.y });
    else setDraft({ kind: 'box', x: Math.min(d.x0, p.x), y: Math.min(d.y0, p.y), w: Math.abs(p.x - d.x0), h: Math.abs(p.y - d.y0) });
    setGhost(null); setMode(null); };

  const upload = async (blob: Blob) => { const f = new FormData(); f.set('email', email ?? ''); f.set('pw', lsGet(LS_PW) ?? ''); f.set('file', blob, 'audio'); const r = await fetch('/api/feedback/audio', { method: 'POST', body: f }); const j = await r.json().catch(() => ({})); if (!r.ok || !j.path) throw new Error('audio'); return j.path as string; };
  const send = async (body: string, audio: Blob | null) => { if (!draft) return; const a: Anchor = anchorAt(draft.x, draft.y, draft.w ?? 0, draft.h ?? 0); const Wd = W(); const audio_path = audio ? await upload(audio) : undefined;
    await api('thread', { path, lang, bucket, kind: draft.kind, x: draft.x / Wd, y: draft.y, w: draft.kind === 'box' ? (draft.w ?? 0) / Wd : undefined, h: draft.kind === 'box' ? draft.h : undefined, ...a, body, audio_path }); setDraft(null); await load(); setPanel(true); };
  const reply = (id: string) => async (body: string, audio: Blob | null) => { const audio_path = audio ? await upload(audio) : undefined; await api('comment', { thread_id: id, body, audio_path }); await load(); };
  const edit = (c: string) => async (body: string) => { await api('edit', { comment_id: c, body }); setEditC(null); await load(); };
  const del = async (c: string) => { try { await api('delete', { comment_id: c }); setDelC(null); await load(); } catch { setErr('No se pudo eliminar.'); } };
  const resolve = async (t: FbThread, tm: 'tk' | 'dd') => { try { await api('resolve', { thread_id: t.id, team: tm, value: !t[`resolved_${tm}_at`] }); await load(); } catch { setErr('No tenés permiso para validar por este equipo.'); } };

  // Ventana flotante: arrastrar (cabecera) y redimensionar (esquinas)
  const gdown = (m: string, e: React.PointerEvent) => { if (!win) return; if (m === 'move' && (e.target as Element).closest('button')) return; e.preventDefault(); (e.currentTarget as Element).setPointerCapture(e.pointerId); gest.current = { m, sx: e.clientX, sy: e.clientY, w0: win }; };
  const gmove = (e: React.PointerEvent) => { const g = gest.current; if (!g) return; const dx = e.clientX - g.sx, dy = e.clientY - g.sy, o = g.w0; let n: Win = o;
    if (g.m === 'move') n = { ...o, x: o.x + dx, y: o.y + dy }; else { const l = g.m.includes('w'), t = g.m.includes('n'); n = { x: l ? o.x + dx : o.x, y: t ? o.y + dy : o.y, w: l ? o.w - dx : o.w + dx, h: t ? o.h - dy : o.h + dy }; if (n.w < 320) { if (l) n.x -= 320 - n.w; n.w = 320; } if (n.h < 300) { if (t) n.y -= 300 - n.h; n.h = 300; } }
    setWin(clampWin(n)); };
  const gup = () => { if (gest.current && win) saveWin(win); gest.current = null; };
  const toggleWin = () => { if (win) { setWin(null); saveWin(null); } else { const w = defWin(); setWin(w); saveWin(w); } };

  const shown = all ? threads : here; const pending = threads.filter(open).length;
  const marks = vis ? here.filter((t) => placed[t.id]) : [];
  const px = (p: Placed, box = false) => ({ left: p.left, top: p.top, ...(box ? { width: p.width, height: p.height } : {}) });
  const dpx = (d: Draft, box = false) => ({ left: d.x, top: d.y, ...(box ? { width: d.w, height: d.h } : {}) });
  const noMark = (t: FbThread) => t.path === path && !placed[t.id];

  const panelEl = (
    <section className={`fbk-panel ${win ? 'win' : ''}`} aria-label="Feedback" style={win ? { left: win.x, top: win.y, width: win.w, height: win.h } : undefined}>
      <header onPointerDown={(e) => gdown('move', e)} onPointerMove={(e) => gmove(e)} onPointerUp={() => gup()} className={win ? 'drag' : ''}><b>Feedback</b><span>
        {email ? <button type="button" className="fbk-lnk" onClick={() => setLo(lo ? 0 : 1)} title="Opciones de sesión" aria-expanded={lo > 0}>{email} ▾</button> : null}
        <button type="button" className="fbk-x" onClick={toggleWin} aria-label={win ? 'Volver al panel chico' : 'Agrandar (ventana flotante)'} title={win ? 'Panel chico' : 'Ventana flotante'}>{win ? '❐' : '⤢'}</button>
        <button type="button" className="fbk-x" onClick={() => toggle(false)} aria-label="Minimizar">–</button></span></header>
      {lo > 0 && email && (<div className="fbk-lo" role="group" aria-label="Sesión">{lo === 1 ? <button type="button" className="fbk-b" onClick={() => setLo(2)}>Cerrar sesión</button> : (<><span>¿Querés cerrar sesión?</span><button type="button" className="fbk-b pri" onClick={logout}>Sí</button><button type="button" className="fbk-b" onClick={() => setLo(0)}>No</button></>)}</div>)}
      {!email ? (
        <form onSubmit={login} className="fbk-body"><p>Ingresá tu email para comentar y ver los comentarios del equipo.</p><input name="email" type="email" required autoComplete="email" placeholder="tu@email.com" aria-label="Email" onChange={(ev) => setDd(ev.target.value.trim().toLowerCase().endsWith('@deployday.com'))} />{dd && <input name="pw" type="password" required autoComplete="current-password" placeholder="Clave" aria-label="Clave" />}{err && <p className="fbk-err" role="alert">{err}</p>}<button className="fbk-b pri">Ingresar</button></form>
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
              <button type="button" className="fbk-thh" onClick={() => { if (sel === t.id) { setSel(null); } else { setSel(t.id); if (t.path === path) goTo(t.id); } }} aria-expanded={sel === t.id}><i>{t.num}</i><span>{t.comments[0]?.body.slice(0, 60) || (t.comments[0]?.audio_path ? '🎙 Audio' : '')}</span>{(t.resolved_tk_at || t.resolved_dd_at) && <em>{t.resolved_tk_at && <Mini team="tk" />}{t.resolved_dd_at && <Mini team="dd" />}</em>}</button>
              {sel === t.id && (
                <div className="fbk-det">
                  <p className="fbk-meta">{t.path} · {BN[t.bucket]}{t.path !== path && <> · <a href={`${t.path}#fbk-${t.id}`}>ir a la página y ver la marca</a></>}</p>
                  {noMark(t) && <p className="fbk-warn">Esta marca no está visible ahora: {t.sel ? 'el elemento está oculto (colapsable, slide o menú cerrado) o cambió.' : `se creó en vista ${BN[t.bucket]}; ajustá el ancho de la ventana a ese tamaño.`}</p>}
                  {t.comments.map((c) => { const mine = c.author === email; return (
                    <div key={c.id} className="fbk-c"><b>{c.author}</b><time>{new Date(c.created_at).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' })}{c.edited_at ? ' · editado' : ''}</time>
                      {editC === c.id ? <Composer initial={c.body} audio={false} rows={2} label="Guardar" speechLang={SPEECH[lang] ?? 'es-AR'} onSubmit={edit(c.id)} onCancel={() => setEditC(null)} /> : (<>
                        {c.body && <p>{c.body}</p>}
                        {c.audio_path && <audio controls preload="none" src={`/api/feedback/audio?p=${encodeURIComponent(c.audio_path)}`} />}
                        {mine && (delC === c.id ? <span className="fbk-acts">¿Eliminar? <button type="button" className="fbk-lnk" onClick={() => del(c.id)}>Sí</button> · <button type="button" className="fbk-lnk" onClick={() => setDelC(null)}>No</button></span>
                          : <span className="fbk-acts">{(c.body || !c.audio_path) && <button type="button" className="fbk-lnk" onClick={() => setEditC(c.id)}>Editar</button>}<button type="button" className="fbk-lnk" onClick={() => setDelC(c.id)}>Eliminar</button></span>)}</>)}
                    </div>); })}
                  <Composer placeholder="Responder…" rows={2} speechLang={SPEECH[lang] ?? 'es-AR'} onSubmit={reply(t.id)} />
                  <div className="fbk-res">
                    {(['tk', 'dd'] as const).map((tm) => { const at = t[`resolved_${tm}_at`], by = t[`resolved_${tm}_by`]; const mine = team === tm; if (!mine && !at) return null; const lb = at ? `Resuelto ${tm.toUpperCase()}` : `Resolver ${tm.toUpperCase()}`; return mine ? (
                      <button key={tm} type="button" className={`fbk-rs ${at ? 'on' : ''}`} onClick={() => resolve(t, tm)} title={at ? `Resuelto por ${by} (clic para deshacer)` : 'Marcar como resuelto'}>{at && <b className="fbk-tick" aria-hidden="true" />}{lb}</button>) : (
                      <span key={tm} className="fbk-rs on ro" title={`Resuelto por ${by}`}><b className="fbk-tick" aria-hidden="true" />{lb}</span>); })}
                  </div>
                </div>)}
            </li>))}
        </ul>
      </>)}
      {/* eslint-disable-next-line react-hooks/refs */}
      {win && (['nw', 'ne', 'sw', 'se'] as const).map((c) => <span key={c} className={`fbk-rz ${c}`} onPointerDown={(e) => gdown(c, e)} onPointerMove={(e) => gmove(e)} onPointerUp={() => gup()} aria-hidden="true" />)}
    </section>
  );

  return (
    <div className="fbk" data-fbk>
      <div className="fbk-layer" style={{ height: docH }} aria-hidden={!mode}>
        {marks.map((t) => (<button key={t.id} type="button" className={`fbk-m ${t.kind} ${open(t) ? '' : 'done'} ${sel === t.id ? 'sel' : ''} ${pulse === t.id ? 'pulse' : ''}`} style={px(placed[t.id]!, t.kind === 'box')} onClick={() => { setSel(t.id); toggle(true); goTo(t.id); }} aria-label={`Comentario ${t.num}`}><i>{t.num}</i>{!open(t) && <b className="fbk-tick" aria-hidden="true" />}</button>))}
        {ghost && <div className="fbk-m box ghost" style={dpx(ghost, true)} />}
        {draft && <div className={`fbk-m ${draft.kind} ghost`} style={dpx(draft, draft.kind === 'box')}><i>+</i></div>}
        {mode && <div className="fbk-cap" onPointerDown={down} onPointerMove={move} onPointerUp={up} style={{ cursor: 'crosshair' }} />}
      </div>
      {draft && (
        <div className="fbk-pop" style={{ left: Math.min(Math.max(8, draft.x + 14), Math.max(8, W() - 304)), top: draft.y + (draft.h ?? 0) + 14 }}>
          <Composer autoFocus speechLang={SPEECH[lang] ?? 'es-AR'} onSubmit={send} onCancel={() => setDraft(null)} />
        </div>
      )}
      {!panel ? (
        <div className="fbk-fix"><button type="button" className="fbk-dot" onClick={() => toggle(true)} aria-label={`Abrir feedback${pending ? ` (${pending} abiertos)` : ''}`} title="Feedback">{email && pending > 0 ? <span>{pending > 9 ? '9+' : pending}</span> : null}</button></div>
      ) : win ? panelEl : <div className="fbk-fix">{panelEl}</div>}
    </div>
  );
}
