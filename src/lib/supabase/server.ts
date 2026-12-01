import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!; export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
/** Cliente de Supabase con la sesión del usuario (cookies). Las consultas respetan RLS con el rol del CMS. */
export async function supa() {
  const store = await cookies(); const remember = store.get('tk-remember')?.value !== '0';
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, { cookies: { getAll: () => store.getAll(), setAll: (list) => { try { list.forEach(({ name, value, options }) => store.set(name, value, remember ? options : { ...options, maxAge: undefined, expires: undefined })); } catch { /* render de servidor: lo refresca el proxy */ } } } });
}
