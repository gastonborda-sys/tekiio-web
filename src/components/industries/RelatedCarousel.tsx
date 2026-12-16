'use client';
import { useT } from '@/lib/ui';
// ref: Main.dc.html:L1491-L1500 (Soluciones relacionadas) · relScroll L2792 (scroll por 280 px)
import Link from 'next/link';
import { IconButton } from '@/components/ds/IconButton';
import { img } from '@/lib/content';
import type { SolItem } from '@/lib/data/types';
const Chev = ({ d }: { d: string }) => (<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>);
export function RelatedCarousel({ lang, items }: { lang: string; items: SolItem[] }) {
  const tl = useT();
  const scroll = (d: number) => { const el = document.getElementById('rel-vp'); el?.scrollBy({ left: d * 280, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
  return (
    <div className="rel">
      <div className="rel-hd"><h3>{tl("Soluciones relacionadas")}</h3><div className="rel-ar">
        <IconButton variant="outline" label={tl("Anteriores")} icon={<Chev d="M12 4l-6 6 6 6" />} onClick={() => scroll(-1)} />
        <IconButton variant="outline" label={tl("Siguientes")} icon={<Chev d="M8 4l6 6-6 6" />} onClick={() => scroll(1)} />
      </div></div>
      <div id="rel-vp" className="rel-vp" role="region" aria-label={tl("Soluciones relacionadas")}>
        {items.map((r) => (
          <Link key={r.id} className="rel-c" href={`/${lang}${r.path}`}>
            <span className="vdisc2" aria-hidden="true"><img src={img(r.icon)} alt="" /></span><b>{r.name}</b><span>{r.brief}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
