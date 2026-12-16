import { tu } from '@/lib/ui-core';
import type { Metadata } from 'next';
import { pageMetaL, pageMeta } from '@/lib/seo';
import type { CSSProperties } from 'react';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/i18n';
import { img, orderMetrics } from '@/lib/content';
import { iconUrl } from '@/lib/content';
import { getSiteData } from '@/lib/data';
import { PageHero } from '@/components/layout/PageHero';
import { MetricsPanels } from '@/components/home/MetricsPanels';
import { CtaBand } from '@/components/layout/CtaBand';
import { Metrica } from '@/components/ds/Metrica';
import flags from '@/data/flags_svg.json';
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> { return pageMetaL(params, '/quienes-somos', 'Quiénes somos', 'Hacemos que la tecnología empresarial compleja funcione de manera precisa, ágil y adaptada a cada organización.'); }
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
const FL = flags as Record<string, string>;
const chips: [string, string][] = [['exp', 'Consultoría'], ['desarrollo', 'Implementación'], ['oper', 'Evolución']];
const GL = (metrics: { img: string }[]) => [
  { t: 'Go global', d: 'Visión internacional, proyectos multipaís, equipos distribuidos, metodologías y capacidad de expansión.', icon: 'logi', img: metrics[2]!.img },
  { t: 'Act local', d: 'Fiscalidad, regulación, procesos, moneda, integraciones, idioma y acompañamiento cercano.', icon: 'fiscal', img: metrics[3]!.img },
];
const DIF_ICONS = ['desarrollo', 'exp', 'logi', 'fiscal', 'oper', 'apps', 'clientes', 'calidad'];
const ISO = ['AR', 'BR', 'CL', 'CO', 'MX', 'UY', 'ES', 'US'];
// ref: Main.dc.html:L1547-L1605 (A1–A7) · captura *-quienes-somos
export default async function QuienesSomos({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const tl = (s: string) => tu(lang, s); if (!isLang(lang)) notFound();
  const { metrics, differentiators: abDif, globe, icons } = await getSiteData(lang); const iconOf = (k: string) => iconUrl(icons, k);
  return (
    <section id="abw" className="abw pg" aria-labelledby="abw-t">
      <PageHero id="abw-t" eyebrow={tl("Quiénes somos")} a={tl("Tecnología global.")} b={tl("Conocimiento regional.")} sub={tl("Hacemos que la tecnología empresarial compleja funcione de manera precisa, ágil y adaptada a cada organización.")} image={img('/_blob/162be0c1108d10f1b92ad04b3b1e64a8')} />
      <div className="ab-s"><div className="ab-in">
        <h2 data-rv style={d(0)}>{tl("Por qué")} <span>{tl("Tekiio")}</span></h2>
        <div className="poty-c" data-rv>
          <img className="poty-seal" src="/brand/poty-latam-2025.svg" alt="Oracle NetSuite · Latin America Partner of the Year 2025" width={220} height={110} />
          <div className="poty-t"><p className="poty-ey">{tl("Reconocimiento")}</p><h2>{tl("Partner of the Year")} <span>{tl("LATAM 2025")}</span></h2>
            <p>{tl("Oracle NetSuite reconoció a Tekiio como Latin America Partner of the Year 2025.")}</p></div>
        </div>
        <ul className="ab-dg">{abDif.map((x, i) => (<li key={x[0]} className="ab-dc" data-rv style={d(i * 70)}><span className="n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><span className="cx-ic big" aria-hidden="true"><img src={iconOf(DIF_ICONS[i]!)} alt="" /></span><b>{x[0]}</b><span className="t">{x[1]}</span></li>))}</ul>
      </div></div>
      <div className="ab-s alt"><div className="ab-in ab-intro">
        <div>
          <h2 data-rv style={d(0)}><span>{tl("Consultoría, implementación y evolución")}</span> {tl("de tu operación")}</h2>
          <p className="ab-lead" data-rv style={d(80)}>{tl("Combinamos consultoría, implementación, integración, localización fiscal, desarrollo, soporte y evolución de sistemas de gestión empresarial sobre Oracle NetSuite.")}</p>
          <ul className="ab-chips">{chips.map((c, i) => (<li key={c[1]} data-rv style={d(i * 90)}><span className="cx-ic" aria-hidden="true"><img src={iconOf(c[0])} alt="" /></span><b>{tl(c[1])}</b></li>))}</ul>
        </div>
        <div className="ab-ph" data-rv style={d(120)} aria-hidden="true"><img src={img(metrics[2]!.img)} alt="" /></div>
      </div></div>
      <div className="ab-s"><div className="ab-in"><ul className="ab-gl2">
        {GL(metrics).map((g, i) => (<li key={g.t} className="ab-gc" data-rv style={d(i * 120)}><img className="bg" src={img(g.img)} alt="" aria-hidden="true" /><span className="veil" aria-hidden="true" />
          <span className="body"><span className="cx-ic" aria-hidden="true"><img src={iconOf(g.icon)} alt="" /></span><h3>{g.t}</h3><p>{tl(g.d)}</p></span></li>))}
      </ul></div></div>
      <div className="ab-s alt"><div className="ab-in">
        <h2 data-rv style={d(0)}>{tl("Tekiio")} <span>{tl("en cifras")}</span></h2>
        <MetricsPanels metrics={orderMetrics(metrics)} embedded />
      </div></div>
      <div className="ab-s"><div className="ab-in"><div className="ab-pn" data-rv>
        <img className="bg" src={'/img/presencia-global.webp'} alt="" aria-hidden="true" /><span className="veil" aria-hidden="true" />
        <div className="tp"><h2>{tl("Presencia")} <span>{tl("global")}</span>{tl(", en todas las regiones")}</h2><p>{tl("Equipos locales que conocen la regulación, el idioma y la operación de cada mercado.")}</p></div>
        <ul className="fls">{ISO.map((iso, i) => { const g = globe.find((x) => x[0] === iso)!; return (<li key={iso} style={d(i * 70)}><img className="fl44" src={FL[iso]} alt="" aria-hidden="true" /><span><b>{g[1]}</b><small>{g[2]}</small></span></li>); })}</ul>
      </div></div></div>
      <CtaBand lang={lang} a={tl("Hablemos sobre")} b={tl("tu próximo paso")} text={tl("Un equipo con presencia regional para acompañar tu operación.")} />
    </section>
  );
}
