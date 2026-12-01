import { describe, expect, it, vi } from 'vitest';
// Flujo completo de POST /api/leads con PostgREST/Resend simulados: guarda, registra consentimiento, rutea y avisa (o deja pendiente si falla el email)
const calls: { url: string; method: string; body?: unknown }[] = [];
function mockFetch(opts: { resend: boolean }) {
  calls.length = 0;
  vi.stubGlobal('fetch', async (url: string, init: RequestInit = {}) => {
    const body = init.body && typeof init.body === 'string' && init.body.startsWith('{') || String(init.body).startsWith('[') ? JSON.parse(String(init.body)) : undefined; calls.push({ url, method: init.method ?? 'GET', body });
    const j = (d: unknown, ok = true, status = 200) => ({ ok, status, json: async () => d, text: async () => JSON.stringify(d) });
    if (url.includes('api.resend.com')) return j({}, opts.resend, opts.resend ? 200 : 500);
    if (url.includes('/leads?select=id')) return j([]);
    if (url.includes('/forms?')) return j([{ id: 'f1' }]);
    if (url.includes('/form_reasons')) return j([{ id: 'r1', label: { es: 'ERP' } }]);
    if (url.endsWith('/rest/v1/leads')) return j([{ id: 'L1' }]);
    if (url.includes('/bdr_by_country')) return j([{ country_iso: 'AR', email: 'bdr@tekiio.com', activo: true }]);
    if (url.includes('/reason_routes')) return j([]);
    if (url.includes('/countries')) return j([{ name: { es: 'Argentina' } }]);
    return j([]);
  });
}
const lead = { firstName: 'Ana', lastName: 'Paz', company: 'ACME', email: 'ana@acme.com', countryIso: 'AR', phoneDial: '54', phone: '11 5555-1234', reason: 'ERP', message: 'Hola', consentReply: true, consentMarketing: false, lang: 'es', landing: '/es/contacto', website: '' };
const post = (route: { POST: (r: Request) => Promise<Response> }, b: unknown) => route.POST(new Request('http://x/api/leads', { method: 'POST', body: JSON.stringify(b), headers: { 'x-forwarded-for': '1.2.3.4' } }));
describe('POST /api/leads', () => {
  it('guarda, registra consentimiento y avisa al BDR con copias', async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://x.supabase.co'; process.env.SUPABASE_SERVICE_ROLE_KEY = 'k'; process.env.RESEND_API_KEY = 'r'; mockFetch({ resend: true });
    const route = await import('@/app/api/leads/route'); const res = await post(route, lead);
    expect(res.status).toBe(200); expect(calls.some((c) => c.url.endsWith('/rest/v1/consent_log') && Array.isArray(c.body) && c.body.length === 2)).toBe(true);
    const mail = calls.find((c) => c.url.includes('api.resend.com'))!.body as { to: string[]; cc: string[] }; expect(mail.to).toEqual(['bdr@tekiio.com']); expect(mail.cc).toContain('marketing@tekiio.com');
    const del = calls.find((c) => c.url.endsWith('/lead_deliveries'))!.body as { status: string }[]; expect(del.every((d) => d.status === 'sent')).toBe(true);
  });
  it('si falla el email el lead queda guardado y la entrega pendiente', async () => {
    mockFetch({ resend: false }); const route = await import('@/app/api/leads/route'); const res = await post(route, lead);
    expect(res.status).toBe(200); const del = calls.find((c) => c.url.endsWith('/lead_deliveries'))!.body as { status: string }[]; expect(del.every((d) => d.status === 'pending')).toBe(true);
  });
  it('honeypot y validación', async () => {
    mockFetch({ resend: true }); const route = await import('@/app/api/leads/route');
    expect((await post(route, { ...lead, website: 'spam' })).status).toBe(200); expect(calls.some((c) => c.url.endsWith('/rest/v1/leads'))).toBe(false);
    expect((await post(route, { ...lead, consentReply: false })).status).toBe(422);
  });
});
