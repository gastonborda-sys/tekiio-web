import { EMAIL_RE, FEEDBACK_ON, ddPassOk, teamOf } from '@/lib/feedback';
export const dynamic = 'force-dynamic';
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL, KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const sb = (path: string, init: RequestInit = {}) => fetch(`${URL_}/rest/v1/${path}`, { ...init, headers: { apikey: KEY!, ...(KEY!.startsWith('sb_') ? {} : { Authorization: `Bearer ${KEY}` }), 'Content-Type': 'application/json', Prefer: 'return=representation', ...(init.headers ?? {}) }, cache: 'no-store' });
const json = (b: unknown, status = 200) => Response.json(b, { status, headers: { 'Cache-Control': 'no-store' } });
const dbErr = async (r: Response) => json({ error: 'db', status: r.status, detail: (await r.text().catch(() => '')).slice(0, 300) }, 502);
const off = () => (!FEEDBACK_ON || !URL_ || !KEY ? json({ error: 'off' }, 404) : null);
const clean = (s: unknown, n: number) => String(s ?? '').trim().slice(0, n);
const apath = (v: unknown) => { const s = clean(v, 120); return /^[\w.-]{8,120}$/.test(s) ? s : null; };
const own = async (id: string, email: string): Promise<'no' | null | { author: string; audio_path: string | null; thread_id: string }> => { const r = await sb(`feedback_comments?id=eq.${id}&select=author,audio_path,thread_id`); if (!r.ok) return null; const [c] = await r.json(); return !c ? null : c.author === email ? c : 'no'; };
const num = (v: unknown) => (Number.isFinite(+v!) ? +v! : NaN);

export async function GET(req: Request) {
  const o = off(); if (o) return o;
  const q = new URL(req.url).searchParams; const em = (q.get('email') ?? '').trim().toLowerCase(); const full = teamOf(em) === 'dd' && ddPassOk(q.get('pw')); // vista del cliente: sin comentarios internos de Deployday
  const r = await sb('feedback_threads?select=*,comments:feedback_comments(*)&order=num.asc&limit=1000'); if (!r.ok) return dbErr(r);
  const internal = (e: string) => teamOf(e) === 'dd';
  const threads = ((await r.json()) as { created_by: string; comments: { created_at: string; author: string }[] }[]).filter((t) => full || !internal(t.created_by)).map((t) => ({ ...t, comments: t.comments.filter((c) => full || !internal(c.author)).sort((a, b) => a.created_at.localeCompare(b.created_at)) }));
  return json({ threads });
}

export async function POST(req: Request) {
  const o = off(); if (o) return o;
  let b: Record<string, unknown>; try { b = await req.json(); } catch { return json({ error: 'json' }, 400); }
  const email = clean(b.email, 254).toLowerCase(); if (!EMAIL_RE.test(email)) return json({ error: 'email' }, 400);
  const team = teamOf(email); if (!team) return json({ error: 'dominio' }, 403);
  if (team === 'dd' && !ddPassOk(b.pw)) return json({ error: 'clave' }, 403);
  const now = new Date().toISOString();
  await sb('feedback_users?on_conflict=email', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ email, last_seen: now }) });
  switch (b.op) {
    case 'login': return json({ email, team });
    case 'thread': {
      const body = clean(b.body, 2000), path = clean(b.path, 300), lang = clean(b.lang, 5), bucket = clean(b.bucket, 1), kind = clean(b.kind, 3), audio = apath(b.audio_path);
      const sel = clean(b.sel, 600) || null; const an = (v: unknown) => (v == null || !Number.isFinite(+v) || Math.abs(+v) > 1000 ? null : +v);
      const x = num(b.x), y = num(b.y), w = b.w == null ? null : num(b.w), h = b.h == null ? null : num(b.h);
      if ((!body && !audio) || !path.startsWith('/') || !['m', 't', 'd'].includes(bucket) || !['pin', 'box'].includes(kind) || [x, y].some(Number.isNaN) || x < 0 || x > 1 || y < 0 || y > 200000) return json({ error: 'datos' }, 400);
      const t = await sb('feedback_threads', { method: 'POST', body: JSON.stringify({ path, lang, bucket, kind, x, y, w: kind === 'box' ? w : null, h: kind === 'box' ? h : null, sel, ax: sel ? an(b.ax) : null, ay: sel ? an(b.ay) : null, aw: sel && kind === 'box' ? an(b.aw) : null, ah: sel && kind === 'box' ? an(b.ah) : null, created_by: email }) }); if (!t.ok) return dbErr(t);
      const [thread] = await t.json(); const c = await sb('feedback_comments', { method: 'POST', body: JSON.stringify({ thread_id: thread.id, author: email, body, audio_path: audio }) }); if (!c.ok) return dbErr(c);
      return json({ ok: true, id: thread.id });
    }
    case 'comment': {
      const body = clean(b.body, 2000), id = clean(b.thread_id, 40), audio = apath(b.audio_path); if ((!body && !audio) || !/^[0-9a-f-]{36}$/.test(id)) return json({ error: 'datos' }, 400);
      const c = await sb('feedback_comments', { method: 'POST', body: JSON.stringify({ thread_id: id, author: email, body, audio_path: audio }) }); return c.ok ? json({ ok: true }) : dbErr(c);
    }
    case 'edit': {
      const id = clean(b.comment_id, 40), body = clean(b.body, 2000); if (!/^[0-9a-f-]{36}$/.test(id)) return json({ error: 'datos' }, 400);
      const c = await own(id, email); if (c === 'no') return json({ error: 'permiso' }, 403); if (!c) return json({ error: 'nf' }, 404);
      if (!body && !c.audio_path) return json({ error: 'datos' }, 400);
      const r = await sb(`feedback_comments?id=eq.${id}`, { method: 'PATCH', body: JSON.stringify({ body, edited_at: now }) }); return r.ok ? json({ ok: true }) : dbErr(r);
    }
    case 'delete': {
      const id = clean(b.comment_id, 40); if (!/^[0-9a-f-]{36}$/.test(id)) return json({ error: 'datos' }, 400);
      const c = await own(id, email); if (c === 'no') return json({ error: 'permiso' }, 403); if (!c) return json({ error: 'nf' }, 404);
      const r = await sb(`feedback_comments?id=eq.${id}`, { method: 'DELETE' }); if (!r.ok) return dbErr(r);
      if (c.audio_path) await fetch(`${URL_}/storage/v1/object/feedback-audio/${c.audio_path}`, { method: 'DELETE', headers: { apikey: KEY!, ...(KEY!.startsWith('sb_') ? {} : { Authorization: `Bearer ${KEY}` }) } }).catch(() => {});
      const left = await sb(`feedback_comments?thread_id=eq.${c.thread_id}&select=id&limit=1`); if (left.ok && !(await left.json()).length) await sb(`feedback_threads?id=eq.${c.thread_id}`, { method: 'DELETE' });
      return json({ ok: true });
    }
    case 'resolve': {
      const id = clean(b.thread_id, 40), t = b.team; if (!/^[0-9a-f-]{36}$/.test(id) || (t !== 'tk' && t !== 'dd')) return json({ error: 'datos' }, 400);
      if (team !== t) return json({ error: 'permiso' }, 403);
      const on = !!b.value; const r = await sb(`feedback_threads?id=eq.${id}`, { method: 'PATCH', body: JSON.stringify({ [`resolved_${t}_by`]: on ? email : null, [`resolved_${t}_at`]: on ? now : null }) });
      return r.ok ? json({ ok: true }) : json({ error: 'db' }, 502);
    }
    default: return json({ error: 'op' }, 400);
  }
}
