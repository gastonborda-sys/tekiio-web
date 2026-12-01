import { notFound } from 'next/navigation';
import { isLang } from '@/lib/i18n';
import { getSiteData } from '@/lib/data';
import { HeroCarousel } from '@/components/home/HeroCarousel';
import { MetricsPanels } from '@/components/home/MetricsPanels';
import { TrustMarquee } from '@/components/home/TrustMarquee';
import { IndustriesCarousel } from '@/components/home/IndustriesCarousel';
import { FeaturedCases } from '@/components/home/FeaturedCases';
import { ClosingCta } from '@/components/home/ClosingCta';
// ref: Main.dc.html:L1110-L1276 (H1–H7) · captura *-home
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = await getSiteData();
  return (<><h1 className="sr-only home-only">Tekiio</h1><HeroCarousel lang={lang} hero={d.hero} /><MetricsPanels metrics={d.metrics} /><TrustMarquee trust={d.trust} /><IndustriesCarousel lang={lang} industries={d.industries} /><FeaturedCases lang={lang} casos={d.homeCases} /><ClosingCta lang={lang} /></>);
}
