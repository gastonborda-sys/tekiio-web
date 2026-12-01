// Utilidades de contenido. Los datos viven en Supabase (src/lib/data); `img()` resuelve `/_blob/<id>` del seed a la ruta pública semántica.
import assets from '@/data/assets.json';
export const img = (u?: string): string => (u ? ((assets as Record<string, string>)[u.replace('/_blob/', '')] ?? u) : '');
/** Ícono por clave (SPEC §4: clave inexistente → `apps`). */
export const iconUrl = (icons: Record<string, string>, key: string): string => img(icons[key] ?? icons.apps);
