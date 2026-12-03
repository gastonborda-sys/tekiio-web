'use client';
// ref: Main.dc.html:L1067-L1108 (HEADER) + L1109 · captura *-home / todas las vistas · comportamiento: scroll>8 → fondo 80 %, subrayado en sección activa
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ds/Button';
import { IconButton } from '@/components/ds/IconButton';
import { LANGS, type Lang } from '@/lib/i18n';
import { href, withLang } from '@/lib/routes';
import type { NavItem } from '@/lib/data/types';
import { useMediaQuery } from '@/lib/hooks';
const Svg = ({ d, size = 20, vb = '0 0 20 20', sw = 1.8 }: { d: string; size?: number; vb?: string; sw?: number }) => (
  <svg width={size} height={size} viewBox={vb} aria-hidden="true" focusable="false"><path d={d} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export function Header({ lang, nav, onSearch }: { lang: Lang; nav: NavItem[]; onSearch: () => void }) {
  const path = usePathname(); const router = useRouter();
  const [scrolled, setScrolled] = useState(false); const [menu, setMenu] = useState(false); const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null); const desktop = useMediaQuery('(min-width:1024px)');
  useEffect(() => { const f = () => setScrolled((window.pageYOffset || document.documentElement.scrollTop) > 8); f(); document.addEventListener('scroll', f, { capture: true, passive: true }); return () => document.removeEventListener('scroll', f, true); }, []);
  useEffect(() => { setMenu(false); }, [path]);
  useEffect(() => { if (desktop) setMenu(false); }, [desktop]);
  useEffect(() => { const f = (e: MouseEvent) => { if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false); }; document.addEventListener('click', f); return () => document.removeEventListener('click', f); }, []);
  const items = nav.filter((n) => n.visible); const activeUrl = items.find((n) => path.startsWith(withLang(lang, n.url)))?.url;
  const contact = () => router.push(href(lang, 'contact'));
  const pick = (code: Lang) => { try { localStorage.setItem('tk-lang', code); } catch {} setLangOpen(false); router.push(path.replace(/^\/(es|en|pt)/, `/${code}`) || `/${code}`); };
  const cur = LANGS.find((l) => l.code === lang) ?? LANGS[0];
  return (
    <header className={`hdr ${scrolled ? 'scrolled' : ''}`} onKeyDown={(e) => { if (e.key === 'Escape' && menu) setMenu(false); }}>
      <div className="hdr-in">
        <Link className="logo" href={`/${lang}`} aria-label="Tekiio, inicio"><img src="/brand/lockup-sp.svg" alt="Tekiio, Oracle NetSuite Solution Provider Partner" width={160} height={30} /></Link>
        <nav className="nav" aria-label="Principal">
          {items.map((n) => (<Link key={n.url} className={`n-link ${activeUrl === n.url ? 'on' : ''}`} href={withLang(lang, n.url)} aria-current={activeUrl === n.url ? 'page' : undefined}>{n.label}</Link>))}
        </nav>
        <div id="srch-host" className="hdr-search">
          <IconButton label="Buscar en el sitio" onClick={onSearch} icon={<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M15.5 15.5 21 21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>} />
        </div>
        <div className="hdr-cta ds-btn"><Button size="md" onClick={contact}>Hablar con un experto</Button></div>
        <div id="lang-host" className="lang" ref={langRef}>
          <button className="lang-b" type="button" aria-haspopup="listbox" aria-expanded={langOpen} aria-label="Idioma" onClick={() => setLangOpen(!langOpen)}>
            <span>{cur.short}</span><svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <ul className={`lang-l ${langOpen ? 'open' : ''}`} role="listbox" aria-label="Idioma">
            {LANGS.map((l) => (<li key={l.code}><button className="lang-o" type="button" role="option" aria-selected={l.code === lang} onClick={() => pick(l.code)}><b>{l.short}</b><span>{l.name}</span></button></li>))}
          </ul>
        </div>
        <div id="menu-host" className="menu-host">
          <IconButton variant="outline" label={menu ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}
            icon={<Svg d={menu ? 'M5 5l10 10M15 5L5 15' : 'M3 6h14M3 10h14M3 14h14'} />} />
        </div>
      </div>
      <div className={`scrim ${menu ? 'open' : ''}`} onClick={() => setMenu(false)} />
      <div id="menu" className={`menu ${menu ? 'open' : ''}`}>
        <nav aria-label="Principal, móvil">
          {items.map((n) => (<Link key={n.url} className={`m-link ${activeUrl === n.url ? 'on' : ''}`} href={withLang(lang, n.url)}>{n.label}</Link>))}
        </nav>
        <div className="menu-cta ds-btn"><Button size="md" onClick={contact}>Hablar con un experto</Button></div>
      </div>
    </header>
  );
}
