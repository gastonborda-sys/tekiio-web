'use client';
import { useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { CookieProvider } from '@/components/cookies/CookieProvider';
import { Header } from './Header';
import { Footer } from './Footer';
import { Reveal } from './Reveal';
import { PointerNet } from './PointerNet';
import { SearchDialog } from '@/components/search/SearchDialog';
import type { Lang } from '@/lib/i18n';
import { LangCtx, HtmlLang } from '@/lib/ui';
import type { SiteData } from '@/lib/data/types';
import type { Entry } from '@/lib/search';
export type ShellData = Pick<SiteData, 'nav' | 'social' | 'offices'> & { searchIndex: Entry[]; syn: Record<string, string>; subnav: import('@/lib/subnav').Subnav };
export function SiteShell({ lang, shell, children }: { lang: Lang; shell: ShellData; children: ReactNode }) {
  const [search, setSearch] = useState(false);
  const path = usePathname();
  // El CSS del prototipo muestra cada vista según la clase de <main> (ref: Main.dc.html mainCls L2602)
  const seg = path.split('/')[2] ?? '';
  const mainCls = { contacto: 'is-contact', servicios: 'is-sol', industrias: 'is-ind', 'casos-de-exito': path.split('/')[3] ? 'is-case' : 'is-cases', 'quienes-somos': 'is-about', legales: 'is-legal' }[seg] ?? '';
  return (
    <LangCtx.Provider value={lang}><HtmlLang lang={lang} />
    <CookieProvider lang={lang}>
      <div id="top">
        <Header lang={lang} nav={shell.nav.header} subnav={shell.subnav} onSearch={() => setSearch(true)} />
        <main className={mainCls}>{children}</main>
        <Footer lang={lang} nav={shell.nav} social={shell.social} offices={shell.offices} />
        <SearchDialog lang={lang} index={shell.searchIndex} syn={shell.syn} open={search} onClose={() => setSearch(false)} />
      </div>
      <Reveal />
      <PointerNet />
    </CookieProvider>
    </LangCtx.Provider>
  );
}
