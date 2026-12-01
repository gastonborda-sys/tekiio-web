import { getSiteData } from '@/lib/data';
import { caseSlug } from '@/lib/cases';
import { SITE_URL } from '@/lib/seo';
export const revalidate = 3600;
// llms.txt (GEO): resumen del sitio para modelos de lenguaje, generado desde el contenido publicado
export async function GET() {
  const d = await getSiteData(); const L = (t: string, u: string, x = '') => `- [${t}](${SITE_URL}/es${u})${x ? ': ' + x : ''}`;
  const body = ['# Tekiio', '> Partner de Oracle NetSuite en Latinoamérica, España y Estados Unidos: consultoría, implementación, localizaciones fiscales, integraciones, desarrollo y soporte.', '', '## Soluciones', ...d.solItems.map((s) => L(s.name, s.path, s.brief)), '', '## Industrias', ...d.industries.map((i) => L(i.label, `/industrias/${i.slug}`, i.sub)), '', '## Casos de éxito', ...d.cases.map((c) => L(c.name, `/casos-de-exito/${caseSlug(c)}`, c.sol)), '', '## Empresa', L('Quiénes somos', '/quienes-somos'), L('Contacto', '/contacto'), L('Privacidad y cookies', '/legales'), ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
