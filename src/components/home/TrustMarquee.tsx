// ref: Main.dc.html:L1194-L1201 · TRUST (44 logos; flag `bk` = logo oscuro) · captura *-home
import type { CSSProperties } from 'react';
import { img } from '@/lib/content';
import trust from '@/data/trust.json';
type T = [string, string, number?];
const List = ({ hidden }: { hidden?: boolean }) => (
  <ul className="trust-l" aria-hidden={hidden || undefined}>
    {(trust as T[]).map((t) => (<li key={t[0]}><img className={t[2] ? 'bk' : ''} src={img(t[1])} alt={hidden ? '' : t[0]} loading="lazy" /></li>))}
  </ul>
);
export function TrustMarquee() {
  return (
    <section className="trust home-only" aria-labelledby="trust-t">
      <h2 id="trust-t" className="trust-h" data-rv style={{ '--d': '0ms' } as CSSProperties}><i aria-hidden="true" /><span>Confían en nosotros</span><i aria-hidden="true" /></h2>
      <div className="trust-vp" data-rv style={{ '--d': '120ms' } as CSSProperties}><div className="trust-tr"><List /><List hidden /></div></div>
    </section>
  );
}
