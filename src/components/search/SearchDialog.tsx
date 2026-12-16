'use client';
import { useT } from '@/lib/ui';
// ref: Main.dc.html:L1721-L1752 (diálogo) · searchView L2473, goResult L2488 · teclado ↑ ↓ Enter Esc
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SEC_ORDER, hlParts, searchRun, type Entry } from '@/lib/search';
export function SearchDialog({ lang, index, syn, open, onClose }: { lang: string; index: Entry[]; syn: Record<string, string>; open: boolean; onClose: () => void }) {
  const tl = useT();
  const router = useRouter(); const [q, setQ] = useState(''); const [sec, setSec] = useState('Todo'); const [sel, setSel] = useState(0); const input = useRef<HTMLInputElement>(null);
  useEffect(() => { if (open) { setQ(''); setSec('Todo'); setSel(0); setTimeout(() => input.current?.focus(), 60); } }, [open]);
  const view = useMemo(() => {
    const qq = q.trim(); const base = qq ? searchRun(index, syn, qq) : index; const counts: Record<string, number> = {}; base.forEach((e) => { counts[e.sec] = (counts[e.sec] || 0) + 1; });
    let list = base; if (!qq) list = ['Industrias', 'Servicios', 'Casos de Éxito', 'Tekiio', 'Oficinas'].map((s) => index.find((e) => e.sec === s)).filter(Boolean) as Entry[];
    const shown = sec === 'Todo' ? list : base.filter((e) => e.sec === sec); return { qq, list: shown.slice(0, 40), counts, total: base.length };
  }, [q, sec, index, syn]);
  const go = (e: Entry) => { onClose(); router.push(`/${lang}${e.path}`); if (e.anchor) setTimeout(() => document.getElementById(e.anchor!)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 400); };
  const close = () => { onClose(); (document.querySelector('#srch-host button') as HTMLElement | null)?.focus(); };
  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); } else if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(view.list.length - 1, s + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); } else if (e.key === 'Enter' && view.list[sel]) { e.preventDefault(); go(view.list[sel]!); }
  };
  const head = view.qq ? `${view.list.length} ${view.list.length === 1 ? 'resultado' : 'resultados'} para “${view.qq}”` : 'Sugeridos';
  return (
    <div id="srch" className={`srch ${open ? 'open' : ''}`} role="dialog" aria-modal="true" aria-label={tl("Buscar en el sitio")} onClick={close} onKeyDown={key}>
      <div className="srch-panel" onClick={(e) => e.stopPropagation()}>
        <div className="srch-bar">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M15.5 15.5 21 21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          <input id="srch-input" ref={input} className="srch-in" type="search" placeholder={tl("Buscá industrias, soluciones, casos, oficinas…")} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} autoComplete="off" spellCheck={false} aria-label={tl("Buscar en el sitio")} aria-controls="srch-list" />
          <button className="srch-x" type="button" aria-label={tl("Cerrar buscador")} onClick={close}><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button>
        </div>
        <div className="srch-chips" role="group" aria-label={tl("Filtrar por sección")}>
          {['Todo', ...SEC_ORDER].map((c) => (<button key={c} type="button" className={`chip ${sec === c ? 'on' : ''}`} aria-pressed={sec === c} onClick={() => { setSec(c); setSel(0); }}>{tl(c)} <b>{c === 'Todo' ? view.total : view.counts[c] || 0}</b></button>))}
        </div>
        <div className="srch-body">
          <p className="srch-h" aria-live="polite">{head}</p>
          <ul id="srch-list" className="srch-list">
            {view.list.map((e, k) => (<li key={`${e.sec}-${e.title}-${k}`}><button type="button" className={`srch-r ${k === sel ? 'sel' : ''}`} onClick={() => go(e)} onMouseEnter={() => setSel(k)}>
              <span className="srch-sec">{tl(e.sec)}</span>
              <span className="srch-t">{hlParts(e.title, view.qq).map((x, i) => <span key={i} className={x.c}>{x.t}</span>)}</span>
              <span className="srch-d">{hlParts(e.text, view.qq).map((x, i) => <span key={i} className={x.c}>{x.t}</span>)}</span>
            </button></li>))}
          </ul>
          {view.qq && view.list.length === 0 && <p className="srch-empty">{tl("No encontramos resultados para “")}{view.qq}{tl("”. Probá con otra palabra, por ejemplo: logística, fiscal, banca, oficinas.")}</p>}
        </div>
        <p className="srch-hint">{tl("↑ ↓ para navegar · Enter para ir · Esc para cerrar")}</p>
      </div>
    </div>
  );
}
