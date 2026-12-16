'use client';
import { useT } from '@/lib/ui';
// ref: Main.dc.html:L1609-L1621 (L1–L5 del INVENTARIO) · captura *-legal · contenido: src/data/legal.json (extraído de L1618-L1619)
import type { CSSProperties } from 'react';
import { useCookies } from '@/components/cookies/CookieProvider';
import type { SiteData } from '@/lib/data/types';
const TOC: Record<string, string> = { 'lg-priv': 'Política de privacidad', 'lg-cook': 'Política de cookies', 'lg-acc': 'Declaración de accesibilidad' };
export function LegalDoc({ legal }: { legal: SiteData['legal'] }) {
  const tl = useT();
  const { reopen } = useCookies();
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); const el = document.getElementById(id); el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' }); history.replaceState(null, '', `#${id}`); };
  return (
    <div className="lg-wrap">
      <nav className="lg-toc" aria-label={tl("Documentos legales")}>{legal.map((s) => (<a key={s.id} href={`#${s.id}`} onClick={go(s.id)}>{tl(TOC[s.id]!)}</a>))}</nav>
      <div className="lg-doc" onClick={(e) => { if ((e.target as HTMLElement).closest('.lg-link')) reopen(); }}>
        {legal.map((s) => (
          <section key={s.id} id={s.id} className="lg-sec" aria-labelledby={`${s.id}-t`}>
            <h2 id={`${s.id}-t`}>{s.title}</h2><p className="lg-upd">{s.updated}</p>
            {s.articles.map((a, i) => (<div key={i} className="lg-art"><h3>{a.h}</h3><div dangerouslySetInnerHTML={{ __html: a.html }} style={{ display: 'contents' }} /></div>))}
          </section>
        ))}
      </div>
    </div>
  );
}
