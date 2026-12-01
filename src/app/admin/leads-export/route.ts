import { getSession } from '@/lib/admin/auth';
import { supa } from '@/lib/supabase/server';
const esc = (v: unknown) => { let s = v == null ? '' : String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
export async function GET(req: Request) {
  const s = await getSession(); if (!s || !s.can('leads', 'ver')) return new Response('No autorizado', { status: 401 });
  const sp = new URL(req.url).searchParams; const sb = await supa();
  let q = sb.from('leads').select('created_at,first_name,last_name,company,email,phone_dial,phone,country_iso,detected_country,interest,message,lang,consent_reply,consent_marketing,status').order('created_at', { ascending: false }).limit(5000);
  const e = sp.get('estado'); if (e === 'new' || e === 'read') q = q.eq('status', e);
  const c = sp.get('pais'); if (c) q = q.eq('country_iso', c.toUpperCase().slice(0, 2));
  const t = (sp.get('q') ?? '').replace(/[,()%*]/g, ' ').trim(); if (t) q = q.or(`first_name.ilike.%${t}%,last_name.ilike.%${t}%,company.ilike.%${t}%,email.ilike.%${t}%`);
  const { data, error } = await q; if (error) return new Response(error.message, { status: 500 });
  const cols = ['created_at', 'first_name', 'last_name', 'company', 'email', 'phone_dial', 'phone', 'country_iso', 'detected_country', 'interest', 'message', 'lang', 'consent_reply', 'consent_marketing', 'status'];
  const csv = '﻿' + [cols.join(','), ...(data ?? []).map((r: Record<string, unknown>) => cols.map((k) => esc(r[k])).join(','))].join('\r\n');
  return new Response(csv, { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="leads-${new Date().toISOString().slice(0, 10)}.csv"`, 'Cache-Control': 'no-store' } });
}
