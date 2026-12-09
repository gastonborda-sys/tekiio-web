'use server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { requireSession } from '@/lib/admin/auth';
import { supa } from '@/lib/supabase/server';
import { missingToActivate } from '@/lib/clients';
import type { Client } from '@/lib/data/types';
const ISO = /^[A-Z]{2}$/;
const toClient = (r: Record<string, unknown>): Client => ({ id: r.code as string, name: r.name as string, logo: (r.logo_url as string) ?? null, logoState: r.logo_state as Client['logoState'], scope: r.scope as Client['scope'], countries: (r.countries as string[]) ?? [], countryStatus: r.country_status as Client['countryStatus'], use: r.use as Client['use'], status: r.status as Client['status'], blocked: !!r.blocked, order: (r.orden as number) ?? 0, dark: !!r.dark_tone, industry: (r.industry as string) ?? null, size: (r.size_range as string) ?? null, sizeStatus: (r.size_status as string) ?? '' });
const done = () => { revalidatePath('/admin/clientes'); revalidateTag('content', 'max'); };
/** Edita ficha: industria, tamaño, alcance, países (normalizados, deduplicados, validados), estado de verificación y orden. */
export async function saveClient(code: string, form: FormData): Promise<string | null> {
  await requireSession('contenidos', 'editar'); const sb = await supa();
  const scope = form.get('scope') === 'global' ? 'global' : 'por_pais';
  const countries = scope === 'global' ? [] : [...new Set(String(form.get('countries') ?? '').toUpperCase().split(/[\s,;]+/).filter(Boolean))];
  const bad = countries.find((c) => !ISO.test(c)); if (bad) return `País inválido: ${bad} (usá ISO de 2 letras, ej. AR, UY).`;
  const size = String(form.get('size') ?? '').trim() || null; const industry = String(form.get('industry') ?? '').trim() || null;
  const { error } = await sb.from('clients').update({ scope, countries, country_status: String(form.get('country_status') ?? 'pendiente'), industry, size_range: size, orden: Number(form.get('orden') ?? 0) || 0, updated_at: new Date().toISOString() }).eq('code', code);
  if (error) return error.message; done(); return null;
}
/** Activar exige industria, tamaño, logo aprobado y alcance confirmado; C03 no se rehabilita sin autorización expresa (se hace en BD). */
export async function setStatus(code: string, status: 'activo' | 'archivado' | 'borrador'): Promise<string | null> {
  await requireSession('contenidos', 'editar'); const sb = await supa();
  if (status === 'activo') { const { data } = await sb.from('clients').select('*').eq('code', code).maybeSingle(); if (!data) return 'No existe la ficha.'; const m = missingToActivate(toClient(data)); if (m.length) return `No se puede activar. Falta: ${m.join(', ')}.`; }
  const { error } = await sb.from('clients').update({ status, updated_at: new Date().toISOString() }).eq('code', code); if (error) return error.message; done(); return null;
}
