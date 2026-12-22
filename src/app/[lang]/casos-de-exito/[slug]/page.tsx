import { tu } from '@/lib/ui-core';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LANGS, isLang } from '@/lib/i18n';
import { pageMeta, crumbLd, SITE_URL } from '@/lib/seo';
import { img, iconUrl } from '@/lib/content';
import { getSiteData } from '@/lib/data';
import { caseBySlug, caseImage, caseSlug } from '@/lib/cases';
import { BrandMark } from '@/components/layout/Partners';
import { CtaBand } from '@/components/layout/CtaBand';
import { MoreCases } from '@/components/cases/MoreCases';
import type { CSSProperties } from 'react';
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
export async function generateStaticParams() { const { cases } = await getSiteData(); return LANGS.flatMap((l) => cases.map((c) => ({ lang: l.code, slug: caseSlug(c) }))); }
export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> { const { lang, slug } = await params; const c = caseBySlug((await getSiteData(lang)).cases, slug); return pageMeta(lang, `/casos-de-exito/${slug}`, c ? `${c.name} · ${tu(lang, 'Caso de éxito')}` : tu(lang, 'Caso de éxito'), c?.sol); }
// ref: Main.dc.html:L1623-L1660 (K5–K11) · captura *-caso-ficha (Flybondi)
export default async function Caso({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const tl = (s: string) => tu(lang, s); const data = await getSiteData(lang); const c = caseBySlug(data.cases, slug); if (!isLang(lang) || !c) notFound();
  const iconOf = (k: string) => iconUrl(data.icons, k); const det = data.caseDet[c.id]; const kpi = [['banca', tl('Industria'), c.ind], c.emp ? ['clientes', tl('Empresa'), `+${c.emp} ${tl('empleados')}`] : null, c.cty ? ['logi', tl('País / región'), c.cty] : null, ['apps', tl('Solución'), c.sol]].filter(Boolean) as [string, string, string][];
  return (
    <section id="cdw" className="cdw pg" aria-labelledby="cdw-t">
      <div className="hx cx-hero"><img src={img(caseImage(data, c))} alt="" aria-hidden="true" /><div className="ct-in">
        <Link className="cx-back" href={`/${lang}/casos-de-exito`}><svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M16 10H5M10 5l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>{tl("Casos de éxito")}</Link>
        <p className="ct-eb" data-rv style={d(0)}><i aria-hidden="true" /><span>{tl("Caso de éxito")}</span></p>
        <h1 id="cdw-t" data-rv="sweep" style={d(80)}><span>{c.name}</span></h1>
        <p className="ct-sub" data-rv style={d(200)}>{c.sol}</p>
        <BrandMark tone="dark" />
      </div></div>
      <ul className="cx-kpi">{kpi.map((k) => (<li key={k[1]}><span className="cx-ic" aria-hidden="true"><img src={iconOf(k[0])} alt="" /></span><span><small>{k[1]}</small><b>{k[2]}</b></span></li>))}</ul>
      <div className="cx-wrap">
        <div className="cx-intro">
          {det?.intro && <p>{det.intro}</p>}
          {!det && <p className="cx-pend">{tl("La ficha completa de este caso está en preparación.")}</p>}
          <div className="cx-banner" aria-hidden="true"><img className="bg" src={img(caseImage(data, c))} alt="" />{c.logo ? <img className="lg" src={img(c.logo)} alt="" /> : <span>{c.name}</span>}</div>
        </div>
        {det?.blocks.map((b, i) => (
          <div key={i} className={`cx-b ${i % 2 ? 'alt' : ''}`}><h2>{b.h}</h2>{b.t && <p>{b.t}</p>}
            <ul className="cx-cards">{b.items.map((x, j) => (<li key={j}><span className="cx-ic" aria-hidden="true"><img src={iconOf(x[0])} alt="" /></span>{x[1]}</li>))}</ul></div>
        ))}
        {det?.res && <div className="cx-res"><small>{tl("Resultado")}</small><p>{det.res}</p></div>}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([crumbLd([[tl('Casos de éxito'), `/${lang}/casos-de-exito`], [c.name, `/${lang}/casos-de-exito/${slug}`]]), { '@context': 'https://schema.org', '@type': 'Article', headline: `${c.name}: ${c.sol}`, description: det?.intro ?? c.sol, inLanguage: lang, url: `${SITE_URL}/${lang}/casos-de-exito/${slug}`, publisher: { '@type': 'Organization', name: 'Tekiio' } }]) }} />
      <MoreCases lang={lang} items={data.cases.filter((x) => x.id !== c.id)} />
      <CtaBand lang={lang} b={det?.cta ?? '¿Tu empresa enfrenta un desafío similar?'} text={tl("Contanos tu necesidad y armamos la solución para tu operación.")} />
    </section>
  );
}
