// POST /api/leads — guarda primero, avisa después (nunca se pierde un contacto). ref: SPEC §6, docs/supabase-schema.sql (leads, consent_log, lead_deliveries)
import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { DEFAULT_CC, leadEmail, routeLead, validateLead } from '@/lib/leads';
export const runtime = 'nodejs';
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL, KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const sb = (path: string, init: RequestInit = {}) => fetch(`${URL_}/rest/v1/${path}`, { ...init, headers: { apikey: KEY!, ...(KEY!.startsWith('sb_') ? {} : { Authorization: `Bearer ${KEY}` }), 'Content-Type': 'application/json', Prefer: 'return=representation', ...(init.headers as Record<string, string>) }, cache: 'no-store' });
const hash = (v: string) => crypto.createHash('sha256').update(v + (process.env.IP_HASH_SALT ?? 'tekiio')).digest('hex');
async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY; if (!secret) return true; // anti-spam por captcha: se activa al cargar la clave (decisión pendiente)
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: new URLSearchParams({ secret, response: token, remoteip: ip }) });
  return !!(await r.json()).success;
}
async function sendEmail(to: string[], cc: string[], subject: string, text: string) {
  const key = process.env.RESEND_API_KEY; if (!key) throw new Error('sin proveedor de email (RESEND_API_KEY)');
  const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: process.env.LEADS_FROM ?? 'Tekiio Web <onboarding@resend.dev>', to, cc: cc.length ? cc : undefined, subject, text }) });
  if (!r.ok) throw new Error(`resend ${r.status}`);
}
export async function POST(req: Request) {
  if (!URL_ || !KEY) return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  let raw: Record<string, unknown>; try { raw = await req.json(); } catch { return NextResponse.json({ ok: false, error: 'bad_json' }, { status: 400 }); }
  if (typeof raw.website === 'string' && raw.website.trim()) return NextResponse.json({ ok: true }); // honeypot: se responde OK sin guardar
  const v = validateLead(raw); if (!v.ok) return NextResponse.json({ ok: false, errors: v.errors }, { status: 422 });
  const l = v.lead; const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0]!.trim() || 'unknown'; const ipHash = hash(ip);
  if (!(await verifyTurnstile(String(raw.turnstileToken ?? ''), ip))) return NextResponse.json({ ok: false, error: 'captcha' }, { status: 400 });
  // rate limit por IP (hash): 5 consultas por hora
  const since = new Date(Date.now() - 3600_000).toISOString();
  const recent = await (await sb(`leads?select=id&ip_hash=eq.${ipHash}&created_at=gte.${since}`)).json();
  if (Array.isArray(recent) && recent.length >= 5) return NextResponse.json({ ok: false, error: 'rate_limit' }, { status: 429 });
  const [form] = await (await sb('forms?select=id&key=eq.contact')).json();
  const reasons: { id: string; label: { es?: string } }[] = await (await sb('form_reasons?select=id,label')).json();
  const reason = reasons.find((r) => r.label?.es === l.reason);
  const ins = await sb('leads', { method: 'POST', body: JSON.stringify({ form_id: form?.id ?? null, reason_id: reason?.id ?? null, first_name: l.firstName, last_name: l.lastName, company: l.company, email: l.email, country_iso: l.countryIso, detected_country: (req.headers.get('x-vercel-ip-country') ?? '').slice(0, 2) || null, phone_dial: l.phoneDial || null, phone: l.phone || null, interest: l.reason, message: l.message || null, consent_reply: l.consentReply, consent_marketing: l.consentMarketing, lang: l.lang, landing: l.landing || null, utm: l.utm, ip_hash: ipHash }) });
  if (!ins.ok) { console.error('[leads] insert', ins.status, await ins.text()); return NextResponse.json({ ok: false, error: 'save_failed' }, { status: 500 }); }
  const [lead] = await ins.json();
  await sb('consent_log', { method: 'POST', body: JSON.stringify([{ lead_id: lead.id, kind: 'reply', accepted: l.consentReply, text_shown: 'Acepto la Política de privacidad.', policy_version: '2026-11', ip_hash: ipHash }, { lead_id: lead.id, kind: 'marketing', accepted: l.consentMarketing, text_shown: 'Quiero recibir novedades y contenidos de Tekiio (opcional).', policy_version: '2026-11', ip_hash: ipHash }]) });
  // ruteo: BDR del país + copias (sin BDR → marketing y Magdalena)
  const bdr = await (await sb('bdr_by_country?select=country_iso,email,activo')).json();
  const [route] = reason ? await (await sb(`reason_routes?select=to_emails,cc_emails,use_bdr&reason_id=eq.${reason.id}`)).json() : [];
  const cc: string[] = route?.cc_emails?.length ? route.cc_emails : DEFAULT_CC;
  const r = routeLead(l.countryIso, route?.use_bdr === false ? [] : Array.isArray(bdr) ? bdr : [], cc); const to = [...new Set([...(route?.to_emails ?? []), ...r.to])];
  const countryName = (await (await sb(`countries?select=name&iso=eq.${l.countryIso}`)).json())[0]?.name?.es ?? l.countryIso;
  const mail = leadEmail(l, countryName); let status = 'sent', error: string | null = null;
  try { await sendEmail(to, r.cc, mail.subject, mail.text); } catch (e) { status = 'pending'; error = e instanceof Error ? e.message : String(e); console.error('[leads] email pendiente:', error); }
  await sb('lead_deliveries', { method: 'POST', body: JSON.stringify([...to, ...r.cc].map((rcp) => ({ lead_id: lead.id, channel: 'email', recipient: rcp, status, attempts: 1, last_error: error, sent_at: status === 'sent' ? new Date().toISOString() : null }))) });
  return NextResponse.json({ ok: true });
}
