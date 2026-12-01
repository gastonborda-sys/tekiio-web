'use client';
// ref: Main.dc.html componentDidMount (IntersectionObserver sobre [data-rv], threshold .12, rootMargin -6%) · respeta reduced-motion vía CSS (L453-L456)
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    document.body.classList.add('rv-on');
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-rv]:not(.rv-in)'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('rv-in')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path]);
  return null;
}
