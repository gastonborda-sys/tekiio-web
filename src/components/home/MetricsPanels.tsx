'use client';
import { useT } from '@/lib/ui';
// NOTA: el wrapper display:contents replica el host de x-import del prototipo (anula el selector `.mx>div>p:nth-of-type(2)` del CSS, como en las capturas).
// ref: Main.dc.html:L1167-L1192 (métricas) · lógica startCount L2527, syncM L2502, mSize L2557 · captura *-home · DS: Metrica (+ efecto Paneles, Regla 13)
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Metrica } from '@/components/ds/Metrica';
import { img } from '@/lib/content';
import type { SiteData } from '@/lib/data/types';
const mm = (q: string) => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(q).matches;
export function MetricsPanels({ metrics, embedded = false }: { metrics: SiteData['metrics']; embedded?: boolean }) {
  const tl = useT();
  const [sel, setSel] = useState(0); const [counts, setCounts] = useState(metrics.map(() => 0)); const [shown, setShown] = useState(metrics.map(() => false));
  const [bw, setBw] = useState(0); const [vw, setVw] = useState(1440); const [rm, setRm] = useState(false); const [hold, setHold] = useState(false); const [inView, setInView] = useState(false);
  const [wa, setWa] = useState(0); const started = useRef(metrics.map(() => false)); const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const f = () => setVw(window.innerWidth); f(); window.addEventListener('resize', f); const r = mm('(prefers-reduced-motion: reduce)'); setRm(r); if (r) setCounts(metrics.map((m) => m.v)); return () => window.removeEventListener('resize', f); }, []);
  useEffect(() => { const el = barRef.current; if (!el) return; const ro = new ResizeObserver(() => setBw(el.clientWidth)); ro.observe(el); setBw(el.clientWidth); return () => ro.disconnect(); }, []);
  useEffect(() => {
    const start = (k: number) => {
      if (started.current[k]) return; started.current[k] = true; setShown((a) => a.map((x, j) => (j === k ? true : x)));
      const target = metrics[k]!.v; if (mm('(prefers-reduced-motion: reduce)')) { setCounts((c) => c.map((x, j) => (j === k ? target : x))); return; }
      const t0 = performance.now() + k * 120;
      const step = (now: number) => { const t = Math.min(1, Math.max(0, (now - t0) / 1600)); const e = t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); setCounts((c) => c.map((x, j) => (j === k ? (t >= 1 ? target : Math.round(target * e)) : x))); if (t < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    if (!('IntersectionObserver' in window)) { metrics.forEach((_, k) => start(k)); setInView(true); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { start(Number(e.target.id.replace('m-', ''))); io.unobserve(e.target); } }), { threshold: 0.15 });
    metrics.forEach((_, k) => { const el = document.getElementById('m-' + k); if (el) io.observe(el); });
    const io2 = new IntersectionObserver((es) => es.forEach((e) => setInView(e.isIntersecting)), { threshold: 0.2 }); if (barRef.current) io2.observe(barRef.current);
    return () => { io.disconnect(); io2.disconnect(); };
  }, [metrics]);
  useEffect(() => { // el panel activo avanza solo cada 4 s; se frena con hover/foco y fuera de pantalla
    if (rm || !shown.some(Boolean) || !inView || hold) return; const t = setTimeout(() => setSel((s) => (s + 1) % metrics.length), 4000); return () => clearTimeout(t);
  }, [sel, rm, shown, inView, hold]);
  useEffect(() => { if (vw < 1024) { setWa(0); return; } const t = setTimeout(() => { const el = barRef.current?.querySelector('.cell.on') as HTMLElement | null; if (el) setWa(el.clientWidth - 48); }, 900); return () => clearTimeout(t); }, [bw, vw, sel]);
  // Misma cifra para todas: el tamaño se ajusta para que la más ancha (+300 / +150) entre en el panel en reposo con aire a los separadores.
  const maxNc = Math.max(...metrics.map((m) => m.sign.length + String(m.v).length + m.unit.length * 0.8));
  const cellW = vw >= 1280 && bw ? bw / (metrics.length - 1 + 2.2) : 0;
  const cap = Math.round(Math.min(embedded ? 56 : 76, vw * (embedded ? 0.036 : 0.0528)));
  const mSize = vw >= 1280 ? (cellW ? Math.max(36, Math.min(cap, Math.floor((cellW - 48) / (maxNc * 0.62)))) : cap) : embedded ? 64 : 84;
  // etiqueta del panel activo: UN solo tamaño para todos (el que necesita la etiqueta más larga), no uno por panel
  const Wa = wa;
  const lsz = Wa ? Math.max(11, Math.min(mSize * 0.5, ...metrics.map((m) => (Wa - 32 - mSize * 0.6 * (m.sign.length + String(m.v).length + m.unit.length * 0.8) - mSize * 0.22) / (m.label.length * 0.64)))) : 0;
  const canHover = () => mm('(hover: hover)');
  return (
    <section className={`metrics${embedded ? ' metrics-emb' : ' home-only'}`} aria-labelledby={embedded ? undefined : 'mt'}>
      <div className="bar-in">
        {!embedded && <h2 id="mt" className="sr-only">{tl("Tekiio en cifras")}</h2>}
        <div id="bar" className="bar" ref={barRef} onMouseEnter={() => canHover() && setHold(true)} onMouseLeave={() => setHold(false)}
          onFocus={(e) => { try { if ((e.target as HTMLElement).matches(':focus-visible')) setHold(true); } catch {} }}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false); }}>
          {metrics.map((m, k) => (
            <button key={k} id={`m-${k}`} className={`cell ${k === sel ? 'on' : ''}${!shown[k] && !rm ? ' pre' : ''}`} type="button" aria-pressed={k === sel}
              style={{ '--c': `${mSize}px`, ...(lsz ? { '--lsz': `${lsz.toFixed(1)}px` } : {}), '--d': `${k * 90}ms`, '--nc': m.sign.length + String(m.v).length + m.unit.length * 0.8, '--ll': m.label.length } as CSSProperties} onClick={() => setSel(k)} onMouseEnter={() => canHover() && setSel(k)} onFocus={() => setSel(k)}>
              <img className="c-img" src={img(m.img)} alt="" aria-hidden="true" style={{ objectPosition: m.pos }} />
              <span className="c-veil" aria-hidden="true" />
              <span className="c-body">
                <span className="sr-only">{m.sign}{m.v}{m.unit} {m.label}. {m.desc}</span>
                <span className="m-stack">
                  <span className="m-sizer" aria-hidden="true"><span className="mx"><div style={{ display: 'contents' }}><Metrica lblMore={tl('Más de ') } lblPct={tl(' por ciento')} sign={m.sign} value={String(m.v)} unit={m.unit} label={m.label} size={mSize} align="left" /></div></span></span>
                  <span className="m-live" aria-hidden="true"><span className="mx"><div style={{ display: 'contents' }}><Metrica lblMore={tl('Más de ') } lblPct={tl(' por ciento')} sign={m.sign} value={String(counts[k])} unit={m.unit} label={m.label} size={mSize} align="left" /></div></span></span>
                </span>
                {m.desc ? <span className="c-desc" aria-hidden="true">{m.desc}</span> : null}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
