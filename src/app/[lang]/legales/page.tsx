import { tu } from '@/lib/ui-core';
import type { Metadata } from 'next';
import { pageMetaL, pageMeta } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { LegalDoc } from '@/components/legal/LegalDoc';
import { getSiteData } from '@/lib/data';
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> { return pageMetaL(params, '/legales', 'Privacidad y cookies', 'Cómo cuidamos sus datos personales y cómo usamos las cookies en este sitio.'); }
// ref: Main.dc.html:L1609-L1621 · captura *-legal
export default async function Legal({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; const tl = (s: string) => tu(lang, s);
  const { legal } = await getSiteData(lang);
  return (
    <section id="lgw" className="lgw pg" aria-labelledby="lgw-t">
      <PageHero id="lgw-t" eyebrow={tl("Legal")} a={tl("Privacidad")} b={tl("y cookies.")} sub={tl("Cómo cuidamos sus datos personales y cómo usamos las cookies en este sitio.")} />
      <LegalDoc legal={legal} />
    </section>
  );
}
