'use server';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { supa } from '@/lib/supabase/server';
export async function signIn(_: string | null, form: FormData): Promise<string | null> {
  const email = String(form.get('email') ?? '').trim().toLowerCase(), password = String(form.get('password') ?? '');
  if (!email || !password) return 'Ingresá tu email y contraseña.';
  (await cookies()).set('tk-remember', form.get('remember') ? '1' : '0', { path: '/admin', maxAge: 60 * 60 * 24 * 30, sameSite: 'lax' });
  const { error } = await (await supa()).auth.signInWithPassword({ email, password });
  if (error) return 'Email o contraseña incorrectos.';
  redirect('/admin');
}
export async function signOut() { await (await supa()).auth.signOut(); redirect('/admin/login'); }
export async function requestReset(_: string | null, form: FormData): Promise<string | null> {
  const email = String(form.get('email') ?? '').trim().toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Ingresá un email válido.';
  const h = await headers(); const origin = h.get('origin') ?? `https://${h.get('host')}`;
  await (await supa()).auth.resetPasswordForEmail(email, { redirectTo: `${origin}/admin/auth/callback?next=/admin/nueva-clave` });
  return 'ok'; // no revela si la cuenta existe
}
export async function setPassword(_: string | null, form: FormData): Promise<string | null> {
  const p = String(form.get('password') ?? ''), p2 = String(form.get('password2') ?? '');
  if (p.length < 10) return 'La contraseña debe tener al menos 10 caracteres.'; if (p !== p2) return 'Las contraseñas no coinciden.';
  const { error } = await (await supa()).auth.updateUser({ password: p }); if (error) return 'No pudimos cambiar la contraseña. Pedí un enlace nuevo.';
  redirect('/admin');
}
export async function markLead(id: string, read: boolean) {
  const { error } = await (await supa()).from('leads').update({ status: read ? 'read' : 'new' }).eq('id', id); if (error) throw new Error(error.message);
}
