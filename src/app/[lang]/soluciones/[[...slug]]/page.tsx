import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { LANGS, isLang } from '@/lib/i18n';
import { SOL_ITEMS } from '@/lib/solutions';
import { SolutionsView } from '@/components/solutions/SolutionsView';
const base = '/soluciones/';
export function generateStaticParams() { return LANGS.flatMap((l) => [{ lang: l.code, slug: [] as string[] }, ...SOL_ITEMS.map((s) => ({ lang: l.code, slug: s.path.slice(base.length).split('/') }))]); }
const find = (slug?: string[]) => (slug?.length ? SOL_ITEMS.find((s) => s.path === base + slug.join('/')) : SOL_ITEMS[0]);
export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> { const s = find((await params).slug); return { title: s && (await params).slug?.length ? s.name : 'Soluciones' }; }
// ref: Main.dc.html:L1358-L1446 · /soluciones (ficha de Argentina preseleccionada) y /soluciones/<ruta> (ficha de esa solución)
export default async function Soluciones({ params }: { params: Promise<{ lang: string; slug?: string[] }> }) {
  const { lang, slug } = await params; const s = find(slug);
  if (!isLang(lang) || !s) notFound();
  return <Suspense><SolutionsView lang={lang} initialId={s.id} /></Suspense>;
}
