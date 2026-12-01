'use client';
// ref: Main.dc.html:L2120 (NET) y initNet L2346-L2425 · red de puntos sutil que sigue al mouse (solo hover:hover, sin reduced-motion)
import { useEffect } from 'react';
import NET from '@/data/net.json';
const DARK = '.hero,.close,.sl-fin,.vfin,.ftr,.caso-ph,.ind-c,.cx-res,.cx-banner,.hx,.ct-hero,.ct-bg,.vdet-a,.metrics,.cell,video,img';
export function PointerNet() {
  useEffect(() => {
    const mm = (q: string) => matchMedia(q).matches; if (mm('(hover: none)') || mm('(pointer: coarse)') || mm('(prefers-reduced-motion: reduce)')) return;
    const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = `position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:${NET.z}`; document.body.appendChild(cv);
    const pts = new Map<string, { x: number; y: number; a: number; t: number; cur?: number }>(); let raf = 0, dark = false, w = 0, h = 0, dpr = 1;
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); w = innerWidth; h = innerHeight; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }; size();
    const draw = (t: number) => {
      raf = 0; const c = cv.getContext('2d')!; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
      const col = dark ? NET.colorDark : NET.color; const act: { x: number; y: number; cur: number }[] = [];
      pts.forEach((p, k) => { const a = p.a * (1 - (t - p.t) / NET.fade); if (a <= 0.01) pts.delete(k); else { p.cur = a; act.push(p as never); } });
      c.lineWidth = NET.lineW;
      for (let i = 0; i < act.length; i++) for (let j = i + 1; j < act.length; j++) { const p = act[i]!, q = act[j]!; if (Math.hypot(p.x - q.x, p.y - q.y) < NET.link) { c.strokeStyle = `rgba(${col},${(NET.lineA * Math.min(p.cur, q.cur)).toFixed(3)})`; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); } }
      for (const p of act) { c.fillStyle = `rgba(${col},${(NET.dotA * p.cur).toFixed(3)})`; c.beginPath(); c.arc(p.x, p.y, NET.dotR, 0, 7); c.fill(); }
      if (pts.size && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return; const x = e.clientX, y = e.clientY, g = NET.gap, R = NET.radius, t = performance.now();
      try { const el = document.elementFromPoint(x, y); dark = !!(el && el.closest && el.closest(DARK)); } catch {}
      for (let gx = Math.floor((x - R) / g) * g; gx <= x + R; gx += g) for (let gy = Math.floor((y - R) / g) * g; gy <= y + R; gy += g) {
        const d = Math.hypot(gx - x, gy - y); if (d > R) continue; const k = `${gx},${gy}`, f = 1 - d / R, o = pts.get(k); const cur = o ? o.a * (1 - (t - o.t) / NET.fade) : 0;
        pts.set(k, { x: gx, y: gy, a: Math.max(cur, f), t });
      }
      if (!raf && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const vis = () => { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; pts.clear(); } };
    addEventListener('pointermove', move, { passive: true }); addEventListener('resize', size); document.addEventListener('visibilitychange', vis);
    return () => { removeEventListener('pointermove', move); removeEventListener('resize', size); document.removeEventListener('visibilitychange', vis); if (raf) cancelAnimationFrame(raf); cv.remove(); };
  }, []);
  return null;
}
