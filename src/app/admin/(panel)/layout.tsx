import { requireSession } from '@/lib/admin/auth';
import { signOut } from '../actions';
import { Nav } from './Nav';
export default async function Panel({ children }: { children: React.ReactNode }) {
  const s = await requireSession();
  const items = [{ href: '/admin', label: 'Inicio' }, ...(s.can('leads') ? [{ href: '/admin/leads', label: 'Leads' }] : []), ...(s.can('contenidos') ? [{ href: '/admin/contenidos', label: 'Contenidos' }, { href: '/admin/clientes', label: 'Clientes' }] : [])];
  return (
    <div className="adm-shell">
      <aside className="adm-side"><div className="brand">Tekiio CMS</div><nav aria-label="Principal" style={{ display: 'contents' }}><Nav items={items} /></nav>
        <div className="who"><b>{s.name}</b>{s.role}<form action={signOut} style={{ marginTop: 8 }}><button className="btn sec" style={{ padding: '5px 10px' }}>Salir</button></form></div></aside>
      <main className="adm-main">{children}</main>
    </div>
  );
}
