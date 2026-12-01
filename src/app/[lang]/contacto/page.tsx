import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import type { CSSProperties } from 'react';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/i18n';
import { img } from '@/lib/content';
import { getSiteData } from '@/lib/data';
import { PageHero } from '@/components/layout/PageHero';
import { ContactForm } from '@/components/contact/ContactForm';
import { PresenceGlobe } from '@/components/contact/PresenceGlobe';
import { SocialIcon } from '@/components/icons/Social';
import contact from '@/data/contact_t.json';
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> { return pageMeta((await params).lang, '/contacto', 'Contacto', 'Conocé cómo podemos acompañar a tu organización en cada etapa de su evolución.'); }
const T = contact.es; const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
// ref: Main.dc.html:L1278-L1356 (C1–C4) · captura *-contacto
export default async function Contacto({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; if (!isLang(lang)) notFound();
  const data = await getSiteData(); const CONTACT_EMAIL = data.settings.contactEmail; const SOCIAL = data.social;
  return (
    <section id="contact" className="contact" aria-labelledby="ct-t">
      <PageHero variant="ct" id="ct-t" eyebrow={T.eyebrow} a={T.h1a} b={T.h1b} sub={T.sub} image={img('/_blob/d313408a8614f8942d5280f9328f5f75')} />
      <div className="ct-grid">
        <div className="ct-card ct-form" data-rv style={d(0)}><ContactForm lang={lang} countries={data.countries} reasons={data.reasons} /></div>
        <div className="ct-side">
          <div className="ct-card ct-info" data-rv style={d(120)}>
            <h3>{T.info}</h3>
            <ul className="ct-li"><li><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li></ul>
            <h3 className="ct-h3b">{T.social}</h3>
            <ul className="ct-soc">{SOCIAL.map((s) => (<li key={s.key}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}><SocialIcon name={s.key} /><span>{s.label}</span></a></li>))}</ul>
          </div>
          <PresenceGlobe globe={data.globe} />
        </div>
      </div>
    </section>
  );
}
