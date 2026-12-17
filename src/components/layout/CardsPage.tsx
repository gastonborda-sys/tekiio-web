import Link from 'next/link';
import { tu } from '@/lib/ui-core';
// Páginas de listado simples (Productos, Alianzas). ref: derivado de las tarjetas del catálogo de Soluciones (G1/S1) · docs/ds-gaps.md §7
export type CardItem = { title: string; text: string; href?: string; cta?: string; tag?: string };
export function CardsGrid({ items, lang }: { items: CardItem[]; lang: string }) {
  return (
    <div className="pgx-grid">
      {items.map((c, i) => {
        const inner = (<><span className="pgx-idx" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{c.tag && <span className="pgx-tag">{c.tag}</span>}<h3>{c.title}</h3><p>{c.text}</p>{c.href && <span className="pgx-go">{c.cta ?? tu(lang, 'Ver más')} <i aria-hidden="true">→</i></span>}</>);
        return c.href ? <Link key={c.title} className="pgx-card" href={`/${lang}${c.href}`} data-rv style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>{inner}</Link> : <div key={c.title} className="pgx-card" data-rv style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>{inner}</div>;
      })}
    </div>
  );
}
