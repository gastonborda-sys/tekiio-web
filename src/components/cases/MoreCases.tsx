'use client';
import { useT } from '@/lib/ui';
// ref: Main.dc.html:L1645-L1652 · mcStart L2842 (autoplay 3,5 s, se frena con hover/foco y reduced-motion)
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { IconButton } from '@/components/ds/IconButton';
import { img } from '@/lib/content';
import { caseSlug, type Case } from '@/lib/cases';
const Chev = ({ d }: { d: string }) => (<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>);
export function MoreCases({ lang, items }: { lang: string; items: Case[] }) {
  const tl = useT();
  const hold = useRef(false); const vp = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const t = setInterval(() => { const el = vp.current; if (!el || hold.current || !el.offsetParent) return; const w = (el.firstElementChild?.getBoundingClientRect().width ?? 300) + 16; if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: 'smooth' }); else el.scrollBy({ left: w, behavior: 'smooth' }); }, 3500);
    return () => clearInterval(t);
  }, []);
  const move = (d: number) => vp.current?.scrollBy({ left: d * 316, behavior: 'smooth' });
  return (
    <div className="mc" role="region" aria-label={tl("Más casos de éxito")} onMouseEnter={() => (hold.current = true)} onMouseLeave={() => (hold.current = false)} onFocus={() => (hold.current = true)} onBlur={() => (hold.current = false)}>
      <div className="mc-hd"><h2>{tl("Más casos de éxito")}</h2><div className="mc-ar">
        <IconButton variant="outline" label={tl("Anteriores")} icon={<Chev d="M12 4l-6 6 6 6" />} onClick={() => move(-1)} />
        <IconButton variant="outline" label={tl("Siguientes")} icon={<Chev d="M8 4l6 6-6 6" />} onClick={() => move(1)} />
      </div></div>
      <div id="mc-vp" ref={vp} className="mc-vp">
        {items.map((c) => (
          <Link key={c.id} className="mc-c" href={`/${lang}/casos-de-exito/${caseSlug(c)}`}>
            <span className="lg" aria-hidden="true">{c.logo ? <img src={img(c.logo)} alt="" /> : <span>{c.name}</span>}</span>
            <span><b>{c.name}</b><small>{c.ind}</small></span>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11M10 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
        ))}
      </div>
    </div>
  );
}
