import '@/styles/tokens.css';
import Link from 'next/link';
export default function NotFound() { return (<main style={{ padding: '96px 16px', maxWidth: 720, margin: '0 auto', font: 'var(--text-body)' }}><h1 style={{ font: 'var(--text-h1)', color: 'var(--color-teal)' }}>Página no encontrada</h1><p>La página que buscás no existe o cambió de lugar.</p><p><Link href="/es">Volver al inicio</Link></p></main>); }
