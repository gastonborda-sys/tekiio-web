// Herramienta de feedback: se activa solo con NEXT_PUBLIC_FEEDBACK=true (Testing). En Producción queda apagada.
export const FEEDBACK_ON = (process.env.NEXT_PUBLIC_FEEDBACK ?? '').trim().toLowerCase() === 'true';
export type Team = 'tk' | 'dd' | null;
const list = (v?: string) => (v ?? '').split(',').map((s) => s.trim().toLowerCase().replace(/^@/, '')).filter(Boolean);
/** Equipo según el dominio. TK: tekiio.com, tekiio.com.<país> (ej. .ar, .br, .mx) y tekiio.<país>. DD: deployday.com (+ FEEDBACK_DD_DOMAINS). Otro dominio → null (sin acceso). */
const TK_RE = /^tekiio\.(com(\.[a-z]{2})?|[a-z]{2})$/;
export function teamOf(email: string): Team {
  const d = email.split('@')[1]?.toLowerCase() ?? '';
  if (TK_RE.test(d) || list(process.env.FEEDBACK_TK_DOMAINS).includes(d)) return 'tk';
  if (d === 'deployday.com' || list(process.env.FEEDBACK_DD_DOMAINS).includes(d)) return 'dd';
  return null;
}
export const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
export type FbComment = { id: string; thread_id: string; author: string; body: string; created_at: string };
export type FbThread = { id: string; num: number; path: string; lang: string; bucket: 'm' | 't' | 'd'; kind: 'pin' | 'box'; x: number; y: number; w: number | null; h: number | null; created_by: string; created_at: string; resolved_tk_by: string | null; resolved_tk_at: string | null; resolved_dd_by: string | null; resolved_dd_at: string | null; comments: FbComment[] };
