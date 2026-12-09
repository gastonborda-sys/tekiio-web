// Semilla local (src/data/*.json, extraída del prototipo): fallback de desarrollo y fuente del seed.sql.
import type { SiteData } from './types';
import metrics from '@/data/metrics.json'; import trust from '@/data/trust.json'; import hero from '@/data/hero.json';
import homeCases from '@/data/home_cases.json'; import ind8 from '@/data/ind8.json'; import inds from '@/data/inds.json'; import indKw from '@/data/ind_kw.json';
import why from '@/data/why.json'; import abDif from '@/data/ab_dif.json'; import cases from '@/data/cases.json'; import caseDet from '@/data/case_det.json';
import solGroups from '@/data/sol_groups.json'; import solItems from '@/data/sol_items.json'; import solDetail from '@/data/sol_detail.json'; import steps from '@/data/steps.json'; import pnp from '@/data/pnp.json';
import integr from '@/data/integr.json'; import syn from '@/data/syn.json'; import legal from '@/data/legal.json'; import ic from '@/data/ic.json';
import offices from '@/data/offices.json'; import globe from '@/data/globe.json'; import countries from '@/data/countries.json'; import reasons from '@/data/reasons.json'; import sizes from '@/data/sizes.json';
import clients from '@/data/clients.json'; import nav from '@/data/nav.json'; import foot from '@/data/foot.json';
const IND_SLUGS = ['logistica', 'manufactura', 'retail', 'alimentos-y-bebidas', 'servicios-financieros', 'tecnologia', 'hospitalidad', 'salud'];
const NAVU: Record<string, string> = { Servicios: '/servicios', Productos: '/productos', Industrias: '/industrias', 'Casos de Éxito': '/casos-de-exito', Alianzas: '/alianzas', 'Quiénes somos': '/quienes-somos' };
const FOOTU: Record<string, string> = { Nosotros: '/quienes-somos', Servicios: '/servicios', Productos: '/productos', Industrias: '/industrias', Capacitaciones: '/capacitaciones', 'Casos de Éxito': '/casos-de-exito', Alianzas: '/alianzas', Blog: '/blog', Contacto: '/contacto' };
/** Solo lo público: activos y sin bloqueo (borradores y C03 no salen del servidor). */
export const publicClients = (cs: SiteData['clients']): SiteData['clients'] => cs.filter((c) => c.status === 'activo' && !c.blocked).map(({ id, name, logo, logoState, scope, countries, countryStatus, use, status, blocked, order, dark, industry, size, sizeStatus, caseCode }) => ({ id, name, logo, logoState, scope, countries, countryStatus, use, status, blocked, order, dark, industry, size, sizeStatus, ...(caseCode ? { caseCode } : {}) }));
const homeBy = Object.fromEntries((homeCases as { name: string; lh: number }[]).map((h) => [h.name, h]));
export function localData(): SiteData {
  return {
    settings: { contactEmail: 'marketing@tekiio.com', sizes: sizes as [string, string][], showServices: false },
    nav: {
      header: (nav as string[]).map((l) => ({ label: l, url: NAVU[l]!, visible: true })),
      footer: (foot as string[]).map((l) => ({ label: l, url: FOOTU[l]!, visible: !['Capacitaciones', 'Blog'].includes(l) })),
      legal: [{ label: 'Política de privacidad', url: '/legales#lg-priv', visible: true }, { label: 'Política de cookies', url: '/legales#lg-cook', visible: true }, { label: 'Configurar cookies', url: '/legales', visible: true, action: 'open_cookie_settings' }, { label: 'Declaración de accesibilidad', url: '/legales#lg-acc', visible: true }],
    },
    social: [{ key: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/tekiio.oficial/' }, { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/tekiio-netsuite-global/' }, { key: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@netsuite-tekiio' }, { key: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/grupo.tekiio/' }],
    offices: offices as [string, string][], globe: globe as SiteData['globe'], countries: countries as SiteData['countries'], reasons: reasons as string[],
    hero: (hero as SiteData['hero']).map((s) => ({ ...s })),
    metrics, trust: trust as SiteData['trust'], clients: publicClients(clients as unknown as SiteData['clients']), homeCases,
    industries: ind8.map((x, k) => { const o = inds[x.k]!; return { slug: IND_SLUGS[k]!, label: x.label, sub: x.sub, need: x.need, img: o.img, icon: o.icon, des: x.des, prop: x.prop, rel: x.rel, kw: (indKw as Record<string, string>)[o.label] ?? '' }; }),
    why, differentiators: abDif as [string, string][],
    cases: (cases as SiteData['cases']).map((c) => ({ ...c, lh: c.lh ?? homeBy[c.name]?.lh })), caseDet: caseDet as unknown as SiteData['caseDet'],
    solGroups, solItems: solItems as SiteData['solItems'], solDetail: solDetail as unknown as SiteData['solDetail'], steps: steps as SiteData['steps'], pnp: pnp as SiteData['pnp'],
    integr: integr as SiteData['integr'], syn, legal, icons: { ...(ic as Record<string, string>), crecimiento: (ic as Record<string, string>).apps! },
  };
}
