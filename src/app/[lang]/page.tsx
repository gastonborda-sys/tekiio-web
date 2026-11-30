import { notFound } from 'next/navigation';
import { LANGS, isLang } from '@/lib/i18n';
export function generateStaticParams() { return LANGS.map((l) => ({ lang: l.code })); }
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <main><h1 className="sr-only">Tekiio</h1><p style={{ padding: 24 }}>Home ({lang}) — Fase 1 en construcción</p></main>;
}
