import type { MetadataRoute } from 'next';
import { getSiteData } from '@/lib/data';
import { caseSlug } from '@/lib/cases';
import { SITE_URL } from '@/lib/seo';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const d = await getSiteData(); const paths = ['', '/servicios', '/productos', '/industrias', '/casos-de-exito', '/alianzas', '/quienes-somos', '/contacto', '/legales', ...d.solItems.map((s) => s.path), ...d.industries.map((i) => `/industrias/${i.slug}`), ...d.cases.map((c) => `/casos-de-exito/${caseSlug(c)}`)];
  return [...new Set(paths)].map((p) => ({ url: `${SITE_URL}/es${p}`, changeFrequency: 'monthly', priority: p === '' ? 1 : 0.7 }));
}
