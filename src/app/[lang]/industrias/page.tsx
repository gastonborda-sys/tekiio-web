import { tu } from '@/lib/ui-core';
import type { Metadata } from 'next';
import { pageMetaL, pageMeta } from '@/lib/seo';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/i18n';
import { img } from '@/lib/content';
import { getSiteData } from '@/lib/data';
import { PageHero } from '@/components/layout/PageHero';
import { ClientDirectory } from '@/components/industries/ClientDirectory';
import { homeClients } from '@/lib/clients';
import { CtaBand } from '@/components/layout/CtaBand';
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> { return pageMetaL(params, '/industrias', 'Industrias', 'Combinamos tecnología y conocimiento de negocio para adaptar Oracle NetSuite a los desafíos de cada sector.'); }
// ref: Main.dc.html:L1448-L1509 (I1, I2, I8 lista) · captura *-industrias
export default async function Industrias({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const tl = (s: string) => tu(lang, s); if (!isLang(lang)) notFound();
  const { industries, clients } = await getSiteData(lang); const dir = homeClients(clients);
  return (
    <section id="ivw" className="ivw pg" aria-labelledby="ivw-t">
      <PageHero id="ivw-t" eyebrow={tl("Industrias")} a={tl("Experiencia en distintas industrias.")} b={tl("Conocimiento aplicado a tu operación.")} sub={tl("Combinamos tecnología y conocimiento de negocio para adaptar Oracle NetSuite a los desafíos de cada sector.")} image={img('/_blob/22296796299b3fd9c0bb9c939118c783')} />
      <div className="vx">
        <ul className="vg v4">
          {industries.map((c, i) => { return (
            <li key={c.label} style={{ '--d': `${i * 70}ms` } as CSSProperties}><Link className="caso" href={`/${lang}/industrias/${c.slug}`}>
              <span className="caso-ph"><img src={img(c.img)} alt="" aria-hidden="true" /><span className="vdisc" aria-hidden="true"><img src={img(c.icon)} alt="" /></span></span>
              <span className="caso-b"><span className="caso-n">{c.label}</span><span className="caso-d">{c.sub}</span>
                <span className="caso-l">{tl("Ver más")} <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11M10 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span></span>
            </Link></li>); })}
        </ul>
      </div>
      {dir.length > 0 && <ClientDirectory clients={dir} />}
      <CtaBand lang={lang} a={tl("Tu industria,")} b={tl("tu próximo paso")} text={tl("Contanos tu operación y te mostramos cómo lo resolvemos.")} />
    </section>
  );
}
