'use client';
import { useT } from '@/lib/ui';
// ref: Main.dc.html:L1265-L1276 (cierre «Hablemos sobre tu próximo paso») · captura *-home
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ContactButton } from '@/components/layout/ContactButton';
import { img } from '@/lib/content';
import { WhiteMark } from '@/components/layout/Partners';
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
export function ClosingCta({ lang }: { lang: string }) {
  const tl = useT();
  const ref = useRef<HTMLElement>(null); const [seen, setSeen] = useState(false);
  useEffect(() => { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }), { threshold: 0.2 }); if (ref.current) io.observe(ref.current); return () => io.disconnect(); }, []);
  return (
    <section id="close" ref={ref} className={`close home-only ${seen ? '' : 'pre'}`} aria-labelledby="close-t">
      <img className="close-bg" src={img('/_blob/26f8cab515a0c539d9797bc76d637a67')} alt="" aria-hidden="true" />
      <div className="close-in"><div className="close-copy">
        <span className="close-rule rv" style={d(0)} aria-hidden="true" />
        <h2 id="close-t" className="rv" style={d(60)}><span>{tl("Hablemos sobre")}</span><span className="c2">{tl("tu próximo paso")}</span></h2>
        <p className="sub rv" style={d(140)}>{tl("Conocé cómo podemos acompañar a tu organización en cada etapa de su evolución.")}</p>
        <div className="rv" style={d(220)}><ContactButton lang={lang} /></div>
      </div>
        <WhiteMark />
      </div>
    </section>
  );
}
