'use client';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ds/Button';
import { useBtnSize } from '@/lib/hooks';
/** Botón secundario que navega a una ruta interna (sin `.ds-btn` propio: lo pone el contenedor). */
export function ContactButtonSecondary({ lang, to, children }: { lang: string; to: string; children: React.ReactNode }) {
  const r = useRouter(); const s = useBtnSize();
  return <Button variant="secondary" size={s} onClick={() => r.push(`/${lang}${to}`)}>{children}</Button>;
}
