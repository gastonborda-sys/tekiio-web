'use client';
// ref: Main.dc.html:L1662-L1703 · captura *-home (pie) · pie #627170 (docs/ds-gaps.md §2.7)
import Link from 'next/link';
import { FOOT, OFFICES, SOCIAL } from '@/lib/content';
import { FOOT_ROUTES, href } from '@/lib/routes';
import { SocialIcon } from '@/components/icons/Social';
import { useCookies } from '@/components/cookies/CookieProvider';
export function Footer({ lang }: { lang: string }) {
  const { reopen } = useCookies();
  const links = FOOT.filter((l) => FOOT_ROUTES[l]);
  return (
    <footer id="ftr" className="ftr">
      <div className="ftr-in">
        <div className="ftr-top">
          <div data-rv style={{ '--d': '0ms' } as React.CSSProperties}>
            <Link className="ftr-logo" href={href(lang, 'home') || '/'} aria-label="Tekiio, inicio"><img src="/brand/logo-negative-full-color.svg" alt="Tekiio" width={126} height={36} /></Link>
            <p className="ftr-claim">Go global. Act local.</p>
            <ul className="ftr-soc" aria-label="Redes sociales">
              {SOCIAL.map((s) => (<li key={s.key}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}><SocialIcon name={s.key} /></a></li>))}
            </ul>
          </div>
          <nav className="ftr-links" aria-label="Pie de página" data-rv style={{ '--d': '120ms' } as React.CSSProperties}>
            <h3>Menú</h3>
            <ul>{links.map((l) => (<li key={l}><Link href={href(lang, FOOT_ROUTES[l]!)}>{l}</Link></li>))}</ul>
          </nav>
          <div data-rv style={{ '--d': '240ms' } as React.CSSProperties}>
            <h3>Oficinas</h3>
            <ul className="ftr-off">{OFFICES.map((o) => (<li key={o[0]}><span>{o[0]}</span><span className="city">{o[1]}</span></li>))}</ul>
          </div>
        </div>
        <div className="ftr-bot" data-rv style={{ '--d': '360ms' } as React.CSSProperties}>
          <span>© 2026 Tekiio</span>
          <nav className="ftr-legal" aria-label="Legal">
            <Link href={href(lang, 'legal') + '#lg-priv'}>Política de privacidad</Link>
            <Link href={href(lang, 'legal') + '#lg-cook'}>Política de cookies</Link>
            <a href="#" onClick={(e) => { e.preventDefault(); reopen(); }}>Configurar cookies</a>
            <Link href={href(lang, 'legal') + '#lg-acc'}>Declaración de accesibilidad</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
