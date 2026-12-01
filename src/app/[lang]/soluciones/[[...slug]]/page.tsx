import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LANGS, isLang } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
import { getSiteData } from '@/lib/data';
import { SolutionsView } from '@/components/solutions/SolutionsView';
const base = '/soluciones/';
export async function generateStaticParams() { const { solItems } = await getSiteData(); return LANGS.flatMap((l) => [{ lang: l.code, slug: [] as string[] }, ...solItems.map((s) => ({ lang: l.code, slug: s.path.slice(base.length).split('/') }))]); }
const find = (items: Awaited<ReturnType<typeof getSiteData>>['solItems'], slug?: string[]) => (slug?.length ? items.find((s) => s.path === base + slug.join('/')) : items[0]);
export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug?: string[] }> }): Promise<Metadata> { const { lang, slug } = await params; const d = await getSiteData(); const s = find(d.solItems, slug); const det = s && slug?.length ? d.solDetail[s.id] : undefined; return pageMeta(lang, slug?.length ? `/soluciones/${slug.join('/')}` : '/soluciones', s && slug?.length ? (det?.title ?? s.name) : 'Soluciones', slug?.length ? (det?.desc ?? s?.brief) : 'Combinamos Oracle NetSuite, localizaciones fiscales y soluciones especializadas para conectar los procesos de tu empresa.'); }
// ref: Main.dc.html:L1358-L1446 · /soluciones (ficha de Argentina preseleccionada) y /soluciones/<ruta> (ficha de esa solución)
export default async function Soluciones({ params }: { params: Promise<{ lang: string; slug?: string[] }> }) {
  const { lang, slug } = await params; const d = await getSiteData(); const s = find(d.solItems, slug);
  if (!isLang(lang) || !s) notFound();
  return <SolutionsView lang={lang} initialId={s.id} data={{ solGroups: d.solGroups, solItems: d.solItems, solDetail: d.solDetail, steps: d.steps, pnp: d.pnp, icons: d.icons }} />;
}
