import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { LegalDoc } from '@/components/legal/LegalDoc';
import { getSiteData } from '@/lib/data';
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> { return pageMeta((await params).lang, '/legales', 'Privacidad y cookies', 'Cómo cuidamos sus datos personales y cómo usamos las cookies en este sitio.'); }
// ref: Main.dc.html:L1609-L1621 · captura *-legal
export default async function Legal() {
  const { legal } = await getSiteData();
  return (
    <section id="lgw" className="lgw pg" aria-labelledby="lgw-t">
      <PageHero id="lgw-t" eyebrow="Legal" a="Privacidad" b="y cookies." sub="Cómo cuidamos sus datos personales y cómo usamos las cookies en este sitio." />
      <LegalDoc legal={legal} />
    </section>
  );
}
