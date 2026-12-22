import type { CSSProperties, ReactNode } from 'react';
import { BrandMark } from './Partners';
// ref: Main.dc.html:L1280-L1284 (ct-hero), L1451-L1457 / L1512-L1517 / L1549-L1553 / L1610-L1614 (.hx) · eyebrow con raya y punto, H1 en 2 tonos, sub
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
export function PageHero({ eyebrow, a, b, sub, image, id, variant = 'hx', children }: { eyebrow: string; a: string; b?: string; sub?: string; image?: string; id: string; variant?: 'hx' | 'ct'; children?: ReactNode }) {
  const body = (
    <div className="ct-in">
      <p className="ct-eb" data-rv style={d(0)}><i aria-hidden="true" /><span>{eyebrow}</span></p>
      <h1 id={id} data-rv="sweep" style={d(80)}><span>{a}</span>{b && <span className="c2">{b}</span>}</h1>
      {sub && <p className="ct-sub" data-rv style={d(200)}>{sub}</p>}
      {children}
      <BrandMark tone="dark" left={variant === 'ct'} />
    </div>
  );
  return variant === 'ct'
    ? <div className="ct-hero">{image && <img className="ct-bg" src={image} alt="" aria-hidden="true" />}{body}</div>
    : <div className="hx">{image && <img src={image} alt="" aria-hidden="true" />}{body}</div>;
}
