import { tu } from '@/lib/ui-core';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { notFound } from 'next/navigation';
import { LANGS, isLang } from '@/lib/i18n';
import { pageMeta, crumbLd } from '@/lib/seo';
import { img } from '@/lib/content';
import { getSiteData } from '@/lib/data';
import { iconUrl } from '@/lib/content';
import { BrandMark } from '@/components/layout/Partners';
import { CtaBand } from '@/components/layout/CtaBand';
import { ContactButton } from '@/components/layout/ContactButton';
import { RelatedCarousel } from '@/components/industries/RelatedCarousel';
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
export async function generateStaticParams() { const { industries } = await getSiteData(); return LANGS.flatMap((l) => industries.map((x) => ({ lang: l.code, slug: x.slug }))); }
export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params; const x = (await getSiteData(lang)).industries.find((i) => i.slug === slug); return pageMeta(lang, `/industrias/${slug}`, x ? x.label : 'Industrias', x?.need);
}
// ref: Main.dc.html:L1458-L1508 (I3–I8) · captura *-industria-ficha (Logística)
export default async function Industria({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const tl = (s: string) => tu(lang, s); const data = await getSiteData(lang); const x = data.industries.find((i) => i.slug === slug);
  if (!isLang(lang) || !x) notFound();
  const { icons, why } = data; const ICON = (arr: string[], k: number) => iconUrl(icons, arr[k % arr.length]!);
  const rel = x.rel.map((id) => data.solItems.find((s) => s.id === id)).filter((s): s is NonNullable<typeof s> => !!s);
  return (
    <section id="ivw" className="ivw pg" aria-labelledby="ivw-t">
      <div className="idt-hero">
        <img className="bg" src={img(x.img)} alt="" aria-hidden="true" /><span className="veil" aria-hidden="true" />
        <div className="wrap"><div className="in"><span className="vtag">{tl("Industria")}</span><h1 id="ivw-t">{x.label}</h1><p>{x.need}</p><ContactButton lang={lang} /></div><BrandMark tone="light" /></div>
      </div>
      <div className="vx">
        <Link className="vback dk" href={`/${lang}/industrias`}><svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M16 10H5M10 5l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>{tl("Todas las industrias")}</Link>
        <div className="idt">
          <section className="idt-s"><h3>{tl("El desafío")}</h3>
            <ul className="idt-g">{x.des.map((t, k) => (<li key={k} className="idt-c" style={d(k * 90)}><span className="n">{`0${k + 1}`}</span><span className="ic"><img src={ICON(['sop', 'oper', 'clientes', 'wms'], k)} alt="" aria-hidden="true" /></span><b>{t}</b></li>))}</ul>
          </section>
          <section className="idt-s idt-band"><h3>{tl("Por qué Tekiio")}</h3>
            <ul className="idt-g">{why.map((w, k) => (<li key={k} className="idt-c" style={d(k * 90)}><span className="ic"><img src={ICON(['desarrollo', 'logi', 'exp', 'calidad'], k)} alt="" aria-hidden="true" /></span><b>{w.t}</b><span className="d">{w.d}</span></li>))}</ul>
          </section>
          <section className="idt-s"><h3>{tl("Nuestra propuesta")}</h3>
            <ol className="idt-p">{x.prop.map((t, k) => (<li key={k} style={d(k * 90)}><span className="st"><span className="num">{`0${k + 1}`}</span><span className="ic"><img src={ICON(['apps', 'desarrollo', 'sop', 'calidad'], k)} alt="" aria-hidden="true" /></span></span><b>{t}</b></li>))}</ol>
          </section>
        </div>
        <RelatedCarousel lang={lang} items={rel} />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd([['Industrias', `/${lang}/industrias`], [x.label, `/${lang}/industrias/${x.slug}`]])) }} />
      <CtaBand lang={lang} reverse b={tl("Experiencia en distintas industrias.")} a={tl("Conocimiento aplicado a tu operación.")} text={tl("Combinamos tecnología y conocimiento de negocio para adaptar Oracle NetSuite a los desafíos de cada sector.")} />
    </section>
  );
}
