import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireSession } from '@/lib/admin/auth';
import { supa } from '@/lib/supabase/server';
import { ReadToggle } from './ReadToggle';
export default async function LeadDetail({ params }: { params: Promise<{ id: string }> }) {
  const s = await requireSession('leads'); const { id } = await params; const sb = await supa();
  const { data: l } = await sb.from('leads').select('*').eq('id', id).maybeSingle(); if (!l) notFound();
  const [{ data: d }] = await Promise.all([sb.from('lead_deliveries').select('channel,status,created_at,error').eq('lead_id', id).order('created_at')]);
  const row = (k: string, v: React.ReactNode) => <><dt>{k}</dt><dd>{v || '—'}</dd></>;
  return (<>
    <p><Link href="/admin/leads">← Leads</Link></p><h1>{l.first_name} {l.last_name}</h1><p className="sub">{l.company} · {new Date(l.created_at).toLocaleString('es-AR')}</p>
    <div className="adm-card"><dl>
      {row('Email', <a href={`mailto:${l.email}`}>{l.email}</a>)}{row('Teléfono', l.phone ? `${l.phone_dial ?? ''} ${l.phone}` : '')}
      {row('País elegido', l.country_iso)}{row('País detectado', l.detected_country)}{row('Interés', l.interest)}{row('Mensaje', l.message)}
      {row('Idioma', l.lang)}{row('Origen', [l.landing, l.cta].filter(Boolean).join(' · '))}{row('Consentimiento', `Respuesta: ${l.consent_reply ? 'sí' : 'no'} · Marketing: ${l.consent_marketing ? 'sí' : 'no'}`)}
      {row('Derivado a', (l.routed_to ?? []).join(', '))}{row('Envíos', (d ?? []).map((x) => `${x.channel}: ${x.status}`).join(' · '))}
    </dl>{s.can('leads', 'editar') && <div style={{ marginTop: 16 }}><ReadToggle id={l.id} read={l.status === 'read'} /></div>}</div>
  </>);
}
