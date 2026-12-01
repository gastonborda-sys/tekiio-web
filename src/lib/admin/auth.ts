// Sesión y permisos del CMS (matriz de roles: docs/supabase-schema.sql → roles.perms). Admin = acceso total.
import { redirect } from 'next/navigation';
import { supa } from '@/lib/supabase/server';
export type Perms = Record<string, Record<string, boolean>>;
export type Session = { id: string; email: string; name: string; role: string; isAdmin: boolean; can: (module: string, action?: string) => boolean };
export async function getSession(): Promise<Session | null> {
  const sb = await supa(); const { data: { user } } = await sb.auth.getUser(); if (!user) return null;
  const { data: p } = await sb.from('profiles').select('full_name,email,state,role_id').eq('id', user.id).maybeSingle();
  if (!p || p.state !== 'active') return null;
  const { data: r } = await sb.from('roles').select('name,is_system,perms').eq('id', p.role_id).maybeSingle(); if (!r) return null;
  const isAdmin = !!r.is_system && r.name === 'Administrador'; const perms = (r.perms ?? {}) as Perms;
  const content = ['c_pag', 'c_sol', 'c_ser', 'c_ind', 'c_cas', 'c_rec'];
  return { id: user.id, email: p.email, name: p.full_name, role: r.name, isAdmin, can: (m, a = 'ver') => isAdmin || (m === 'contenidos' ? content.some((c) => perms[c]?.[a]) : !!perms[m]?.[a]) };
}
export async function requireSession(module?: string, action = 'ver') { const s = await getSession(); if (!s) redirect('/admin/login?e=perfil'); if (module && !s.can(module, action)) redirect('/admin?e=permiso'); return s; }
