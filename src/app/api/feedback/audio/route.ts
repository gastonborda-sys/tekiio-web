import { EMAIL_RE, FEEDBACK_ON, ddPassOk, teamOf } from '@/lib/feedback';
export const dynamic = 'force-dynamic';
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL, KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const hdr = (): Record<string, string> => ({ apikey: KEY!, ...(KEY!.startsWith('sb_') ? {} : { Authorization: `Bearer ${KEY}` }) });
const off = () => (!FEEDBACK_ON || !URL_ || !KEY ? Response.json({ error: 'off' }, { status: 404 }) : null);
const MAX = 3_500_000;
const EXT: Record<string, string> = { 'audio/webm': 'webm', 'audio/ogg': 'ogg', 'audio/mp4': 'm4a', 'audio/mpeg': 'mp3', 'audio/wav': 'wav', 'audio/x-m4a': 'm4a' };

/** Sube un audio al bucket privado y devuelve el nombre del archivo. */
export async function POST(req: Request) {
  const o = off(); if (o) return o;
  let f: FormData; try { f = await req.formData(); } catch { return Response.json({ error: 'datos' }, { status: 400 }); }
  const email = String(f.get('email') ?? '').trim().toLowerCase(); if (!EMAIL_RE.test(email)) return Response.json({ error: 'email' }, { status: 400 });
  const team = teamOf(email); if (!team) return Response.json({ error: 'dominio' }, { status: 403 });
  if (team === 'dd' && !ddPassOk(f.get('pw'))) return Response.json({ error: 'clave' }, { status: 403 });
  const file = f.get('file'); if (!(file instanceof Blob) || file.size === 0 || file.size > MAX) return Response.json({ error: 'tamano' }, { status: 400 });
  const mime = file.type.split(';')[0]!.trim().toLowerCase(); const ext = EXT[mime]; if (!ext) return Response.json({ error: 'tipo' }, { status: 400 });
  const name = `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 12)}.${ext}`;
  const r = await fetch(`${URL_}/storage/v1/object/feedback-audio/${name}`, { method: 'POST', headers: { ...hdr(), 'Content-Type': mime }, body: file });
  if (!r.ok) return Response.json({ error: 'storage', status: r.status, detail: (await r.text().catch(() => '')).slice(0, 300) }, { status: 502 });
  return Response.json({ path: name });
}

/** Reproduce un audio (con soporte de Range para Safari). */
export async function GET(req: Request) {
  const o = off(); if (o) return o;
  const p = new URL(req.url).searchParams.get('p') ?? ''; if (!/^[\w.-]{8,120}$/.test(p)) return Response.json({ error: 'datos' }, { status: 400 });
  const range = req.headers.get('range');
  const r = await fetch(`${URL_}/storage/v1/object/feedback-audio/${p}`, { headers: { ...hdr(), ...(range ? { Range: range } : {}) }, cache: 'no-store' });
  if (!r.ok && r.status !== 206) return Response.json({ error: 'nf' }, { status: r.status === 404 ? 404 : 502 });
  const h = new Headers({ 'Cache-Control': 'private, max-age=3600', 'Accept-Ranges': 'bytes' });
  for (const k of ['content-type', 'content-length', 'content-range']) { const v = r.headers.get(k); if (v) h.set(k, v); }
  return new Response(r.body, { status: r.status, headers: h });
}
