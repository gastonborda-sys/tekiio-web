'use client';
// Cloudflare Turnstile (anti-spam). Se activa solo si existe NEXT_PUBLIC_TURNSTILE_SITE_KEY; modo `interaction-only` (invisible salvo que sospeche).
import { useEffect, useRef } from 'react';
declare global { interface Window { turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void; remove: (id: string) => void } } }
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
export function Turnstile({ onToken, resetKey }: { onToken: (t: string) => void; resetKey: number }) {
  const ref = useRef<HTMLDivElement>(null); const id = useRef<string>('');
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return; let alive = true;
    const mount = () => { if (!alive || !ref.current || !window.turnstile) return; id.current = window.turnstile.render(ref.current, { sitekey: TURNSTILE_SITE_KEY, appearance: 'interaction-only', callback: onToken, 'expired-callback': () => onToken(''), 'error-callback': () => onToken('') }); };
    if (window.turnstile) mount(); else { let s = document.querySelector<HTMLScriptElement>('script[data-turnstile]'); if (!s) { s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true; s.dataset.turnstile = '1'; document.head.appendChild(s); } s.addEventListener('load', mount); }
    return () => { alive = false; if (id.current && window.turnstile) window.turnstile.remove(id.current); };
  }, [onToken]);
  useEffect(() => { if (resetKey && id.current && window.turnstile) window.turnstile.reset(id.current); }, [resetKey]);
  return TURNSTILE_SITE_KEY ? <div ref={ref} /> : null;
}
