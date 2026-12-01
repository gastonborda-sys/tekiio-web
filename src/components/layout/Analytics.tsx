'use client';
// GA4 con Consent Mode v2 (default denied; se concede según el banner `tk-cookies`). Solo carga si existe NEXT_PUBLIC_GA_ID. ref: SPEC §7
import { useEffect } from 'react';
import Script from 'next/script';
declare global { interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void } }
const GA = process.env.NEXT_PUBLIC_GA_ID, GTM = process.env.NEXT_PUBLIC_GTM_ID;
const g = (...a: unknown[]) => { (window.dataLayer = window.dataLayer ?? []).push(a); };
const update = (an: boolean, mk: boolean) => g('consent', 'update', { analytics_storage: an ? 'granted' : 'denied', ad_storage: mk ? 'granted' : 'denied', ad_user_data: mk ? 'granted' : 'denied', ad_personalization: mk ? 'granted' : 'denied' });
export function Analytics() {
  useEffect(() => {
    if (!GA && !GTM) return;
    try { const o = JSON.parse(localStorage.getItem('tk-cookies') ?? 'null'); if (o) update(!!o.an, !!o.mk); } catch {}
    const c = (e: Event) => { const d = (e as CustomEvent).detail; update(!!d.an, !!d.mk); g('event', 'cookie_consent', { analytics: !!d.an, marketing: !!d.mk }); };
    const l = () => g('event', 'generate_lead', { form: 'contact' });
    window.addEventListener('tk-consent', c); window.addEventListener('tk-lead', l); return () => { window.removeEventListener('tk-consent', c); window.removeEventListener('tk-lead', l); };
  }, []);
  if (!GA && !GTM) return null;
  return (<>
    <Script id="consent-default" strategy="beforeInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});`}</Script>
    {GTM ? <Script id="gtm" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtm.js?id=${GTM}`} /> : <><Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" /><Script id="ga4" strategy="afterInteractive">{`gtag('js',new Date());gtag('config','${GA}',{anonymize_ip:true});`}</Script></>}
  </>);
}
