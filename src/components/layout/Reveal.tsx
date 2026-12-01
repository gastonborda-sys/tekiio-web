'use client';
// ref: Main.dc.html componentDidMount (IntersectionObserver sobre [data-rv], threshold .12, rootMargin -6%) · respeta reduced-motion vía CSS (L453-L456)
// Los [data-rv="sweep"] arrancan con clip-path:inset(0 0 100% 0) (área visible = 0): un IO sobre el propio elemento nunca dispara en Chrome,
// así que se observa su contenedor y se revela el elemento cuando el contenedor entra en pantalla.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    document.body.classList.add('rv-on');
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-rv]:not(.rv-in)'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('rv-in')); return; }
    const watch = new Map<Element, HTMLElement[]>();
    els.forEach((e) => { const t = e.dataset.rv === 'sweep' ? (e.parentElement ?? e) : e; watch.set(t, [...(watch.get(t) ?? []), e]); });
    const cb = (o: IntersectionObserver) => (es: IntersectionObserverEntry[]) => es.forEach((en) => { if (en.isIntersecting) { watch.get(en.target)?.forEach((e) => e.classList.add('rv-in')); o.unobserve(en.target); } });
    const io = new IntersectionObserver((es) => cb(io)(es), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    // El pie queda al final de la página: con el margen -6 % su barra inferior nunca llegaría a revelarse
    const ioEnd = new IntersectionObserver((es) => cb(ioEnd)(es), { threshold: 0 });
    watch.forEach((_, t) => (t.closest('footer') ? ioEnd : io).observe(t));
    return () => { io.disconnect(); ioEnd.disconnect(); };
  }, [path]);
  return null;
}
