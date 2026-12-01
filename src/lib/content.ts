// Capa de contenido de Fase 1: lee src/data/*.json (semilla extraída del prototipo). En Fase 2 cambia solo el adaptador (Supabase).
import assets from '@/data/assets.json';
import offices from '@/data/offices.json';
import foot from '@/data/foot.json';
export const img = (u?: string): string => (u ? ((assets as Record<string, string>)[u.replace('/_blob/', '')] ?? u) : '');
export type Office = [country: string, city: string];
export const OFFICES = offices as Office[];
export const FOOT = foot as string[];
export const SHOW_SERVICES = false; // ref: Main.dc.html:L1885
export const CONTACT_EMAIL = 'marketing@tekiio.com'; // ref: Main.dc.html:L1781
export const SOCIAL = [
  { key: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/tekiio.oficial/' },
  { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/tekiio-netsuite-global/' },
  { key: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@netsuite-tekiio' },
  { key: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/grupo.tekiio/' },
] as const;
