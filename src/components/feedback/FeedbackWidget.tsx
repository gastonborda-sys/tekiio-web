'use client';
// Herramienta de feedback (Testing). Panel lateral flotante: «Agregar comentario» → clic en la página → escribir → enviar.
// Las marcas existentes están ocultas por defecto («Ver marcas» las muestra). Cada persona ve y gestiona sus propios comentarios.
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import type { FbThread } from '@/lib/feedback';
import { anchorAt, heroSlideOf, place, showHeroSlide, type Placed } from '@/lib/feedback-anchor';
import { Composer } from './Composer';
const LS_WIN = 'tk-fb-win', LS_PW = 'tk-fb-pw', LS = 'tk-fb-email', LS_OPEN = 'tk-fb-open';
const bucketOf = () => (innerWidth < 640 ? 'm' : innerWidth < 1024 ? 't' : 'd') as 'm' | 't' | 'd';
const BN = { m: 'móvil', t: 'tablet', d: 'escritorio' };
const ssGet = (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } };
const ssSet = (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch { /* sin storage */ } };
const lsGet = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* sin storage */ } };
type Draft = { x: number; y: number }; // px de documento
type Win = { x: number; y: number; w: number; h: number };
const clampWin = (v: Win): Win => { const W = innerWidth, H = innerHeight; const w = Math.min(Math.max(v.w, 320), W - 8), h = Math.min(Math.max(v.h, 300), H - 8); return { w, h, x: Math.min(Math.max(v.x, 4), W - w - 4), y: Math.min(Math.max(v.y, 4), H - h - 4) }; };
const defWin = (): Win => { const w = innerWidth < 640 ? innerWidth * 0.94 : innerWidth * 0.7, h = innerHeight * (innerWidth < 640 ? 0.85 : 0.7); return clampWin({ w, h, x: (innerWidth - w) / 2, y: (innerHeight - h) / 2 }); };
const SEC: Record<string, string> = { 'quienes-somos': 'Quiénes somos', 'casos-de-exito': 'Casos de éxito', industrias: 'Industrias', servicios: 'Servicios', productos: 'Productos', alianzas: 'Alianzas', contacto: 'Contacto', legales: 'Legales' };
/** Sección legible a partir de la ruta: /es/servicios/xyz → «Servicios › Xyz». */
export const secOf = (path: string) => { const seg = path.split('/').filter(Boolean).slice(1); if (!seg.length) return 'Inicio'; return seg.map((x) => SEC[x] ?? (x[0]!.toUpperCase() + x.slice(1).replace(/-/g, ' '))).join(' › '); };
export const fmtDT = (iso: string) => new Date(iso).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });

export function FeedbackWidget() {
  const path = usePathname(); const lang = path.split('/')[1] ?? 'es';
  const [email, setEmail] = useState<string | null>(null); const [panel, setPanel] = useState(true); const [win, setWin] = useState<Win | null>(null);
  const [threads, setThreads] = useState<FbThread[]>([]); const [mode, setMode] = useState(false); const [tab, setTab] = useState<'mine' | 'all'>('mine'); const [fPage, setFPage] = useState(''); const [fAuthor, setFAuthor] = useState(''); const [view, setView] = useState<string | null>(null);
  const [sel, setSel] = useState<string | null>(null); const [draft, setDraft] = useState<Draft | null>(null); const [err, setErr] = useState(''); const [dd, setDd] = useState(false); const [lo, setLo] = useState<0 | 1 | 2>(0);
  const heroSent = useRef<string | null>(null); const [docH, setDocH] = useState(0); const [bucket, setBucket] = useState<'m' | 't' | 'd'>('d'); const [placed, setPlaced] = useState<Record<string, Placed | null>>({}); const [pulse, setPulse] = useState<string | null>(null);
  const [editC, setEditC] = useState<string | null>(null); const [delC, setDelC] = useState<string | null>(null);
  const gest = useRef<{ m: string; sx: number; sy: number; w0: Win } | null>(null); const hash = useRef<string | null>(null);

  const api = useCallback(async (op: string, data: Record<string, unknown> = {}, em = email) => {
    const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op, email: em, pw: lsGet(LS_PW) ?? undefined, ...data }) });
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error ?? 'error'); return j;
  }, [email]);
  const load = useCallback(async () => { try { const q = new URLSearchParams({ email: email ?? '', pw: lsGet(LS_PW) ?? '' }); const r = await fetch(`/api/feedback?${q}`, { cache: 'no-store' }); if (r.ok) setThreads((await r.json()).threads); } catch { /* reintenta */ } }, [email]);

  useEffect(() => { const e = lsGet(LS); setPanel(ssGet(LS_OPEN) !== '0'); setBucket(bucketOf()); try { const w = JSON.parse(lsGet(LS_WIN) ?? 'null') as ({ on?: boolean } & Win) | null; if (w?.on) setWin(clampWin(w)); } catch { /* */ } hash.current = /^#fbk-[0-9a-f-]{36}$/.test(location.hash) ? location.hash.slice(5) : null; if (e) { setEmail(e); fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'login', email: e, pw: lsGet(LS_PW) ?? undefined }) }).then((r) => { if (!r.ok) { try { localStorage.removeItem(LS); } catch { /* */ } setEmail(null); } }).catch(() => {}); } }, []);
  useEffect(() => { if (!email) return; load(); const id = setInterval(load, 15000); const f = () => { if (document.visibilityState === 'visible') load(); }; document.addEventListener('visibilitychange', f); return () => { clearInterval(id); document.removeEventListener('visibilitychange', f); }; }, [email, load]);
  useEffect(() => { const upd = () => { const r = document.body.getBoundingClientRect(); setDocH(Math.ceil(r.height + r.top + window.scrollY)); setBucket(bucketOf()); }; upd(); const ro = new ResizeObserver(upd); ro.observe(document.documentElement); ro.observe(document.body); addEventListener('resize', upd); return () => { ro.disconnect(); removeEventListener('resize', upd); }; }, [path]);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMode(false); setDraft(null); } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);

  const toggle = (v: boolean) => { setPanel(v); ssSet(LS_OPEN, v ? '1' : '0'); };
  const saveWin = (w: Win | null) => lsSet(LS_WIN, JSON.stringify(w ? { ...w, on: true } : { on: false }));
  const login = async (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const fd = new FormData(e.currentTarget); const em = String(fd.get('email') ?? '').trim().toLowerCase(); const pw = String(fd.get('pw') ?? ''); setErr(''); lsSet(LS_PW, pw); try { const j = await api('login', {}, em); lsSet(LS, j.email); setEmail(j.email); } catch (x) { setErr(x instanceof Error && x.message === 'clave' ? 'Clave incorrecta.' : 'Ingrese un mail válido.'); } };
  const logout = () => { try { localStorage.removeItem(LS); localStorage.removeItem(LS_PW); } catch { /* */ } setEmail(null); setThreads([]); setLo(0); setView(null); };

  const here = threads.filter((t) => t.path === path && t.comments[0]);
  useEffect(() => { // posición actual de cada marca anclada al elemento; si está oculto no se muestra
    const calc = () => { const m: Record<string, Placed | null> = {}; const W = document.documentElement.clientWidth;
      for (const t of here) m[t.id] = t.sel ? place(t) : t.bucket === bucket ? { left: Math.round(t.x * W), top: Math.round(t.y) } : null;
      setPlaced((o) => (JSON.stringify(o) === JSON.stringify(m) ? o : m)); };
    calc(); const id = setInterval(calc, 600); const mo = new MutationObserver(calc); mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open'] });
    addEventListener('resize', calc); addEventListener('load', calc); document.addEventListener('transitionend', calc);
    return () => { clearInterval(id); mo.disconnect(); removeEventListener('resize', calc); removeEventListener('load', calc); document.removeEventListener('transitionend', calc); };
  }, [threads, path, bucket, email]); // eslint-disable-line react-hooks/exhaustive-deps

  const goTo = useCallback((id: string) => { const p = placed[id]; setView(id); if (p) window.scrollTo({ top: Math.max(0, p.top - innerHeight * 0.4), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); setPulse(id); setTimeout(() => setPulse((c) => (c === id ? null : c)), 3200); }, [placed]);
  useEffect(() => { const id = hash.current; if (!id || !threads.length) return; const t = threads.find((x) => x.id === id); if (!t) { hash.current = null; return; } if (t.path !== path) return; setSel(id); const hs = heroSlideOf(t.sel); if (!placed[id] && hs != null && heroSent.current !== id) { heroSent.current = id; showHeroSlide(hs); } if (placed[id]) { hash.current = null; goTo(id); history.replaceState(null, '', location.pathname + location.search); } }, [threads, placed, path, goTo]);

  useEffect(() => { window.dispatchEvent(new CustomEvent('tk-hero-hold', { detail: !!(mode || draft) })); }, [mode, draft]); // el hero se congela mientras se comenta
  const pos = (e: React.PointerEvent) => ({ x: Math.min(document.documentElement.clientWidth, Math.max(0, e.pageX)), y: Math.max(0, e.pageY) });
  const clickCap = (e: React.PointerEvent) => { const p = pos(e); setDraft(p); setMode(false); };
  const send = async (body: string) => { if (!draft) return; const a = anchorAt(draft.x, draft.y); const Wd = document.documentElement.clientWidth;
    const j = await api('thread', { path, lang, bucket, kind: 'pin', x: draft.x / Wd, y: draft.y, ...a, body }); setDraft(null); if (j.id) setView(j.id); await load(); };
  const edit = (c: string) => async (body: string) => { await api('edit', { comment_id: c, body }); setEditC(null); await load(); };
  const del = async (c: string) => { try { await api('delete', { comment_id: c }); setDelC(null); await load(); } catch { setErr('No se pudo eliminar.'); } };

  // Ventana flotante: arrastrar (cabecera) y redimensionar (esquinas)
  const gdown = (m: string, e: React.PointerEvent) => { if (!win) return; if (m === 'move' && (e.target as Element).closest('button')) return; e.preventDefault(); (e.currentTarget as Element).setPointerCapture(e.pointerId); gest.current = { m, sx: e.clientX, sy: e.clientY, w0: win }; };
  const gmove = (e: React.PointerEvent) => { const g = gest.current; if (!g) return; const dx = e.clientX - g.sx, dy = e.clientY - g.sy, o = g.w0; let n: Win = o;
    if (g.m === 'move') n = { ...o, x: o.x + dx, y: o.y + dy }; else { const l = g.m.includes('w'), t = g.m.includes('n'); n = { x: l ? o.x + dx : o.x, y: t ? o.y + dy : o.y, w: l ? o.w - dx : o.w + dx, h: t ? o.h - dy : o.h + dy }; if (n.w < 320) { if (l) n.x -= 320 - n.w; n.w = 320; } if (n.h < 300) { if (t) n.y -= 300 - n.h; n.h = 300; } }
    setWin(clampWin(n)); };
  const gup = () => { if (gest.current && win) saveWin(win); gest.current = null; };
  const toggleWin = () => { if (win) { setWin(null); saveWin(null); } else { const w = defWin(); setWin(w); saveWin(w); } };

  const marks = here.filter((t) => placed[t.id]);
  const noMark = (t: FbThread) => t.path === path && !placed[t.id];
  const byPath = (a: FbThread, b: FbThread) => a.path.localeCompare(b.path) || a.num - b.num;
  const pages = [...new Set(threads.map((t) => t.path))].sort(); const authors = [...new Set(threads.map((t) => t.comments[0]?.author).filter(Boolean) as string[])].sort();
  const rows = (tab === 'mine' ? threads.filter((t) => t.comments[0]?.author === email) : threads.filter((t) => t.comments[0] && (!fPage || t.path === fPage) && (!fAuthor || t.comments[0].author === fAuthor))).sort(byPath);
  const vt = view ? here.find((t) => t.id === view) : undefined; const vp = vt ? placed[vt.id] : null;
  const open = (t: FbThread) => { if (t.path === path) { setSel(t.id); const hs = heroSlideOf(t.sel); if (!placed[t.id] && hs != null) { hash.current = t.id; heroSent.current = t.id; showHeroSlide(hs); } else goTo(t.id); } else location.assign(`${t.path}#fbk-${t.id}`); };
  /** Contenido de un comentario (lista y pop-up): sección, autor, fecha y hora, texto y acciones propias. */
  const cmt = (t: FbThread, pop = false) => { const c = t.comments[0]; if (!c) return null; const own = c.author === email; return (<>
    <p className="fbk-sec">{secOf(t.path)}</p>
    <p className="fbk-mh"><i>{t.num}</i><span className="fbk-au">{c.author}</span><time>{fmtDT(c.created_at)}{c.edited_at ? ' · editado' : ''}</time></p>
    {editC === c.id ? <div onClick={(e) => e.stopPropagation()}><Composer initial={c.body} rows={2} label="Guardar" onSubmit={edit(c.id)} onCancel={() => setEditC(null)} /></div> : <p className="fbk-tx">{c.body}</p>}
    {!pop && noMark(t) && heroSlideOf(t.sel) == null && editC !== c.id && <p className="fbk-warn">Marca no visible ahora: {t.sel ? 'el elemento está oculto (colapsable, slide o menú) o cambió.' : `se creó en vista ${BN[t.bucket]}.`}</p>}
    {own && editC !== c.id && (delC === c.id ? <span className="fbk-acts" onClick={(e) => e.stopPropagation()}>¿Eliminar? <button type="button" className="fbk-lnk" onClick={() => del(c.id)}>Sí</button> · <button type="button" className="fbk-lnk" onClick={() => setDelC(null)}>No</button></span>
      : <span className="fbk-acts" onClick={(e) => e.stopPropagation()}><button type="button" className="fbk-lnk" onClick={() => setEditC(c.id)}>Editar</button><button type="button" className="fbk-lnk" onClick={() => setDelC(c.id)}>Eliminar</button></span>)}
  </>); };

  const panelEl = (
    <section className={`fbk-panel ${win ? 'win' : ''}`} aria-label="Feedback" style={win ? { left: win.x, top: win.y, width: win.w, height: win.h } : undefined}>
      <header onPointerDown={(e) => gdown('move', e)} onPointerMove={(e) => gmove(e)} onPointerUp={() => gup()} className={win ? 'drag' : ''}><b>Feedback</b><span>
        {email ? <button type="button" className="fbk-who" onClick={() => setLo(lo ? 0 : 1)} title="Opciones de sesión" aria-expanded={lo > 0}><span>{email}</span></button> : null}
        <button type="button" className="fbk-x" onClick={toggleWin} aria-label={win ? 'Volver al panel normal' : 'Agrandar (ventana flotante)'} title={win ? 'Panel normal' : 'Ventana flotante'}>{win ? '❐' : '⤢'}</button>
        <button type="button" className="fbk-x" onClick={() => toggle(false)} aria-label="Minimizar">–</button></span></header>
      {lo > 0 && email && (<div className="fbk-lo" role="group" aria-label="Sesión">{lo === 1 ? <button type="button" className="fbk-b" onClick={() => setLo(2)}>Cerrar sesión</button> : (<><span>¿Querés cerrar sesión?</span><button type="button" className="fbk-b pri" onClick={logout}>Sí</button><button type="button" className="fbk-b" onClick={() => setLo(0)}>No</button></>)}</div>)}
      {!email ? (
        <form onSubmit={login} className="fbk-body"><p>Ingresá tu email para comentar.</p><input name="email" type="email" required autoComplete="email" placeholder="tu@email.com" aria-label="Email" onChange={(ev) => setDd(ev.target.value.trim().toLowerCase().endsWith('@deployday.com'))} />{dd && <input name="pw" type="password" required autoComplete="current-password" placeholder="Clave" aria-label="Clave" />}{err && <p className="fbk-err" role="alert">{err}</p>}<button className="fbk-b pri">Ingresar</button></form>
      ) : (<>
        <div className="fbk-tools">
          <button type="button" className={`fbk-add ${mode ? 'on' : ''}`} onClick={() => { setMode(!mode); setDraft(null); }} aria-pressed={mode}>{mode ? 'Hacé clic en la página…' : '＋ Agregar comentario'}</button>
        </div>
        {mode && <p className="fbk-hint">Hacé clic en el punto de la página que querés comentar. Esc cancela.</p>}
        {err && <p className="fbk-err" role="alert">{err}</p>}
        <div className="fbk-tabs" role="tablist"><button role="tab" aria-selected={tab === 'mine'} onClick={() => setTab('mine')}>Mis comentarios ({threads.filter((t) => t.comments[0]?.author === email).length})</button><button role="tab" aria-selected={tab === 'all'} onClick={() => setTab('all')}>Todos ({threads.length})</button></div>
        {tab === 'all' && (<div className="fbk-flt"><label>Sección<select value={fPage} onChange={(e) => setFPage(e.target.value)}><option value="">Todas</option>{pages.map((x) => <option key={x} value={x}>{secOf(x)}</option>)}</select></label><label>Autor<select value={fAuthor} onChange={(e) => setFAuthor(e.target.value)}><option value="">Todos</option>{authors.map((x) => <option key={x} value={x}>{x}</option>)}</select></label></div>)}
        <ul className="fbk-list">
          {rows.length === 0 && <li className="fbk-empty">{tab === 'mine' ? 'Todavía no hiciste comentarios.' : 'No hay comentarios con ese filtro.'}</li>}
          {rows.map((t) => (<li key={t.id} className={`fbk-th ${sel === t.id ? 'sel' : ''}`}><div className="fbk-mc" role="button" tabIndex={0} onClick={() => open(t)} onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) open(t); }}>{cmt(t)}</div></li>))}
        </ul>
      </>)}
      {/* eslint-disable-next-line react-hooks/refs */}
      {win && (['nw', 'ne', 'sw', 'se'] as const).map((c) => <span key={c} className={`fbk-rz ${c}`} onPointerDown={(e) => gdown(c, e)} onPointerMove={(e) => gmove(e)} onPointerUp={() => gup()} aria-hidden="true" />)}
    </section>
  );

  return (
    <div className="fbk" data-fbk>
      <div className="fbk-layer" style={{ height: docH }} aria-hidden={!mode}>
        {marks.map((t) => (<button key={t.id} type="button" className={`fbk-m pin ${sel === t.id ? 'sel' : ''} ${pulse === t.id ? 'pulse' : ''}`} style={{ left: placed[t.id]!.left, top: placed[t.id]!.top }} onClick={() => { setSel(t.id); goTo(t.id); }} aria-label={`Comentario ${t.num}`}><i>{t.num}</i></button>))}
        {draft && <div className="fbk-m pin ghost" style={{ left: draft.x, top: draft.y }}><i>+</i></div>}
        {mode && <div className="fbk-cap" onPointerUp={clickCap} style={{ cursor: 'crosshair' }} />}
      </div>
      {vt && vp && !draft && (
        <div className="fbk-pop fbk-view" style={{ left: Math.min(Math.max(8, vp.left + 18), Math.max(8, document.documentElement.clientWidth - 304)), top: vp.top + 18 }} role="dialog" aria-label={`Comentario ${vt.num}`}>
          <button type="button" className="fbk-x fbk-vx" onClick={() => { setView(null); setEditC(null); setDelC(null); }} aria-label="Cerrar">×</button>
          {cmt(vt, true)}
        </div>
      )}
      {draft && (
        <div className="fbk-pop" style={{ left: Math.min(Math.max(8, draft.x + 14), Math.max(8, document.documentElement.clientWidth - 304)), top: draft.y + 14 }}>
          <Composer autoFocus onSubmit={send} onCancel={() => setDraft(null)} />
        </div>
      )}
      {!panel ? (
        <div className="fbk-fix"><button type="button" className="fbk-dot" onClick={() => toggle(true)} aria-label="Abrir feedback" title="Feedback" /></div>
      ) : win ? panelEl : <div className="fbk-fix">{panelEl}</div>}
    </div>
  );
}
