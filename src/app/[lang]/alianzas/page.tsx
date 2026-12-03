import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMeta } from '@/lib/seo';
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
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> { return pageMeta((await params).lang, '/alianzas', 'Alianzas', SUB); }
export default async function Alianzas({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; if (!isLang(lang)) notFound();
  return (
    <section className="pgx pg" aria-labelledby="aln-t">
      <PageHero id="aln-t" eyebrow="Alianzas" a="Alianzas" b="que suman" sub={SUB} image={img('/_blob/d313408a8614f8942d5280f9328f5f75')} />
      <div className="pgx-wrap">{DEMO_ALIANZAS && <p className="pgx-note">Contenido de muestra. Se reemplaza con las alianzas reales de Tekiio.</p>}<CardsGrid items={ITEMS} lang={lang} /></div>
      <CtaBand lang={lang} a="¿Querés ser" b="parte de nuestra red?" text="Contanos y evaluamos cómo trabajar juntos." />
    </section>
  );
}
