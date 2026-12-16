'use client';
// Vista general: comentarios de todas las páginas del sitio, con página, autor, fecha y hora.
import { useEffect, useState } from 'react';
import type { FbThread } from '@/lib/feedback';
import { fmtDT, nameOf } from './FeedbackWidget';
const lsGet = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
export function AllComments() {
  const [email, setEmail] = useState<string | null>(null); const [ready, setReady] = useState(false); const [threads, setThreads] = useState<FbThread[] | null>(null); const [err, setErr] = useState(''); const [dd, setDd] = useState(false);
  useEffect(() => { setEmail(lsGet('tk-fb-email')); setReady(true); }, []);
  useEffect(() => { if (!email) return; const q = new URLSearchParams({ email, pw: lsGet('tk-fb-pw') ?? '' }); fetch(`/api/feedback?${q}`, { cache: 'no-store' }).then((r) => r.json()).then((j) => setThreads(j.threads ?? [])).catch(() => setErr('No se pudieron cargar los comentarios.')); }, [email]);
  const login = async (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const fd = new FormData(e.currentTarget); const em = String(fd.get('email') ?? '').trim().toLowerCase(); const pw = String(fd.get('pw') ?? ''); setErr('');
    try { localStorage.setItem('tk-fb-pw', pw); } catch { /* */ } const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'login', email: em, pw }) }); const j = await r.json().catch(() => ({}));
    if (!r.ok) { setErr(j.error === 'clave' ? 'Clave incorrecta.' : 'Ingrese un mail válido.'); return; } try { localStorage.setItem('tk-fb-email', j.email); } catch { /* */ } setEmail(j.email); };
  if (!ready) return null;
  if (!email) return (<main className="fbp"><h1>Todos los comentarios</h1><form className="fbp-login" onSubmit={login}><p>Ingresá tu email para ver los comentarios.</p><input name="email" type="email" required placeholder="tu@email.com" aria-label="Email" onChange={(e) => setDd(e.target.value.trim().toLowerCase().endsWith('@deployday.com'))} />{dd && <input name="pw" type="password" required placeholder="Clave" aria-label="Clave" />}{err && <p role="alert">{err}</p>}<button>Ingresar</button></form></main>);
  const by = new Map<string, FbThread[]>(); for (const t of threads ?? []) { if (!t.comments[0]) continue; by.set(t.path, [...(by.get(t.path) ?? []), t]); }
  const pages = [...by.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  return (
    <main className="fbp"><h1>Todos los comentarios</h1><p className="sub">Sesión: {nameOf(email)} · {email} · <a className="go" href="/es">Volver al sitio</a></p>
      {err && <p role="alert">{err}</p>}{threads === null && !err && <p>Cargando…</p>}{threads && pages.length === 0 && <p>Todavía no hay comentarios.</p>}
      {pages.map(([path, list]) => (<section key={path}><h2><a href={path}>{path}</a> <small>({list.length})</small></h2>
        <ul>{list.map((t) => { const c = t.comments[0]!; return (<li key={t.id}><div className="meta"><span><b>{nameOf(c.author)}</b> · {c.author}</span><time>{fmtDT(c.created_at)}</time><a className="go" href={`${t.path}#fbk-${t.id}`}>Ver en la página →</a></div><p>{c.body}</p></li>); })}</ul></section>))}
    </main>
  );
}
