import type { Lang } from './i18n';
// Rutas (patrón del CMS v2). La navegación (etiquetas/URL/visibilidad) vive en la tabla nav_items; acá solo helpers.
export const ROUTES = { home: '', solutions: '/soluciones', industries: '/industrias', cases: '/casos-de-exito', about: '/quienes-somos', contact: '/contacto', legal: '/legales' } as const;
export type RouteKey = keyof typeof ROUTES;
export const href = (lang: Lang | string, key: RouteKey, rest = '') => `/${lang}${ROUTES[key]}${rest}`;
/** URL de nav_items (`/soluciones`, `/legales#lg-priv`) → ruta con idioma. */
export const withLang = (lang: string, url: string) => (url.startsWith('http') ? url : `/${lang}${url === '/' ? '' : url}`);
