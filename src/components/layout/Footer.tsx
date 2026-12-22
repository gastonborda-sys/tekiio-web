'use client';
import { useT } from '@/lib/ui';
// ref: Main.dc.html:L1662-L1703 · captura *-home (pie) · pie #627170 (docs/ds-gaps.md §2.7) · datos: nav_items, offices, social_links
import Link from 'next/link';
import { SocialIcon } from '@/components/icons/Social';
import { useCookies } from '@/components/cookies/CookieProvider';
import { withLang } from '@/lib/routes';
import type { SiteData } from '@/lib/data/types';
export function Footer({ lang, nav, social, offices }: { lang: string; nav: SiteData['nav']; social: SiteData['social']; offices: SiteData['offices'] }) {
  const tl = useT();
  const { reopen } = useCookies();
  const rv = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;
  return (
    <footer id="ftr" className="ftr">
      <div className="ftr-in">
        <div className="ftr-top">
          <div data-rv style={rv(0)}>
            <Link className="ftr-logo" href={`/${lang}`} aria-label={tl("Tekiio, inicio")}><img src="/brand/lockup-sp.svg" alt="Tekiio, Oracle NetSuite Solution Provider Partner" width={226} height={36} /></Link>
            <p className="ftr-claim">{tl("Go global. Act local.")}</p>
            <ul className="ftr-soc" aria-label={tl("Redes sociales")}>
              {social.map((s) => (<li key={s.key}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}><SocialIcon name={s.key} /></a></li>))}
            </ul>
          </div>
          <nav className="ftr-links" aria-label={tl("Pie de página")} data-rv style={rv(120)}>
            <h3>{tl("Menú")}</h3>
            <ul className="ftr-2c" style={{ gridTemplateRows: `repeat(${Math.ceil(nav.footer.filter((l) => l.visible).length / 2)}, auto)` }}>{nav.footer.filter((l) => l.visible).map((l) => (<li key={l.url}><Link href={withLang(lang, l.url)}>{l.label}</Link></li>))}</ul>
          </nav>
          <div data-rv style={rv(240)}>
            <h3>{tl("Oficinas")}</h3>
            <ul className="ftr-off">{offices.map((o) => (<li key={o[0]}><span>{o[0]}</span><span className="city">{o[1]}</span></li>))}</ul>
          </div>
        </div>
        <div className="ftr-bot" data-rv style={rv(360)}>
          <span>{tl("© 2026 Tekiio")}</span>
          <nav className="ftr-legal" aria-label={tl("Legal")}>
            {nav.legal.filter((l) => l.visible).map((l) => l.action === 'open_cookie_settings'
              ? <a key={l.label} href="#" onClick={(e) => { e.preventDefault(); reopen(); }}>{l.label}</a>
              : <Link key={l.label} href={withLang(lang, l.url)}>{l.label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
