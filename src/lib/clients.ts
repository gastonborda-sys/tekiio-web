// ABM de clientes (logos). Reglas: docs/abm/README_CLIENTES.md. Lógica pura, sin I/O.
import type { Client } from '@/lib/data/types';
/** Logos del carrusel general: activos, uso carrusel, sin bloqueo contractual, con archivo; orden editorial. */
export const homeClients = (cs: Client[]): Client[] => cs.filter((c) => c.status === 'activo' && c.use === 'carrusel_home' && !c.blocked && !!c.logo).sort((a, b) => a.order - b.order);
/** ¿El país está confirmado para esta ficha? (global hereda todos los mercados; «pendiente» no cuenta). */
export const inMarket = (c: Client, iso: string): boolean => c.scope === 'global' || (c.countryStatus !== 'pendiente' && c.countries.includes(iso.toUpperCase()));
/** Carrusel de un mercado habilitado: globales + países confirmados. Sin relleno con otros mercados. `iso` vacío → portada general. */
export const marketClients = (cs: Client[], iso?: string | null): Client[] => (iso ? homeClients(cs).filter((c) => inMarket(c, iso)) : homeClients(cs));
/** Requisitos para activar un alta o republicar: industria, tamaño numérico, logo y alcance confirmado. Devuelve lo que falta. */
export const missingToActivate = (c: Client): string[] => {
  const m: string[] = [];
  if (!c.industry) m.push('industria'); if (!c.size) m.push('tamaño (empleados)'); if (!c.logo) m.push('logo aprobado');
  if (c.scope === 'por_pais' && (c.countryStatus === 'pendiente' || !c.countries.length)) m.push('países confirmados');
  if (c.blocked) m.push('bloqueo contractual');
  return m;
};
export const SIZE_ORDER = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10001+'];
/** Carrusel «Confían en nosotros». Portada general hoy (sin selector de mercado): `iso` queda listo para cuando exista. Sin ABM cargado → legado `trust`. */
export const trustLogos = (d: { clients: Client[]; trust: [string, string, 1?][] }, iso?: string | null): [string, string, 1?][] => {
  const list = marketClients(d.clients, iso); if (!d.clients.length) return d.trust;
  return list.map((c) => (c.dark ? [c.name, c.logo!, 1] : [c.name, c.logo!]));
};
export type ClientFilters = { q: string; ind: string; size: string };
const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
/** Directorio por industria: búsqueda (nombre/industria), industria y rango de empleados. Los «por confirmar» (size null) no entran al filtro de tamaño. */
export const filterClients = (cs: Client[], f: ClientFilters): Client[] => cs.filter((c) => (!f.q || fold(`${c.name} ${c.industry ?? ''}`).includes(fold(f.q.trim()))) && (!f.ind || c.industry === f.ind) && (!f.size || c.size === f.size));
export const clientOptions = (cs: Client[]) => ({ ind: [...new Set(cs.map((c) => c.industry).filter((x): x is string => !!x))].sort((a, b) => a.localeCompare(b, 'es')), size: SIZE_ORDER.filter((s) => cs.some((c) => c.size === s)) });
