import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMeta } from '@/lib/seo';
import { isLang } from '@/lib/i18n';
import { img } from '@/lib/content';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/layout/CtaBand';
import { CardsGrid, type CardItem } from '@/components/layout/CardsPage';
const SUB = 'Productos propios de Tekiio que extienden Oracle NetSuite y se integran a tu operación.';
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> { return pageMeta((await params).lang, '/productos', 'Productos', SUB); }
// Contenido validado en el sitio (Xtract: caso de éxito; Suite Hospitality y Conectores: catálogo de soluciones). El resto lo carga Tekiio.
const ITEMS: CardItem[] = [
  { title: 'Xtract', tag: 'Producto Tekiio', text: 'Solución de Tekiio, integrada con Oracle NetSuite, que automatiza la gestión de facturas de proveedores.', href: '/casos-de-exito', cta: 'Ver caso de éxito' },
  { title: 'Suite Hospitality', tag: 'Producto Tekiio', text: 'Conectá Oracle NetSuite con los sistemas de Oracle Hospitality y Restaurant Suite para integrar información operativa y financiera de hoteles y restaurantes.', href: '/servicios/suite-hospitality' },
  { title: 'Conectores Plug & Play', tag: 'Integraciones', text: 'Sincronizá información entre NetSuite y aplicaciones externas mediante conectores adecuados al proceso.', href: '/servicios/conect' },
];
export default async function Productos({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; if (!isLang(lang)) notFound();
  return (
    <section className="pgx pg" aria-labelledby="prd-t">
      <PageHero id="prd-t" eyebrow="Productos" a="Productos" b="Tekiio" sub={SUB} image={img('/_blob/d313408a8614f8942d5280f9328f5f75')} />
      <div className="pgx-wrap"><CardsGrid items={ITEMS} lang={lang} /></div>
      <CtaBand lang={lang} a="¿Querés conocer" b="nuestros productos?" text="Contanos qué necesitás y armamos la solución para tu operación." />
    </section>
  );
}
