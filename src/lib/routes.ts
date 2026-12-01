import type { Lang } from './i18n';
// Rutas (patrón del CMS v2). ref: docs/plan-fase0-1.md §1
export const ROUTES = { home: '', solutions: '/soluciones', industries: '/industrias', cases: '/casos-de-exito', about: '/quienes-somos', contact: '/contacto', legal: '/legales' } as const;
export type RouteKey = keyof typeof ROUTES;
export const href = (lang: Lang | string, key: RouteKey, rest = '') => `/${lang}${ROUTES[key]}${rest}`;
/** Etiquetas de navegación — ref: Main.dc.html:L1886 (NAV). Servicios oculto (SHOW_SERVICES=false). */
export const NAV: { key: RouteKey; label: string }[] = [
  { key: 'solutions', label: 'Soluciones' }, { key: 'industries', label: 'Industrias' },
  { key: 'cases', label: 'Casos' }, { key: 'about', label: 'Quiénes somos' },
];
/** Footer — ref: Main.dc.html:L1888 (FOOT). «Capacitaciones» y «Blog» ocultos hasta tener destino (docs/DECISIONES.md). */
export const FOOT_ROUTES: Record<string, RouteKey | undefined> = { Nosotros: 'about', Soluciones: 'solutions', Industrias: 'industries', 'Casos de éxito': 'cases', Contacto: 'contact' };
