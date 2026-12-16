import type { MetadataRoute } from 'next';
import { getSiteData } from '@/lib/data';
import { caseSlug } from '@/lib/cases';
import { SITE_URL } from '@/lib/seo';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const d = await getSiteData(); const paths = ['', '/servicios', '/productos', '/industrias', '/casos-de-exito', '/alianzas', '/quienes-somos', '/contacto', '/legales', ...d.solItems.map((s) => s.path), ...d.industries.map((i) => `/industrias/${i.slug}`), ...d.cases.map((c) => `/casos-de-exito/${caseSlug(c)}`)];
  const alt = (p: string) => ({ languages: { es: `${SITE_URL}/es${p}`, en: `${SITE_URL}/en${p}`, 'pt-BR': `${SITE_URL}/pt${p}` } });
  return [...new Set(paths)].flatMap((p) => ['es', 'en', 'pt'].map((l) => ({ url: `${SITE_URL}/${l}${p}`, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.7, alternates: alt(p) })));
}
