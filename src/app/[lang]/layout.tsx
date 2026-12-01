import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { LANGS, isLang } from '@/lib/i18n';
import { SiteShell } from '@/components/layout/SiteShell';
export function generateStaticParams() { return LANGS.map((l) => ({ lang: l.code })); }
export default async function LangLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <SiteShell lang={lang}>{children}</SiteShell>;
}
