'use client';
import { useT } from '@/lib/ui';
// ref: Main.dc.html:L1203-L1237 · lógica indGeom L2439, indGo, syncInd L2460 · IND8 + INDS[k] (imagen/ícono) · captura *-home
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ds/Button';
import { IconButton } from '@/components/ds/IconButton';
import { useBtnSize } from '@/lib/hooks';
import { img } from '@/lib/content';
import type { SiteData } from '@/lib/data/types';
const GAP = 12, EVERY = 4000; // ref: L2167-L2168
const mm = (q: string) => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(q).matches;
const Chev = ({ d }: { d: string }) => (<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>);
export function IndustriesCarousel({ lang, industries: ind8 }: { lang: string; industries: SiteData['industries'] }) {
  const tl = useT();
  const router = useRouter(); const size = useBtnSize(); const secRef = useRef<HTMLElement>(null); const vpRef = useRef<HTMLDivElement>(null);
  const [vw, setVw] = useState(1440); const [W, setW] = useState(0); const [ix, setIx] = useState(0); const [hold, setHold] = useState(false);
  const [openK, setOpenK] = useState<number | null>(null); const [inView, setInView] = useState(false); const [seen, setSeen] = useState(false); const [rm, setRm] = useState(false);
  useEffect(() => {
    setRm(mm('(prefers-reduced-motion: reduce)'));
    const f = () => { setVw(window.innerWidth); if (vpRef.current?.clientWidth) setW(vpRef.current.clientWidth); }; f(); window.addEventListener('resize', f);
    const a = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); a.disconnect(); } }), { threshold: 0.15 });
    const b = new IntersectionObserver((es) => es.forEach((e) => setInView(e.isIntersecting)), { threshold: 0.3 });
    if (secRef.current) a.observe(secRef.current); if (vpRef.current) b.observe(vpRef.current);
    return () => { window.removeEventListener('resize', f); a.disconnect(); b.disconnect(); };
  }, []);
  const vis = vw >= 1280 ? 7.5 : vw >= 1024 ? 5.5 : vw >= 768 ? 4.5 : vw >= 600 ? 3.5 : 2.3;
  const pad = vw >= 1024 ? 96 : vw >= 600 ? 64 : 32;
  const Wd = W || Math.min(vw, 1440) - pad; const cw = (Wd - GAP * Math.floor(vis)) / vis; const step = cw + GAP;
  const trackW = ind8.length * cw + (ind8.length - 1) * GAP; const maxTx = Math.max(0, trackW - Wd); const maxIx = Math.ceil(maxTx / step);
  const go = useCallback((d: number) => setIx((cur) => { let n = cur + d; if (n > maxIx) n = 0; if (n < 0) n = maxIx; return n; }), [maxIx]);
  useEffect(() => { if (rm || !seen || !inView || hold || vw >= 1280 || vw < 768) return; const t = setTimeout(() => go(1), EVERY); return () => clearTimeout(t); }, [ix, rm, seen, inView, hold, go, vw]);
  const tx = Math.min(Math.min(ix, maxIx) * step, maxTx); const pre = !seen && !rm;
  const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
  return (
    <section id="ind" ref={secRef} className={`ind home-only ${pre ? 'pre' : ''}`} aria-labelledby="ind-t">
      <div className="ind-in">
        <div className="ind-head">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start' }}>
            <h2 id="ind-t" className="rv" style={d(0)}><span>{tl("Experiencia en distintas industrias.")}</span><span className="c2">{tl("Conocimiento aplicado a tu operación.")}</span></h2>
            <p className="sub rv" style={d(80)}>{tl("Combinamos tecnología y conocimiento de negocio para adaptar Oracle NetSuite a los desafíos de cada sector.")}</p>
          </div>
          <div className="ind-ctl rv" style={d(160)}>
            <div className="ds-btn"><Button variant="secondary" size={size} onClick={() => router.push(`/${lang}/industrias`)}>{tl("Ver todas las industrias")}</Button></div>
            <div className="ind-arrows">
              <IconButton variant="outline" label={tl("Industrias anteriores")} icon={<Chev d="M12 4l-6 6 6 6" />} onClick={() => go(-1)} />
              <IconButton variant="outline" label={tl("Industrias siguientes")} icon={<Chev d="M8 4l6 6-6 6" />} onClick={() => go(1)} />
            </div>
          </div>
        </div>
        <ul className="ind-acc" aria-label={tl("Industrias")}>
          {ind8.map((p, k) => (
            <li key={p.slug} className={`ind-a ${openK === k ? 'open' : ''}`}>
              <div className="ia-row">
                <Link className="ia-link" href={`/${lang}/industrias/${p.slug}`}><span className="ind-disc" aria-hidden="true"><img src={img(p.icon)} alt="" width={42} height={42} /></span><span className="ia-t">{p.label}</span></Link>
                <button type="button" className="ia-more" aria-expanded={openK === k} aria-controls={`ia-p-${k}`} onClick={() => setOpenK(openK === k ? null : k)}>{openK === k ? tl('Ver menos') : tl('Ver más')}</button>
              </div>
              <div id={`ia-p-${k}`} className="ia-panel" role="region" aria-label={p.label}><div className="ia-in">
                <img src={img(p.img)} alt="" aria-hidden="true" loading="lazy" />
                {p.sub && <p>{p.sub}</p>}
              </div></div>
            </li>
          ))}
        </ul>
        <div id="ind-vp" ref={vpRef} className="ind-vp" role="region" aria-roledescription={tl("carrusel")} aria-label={tl("Industrias")}
          onMouseEnter={() => mm('(hover: hover)') && setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false); }}>
          <ul className="ind-list" aria-live={!rm && !hold ? 'off' : 'polite'} style={{ transform: `translateX(${-tx}px)` }}>
            {ind8.map((p, k) => {
              const left = k * step; const visible = left >= tx - 2 && left + cw <= tx + Wd + 2;
              return (
                <li key={p.label} style={{ width: cw }}>
                  <Link className={`ind-c ${pre ? 'pre' : ''}`} href={`/${lang}/industrias/${p.slug}`} tabIndex={visible || vw >= 1280 ? 0 : -1} style={d(k * 60)}>
                    <img className="ind-img" src={img(p.img)} alt="" aria-hidden="true" />
                    <span className="ind-veil" aria-hidden="true" />
                    <span className="ind-body"><span className="ind-disc" aria-hidden="true"><img src={img(p.icon)} alt="" width={42} height={42} /></span><span className="ind-t">{p.label}</span><i className="ind-raya" aria-hidden="true" /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
