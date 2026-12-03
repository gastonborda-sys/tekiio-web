'use client';
// Globo del hero (slide «Go global. Act local.»). Reemplaza el video del mapa: misma estética (mapa tenue + pines turquesa que se marcan)
// y movimiento de derecha a izquierda como el globo de Contacto. Incluye España y EE. UU. ref: PO 2-dic-2026 · PresenceGlobe.tsx
import { useEffect, useRef } from 'react';
import land from '@/data/gland.json';
import cities from '@/data/globe.json';
export function HeroGlobe() {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current; if (!c) return;
    const A = (land as { a: number[] }).a, D = Math.PI / 180, F0 = 14 * D, cf = Math.cos(F0), sf = Math.sin(F0), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pins = (cities as [string, string, string, number, number][]).map((x) => ({ la: x[3], lo: x[4], t0: 0 }));
    let lon = -62, last = 0, raf = 0;
    const speed = (l: number) => { l = ((l + 540) % 360) - 180; const ramp = (x: number, a: number, b: number) => Math.min(1, Math.max(0, (x - a) / (b - a))); const fast = l >= 0 ? ramp(l, 12, 40) : 1 - ramp(l, -135, -100); return 9 + 100 * fast; };
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const on = c.closest('.slide')?.classList.contains('on'); const r = c.getBoundingClientRect();
      if (!on || !r.width || r.bottom < 0 || r.top > innerHeight) { last = t; for (const p of pins) p.t0 = 0; return; }
      const dt = Math.min(0.1, (t - (last || t)) / 1000); last = t; if (!reduce) lon += speed(lon) * dt; if (lon > 180) lon -= 360;
      const S = r.width, dpr = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(S * dpr)) c.width = c.height = Math.round(S * dpr);
      const g = c.getContext('2d')!; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, S, S);
      const R = S / 2 - 3, o = S / 2, l0 = lon * D;
      const pr = (la: number, lo: number) => { const p = la * D, d = lo * D - l0, cp = Math.cos(p); return [cp * Math.sin(d), cf * Math.sin(p) - sf * cp * Math.cos(d), sf * Math.sin(p) + cf * cp * Math.cos(d)] as [number, number, number]; };
      g.lineWidth = 1; g.strokeStyle = 'rgba(39,183,199,.16)'; g.beginPath(); g.arc(o, o, R, 0, 7); g.stroke();
      g.lineWidth = 0.6; g.strokeStyle = 'rgba(39,183,199,.12)';
      const line = (pts: [number, number, number][]) => { g.beginPath(); let st = false; for (const q of pts) { if (q[2] > 0) { const x = o + R * q[0], y = o - R * q[1]; st ? g.lineTo(x, y) : g.moveTo(x, y); st = true; } else st = false; } g.stroke(); };
      for (let lo = -180; lo < 180; lo += 30) { const a: [number, number, number][] = []; for (let la = -90; la <= 90; la += 5) a.push(pr(la, lo)); line(a); }
      for (let la = -60; la <= 60; la += 30) { const a: [number, number, number][] = []; for (let lo = -180; lo <= 180; lo += 5) a.push(pr(la, lo)); line(a); }
      g.fillStyle = 'rgba(86,122,130,.55)';
      for (let i = 0; i < A.length; i += 2) { const q = pr(A[i]! / 10, A[i + 1]! / 10); if (q[2] > 0.02) { g.globalAlpha = Math.min(1, q[2] * 2.2); g.beginPath(); g.arc(o + R * q[0], o - R * q[1], 1.3, 0, 7); g.fill(); } }
      g.globalAlpha = 1;
      for (const p of pins) { // pin tipo ubicación; aparece con rebote la primera vez que se ve
        const q = pr(p.la, p.lo); if (q[2] < 0.25) { p.t0 = 0; continue; } if (!p.t0) p.t0 = t; const k = reduce ? 1 : Math.min(1, (t - p.t0) / 550), e = k < 1 ? 1 - Math.pow(1 - k, 3) * Math.cos(k * 9) : 1, s = Math.max(0, e) * Math.max(0.7, S / 520);
        const x = o + R * q[0], y = o - R * q[1]; g.globalAlpha = Math.min(1, (q[2] - 0.25) * 4);
        g.fillStyle = 'rgba(39,183,199,.22)'; g.beginPath(); g.ellipse(x, y, 11 * s, 4.5 * s, 0, 0, 7); g.fill();
        g.fillStyle = '#27b7c7'; g.beginPath(); g.arc(x, y - 17 * s, 9 * s, Math.PI * 0.8, Math.PI * 2.2); g.lineTo(x, y - 1 * s); g.closePath(); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y - 17 * s, 3.6 * s, 0, 7); g.fill();
      }
      g.globalAlpha = 1;
    };
    raf = requestAnimationFrame(frame); return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={cv} className="hg" aria-hidden="true" />;
}
