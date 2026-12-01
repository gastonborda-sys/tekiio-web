import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { LegalDoc } from '@/components/legal/LegalDoc';
export const metadata: Metadata = { title: 'Privacidad y cookies' };
// ref: Main.dc.html:L1609-L1621 · captura *-legal
export default function Legal() {
  return (
    <section id="lgw" className="lgw pg" aria-labelledby="lgw-t">
      <PageHero id="lgw-t" eyebrow="Legal" a="Privacidad" b="y cookies." sub="Cómo cuidamos sus datos personales y cómo usamos las cookies en este sitio." />
      <LegalDoc />
    </section>
  );
}
