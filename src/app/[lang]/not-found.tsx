'use client';
import { useLang, useT } from '@/lib/ui';
// 404 dentro del sitio (header/footer incluidos). Copy derivado (el prototipo no define 404): confirmar con Gaston.
import Link from 'next/link';
export default function NotFound() {
  const tl = useT(); const lang = useLang();
  return (
    <section className="legal-nf" style={{ padding: '96px 16px', maxWidth: 1440, margin: '0 auto' }}>
      <p className="eyebrow" style={{ marginBottom: 20 }}><span>{tl("Error 404")}</span><i className="dash" aria-hidden="true" /></p>
      <h1 className="t" style={{ marginBottom: 16 }}><span className="t1" style={{ display: 'block' }}>{tl("Página")}</span><span className="t2" style={{ display: 'block' }}>{tl("no encontrada.")}</span></h1>
      <p className="lead" style={{ marginBottom: 32 }}>{tl("La página que buscás no existe o cambió de lugar.")}</p>
      <Link href={`/${lang}`} className="n-link on" style={{ fontSize: 18 }}>{tl("Volver al inicio")}</Link>
    </section>
  );
}
