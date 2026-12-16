// Árbol de subsecciones del menú principal (desktop). Casos de Éxito no lleva árbol (la lista crecerá). Ver docs/DECISIONES.md.
import type { SiteData } from '@/lib/data/types';
import { tu } from './ui-core';
export type SubGroup = { label?: string; items: { label: string; href: string; soon?: boolean }[] };
export type Subnav = Record<string, { all: string; groups: SubGroup[] }>;
const PRODUCTS = [{ label: 'Xtract', href: '/casos-de-exito' }, { label: 'Suite Hospitality', href: '/servicios/suite-hospitality' }, { label: 'Conectores Plug & Play', href: '/servicios/conect' }];
const PARTNERS = [1, 2, 3].map((n) => ({ label: `Aliado demo ${n}`, href: '/alianzas' })); // provisorio hasta cargar alianzas reales
export function buildSubnav(d: Pick<SiteData, 'solGroups' | 'solItems' | 'industries'>, lang = 'es'): Subnav {
  const t = (x: string) => tu(lang, x); const partners = PARTNERS.map((p) => ({ ...p, label: lang === 'es' ? p.label : p.label.replace('Aliado demo', lang === 'en' ? 'Demo partner' : 'Parceiro demo') }));
  return {
    '/servicios': { all: t('Ver todos los servicios'), groups: d.solGroups.map((g, k) => ({ label: g.label, items: d.solItems.filter((s) => s.g === k).map((s) => ({ label: s.name, href: s.path, soon: !s.ready })) })) },
    '/productos': { all: t('Ver todos los productos'), groups: [{ items: PRODUCTS.map((p) => ({ ...p, label: t(p.label) })) }] },
    '/industrias': { all: t('Ver todas las industrias'), groups: [{ items: d.industries.map((i) => ({ label: i.label, href: `/industrias/${i.slug}` })) }] },
    '/alianzas': { all: t('Ver todas las alianzas'), groups: [{ items: partners }] },
  };
}
