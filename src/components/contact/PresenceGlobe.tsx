'use client';
// ref: Main.dc.html:L1338-L1349 (C4) · initGlobe L2292-L2345 · captura *-contacto · banderas circulares SVG (FV del prototipo)
import { useEffect, useRef } from 'react';
import globe from '@/data/globe.json';
import land from '@/data/gland.json';
import flags from '@/data/flags_svg.json';
import contact from '@/data/contact_t.json';
const FL = flags as Record<string, string>; const G = globe as [string, string, string, number, number][];
export function PresenceGlobe() {
  const scene = useRef<HTMLDivElement>(null); const cvRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = cvRef.current, sc = scene.current; if (!cv || !sc) return;
    const A = (land as { a: number[]; b: number[] }).a, B = (land as { a: number[]; b: number[] }).b, D = Math.PI / 180, F0 = 14 * D, cf = Math.cos(F0), sf = Math.sin(F0);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const g = { lon: -62, last: 0, hold: false, drag: false, rez: 0 }; let raf = 0; let px = 0;
    const speed = (l: number) => { l = ((l + 540) % 360) - 180; if (l >= -100 && l < 45) return 8; if (l >= 45 && l < 180) return 20; return 60; };
    const down = (e: PointerEvent) => { g.drag = true; px = e.clientX; cv.classList.add('drag'); try { cv.setPointerCapture(e.pointerId); } catch {} };
    const move = (e: PointerEvent) => { if (!g.drag) return; const R = cv.clientWidth / 2; g.lon -= ((e.clientX - px) / R / D) * 0.9; px = e.clientX; };
    const up = () => { if (!g.drag) return; g.drag = false; cv.classList.remove('drag'); g.rez = performance.now() + 2500; };
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    const btns = Array.from(sc.querySelectorAll<HTMLElement>('.gf')); const on = () => { g.hold = true; }, off = () => { g.hold = false; };
    btns.forEach((b) => { b.addEventListener('mouseenter', on); b.addEventListener('mouseleave', off); b.addEventListener('focus', on); b.addEventListener('blur', off); });
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const r = cv.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) { g.last = t; return; }
      const dt = Math.min(0.1, (t - (g.last || t)) / 1000); g.last = t;
      if (!reduce && !g.drag && !g.hold && t > g.rez) g.lon += speed(g.lon) * dt;
      if (g.lon > 180) g.lon -= 360; if (g.lon < -180) g.lon += 360;
      const S = r.width, dpr = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(S * dpr)) cv.width = cv.height = Math.round(S * dpr);
      const c = cv.getContext('2d')!; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, S, S);
      const R = S / 2 - 3, o = S / 2, l0 = g.lon * D;
      const pr = (la: number, lo: number) => { const p = la * D, d = lo * D - l0, cp = Math.cos(p); return [cp * Math.sin(d), cf * Math.sin(p) - sf * cp * Math.cos(d), sf * Math.sin(p) + cf * cp * Math.cos(d)] as [number, number, number]; };
      const gr = c.createRadialGradient(o * 0.78, o * 0.66, R * 0.1, o, o, R); gr.addColorStop(0, 'rgba(201,237,241,.55)'); gr.addColorStop(1, 'rgba(201,237,241,.08)');
      c.beginPath(); c.arc(o, o, R, 0, 7); c.fillStyle = gr; c.fill(); c.lineWidth = 1.5; c.strokeStyle = 'rgba(39,183,199,.55)'; c.stroke();
      c.lineWidth = 0.7; c.strokeStyle = 'rgba(39,183,199,.22)';
      const line = (pts: [number, number, number][]) => { c.beginPath(); let st = false; for (const q of pts) { if (q[2] > 0) { const x = o + R * q[0], y = o - R * q[1]; st ? c.lineTo(x, y) : c.moveTo(x, y); st = true; } else st = false; } c.stroke(); };
      for (let lo = -180; lo < 180; lo += 30) { const a: [number, number, number][] = []; for (let la = -90; la <= 90; la += 5) a.push(pr(la, lo)); line(a); }
      for (let la = -60; la <= 60; la += 30) { const a: [number, number, number][] = []; for (let lo = -180; lo <= 180; lo += 5) a.push(pr(la, lo)); line(a); }
      c.fillStyle = 'rgba(39,183,199,.42)';
      for (let i = 0; i < A.length; i += 2) { const q = pr(A[i]! / 2, A[i + 1]! / 2); if (q[2] > 0.02) { c.globalAlpha = Math.min(1, q[2] * 2.2); c.beginPath(); c.arc(o + R * q[0], o - R * q[1], 1.15, 0, 7); c.fill(); } }
      c.fillStyle = '#1b8e9c';
      for (let i = 0; i < B.length; i += 2) { const q = pr(B[i]! / 2, B[i + 1]! / 2); if (q[2] > 0.02) { c.globalAlpha = Math.min(1, q[2] * 2.2); c.beginPath(); c.arc(o + R * q[0], o - R * q[1], 1.9, 0, 7); c.fill(); } }
      c.globalAlpha = 1;
      btns.forEach((b) => { const q = pr(+b.dataset.lat!, +b.dataset.lon!), vis = q[2] > 0.18; b.style.visibility = vis ? 'visible' : 'hidden'; b.style.opacity = String(vis ? Math.min(1, (q[2] - 0.18) * 4) : 0); b.style.transform = `translate(${(o + R * q[0]).toFixed(1)}px,${(o - R * q[1]).toFixed(1)}px)`; });
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener('pointerdown', down); cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerup', up); cv.removeEventListener('pointercancel', up); btns.forEach((b) => { b.removeEventListener('mouseenter', on); b.removeEventListener('mouseleave', off); b.removeEventListener('focus', on); b.removeEventListener('blur', off); }); };
  }, []);
  const T = contact.es;
  return (
    <div className="ct-card ct-globe" data-rv style={{ '--d': '200ms' } as React.CSSProperties}>
      <h3>{T.presence}</h3>
      <div id="gl-scene" ref={scene} className="gscene" role="group" aria-label={T.presence}>
        <canvas id="gl-cv" ref={cvRef} className="gcv" aria-hidden="true" />
        {G.map((x) => (<button key={x[0]} type="button" id={`gf-${x[0]}`} className="gf" data-lat={x[3]} data-lon={x[4]} aria-label={`${x[1]}, ${x[2]}`}><img className="gfl" src={FL[x[0]]} alt="" aria-hidden="true" /></button>))}
      </div>
      <div className="gcaps" aria-hidden="true"><p className="ct-gsub">{T.presenceSub}</p>{G.map((x) => (<p key={x[0]} className={`gcap gcap-${x[0]}`}><b>{x[1]}</b><span>{x[2]}</span></p>))}</div>
    </div>
  );
}
