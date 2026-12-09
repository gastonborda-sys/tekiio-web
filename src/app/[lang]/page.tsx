import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMeta } from '@/lib/seo';
import { isLang } from '@/lib/i18n';
import { getSiteData } from '@/lib/data';
import { HeroCarousel } from '@/components/home/HeroCarousel';
import { orderMetrics } from '@/lib/content';
import { trustLogos } from '@/lib/clients';
import { MetricsPanels } from '@/components/home/MetricsPanels';
import { TrustMarquee } from '@/components/home/TrustMarquee';
import { IndustriesCarousel } from '@/components/home/IndustriesCarousel';
import { FeaturedCases } from '@/components/home/FeaturedCases';
import { ClosingCta } from '@/components/home/ClosingCta';
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> { return pageMeta((await params).lang, '', 'Tecnología global. Conocimiento de tu realidad.', 'Entendemos tu negocio, implementamos soluciones y conectamos tu operación. Un equipo con capacidad técnica y conocimiento técnico, multilingüe y global.'); }
// ref: Main.dc.html:L1110-L1276 (H1–H7) · captura *-home
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = await getSiteData();
  return (<><h1 className="sr-only home-only">Tekiio</h1><HeroCarousel lang={lang} hero={d.hero} /><MetricsPanels metrics={orderMetrics(d.metrics)} /><TrustMarquee trust={trustLogos(d)} /><IndustriesCarousel lang={lang} industries={d.industries} /><FeaturedCases lang={lang} casos={d.homeCases} /><ClosingCta lang={lang} /></>);
}
