// Herramienta de feedback: se activa solo con NEXT_PUBLIC_FEEDBACK=true (Testing). En Producción queda apagada.
export const FEEDBACK_ON = (process.env.NEXT_PUBLIC_FEEDBACK ?? '').trim().toLowerCase() === 'true';
export type Team = 'tk' | 'dd' | null;
const list = (v?: string) => (v ?? '').split(',').map((s) => s.trim().toLowerCase().replace(/^@/, '')).filter(Boolean);
/** Equipo según el dominio. TK: tekiio.com, tekiio.com.<país> (ej. .ar, .br, .mx) y tekiio.<país>. DD: deployday.com (+ FEEDBACK_DD_DOMAINS). Otro dominio → null (sin acceso). */
const TK_RE = /^tekiio\.(com(\.[a-z]{2})?|[a-z]{2})$/;
/** Deployday: solo estas 3 casillas. */
export const DD_EMAILS = ['gaston@deployday.com', 'natalia@deployday.com', 'cnara@deployday.com'];
/** Clave del equipo Deployday: variable de entorno FEEDBACK_DD_PASS (Secret en Vercel). Sin variable → Deployday queda sin acceso. */
export const ddPassOk = (pw: unknown) => { const k = process.env.FEEDBACK_DD_PASS; return !!k && typeof pw === 'string' && pw === k; };
export function teamOf(email: string): Team {
  const d = email.split('@')[1]?.toLowerCase() ?? '';
  if (TK_RE.test(d) || list(process.env.FEEDBACK_TK_DOMAINS).includes(d)) return 'tk';
  if (DD_EMAILS.includes(email.toLowerCase())) return 'dd';
  return null;
}
export const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
export type FbComment = { id: string; thread_id: string; author: string; body: string; audio_path: string | null; edited_at: string | null; created_at: string };
export type FbThread = { id: string; num: number; path: string; lang: string; bucket: 'm' | 't' | 'd'; kind: 'pin' | 'box'; x: number; y: number; w: number | null; h: number | null; sel: string | null; ax: number | null; ay: number | null; aw: number | null; ah: number | null; created_by: string; created_at: string; resolved_tk_by: string | null; resolved_tk_at: string | null; resolved_dd_by: string | null; resolved_dd_at: string | null; comments: FbComment[] };
