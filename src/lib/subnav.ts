// Árbol de subsecciones del menú principal (desktop). Casos de Éxito no lleva árbol (la lista crecerá). Ver docs/DECISIONES.md.
import type { SiteData } from '@/lib/data/types';
export type SubGroup = { label?: string; items: { label: string; href: string; soon?: boolean }[] };
export type Subnav = Record<string, { all: string; groups: SubGroup[] }>;
const PRODUCTS = [{ label: 'Xtract', href: '/casos-de-exito' }, { label: 'Suite Hospitality', href: '/servicios/suite-hospitality' }, { label: 'Conectores Plug & Play', href: '/servicios/conect' }];
const PARTNERS = [1, 2, 3].map((n) => ({ label: `Aliado demo ${n}`, href: '/alianzas' })); // provisorio hasta cargar alianzas reales
export function buildSubnav(d: Pick<SiteData, 'solGroups' | 'solItems' | 'industries'>): Subnav {
  return {
    '/servicios': { all: 'Ver todos los servicios', groups: d.solGroups.map((g, k) => ({ label: g.label, items: d.solItems.filter((s) => s.g === k).map((s) => ({ label: s.name, href: s.path, soon: !s.ready })) })) },
    '/productos': { all: 'Ver todos los productos', groups: [{ items: PRODUCTS }] },
    '/industrias': { all: 'Ver todas las industrias', groups: [{ items: d.industries.map((i) => ({ label: i.label, href: `/industrias/${i.slug}` })) }] },
    '/alianzas': { all: 'Ver todas las alianzas', groups: [{ items: PARTNERS }] },
  };
}
