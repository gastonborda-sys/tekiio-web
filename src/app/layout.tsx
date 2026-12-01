import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/styles/globals.css';
// Sitio en construcción: sin indexar hasta el go-live (quitar `robots` al publicar el dominio definitivo)
export const metadata: Metadata = { robots: { index: false, follow: false }, title: { default: 'Tekiio', template: '%s | Tekiio' }, description: 'Tecnología global. Conocimiento de tu realidad.' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (<html lang="es"><body>{children}</body></html>);
}
