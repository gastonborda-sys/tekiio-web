import type { CSSProperties } from 'react';
import { ContactButton } from './ContactButton';
import { WhiteMark } from './Partners';
// ref: Main.dc.html:L1501-L1508, L1540-L1545, L1599-L1604, L1653-L1659 (.vfin) · captura *-industrias / *-casos / *-quienes-somos
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
export function CtaBand({ lang, a, b, text, reverse }: { lang: string; a?: string; b: string; text?: string; reverse?: boolean }) {
  return (
    <div className="vfin"><div className="vfin-in">
      <h2 data-rv style={d(0)}>{reverse ? <>{b}{' '}{a && <span>{a}</span>}</> : <>{a && <><span>{a}</span>{' '}</>}{b}</>}</h2>
      {text && <p data-rv style={d(80)}>{text}</p>}
      <div data-rv style={d(160)}><ContactButton lang={lang} /></div>
      <WhiteMark />
    </div></div>
  );
}
