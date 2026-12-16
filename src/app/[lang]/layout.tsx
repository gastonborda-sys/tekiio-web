import '@/styles/globals.css';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { LANGS, isLang } from '@/lib/i18n';
import { getSiteData } from '@/lib/data';
import { buildIndex } from '@/lib/search';
import { SiteShell } from '@/components/layout/SiteShell';
import { Analytics } from '@/components/layout/Analytics';
import { orgLd, siteLd } from '@/lib/seo';
import { buildSubnav } from '@/lib/subnav';
import { FEEDBACK_ON } from '@/lib/feedback';
import { FeedbackWidget } from '@/components/feedback/FeedbackWidget';
import '@/styles/feedback.css';
export function generateStaticParams() { return LANGS.map((l) => ({ lang: l.code })); }
export default async function LangLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = await getSiteData(lang);
  const shell = { nav: d.nav, social: d.social, offices: d.offices, searchIndex: buildIndex(d, lang), syn: d.syn, subnav: buildSubnav(d, lang) };
  return (<><SiteShell lang={lang} shell={shell}>{children}</SiteShell><Analytics />{FEEDBACK_ON && <FeedbackWidget />}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([orgLd, siteLd]) }} /></>);
}
