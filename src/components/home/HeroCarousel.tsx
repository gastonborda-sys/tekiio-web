'use client';
import { useT } from '@/lib/ui';
// ref: Main.dc.html:L1110-L1165 (hero) · lógica sync/go/syncVideos L2426-L2438, L2512-L2526 · captura *-home
// DECISIÓN (docs/DECISIONES.md): el carrusel NO se pausa nunca (ni hover/foco/reduced-motion); sin botón de pausa.
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ds/Button';
import { useBtnSize } from '@/lib/hooks';
import { img } from '@/lib/content';
import type { SiteData } from '@/lib/data/types';
import graph from '@/data/hero_graph.json';
import { HeroGlobe } from './HeroGlobe';
import flagsSvg from '@/data/flags_svg.json';
const FLAGS = ['AR', 'BR', 'CL', 'CO', 'MX', 'UY', 'ES', 'US'];
const FL = flagsSvg as Record<string, string>;
import { AiBackdrop } from './AiBackdrop';
const INTERVAL = 5000; // ref: L2171
const ARIA: Record<string, string> = { ai: 'inteligencia artificial', map: 'propuesta global y local', photo: 'localizaciones', graph: 'integraciones y evolución' };
export function HeroCarousel({ lang, hero }: { lang: string; hero: SiteData['hero'] }) {
  const tl = useT();
  const [i, setI] = useState(0); const [paused, setPaused] = useState(false); const [hold, setHold] = useState(false); const size = useBtnSize(); const router = useRouter();
  const vids = useRef<(HTMLVideoElement | null)[]>([]); const touch = useRef<{ x: number; y: number } | null>(null);
  const N = hero.length; const go = useCallback((n: number) => setI(((n % N) + N) % N), [N]);
  useEffect(() => { if (paused || hold) return; const t = setTimeout(() => go(i + 1), INTERVAL); return () => clearTimeout(t); }, [i, go, paused, hold]); // cada cambio reinicia un período completo
  useEffect(() => { const f = (e: Event) => { const n = (e as CustomEvent<number>).detail; if (Number.isInteger(n) && n >= 0 && n < N) { setI(n); setPaused(true); } }; addEventListener('tk-hero-goto', f); return () => removeEventListener('tk-hero-goto', f); }, [N]); // feedback: ir al slide de un comentario
  useEffect(() => { const f = (e: Event) => setHold(!!(e as CustomEvent<boolean>).detail); addEventListener('tk-hero-hold', f); return () => removeEventListener('tk-hero-hold', f); }, []); // feedback: congelar mientras se comenta
  useEffect(() => {
    vids.current.forEach((v, k) => { if (!v) return; try { v.currentTime = 0; } catch {} if (k === i && !document.hidden) v.play().catch(() => {}); else v.pause(); });
  }, [i]);
  return (
    <section id="hero" className="hero home-only" aria-roledescription={tl("carrusel")} aria-label={tl("Propuesta de Tekiio")} data-paused={paused || undefined}
      onClick={(e) => { if ((e.target as HTMLElement).closest('a,button,input,select,textarea,summary,[role="button"]')) return; setPaused((p) => !p); }}
      onTouchStart={(e) => { const t = e.touches[0]; touch.current = t ? { x: t.clientX, y: t.clientY } : null; }}
      onTouchEnd={(e) => { const t = e.changedTouches[0]; const s = touch.current; touch.current = null; if (!s || !t) return; const dx = t.clientX - s.x, dy = t.clientY - s.y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(i + (dx < 0 ? 1 : -1)); }}>
      <svg className="orbits" viewBox="0 0 760 760" aria-hidden="true" focusable="false"><g fill="none" stroke="#27b7c7" strokeOpacity=".45" strokeWidth="1.2"><circle cx="380" cy="380" r="330" /><circle cx="380" cy="380" r="262" strokeOpacity=".3" /></g><g fill="#27b7c7"><circle cx="86" cy="250" r="7" /><circle cx="640" cy="205" r="6" /><circle cx="560" cy="640" r="5" /></g></svg>
      <div className="stage" aria-live="off">
        {hero.map((s, k) => (
          <article key={s.kind} className={`slide ${k === i ? 'on' : ''} ${s.kind === 'graph' ? 's3' : ''} k-${s.kind}`} role="group" aria-roledescription={tl("slide")} aria-label={`${k + 1} de ${N}`}>
            <div className="media" style={{ '--pos': s.pos } as CSSProperties}>
              {s.kind === 'ai' ? <AiBackdrop /> : s.kind === 'map' ? <HeroGlobe /> : (<>
                <img src={img(s.image)} alt="" aria-hidden="true" width={1280} height={480} fetchPriority={k === 0 ? 'high' : undefined} />
                <video ref={(el) => { vids.current[k] = el; }} data-s={k} src={img(s.video)} poster={img(s.image)} muted loop playsInline preload="metadata" tabIndex={-1} aria-hidden="true" />
              </>)}
            </div>
            {s.kind === 'graph' && <div className="graph" aria-hidden="false" dangerouslySetInnerHTML={{ __html: graph.svg.replace(/\/_blob\/([0-9a-f]{32})/g, (_, h) => img(h)) }} />}
            <div className="copy"><div className="copy-in">
              <p className="eyebrow"><span>{s.eyebrow}</span><i className="dash" aria-hidden="true" /></p>
              <h2 className="t"><span className="t1">{s.t1}</span><span className="t2">{s.t2}</span></h2>
              <p className="lead">{s.lead}</p>
              {s.kind === 'photo' && (<div className="s3-flags"><img className="s3-logo" src="/brand/logo-positive-full-color.svg" alt="Tekiio" width={147} height={42} /><ul aria-label={tl("Países con presencia local")}>{FLAGS.map((c) => (<li key={c}><img src={FL[c]} alt={c} width={36} height={36} /></li>))}</ul></div>)}
              <div className="btns ds-btn"><Button size={size} onClick={() => router.push(`/${lang}${s.target}`)}>{s.cta}</Button></div>
            </div></div>
          </article>
        ))}
      </div>
      <div className="controls-wrap"><div className="controls" role="group" aria-label={tl("Controles del carrusel")}><div className="dots">
        {hero.map((s, k) => (
          <button key={s.kind} className={`dot ${k === i ? 'on' : ''}`} type="button" aria-label={`${tl('Ir a la slide')} ${k + 1} ${tl('de')} ${N}: ${tl(ARIA[s.kind]!)}`} aria-current={k === i} onClick={() => go(k)}><span aria-hidden="true">{`0${k + 1}`}</span><i aria-hidden="true" /></button>
        ))}
      </div></div></div>
    </section>
  );
}
