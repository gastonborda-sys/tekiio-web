// Leads (Fase 4). Validación y ruteo puros (testeables); la E/S vive en src/app/api/leads/route.ts. ref: SPEC §6, Main.dc.html submit L2903
export type LeadInput = { firstName: string; lastName: string; company: string; email: string; countryIso: string; phoneDial: string; phone: string; reason: string; message: string; consentReply: boolean; consentMarketing: boolean; lang: 'es' | 'en' | 'pt'; landing: string; utm: Record<string, string>; website: string };
export type Validation = { ok: true; lead: LeadInput } | { ok: false; errors: Record<string, string> };
const s = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max);
export function validateLead(raw: Record<string, unknown>): Validation {
  const utm: Record<string, string> = {}; if (raw.utm && typeof raw.utm === 'object') for (const [k, v] of Object.entries(raw.utm as Record<string, unknown>).slice(0, 12)) utm[s(k, 40)] = s(v, 200);
  const lead: LeadInput = { firstName: s(raw.firstName, 80), lastName: s(raw.lastName, 80), company: s(raw.company, 120), email: s(raw.email, 160).toLowerCase(), countryIso: s(raw.countryIso, 2).toUpperCase(), phoneDial: s(raw.phoneDial, 6).replace(/\D/g, ''), phone: s(raw.phone, 20), reason: s(raw.reason, 80), message: s(raw.message, 4000),
    consentReply: raw.consentReply === true, consentMarketing: raw.consentMarketing === true, lang: (['es', 'en', 'pt'].includes(String(raw.lang)) ? raw.lang : 'es') as LeadInput['lang'], landing: s(raw.landing, 200), utm, website: s(raw.website, 200) };
  const errors: Record<string, string> = {};
  (['firstName', 'lastName', 'company', 'reason'] as const).forEach((k) => { if (!lead[k]) errors[k] = 'required'; });
  if (!/^[A-Z]{2}$/.test(lead.countryIso)) errors.countryIso = 'required';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) errors.email = 'invalid';
  if (lead.phone && !/^[0-9 ()\-.]{6,20}$/.test(lead.phone)) errors.phone = 'invalid';
  if (!lead.consentReply) errors.consentReply = 'required';
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, lead };
}
export const DEFAULT_CC = ['marketing@tekiio.com', 'magdalena.chinetti@tekiio.com']; // SPEC §6
/** País con BDR activo → BDR + copias; sin BDR → solo las casillas de marketing/Magdalena. */
export function routeLead(countryIso: string, bdr: { country_iso: string; email: string; activo: boolean }[], cc: string[] = DEFAULT_CC) {
  const to = bdr.filter((b) => b.activo && b.country_iso === countryIso).map((b) => b.email);
  return to.length ? { to, cc } : { to: cc, cc: [] as string[] };
}
export const leadEmail = (l: LeadInput, countryName: string) => ({
  subject: `Nueva consulta web: ${l.firstName} ${l.lastName} (${l.company}, ${countryName})`,
  text: [`Motivo: ${l.reason}`, `Nombre: ${l.firstName} ${l.lastName}`, `Empresa: ${l.company}`, `Email: ${l.email}`, `País: ${countryName}`, `Teléfono: ${l.phone ? `+${l.phoneDial} ${l.phone}` : '—'}`, `Idioma: ${l.lang}`, `Página: ${l.landing}`, `Marketing: ${l.consentMarketing ? 'sí' : 'no'}`, '', l.message || '(sin mensaje)'].join('\n'),
});
