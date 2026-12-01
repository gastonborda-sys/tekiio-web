'use client';
// ref: Main.dc.html:L1358-L1446 (S1–S8) · lógica solPick/solPickTab/solScroll L2929-L2950 · captura *-soluciones (= solucion-ficha, ficha inline de Argentina)
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ds/Button';
import { useBtnSize } from '@/lib/hooks';
import { img } from '@/lib/content';
import { iconOf } from '@/lib/cases';
import { SOL_ITEMS, type SolItem } from '@/lib/solutions';
import groups from '@/data/sol_groups.json';
import detail from '@/data/sol_detail.json';
import steps from '@/data/steps.json';
import pnp from '@/data/pnp.json';
import flags from '@/data/flags_svg.json';
type Det = { kicker: string; title: string; desc: string; demo?: boolean; valueTitle?: string; valueText?: string; cardsTitle?: string; cards?: { ic: string; t: string; d?: string; chips?: string[] }[]; flow?: { title: string; nodes: string[]; note?: string } | null; blocks?: { title: string; items: string[] }[] };
const DET = detail as unknown as Record<string, Det>; const FL = flags as Record<string, string>;
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
const iconSrc = (it: SolItem) => (it.iso && FL[it.iso] ? FL[it.iso]! : img(it.icon));
const reduce = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
export function SolutionsView({ lang, initialId }: { lang: string; initialId: string }) {
  const router = useRouter(); const size = useBtnSize();
  const first = SOL_ITEMS.find((s) => s.id === initialId) ?? SOL_ITEMS[0]!;
  const [tab, setTab] = useState(first.g); const [sel, setSel] = useState(first.id); const booted = useRef(false);
  // `?g=esp` (CTA del hero) se lee en el cliente: useSearchParams obligaba a renderizar toda la vista solo en el navegador (sin HTML prerenderizado)
  useEffect(() => { if (booted.current) return; booted.current = true; if (new URLSearchParams(location.search).get('g') === 'esp' && initialId === 'fiscal-ar') { setTab(1); setSel(SOL_ITEMS.find((s) => s.g === 1)!.id); } }, [initialId]);
  const items = SOL_ITEMS.filter((s) => s.g === tab); const it = SOL_ITEMS.find((s) => s.id === sel) ?? items[0]!; const det = DET[it.id]; const grp = groups[tab]!; const grpOf = groups[it.g]!;
  const contact = () => router.push(`/${lang}/contacto`);
  const scrollTo = (id: string, always = true) => setTimeout(() => { const el = document.getElementById(id); if (el && (always || window.innerWidth < 1024)) el.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' }); }, 80);
  const pick = (id: string) => { setSel(id); scrollTo(DET[id] ? 'sol-fic' : 'sol-pv'); };
  const pickTab = (t: number) => { setTab(t); setSel(SOL_ITEMS.find((s) => s.g === t)!.id); };
  const ico = (s: SolItem, px: number) => (<span className="sl-ico"><img src={iconSrc(s)} alt="" aria-hidden="true" width={px} height={px} /></span>);
  return (
    <section id="sol" className="sol pg" aria-labelledby="sol-t">
      <div className="ct-hero">
        <svg className="sl-deco" viewBox="0 0 640 400" aria-hidden="true" focusable="false"><g fill="none" stroke="#27b7c7" strokeWidth="1.4"><circle cx="420" cy="200" r="190" strokeOpacity=".35" /><circle cx="420" cy="200" r="140" strokeOpacity=".5" /><circle cx="420" cy="200" r="90" strokeOpacity=".7" /></g><g fill="#27b7c7"><circle cx="262" cy="118" r="7" /><circle cx="560" cy="130" r="6" /><circle cx="470" cy="328" r="8" /><circle cx="330" cy="268" r="5" /></g></svg>
        <div className="ct-in">
          <p className="ct-eb" data-rv style={d(0)}><i aria-hidden="true" /><span>Soluciones Tekiio</span></p>
          <h1 id="sol-t" data-rv="sweep" style={d(80)}><span>Una base para gestionar.</span><span className="c2">Soluciones para tu operación.</span></h1>
          <p className="ct-sub" data-rv style={d(200)}>Combinamos Oracle NetSuite, localizaciones fiscales y soluciones especializadas para conectar los procesos de tu empresa y adaptarlos a los mercados donde trabajás.</p>
          <div className="sl-cta-row" data-rv style={d(280)}>
            <div className="ds-btn"><Button size={size} onClick={() => document.getElementById('sol-cat')?.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' })}>Encontrá tu solución</Button></div>
            <div className="ds-btn"><Button variant="secondary" size={size} onClick={contact}>Hablar con un experto</Button></div>
          </div>
        </div>
      </div>
      <div id="sol-cat" className="sl-cat">
        <ul className="sl-tabs" role="tablist" aria-label="Grupos de soluciones">
          {groups.map((g, k) => (<li key={g.id} role="presentation"><button className="sl-tab" type="button" role="tab" aria-selected={tab === k} onClick={() => pickTab(k)}>{g.label} <b>{SOL_ITEMS.filter((x) => x.g === k).length}</b></button></li>))}
        </ul>
        <div className="sl-head"><h2>{grp.title}</h2><p>{grp.text}</p></div>
        <div className="sl-body">
          <ul className="sl-grid" aria-label={grp.label}>
            {items.map((p, k) => (<li key={p.id}><button className={`sl-card ${p.id === sel ? 'on' : ''}`} type="button" aria-pressed={p.id === sel} style={d(k * 40)} onClick={() => pick(p.id)}>{ico(p, 72)}<span>{p.name}</span>{!p.ready && <span className="soon">Próximamente</span>}</button></li>))}
          </ul>
          <aside id="sol-pv" className="sl-pv" aria-live="polite">
            {ico(it, 96)}
            <p className="g">{grpOf.short}</p><h3>{it.name}</h3><p>{it.brief}</p>
            {!(it.ready && det) && <span className="st">Ficha en preparación</span>}
            <div className="sl-btns">
              {it.ready && det && <div className="ds-btn"><Button size={size} onClick={() => scrollTo('sol-fic')}>Ver ficha</Button></div>}
              <div className="ds-btn"><Button variant="secondary" size={size} onClick={contact}>Hablar con un experto</Button></div>
            </div>
          </aside>
        </div>
        {it.ready && det && (
          <div id="sol-fic" className="sl-fic">
            <div className="sl-fic-h">
              <div className="sl-fic-t">
                <p className="ct-eb"><i aria-hidden="true" /><span>{det.kicker}</span></p><h2>{det.title}</h2><p className="d">{det.desc}</p>
                <div className="sl-cta-row"><div className="ds-btn"><Button size={size} onClick={contact}>Hablar con un experto</Button></div>{det.demo && <div className="ds-btn"><Button variant="secondary" size={size} onClick={contact}>Solicitar una demo</Button></div>}</div>
              </div>
              <span className="sd-badge" aria-hidden="true"><span className="sl-ico" style={{ width: 'auto', height: 'auto', background: 'none' }}><img src={iconSrc(it)} alt="" width={104} height={104} /></span></span>
            </div>
            <div className="sl-fic-b">
              <div className="sd-val">{det.valueTitle && <><h3>{det.valueTitle}</h3><p>{det.valueText}</p></>}</div>
              <div className="sd-cols">
                {det.blocks?.map((b) => (<div key={b.title} className="sd-col"><h3>{b.title}</h3><ul>{b.items.map((t, i) => { const m = /^([^:]{3,48}):\s+(.*)$/.exec(t); return (<li key={i}><span>{m ? <b>{m[1]}</b> : null}{m ? m[2] : t}</span></li>); })}</ul></div>))}
              </div>
            </div>
            {!!det.cards?.length && (<div className="sl-fic-c"><h3>{det.cardsTitle || 'Qué incluye'}</h3><ul className="fc-g">
              {det.cards.map((c, k) => (<li key={c.t} className="fc" style={d(k * 70)}><span className="ic"><img src={iconOf(c.ic)} alt="" aria-hidden="true" /></span><b>{c.t}</b>{c.d && <span className="d">{c.d}</span>}{!!c.chips?.length && <span className="chs">{c.chips.map((h) => <span key={h} className="ch">{h}</span>)}</span>}</li>))}
            </ul></div>)}
            {det.flow && (<div className="sl-fic-c"><h3>{det.flow.title}</h3><ol className="fl-r">{det.flow.nodes.map((n, k) => (<li key={n}><span className="nn">{k + 1}</span>{n}</li>))}</ol>{det.flow.note && <p className="sd-note">{det.flow.note}</p>}</div>)}
            <div className="sl-fic-c"><h3>Cómo trabajamos</h3><ol className="stp">{(steps as [string, string, string][]).map((x, k) => (<li key={x[1]} style={d(k * 80)}><span className="n">{`0${k + 1}`}</span><span className="ic"><img src={iconOf(x[0])} alt="" aria-hidden="true" /></span><b>{x[1]}</b><span className="d">{x[2]}</span></li>))}</ol></div>
          </div>
        )}
      </div>
      <section className="pnp" aria-labelledby="pnp-t"><div className="pnp-in">
        <div className="pnp-h">
          <h2 id="pnp-t" data-rv style={d(0)}>Plug and <span>Play</span></h2>
          <div className="pnp-tx"><p className="lead" data-rv style={d(80)}>Integrá aplicaciones externas, módulos y funcionalidades preconfiguradas a Oracle NetSuite sin necesidad de desarrollar código complejo desde cero.</p>
            <p data-rv style={d(140)}>Los conectores preconstruidos vinculan el ERP con plataformas de comercio electrónico, sistemas de punto de venta y otras herramientas de negocio. Las SuiteApps amplían las capacidades de NetSuite con funcionalidades específicas, como las localizaciones fiscales de Tekiio. Ambas se configuran y validan según los procesos de tu empresa.</p></div>
        </div>
        <h3 data-rv style={d(0)}>Beneficios</h3>
        <ul className="pnp-g">{(pnp as [string, string, string][]).map((b, k) => (<li key={b[1]} className="pnp-c" data-rv style={d(k * 80)}><span className="ic"><img src={iconOf(b[0])} alt="" aria-hidden="true" /></span><b>{b[1]}</b><span className="d">{b[2]}</span></li>))}</ul>
        <div className="ds-btn" data-rv style={d(200)}><Button size={size} onClick={() => { setTab(1); setSel('ns-conect'); window.scrollTo(0, 0); }}>Explorá nuestras integraciones y SuiteApps</Button></div>
      </div></section>
      <div className="sl-fin"><div className="sl-fin-in">
        <h2 data-rv style={d(0)}><span>Contanos</span> qué necesitás resolver.</h2>
        <div className="ds-btn" data-rv style={d(120)}><Button variant="accent" size={size} onClick={contact}>Hablar con un experto</Button></div>
      </div></div>
    </section>
  );
}
