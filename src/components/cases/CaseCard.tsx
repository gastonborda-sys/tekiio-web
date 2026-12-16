import { tu } from '@/lib/ui-core';
// ref: Main.dc.html:L1531-L1537 (tarjeta del listado) · captura *-casos
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { img } from '@/lib/content';
import { caseSlug, type Case } from '@/lib/cases';
export function CaseCard({ c, lang, k }: { c: Case; lang: string; k: number }) {
  const tl = (s: string) => tu(lang, s);
  return (
    <li style={{ '--d': `${k * 90}ms` } as CSSProperties}><Link className="caso" href={`/${lang}/casos-de-exito/${caseSlug(c)}`}>
      <span className={`caso-ph ${c.img ? '' : 'ph-n'}`}>{c.img && <img src={img(c.img)} alt="" aria-hidden="true" />}
        <span className="caso-logo" aria-hidden="true">{c.logo ? <img src={img(c.logo)} alt="" style={{ height: c.lh ?? 30 }} /> : <span>{c.name}</span>}</span></span>
      <span className="caso-b"><span className="vtags"><span className="vtag">{c.ind}</span>{c.emp ? <span className="vtag">{`+${c.emp} empleados`}</span> : null}</span>
        <span className="caso-n">{c.name}</span><span className="caso-d">{c.sol}</span>
        <span className="caso-l">{tl("Ver más")} <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11M10 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span></span>
    </Link></li>
  );
}
