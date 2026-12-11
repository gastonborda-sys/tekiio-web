import { describe, expect, it } from 'vitest';
import all from '@/data/clients.json';
import { publicClients } from '@/lib/data/local';
import { homeClients, marketClients, missingToActivate, trustLogos } from '@/lib/clients';
import type { Client } from '@/lib/data/types';
const raw = all as unknown as Client[]; const pub = publicClients(raw);
const names = (iso?: string) => marketClients(pub, iso).map((c) => c.id);
describe('ABM clientes', () => {
  it('120 fichas: 45 activas + 75 borradores (48 con archivo, 27 sin)', () => {
    expect(raw).toHaveLength(120); expect(raw.filter((c) => c.status === 'activo')).toHaveLength(45);
    const b = raw.filter((c) => c.status === 'borrador'); expect(b).toHaveLength(75); expect(b.filter((c) => c.logo)).toHaveLength(48);
  });
  it('portada general: 43 logos, orden relativo, sin Arcor ni Tecno Acción', () => {
    const g = names(); expect(g).toHaveLength(43); expect(g).not.toContain('C03'); expect(g).not.toContain('C45'); expect(g[0]).toBe('C01'); expect(g[2]).toBe('C04');
  });
  it('nada borrador/bloqueado sale al sitio', () => { expect(pub.every((c) => c.status === 'activo' && !c.blocked)).toBe(true); expect(pub.find((c) => c.id === 'C03')).toBeUndefined(); });
  it('filtro por país', () => {
    expect(names('GT')).toContain('C02'); expect(names('AR')).toContain('C01'); expect(names('GT')).not.toContain('C01');
    expect(names('UY')).toContain('C14'); expect(names('AR')).not.toContain('C14'); expect(names('BR')).toContain('C07'); expect(names('AR')).not.toContain('C07');
    expect(names('AR')).not.toContain('C04'); expect(names('AR')).not.toContain('C45'); expect(names('AR')).not.toContain('C03');
  });
  it('un alta no se activa sin industria, tamaño, logo y países confirmados', () => {
    expect(missingToActivate(raw.find((c) => c.id === 'C46')!)).toEqual(['países confirmados']);
    expect(missingToActivate(raw.find((c) => c.id === 'C48')!)).toContain('logo aprobado');
    expect(missingToActivate(raw.find((c) => c.id === 'C51')!)).toEqual(expect.arrayContaining(['tamaño (empleados)', 'logo aprobado']));
    expect(missingToActivate(raw.find((c) => c.id === 'C03')!)).toContain('bloqueo contractual');
  });
  it('trustLogos usa el ABM; sin ABM, el legado', () => {
    expect(trustLogos({ clients: pub, trust: [] })).toHaveLength(43); expect(trustLogos({ clients: [], trust: [['X', '/x']] })).toEqual([['X', '/x']]);
    expect(homeClients(pub).filter((c) => c.dark).map((c) => c.id)).toEqual(['C07', 'C10', 'C13', 'C16', 'C18']);
  });
});
import { clientOptions, filterClients } from '@/lib/clients';
describe('directorio', () => {
  const h = homeClients(pub);
  it('busca sin tildes, por industria y tamaño', () => {
    expect(filterClients(h, { q: 'rappi', ind: '', size: '' }).map((c) => c.id)).toEqual(['C01']);
    expect(filterClients(h, { q: 'educacion', ind: '', size: '' }).length).toBeGreaterThan(0);
    expect(filterClients(h, { q: '', ind: '', size: '10001+' }).every((c) => c.size === '10001+')).toBe(true);
    expect(filterClients(h, { q: '', ind: 'Seguridad', size: '' })).toHaveLength(0);
  });
  it('opciones ordenadas', () => { expect(clientOptions(h).size[0]).toBe('11-50'); });
});
import { teamOf } from '@/lib/feedback';
describe('feedback: dominios', () => {
  it('solo Tekiio (y países) y Deployday', () => {
    for (const e of ['a@tekiio.com', 'a@tekiio.com.ar', 'a@tekiio.com.br', 'a@tekiio.cl', 'A@TEKIIO.COM.MX']) expect(teamOf(e.toLowerCase()), e).toBe('tk');
    for (const e of ['gaston@deployday.com', 'natalia@deployday.com', 'cnara@deployday.com']) expect(teamOf(e)).toBe('dd');
    expect(teamOf('otro@deployday.com')).toBeNull();
    for (const e of ['a@gmail.com', 'a@tekiio.com.evil.com', 'a@xtekiio.com', 'a@tekiio.net', 'a@tekiio.comx']) expect(teamOf(e), e).toBeNull();
  });
});
