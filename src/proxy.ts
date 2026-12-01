// Protege /admin/*: renueva la sesión de Supabase y redirige al login si no hay usuario. (Next 16: `proxy` reemplaza a `middleware`)
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
const PUBLIC = ['/admin/login', '/admin/recuperar', '/admin/nueva-clave', '/admin/auth/callback'];
export async function proxy(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next();
  let res = NextResponse.next({ request: req });
  const remember = req.cookies.get('tk-remember')?.value !== '0';
  const sb = createServerClient(url, key, { cookies: { getAll: () => req.cookies.getAll(), setAll: (list) => { list.forEach(({ name, value }) => req.cookies.set(name, value)); res = NextResponse.next({ request: req }); list.forEach(({ name, value, options }) => res.cookies.set(name, value, remember ? options : { ...options, maxAge: undefined, expires: undefined })); } } });
  const { data } = await sb.auth.getUser();
  if (!data.user && !PUBLIC.some((p) => req.nextUrl.pathname.startsWith(p))) { const u = req.nextUrl.clone(); u.pathname = '/admin/login'; u.search = ''; return NextResponse.redirect(u); }
  res.headers.set('Cache-Control', 'no-store'); return res;
}
export const config = { matcher: ['/admin/:path*'] };
