import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/styles/globals.css';
export const metadata: Metadata = { title: { default: 'Tekiio', template: '%s | Tekiio' }, description: 'Tecnología global. Conocimiento de tu realidad.' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (<html lang="es"><body>{children}</body></html>);
}
