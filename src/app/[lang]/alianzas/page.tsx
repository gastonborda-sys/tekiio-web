import { tu } from '@/lib/ui-core';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMetaL, pageMeta } from '@/lib/seo';
import { isLang } from '@/lib/i18n';
import { img } from '@/lib/content';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { CardsGrid, type CardItem } from '@/components/layout/CardsPage';
const SUB = 'Trabajamos junto a socios tecnológicos para llevar más valor a cada operación.';
// CONTENIDO DE MUESTRA: nombres y textos ficticios hasta que Tekiio entregue las alianzas reales.
// Al delegar DNS: poner DEMO_ALIANZAS = false (o ocultar «Alianzas» desde nav_items) — ver docs/PROGRESO.md.
const DEMO_ALIANZAS = true;
const ITEMS: CardItem[] = [1, 2, 3].map((n) => ({ title: `Aliado demo ${n}`, tag: 'Alianza', text: 'Texto de muestra: descripción breve de la alianza y del valor que aporta a los clientes de Tekiio.' }));
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> { return pageMetaL(params, '/alianzas', 'Alianzas', SUB); }
export default async function Alianzas({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const tl = (s: string) => tu(lang, s); if (!isLang(lang)) notFound();
  return (
    <section className="pgx pg" aria-labelledby="aln-t">
      <PageHero id="aln-t" eyebrow={tl("Alianzas")} a={tl("Alianzas")} b={tl("que suman")} sub={tl(SUB)} image={img('/_blob/d313408a8614f8942d5280f9328f5f75')} />
      <div className="pgx-wrap">{DEMO_ALIANZAS && <p className="pgx-note">{tl("Contenido de muestra. Se reemplaza con las alianzas reales de Tekiio.")}</p>}<CardsGrid items={ITEMS.map((c) => ({ ...c, title: c.title.replace('Aliado demo', tl('Aliado demo')), tag: c.tag && tl(c.tag), text: c.text && tl(c.text) }))} lang={lang} /></div>
      <CtaBand lang={lang} a={tl("¿Querés ser")} b={tl("parte de nuestra red?")} text={tl("Contanos y evaluamos cómo trabajar juntos.")} />
    </section>
  );
}
