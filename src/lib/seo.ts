import type { Metadata } from 'next';
import { tu } from './ui-core';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tekiio-web.vercel.app').replace(/\/$/, '');
export const INDEXABLE = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true'; // se activa al publicar el dominio definitivo
/** Metadata por ruta: canonical + hreflang (solo ES hasta que EN/PT tengan contenido publicado) + Open Graph. */
export function pageMeta(lang: string, path: string, title: string, description?: string): Metadata {
  const url = `${SITE_URL}/${lang}${path}`;
  return { title, description, alternates: { canonical: url, languages: { es: `${SITE_URL}/es${path}`, en: `${SITE_URL}/en${path}`, 'pt-BR': `${SITE_URL}/pt${path}`, 'x-default': `${SITE_URL}/es${path}` } }, openGraph: { title, description, url, siteName: 'Tekiio', locale: lang === 'es' ? 'es_LA' : lang, type: 'website' }, robots: INDEXABLE ? undefined : { index: false, follow: false } };
}
export const orgLd = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Tekiio', url: SITE_URL, logo: `${SITE_URL}/brand/logo-positive-full-color.svg`, sameAs: ['https://www.instagram.com/tekiio.oficial/', 'https://www.linkedin.com/company/tekiio-netsuite-global/', 'https://www.youtube.com/@netsuite-tekiio', 'https://www.facebook.com/grupo.tekiio/'] };
export const siteLd = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Tekiio', url: SITE_URL, inLanguage: 'es' };
export const crumbLd = (items: [string, string][]) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}` })) });
/** pageMeta con textos fijos traducidos al idioma de la ruta. */
export async function pageMetaL(params: Promise<{ lang: string }>, path: string, title: string, description?: string): Promise<Metadata> {
  const { lang } = await params; return pageMeta(lang, path, tu(lang, title), description ? tu(lang, description) : undefined);
}
