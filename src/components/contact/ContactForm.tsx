'use client';
import { useT } from '@/lib/ui';
// ref: Main.dc.html:L1285-L1327 (C2) · lógica L2755-L2778 (país por defecto), L2860-L2923 (combobox, validación, envío) · captura *-contacto
// Sin backend en Fase 1: el envío se simula como en el prototipo (Fase 4: /api/leads). D-3: casilla de privacidad (obligatoria) + marketing destildada.
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ds/Button';
import { useBtnSize } from '@/lib/hooks';
import { Flag } from './Flag';
import { Turnstile, TURNSTILE_SITE_KEY } from './Turnstile';
import tzc from '@/data/tzc.json';
import contact from '@/data/contact_t.json';
import type { SiteData } from '@/lib/data/types';
const T0 = contact.es; const TZ = tzc as Record<string, string>;
const cNorm = (x: string) => String(x || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
type Country = SiteData['countries'][number];
const makeHelpers = (C: Country[]) => {
  const name = (iso: string) => C.find((c) => c[0] === iso)?.[1] ?? ''; const dialOf = (iso: string) => C.find((c) => c[0] === iso)?.[2];
  function filter(q: string) {
    const n = cNorm(q).replace(/^\+/, ''); if (!n) return C; const a: Country[] = [], b: Country[] = [];
    C.forEach((c) => { const nm = cNorm(c[1]); if (nm.startsWith(n) || String(c[2]).startsWith(n) || c[0].toLowerCase() === n) a.push(c); else if (nm.includes(n) || cNorm(c[0]) === n) b.push(c); });
    return a.concat(b);
  }
  return { name, dialOf, filter };
};
const Chev = ({ s = 20 }: { s?: number }) => (<svg className="chev" width={s} height={s} viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>);
const Tick = () => (<span className="bx" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>);
type F = { name: string; last: string; company: string; email: string; phone: string; reason: string; msg: string; priv: boolean; mkt: boolean };
const EMPTY: F = { name: '', last: '', company: '', email: '', phone: '', reason: '', msg: '', priv: false, mkt: false };
export function ContactForm({ lang, countries: C, reasons, reasonsEs }: { lang: string; countries: SiteData['countries']; reasons: string[]; reasonsEs: string[] }) {
  const tl = useT(); const T = Object.fromEntries(Object.entries(T0).map(([k, v]) => [k, tl(v)])) as typeof T0;
  const { name, dialOf, filter } = useMemo(() => makeHelpers(C), [C]);
  const size = useBtnSize(); const [f, setF] = useState<F>(EMPTY); const [sending, setSending] = useState(false); const [sendErr, setSendErr] = useState(''); const [hp, setHp] = useState(''); const [token, setToken] = useState(''); const [tsReset, setTsReset] = useState(0); const onToken = useCallback((t: string) => setToken(t), []); const [errs, setErrs] = useState<Record<string, string>>({}); const [sent, setSent] = useState(false);
  const [cIso, setCIso] = useState(''); const [cText, setCText] = useState(''); const [cOpen, setCOpen] = useState(false); const [cSel, setCSel] = useState(0); const [cTouched, setCTouched] = useState(false); const [cChanges, setCChanges] = useState(0);
  const [pIso, setPIso] = useState(''); const [pOpen, setPOpen] = useState(false); const [pQ, setPQ] = useState(''); const [pSel, setPSel] = useState(0); const [pManual, setPManual] = useState(false);
  const cbox = useRef<HTMLDivElement>(null); const pbox = useRef<HTMLDivElement>(null);
  useEffect(() => { // país por defecto: zona horaria → región del idioma → AR. (ipapi.co del prototipo se descarta: país por header de Vercel en Fase 4)
    let iso = ''; try { iso = TZ[Intl.DateTimeFormat().resolvedOptions().timeZone] || ''; } catch {}
    if (!iso) { const m = String(navigator.language || '').match(/-([A-Za-z]{2})$/); if (m) iso = m[1]!.toUpperCase(); }
    if (!iso || !C.some((c) => c[0] === iso)) iso = 'AR'; setCIso(iso); setCText(name(iso)); setPIso(iso);
  }, []);
  useEffect(() => {
    const h = (e: MouseEvent) => { const t = e.target as Node; if (cOpen && !cbox.current?.contains(t)) { setCOpen(false); if (cIso) setCText(name(cIso)); } if (pOpen && !pbox.current?.contains(t)) { setPOpen(false); setPQ(''); } };
    document.addEventListener('click', h); return () => document.removeEventListener('click', h);
  }, [cOpen, pOpen, cIso]);
  useEffect(() => { if (cOpen || pOpen) setTimeout(() => document.querySelector('.ct-pop.open .ct-o.sel')?.scrollIntoView({ block: 'nearest' }), 0); }, [cOpen, pOpen, cSel, pSel]);
  const cList = useMemo(() => (cOpen ? filter(cIso && cText === name(cIso) ? '' : cText) : []), [cOpen, cIso, cText, filter, name]);
  const pList = useMemo(() => (pOpen ? filter(pQ) : []), [pOpen, pQ, filter]);
  const set = <K extends keyof F>(k: K, v: F[K]) => { setF((s) => ({ ...s, [k]: v })); setErrs((e) => ({ ...e, [k]: '' })); };
  const pickCountry = (iso: string) => { const changed = iso !== cIso; setCIso(iso); setCText(name(iso)); setCOpen(false); setCTouched(true); setErrs((e) => ({ ...e, country: '' })); if (changed) { const n = cChanges + 1; setCChanges(n); if (n === 1 && !pManual) setPIso(iso); } };
  const pickDial = (iso: string) => { setPIso(iso); setPManual(true); setPOpen(false); setPQ(''); document.getElementById('ct-phone')?.focus(); };
  const comboKey = (e: KeyboardEvent, list: Country[], sel: number, setSel: (n: number) => void, pick: (iso: string) => void, close: () => void) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel(Math.min(list.length - 1, sel + 1)); } else if (e.key === 'ArrowUp') { e.preventDefault(); setSel(Math.max(0, sel - 1)); }
    else if (e.key === 'Enter') { if (list[sel]) { e.preventDefault(); pick(list[sel]![0]); } } else if (e.key === 'Escape') { e.preventDefault(); close(); }
  };
  const submit = (ev?: { preventDefault: () => void }) => {
    ev?.preventDefault(); const er: Record<string, string> = {};
    (['name', 'last', 'company', 'reason'] as const).forEach((k) => { if (!f[k].trim()) er[k] = T.req; });
    if (!cIso) er.country = cText.trim() ? T.pickCountry : T.req;
    if (!f.email.trim()) er.email = T.req; else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) er.email = T.badMail;
    if (f.phone.trim() && !/^[0-9 ()\-.]{6,20}$/.test(f.phone.trim())) er.phone = T.badPhone;
    if (!f.priv) er.priv = tl('Aceptá la Política de privacidad para continuar.'); // copy derivado de D-3
    if (Object.keys(er).length) { setErrs(er); const first = ['name', 'last', 'company', 'country', 'email', 'phone', 'reason', 'priv'].find((k) => er[k]); setTimeout(() => document.getElementById(first === 'priv' ? 'ct-priv' : 'ct-' + first)?.focus(), 0); return; }
    const utm = Object.fromEntries(['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].map((k) => [k, new URLSearchParams(location.search).get(k) ?? '']).filter((x) => x[1]));
    const payload = { firstName: f.name.trim(), lastName: f.last.trim(), company: f.company.trim(), email: f.email.trim(), countryIso: cIso, phoneDial: String(dialOf(pIso) ?? ''), phone: f.phone.trim(), reason: reasonsEs[reasons.indexOf(f.reason)] ?? f.reason, message: f.msg.trim(), consentReply: f.priv, consentMarketing: f.mkt, lang, landing: location.pathname, utm, website: hp, turnstileToken: token };
    if (TURNSTILE_SITE_KEY && !token) { setSendErr(tl('Estamos verificando que no seas un robot. Probá de nuevo en unos segundos.')); return; } // copy derivado
    setSending(true); setSendErr('');
    fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then(async (r) => { if (r.ok) { window.dispatchEvent(new Event('tk-lead')); setSent(true); window.scrollTo({ top: 0, behavior: 'smooth' }); } else setSendErr(r.status === 429 ? tl('Recibimos varias consultas desde tu conexión. Probá de nuevo en un rato.') : tl('No pudimos enviar tu consulta. Probá de nuevo.')); })
      .catch(() => setSendErr(tl('No pudimos enviar tu consulta. Probá de nuevo.'))).finally(() => { setSending(false); setToken(''); setTsReset((n) => n + 1); }); // copy de error derivado
    return;
  };
  const reset = () => { setSent(false); setErrs({}); setF(EMPTY); };
  const err = (k: string) => (errs[k] ? 'err' : '');
  const errMsg = (k: string) => (errs[k] ? <p className="ct-e" role="alert">{errs[k]}</p> : null);
  const txt = ({ id, k, label, ph, ac, type = 'text' }: { id: string; k: keyof F; label: string; ph: string; ac: string; type?: string }) => (
    <div key={id} className="ct-f"><label className="ct-l" htmlFor={id}>{label} <em aria-hidden="true">*</em></label><input id={id} className={`ct-i ${err(k)}`} type={type} placeholder={ph} value={f[k] as string} onChange={(e) => set(k, e.target.value as never)} autoComplete={ac} />{errMsg(k)}</div>
  );
  if (sent) return (
    <div className="ct-ok" role="status"><span className="tick" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 20 20"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span><h2>{T.okTitle}</h2><p>{T.okText}</p><div className="ds-btn"><Button variant="secondary" size={size} onClick={reset}>{T.okAgain}</Button></div></div>
  );
  return (
    <>
      <h2>{T.formTitle}</h2>
      <form noValidate onSubmit={submit}>
        <div className="ct-grid2">
          {txt({ id: 'ct-name', k: 'name', label: T.fName, ph: T.fNamePh, ac: 'given-name' })}
          {txt({ id: 'ct-last', k: 'last', label: T.fLast, ph: T.fLastPh, ac: 'family-name' })}
          {txt({ id: 'ct-company', k: 'company', label: T.fCompany, ph: T.fCompanyPh, ac: 'organization' })}
          <div className="ct-f"><label className="ct-l" htmlFor="ct-country">{T.fCountry} <em aria-hidden="true">*</em></label>
            <div ref={cbox} className={`ct-cb ${cIso ? 'has-fl' : ''}`} id="ct-cbox">
              <Flag iso={cIso} />
              <input id="ct-country" className={`ct-i ${err('country')}`} type="text" role="combobox" aria-expanded={cOpen} aria-controls="ct-clist" aria-autocomplete="list" autoComplete="off" spellCheck={false} placeholder={T.fCountryPh} value={cText}
                onChange={(e) => { setCText(e.target.value); setCIso(''); setCOpen(true); setCSel(0); setErrs((x) => ({ ...x, country: '' })); }}
                onFocus={() => { if (!cOpen) { setCOpen(true); setPOpen(false); setCSel(Math.max(0, cIso ? C.findIndex((c) => c[0] === cIso) : 0)); } }} onClick={() => { if (!cOpen) { setCOpen(true); setPOpen(false); } }}
                onKeyDown={(e) => { if (!cOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { setCOpen(true); return; } comboKey(e, cList, cSel, setCSel, pickCountry, () => { setCOpen(false); if (cIso) setCText(name(cIso)); }); }} />
              <Chev />
              <div className={`ct-pop ${cOpen ? 'open' : ''}`}><ul id="ct-clist" className="ct-ls" role="listbox" aria-label={T.fCountry}>
                {cList.map((o, k) => (<li key={o[0]}><button type="button" className={`ct-o ${k === cSel ? 'sel' : ''}`} role="option" aria-selected={o[0] === cIso} onClick={() => pickCountry(o[0])} onMouseEnter={() => setCSel(k)}><Flag iso={o[0]} /><span className="nm">{o[1]}</span><span className="d">+{o[2]}</span></button></li>))}
              </ul>{cOpen && cList.length === 0 && <p className="ct-none">{T.noMatch}</p>}</div>
            </div>{errMsg('country')}</div>
          {txt({ id: 'ct-email', k: 'email', label: T.fEmail, ph: T.fEmailPh, ac: 'email', type: 'email' })}
          <div className="ct-f"><label className="ct-l" htmlFor="ct-phone">{T.fPhone}</label>
            <div ref={pbox} className="ct-ph" id="ct-pbox">
              <button type="button" className="ct-pc" aria-haspopup="listbox" aria-expanded={pOpen} aria-label={`${T.fDial}: ${pIso ? name(pIso) : ''}`} onClick={() => { const o = !pOpen; setPOpen(o); setCOpen(false); setPQ(''); setPSel(Math.max(0, C.findIndex((c) => c[0] === pIso))); if (o) setTimeout(() => document.getElementById('ct-psearch')?.focus(), 0); }}>
                <Flag iso={pIso} /><span>{pIso ? `+${dialOf(pIso)}` : '+'}</span><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
              <input id="ct-phone" className={`ct-i ${err('phone')}`} type="tel" inputMode="tel" autoComplete="tel-national" placeholder={T.fPhonePh} value={f.phone} onChange={(e) => set('phone', e.target.value.replace(/[^0-9 ()\-.]/g, ''))} />
              <div className={`ct-pop ${pOpen ? 'open' : ''}`}>
                <div className="ct-ps"><input id="ct-psearch" className="ct-i" type="search" role="combobox" aria-expanded={pOpen} aria-controls="ct-plist" autoComplete="off" spellCheck={false} placeholder={T.search} aria-label={T.search} value={pQ} onChange={(e) => { setPQ(e.target.value); setPSel(0); }}
                  onKeyDown={(e) => comboKey(e, pList, pSel, setPSel, pickDial, () => { setPOpen(false); setPQ(''); (document.querySelector('.ct-pc') as HTMLElement | null)?.focus(); })} /></div>
                <ul id="ct-plist" className="ct-ls" role="listbox" aria-label={T.fDial}>
                  {pList.map((o, k) => (<li key={o[0]}><button type="button" className={`ct-o ${k === pSel ? 'sel' : ''}`} role="option" aria-selected={o[0] === pIso} onClick={() => pickDial(o[0])} onMouseEnter={() => setPSel(k)}><Flag iso={o[0]} /><span className="nm">{o[1]}</span><span className="d">+{o[2]}</span></button></li>))}
                </ul>{pOpen && pList.length === 0 && <p className="ct-none">{T.noMatch}</p>}
              </div>
            </div>{errMsg('phone')}</div>
          <div className="ct-f full"><label className="ct-l" htmlFor="ct-reason">{T.fReason} <em aria-hidden="true">*</em></label>
            <select id="ct-reason" className={`ct-i ${err('reason')}`} value={f.reason} onChange={(e) => set('reason', e.target.value)}><option value="">{T.fReasonPh}</option>{reasons.map((r) => <option key={r} value={r}>{r}</option>)}</select>{errMsg('reason')}</div>
          <div className="ct-f full"><label className="ct-l" htmlFor="ct-msg">{T.fMsg}</label><textarea id="ct-msg" className="ct-i" placeholder={T.fMsgPh} value={f.msg} onChange={(e) => set('msg', e.target.value)} /></div>
          <div className="ct-f full">
            <label className="ct-chk"><input id="ct-priv" type="checkbox" checked={f.priv} onChange={(e) => set('priv', e.target.checked)} /><Tick /><span>{tl("Acepto la")} <Link href={`/${lang}/legales#lg-priv`} target="_blank">{tl("Política de privacidad")}</Link>. <em aria-hidden="true">*</em></span></label>{errMsg('priv')}
            <label className="ct-chk" style={{ marginTop: 12 }}><input id="ct-mkt" type="checkbox" checked={f.mkt} onChange={(e) => set('mkt', e.target.checked)} /><Tick /><span>{T.mkt}</span></label>
          </div>
        </div>
        <input type="text" name="website" value={hp} onChange={(e) => setHp(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
        <Turnstile onToken={onToken} resetKey={tsReset} />
        {sendErr && <p className="ct-e" role="alert">{sendErr}</p>}
        <div className="ct-send"><div className="ds-btn"><Button size={size} loading={sending} onClick={() => submit()}>{T.send}</Button></div></div>
      </form>
    </>
  );
}
