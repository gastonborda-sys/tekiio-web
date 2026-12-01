import Link from 'next/link';
import { requireSession } from '@/lib/admin/auth';
import { supa } from '@/lib/supabase/server';
export default async function Inicio({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const s = await requireSession(); const { e } = await searchParams; const sb = await supa();
  const count = async (t: string, f?: (q: any) => any) => { let q = sb.from(t).select('id', { count: 'exact', head: true }); if (f) q = f(q); return (await q).count ?? 0; };
  const [nuevos, total, pub, borr] = await Promise.all([s.can('leads') ? count('leads', (q) => q.eq('status', 'new')) : 0, s.can('leads') ? count('leads') : 0, s.can('contenidos') ? count('contents', (q) => q.eq('status', 'published')) : 0, s.can('contenidos') ? count('contents', (q) => q.neq('status', 'published')) : 0]);
  return (<>
    <h1>Hola, {s.name.split(' ')[0]}</h1><p className="sub">Resumen del sitio</p>
    {e === 'permiso' && <p className="err" role="alert">No tenés permiso para esa sección.</p>}
    <div className="adm-grid">
      {s.can('leads') && <><Link href="/admin/leads?estado=new" className="adm-card adm-kpi" style={{ textDecoration: 'none' }}><b>{nuevos}</b><span>Leads sin leer</span></Link><div className="adm-card adm-kpi"><b>{total}</b><span>Leads totales</span></div></>}
      {s.can('contenidos') && <><div className="adm-card adm-kpi"><b>{pub}</b><span>Contenidos publicados</span></div><div className="adm-card adm-kpi"><b>{borr}</b><span>Borradores / otros</span></div></>}
    </div></>);
}
