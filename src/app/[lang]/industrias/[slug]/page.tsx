import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { notFound } from 'next/navigation';
import { LANGS, isLang } from '@/lib/i18n';
import { img } from '@/lib/content';
import { INDUSTRY_SLUGS } from '@/lib/slugs';
import { solById } from '@/lib/solutions';
import { CtaBand } from '@/components/layout/CtaBand';
import { ContactButton } from '@/components/layout/ContactButton';
import { RelatedCarousel } from '@/components/industries/RelatedCarousel';
import ind8 from '@/data/ind8.json';
import inds from '@/data/inds.json';
import why from '@/data/why.json';
import ic from '@/data/ic.json';
const I = ic as Record<string, string>;
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
const ICON = (arr: string[], k: number) => img(I[arr[k % arr.length]!]);
export function generateStaticParams() { return LANGS.flatMap((l) => INDUSTRY_SLUGS.map((slug) => ({ lang: l.code, slug }))); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const i = INDUSTRY_SLUGS.indexOf(slug as never); return { title: i >= 0 ? ind8[i]!.label : 'Industrias' };
}
// ref: Main.dc.html:L1458-L1508 (I3–I8) · captura *-industria-ficha (Logística)
export default async function Industria({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params; const i = INDUSTRY_SLUGS.indexOf(slug as never);
  if (!isLang(lang) || i < 0) notFound();
  const x = ind8[i]!; const o = inds[x.k]!;
  const rel = x.rel.map((id) => solById(id)).filter((s): s is NonNullable<typeof s> => !!s);
  return (
    <section id="ivw" className="ivw pg" aria-labelledby="ivw-t">
      <div className="idt-hero">
        <img className="bg" src={img(o.img)} alt="" aria-hidden="true" /><span className="veil" aria-hidden="true" />
        <div className="wrap"><div className="in"><span className="vtag">Industria</span><h1 id="ivw-t">{x.label}</h1><p>{x.need}</p><ContactButton lang={lang} /></div></div>
      </div>
      <div className="vx">
        <Link className="vback dk" href={`/${lang}/industrias`}><svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M16 10H5M10 5l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>Todas las industrias</Link>
        <div className="idt">
          <section className="idt-s"><h3>El desafío</h3>
            <ul className="idt-g">{x.des.map((t, k) => (<li key={k} className="idt-c" style={d(k * 90)}><span className="n">{`0${k + 1}`}</span><span className="ic"><img src={ICON(['sop', 'oper', 'clientes', 'wms'], k)} alt="" aria-hidden="true" /></span><b>{t}</b></li>))}</ul>
          </section>
          <section className="idt-s idt-band"><h3>Por qué Tekiio</h3>
            <ul className="idt-g">{why.map((w, k) => (<li key={k} className="idt-c" style={d(k * 90)}><span className="ic"><img src={ICON(['desarrollo', 'logi', 'exp', 'calidad'], k)} alt="" aria-hidden="true" /></span><b>{w.t}</b><span className="d">{w.d}</span></li>))}</ul>
          </section>
          <section className="idt-s"><h3>Nuestra propuesta</h3>
            <ol className="idt-p">{x.prop.map((t, k) => (<li key={k} style={d(k * 90)}><span className="st"><span className="num">{`0${k + 1}`}</span><span className="ic"><img src={ICON(['apps', 'desarrollo', 'sop', 'calidad'], k)} alt="" aria-hidden="true" /></span></span><b>{t}</b></li>))}</ol>
          </section>
        </div>
        <RelatedCarousel lang={lang} items={rel} />
      </div>
      <CtaBand lang={lang} reverse b="Experiencia en distintas industrias." a="Conocimiento aplicado a tu operación." text="Combinamos tecnología y conocimiento de negocio para adaptar Oracle NetSuite a los desafíos de cada sector." />
    </section>
  );
}
