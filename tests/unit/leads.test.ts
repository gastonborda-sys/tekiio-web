import { describe, expect, it } from 'vitest';
import { routeLead, validateLead, DEFAULT_CC } from '@/lib/leads';
const ok = { firstName: 'Ana', lastName: 'Paz', company: 'ACME', email: 'Ana@Acme.com', countryIso: 'ar', phoneDial: '54', phone: '11 5555-1234', reason: 'ERP', message: 'Hola', consentReply: true, consentMarketing: false, lang: 'es', landing: '/es/contacto' };
describe('leads', () => {
  it('valida y normaliza', () => { const v = validateLead(ok); expect(v.ok && v.lead.email).toBe('ana@acme.com'); expect(v.ok && v.lead.countryIso).toBe('AR'); });
  it('exige consentimiento de privacidad y campos', () => {
    const v = validateLead({ ...ok, consentReply: false, email: 'x', firstName: '' }); expect(v.ok).toBe(false);
    if (!v.ok) expect(Object.keys(v.errors).sort()).toEqual(['consentReply', 'email', 'firstName']);
  });
  it('ruteo: con BDR → BDR + copias; sin BDR → marketing y Magdalena', () => {
    const bdr = [{ country_iso: 'AR', email: 'bdr@tekiio.com', activo: true }, { country_iso: 'CL', email: 'off@tekiio.com', activo: false }];
    expect(routeLead('AR', bdr)).toEqual({ to: ['bdr@tekiio.com'], cc: DEFAULT_CC });
    expect(routeLead('CL', bdr)).toEqual({ to: DEFAULT_CC, cc: [] }); expect(routeLead('BR', [])).toEqual({ to: DEFAULT_CC, cc: [] });
  });
});
