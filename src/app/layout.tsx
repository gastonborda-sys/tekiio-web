import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/styles/globals.css';
import { Analytics } from '@/components/layout/Analytics';
import { INDEXABLE, SITE_URL, orgLd, siteLd } from '@/lib/seo';
// Sitio en construcción: sin indexar hasta el go-live (quitar `robots` al publicar el dominio definitivo)
export const metadata: Metadata = { metadataBase: new URL(SITE_URL), robots: INDEXABLE ? undefined : { index: false, follow: false }, title: { default: 'Tekiio', template: '%s | Tekiio' }, description: 'Tecnología global. Conocimiento de tu realidad.' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (<html lang="es"><body>{children}<Analytics /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([orgLd, siteLd]) }} /></body></html>);
}
