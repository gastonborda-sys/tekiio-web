import { tu } from '@/lib/ui-core';
// ref: Main.dc.html:L1239-L1263 · CASOS (3) → cases(home_featured, home_tagline) · captura *-home
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { img } from '@/lib/content';
import { caseSlugByName } from '@/lib/slugs';
import { ContactButtonSecondary } from './ContactButtonSecondary';
import type { SiteData } from '@/lib/data/types';
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
export function FeaturedCases({ lang, casos }: { lang: string; casos: SiteData['homeCases'] }) {
  const tl = (s: string) => tu(lang, s);
  return (
    <section id="casos" className="casos home-only" aria-labelledby="casos-t">
      <div className="casos-in">
        <div className="casos-head">
          <p className="eb" data-rv style={d(0)}><i aria-hidden="true" /><span>{tl("Casos de éxito")}</span></p>
          <h2 id="casos-t" data-rv="sweep" style={d(80)}><span>{tl("Resultados")}</span><span className="c2">{tl("que transforman")}</span></h2>
          <p className="sub" data-rv style={d(200)}>{tl("Empresas reales. Desafíos reales. Impacto medible.")}</p>
          <div className="ds-btn" data-rv style={d(280)}><ContactButtonSecondary lang={lang} to="/casos-de-exito">{tl("Ver todos los casos")}</ContactButtonSecondary></div>
        </div>
        <ul className="casos-list">
          {casos.map((c, k) => (
            <li key={c.name} data-rv style={d(160 + k * 140)}>
              <Link className="caso" href={`/${lang}/casos-de-exito/${caseSlugByName(c.name)}`}>
                <span className="caso-ph"><img src={img(c.img)} alt="" aria-hidden="true" /><span className="caso-logo" aria-hidden="true"><img src={img(c.logo)} alt="" style={{ height: c.lh }} /></span></span>
                <span className="caso-b"><span className="caso-n">{c.name}</span><span className="caso-d">{c.text}</span>
                  <span className="caso-l">{tl("Ver caso")} <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11M10 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
