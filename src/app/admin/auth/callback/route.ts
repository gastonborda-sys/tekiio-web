import { NextResponse } from 'next/server';
import { supa } from '@/lib/supabase/server';
// Enlace del email de recuperación (PKCE): intercambia el código por sesión y sigue a `next`.
export async function GET(req: Request) {
  const u = new URL(req.url); const code = u.searchParams.get('code'); const next = u.searchParams.get('next') ?? '/admin';
  if (code) { const { error } = await (await supa()).auth.exchangeCodeForSession(code); if (!error) return NextResponse.redirect(new URL(next.startsWith('/admin') ? next : '/admin', u.origin)); }
  return NextResponse.redirect(new URL('/admin/login?e=enlace', u.origin));
}
