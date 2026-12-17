'use client';
// CTA «Hablar con un experto» → /contacto (ref: Main.dc.html openContact, usado en todas las vistas)
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ds/Button';
import { useBtnSize } from '@/lib/hooks';
import { href } from '@/lib/routes';
import { useT } from '@/lib/ui';
export function ContactButton({ lang, variant = 'accent', children = 'Hablar con un experto' }: { lang: string; variant?: 'primary' | 'accent' | 'secondary'; children?: React.ReactNode }) {
  const router = useRouter(); const size = useBtnSize(); const tl = useT();
  return <div className="ds-btn"><Button variant={variant} size={size} onClick={() => router.push(href(lang, 'contact'))}>{typeof children === 'string' ? tl(children) : children}</Button></div>;
}
