'use client';
import { useT } from '@/lib/ui';
// ref: Main.dc.html:L1704-L1720 (banner) · lógica ckSave L2787 · persistencia `tk-cookies` {an,mk,t} · captura *-banner-cookies
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { Button } from '@/components/ds/Button';
import { useBtnSize } from '@/lib/hooks';
type Ctx = { reopen: () => void };
const C = createContext<Ctx>({ reopen: () => {} });
export const useCookies = () => useContext(C);
const Sw = ({ on, label, onClick, disabled }: { on: boolean; label: string; onClick?: () => void; disabled?: boolean }) => (
  <button type="button" className="ck-sw" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={onClick}><i /></button>
);
export function CookieProvider({ children, lang }: { children: ReactNode; lang: string }) {
  const tl = useT();
  const [banner, setBanner] = useState(false); const [cfg, setCfg] = useState(false);
  const [an, setAn] = useState(false); const [mk, setMk] = useState(false); const size = useBtnSize();
  useEffect(() => {
    try { const raw = localStorage.getItem('tk-cookies'); if (raw) { const o = JSON.parse(raw); setAn(!!o.an); setMk(!!o.mk); return; } } catch {}
    const t = setTimeout(() => setBanner(true), 900); return () => clearTimeout(t);
  }, []);
  const save = useCallback((a: boolean, m: boolean) => {
    try { localStorage.setItem('tk-cookies', JSON.stringify({ an: a, mk: m, t: Date.now() })); } catch {}
    setAn(a); setMk(m); setBanner(false); setCfg(false);
    window.dispatchEvent(new CustomEvent('tk-consent', { detail: { an: a, mk: m } })); // Consent Mode v2 se conecta en Fase 4/5
  }, []);
  return (
    <C.Provider value={{ reopen: () => { setBanner(true); setCfg(true); } }}>
      {children}
      {banner && (
        <div className="ck" role="dialog" aria-modal="false" aria-labelledby="ck-t" aria-describedby="ck-d">
          <div className="ck-top">
            <div><p id="ck-d"><b id="ck-t">{tl("Usamos cookies")}</b> {tl("para mejorar tu experiencia.")} <a href={`/${lang}/legales#cookies`}>{tl("Política de cookies")}</a></p></div>
            <div className="ck-acts">
              <div className="ds-btn"><Button size={size} onClick={() => save(true, true)}>{tl("Aceptar todas")}</Button></div>
              <div className="ds-btn"><Button variant="secondary" size={size} onClick={() => save(false, false)}>{tl("Rechazar")}</Button></div>
              {!cfg && <button type="button" className="ck-link" onClick={() => setCfg(true)}>{tl("Configurar")}</button>}
              {cfg && <button type="button" className="ck-link" onClick={() => save(an, mk)}>{tl("Guardar preferencias")}</button>}
            </div>
          </div>
          {cfg && (
            <div className="ck-rows">
              <div className="ck-row"><div><b>{tl("Esenciales")}</b><span className="d">{tl("Necesarias para el funcionamiento del sitio. Siempre activas.")}</span></div><Sw on label={tl("Cookies esenciales (siempre activas)")} disabled /></div>
              <div className="ck-row"><div><b>{tl("Analíticas")}</b><span className="d">{tl("Nos ayudan a entender cómo se usa el sitio y a mejorarlo.")}</span></div><Sw on={an} label={tl("Cookies analíticas")} onClick={() => setAn(!an)} /></div>
              <div className="ck-row"><div><b>{tl("Marketing")}</b><span className="d">{tl("Miden campañas y personalizan contenidos de Tekiio.")}</span></div><Sw on={mk} label={tl("Cookies de marketing")} onClick={() => setMk(!mk)} /></div>
            </div>
          )}
        </div>
      )}
    </C.Provider>
  );
}
