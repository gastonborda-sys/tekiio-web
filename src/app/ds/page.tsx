import { Button } from '@/components/ds/Button';
import { IconButton } from '@/components/ds/IconButton';
import { Metrica } from '@/components/ds/Metrica';
export const metadata = { title: 'Componentes DS', robots: { index: false } };
const variants = ['primary', 'accent', 'secondary', 'ghost'] as const;
const sizes = ['sm', 'md', 'lg'] as const;
const Chev = () => (<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>);
export default function DsPage() {
  return (
    <main style={{ padding: '32px 16px', maxWidth: 1440, margin: '0 auto', display: 'grid', gap: 32 }}>
      <h1 style={{ font: 'var(--text-h1)', color: 'var(--color-teal)' }}>Componentes DS</h1>
      <section style={{ display: 'grid', gap: 16 }}>
        <h2 style={{ font: 'var(--text-h3)' }}>Button</h2>
        {variants.map((v) => (
          <div key={v} style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center', background: v === 'accent' ? 'var(--color-navy)' : undefined, padding: 12 }}>
            {sizes.map((z) => <Button key={z} variant={v} size={z}>{v} {z}</Button>)}
            <Button variant={v} disabled>deshabilitado</Button><Button variant={v} loading>cargando</Button>
          </div>))}
      </section>
      <section style={{ display: 'flex', gap: 16 }}>
        <IconButton label="ghost" icon={<Chev />} /><IconButton label="solid" variant="solid" icon={<Chev />} /><IconButton label="outline" variant="outline" icon={<Chev />} />
      </section>
      <section style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
        <Metrica sign="+" value={300} label="Casos de éxito" size={76} align="left" />
        <Metrica value={93} unit="%" label="Tasa de permanencia" size={76} align="left" />
      </section>
    </main>
  );
}
