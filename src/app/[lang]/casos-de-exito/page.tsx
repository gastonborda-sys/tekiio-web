import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/i18n';
import { img } from '@/lib/content';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { CaseCatalog } from '@/components/cases/CaseCatalog';
import { getSiteData } from '@/lib/data';
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> { return pageMeta((await params).lang, '/casos-de-exito', 'Casos de Éxito', 'Empresas reales. Desafíos reales. Explorá cómo resolvimos cada operación.'); }
// ref: Main.dc.html:L1510-L1546 (K1–K4) · captura *-casos
export default async function Casos({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; if (!isLang(lang)) notFound();
  const d = await getSiteData();
  return (
    <section id="csw" className="csw pg" aria-labelledby="csw-t">
      <PageHero id="csw-t" eyebrow="Casos de Éxito" a="Resultados" b="que transforman" sub="Empresas reales. Desafíos reales. Explorá cómo resolvimos cada operación." image={img('/_blob/d313408a8614f8942d5280f9328f5f75')} />
      <CaseCatalog lang={lang} cases={d.cases} sizes={d.settings.sizes} />
      <CtaBand lang={lang} a="¿Tu empresa enfrenta" b="un desafío similar?" text="Contanos qué necesitás y armamos la solución para tu operación." />
    </section>
  );
}
