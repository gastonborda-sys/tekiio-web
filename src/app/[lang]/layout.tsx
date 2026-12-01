import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { LANGS, isLang } from '@/lib/i18n';
import { getSiteData } from '@/lib/data';
import { buildIndex } from '@/lib/search';
import { SiteShell } from '@/components/layout/SiteShell';
export function generateStaticParams() { return LANGS.map((l) => ({ lang: l.code })); }
export default async function LangLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = await getSiteData();
  const shell = { nav: d.nav, social: d.social, offices: d.offices, searchIndex: buildIndex(d), syn: d.syn };
  return <SiteShell lang={lang} shell={shell}>{children}</SiteShell>;
}
