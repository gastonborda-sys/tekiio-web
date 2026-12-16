'use client';
import { useT } from '@/lib/ui';
// Slide de IA: «IA» al centro de la plataforma. Anillo interno = módulos de Oracle NetSuite; anillo externo = integraciones y conectores.
// Flujos animados (SMIL + CSS), solo transform/opacity; con prefers-reduced-motion queda estático. Las etiquetas externas son categorías genéricas (sin marcas de terceros).
const CX = 360, CY = 330, R_IN = 168, R_OUT = 292;
const pt = (r: number, a: number): [number, number] => [Math.round((CX + r * Math.cos(a)) * 10) / 10, Math.round((CY + r * Math.sin(a)) * 10) / 10];
const rad = (deg: number) => ((deg - 90) * Math.PI) / 180;
const MODS: [string, string][] = [['Producción', 'desarrollo'], ['RR. HH.', 'clientes'], ['Planificación', 'oper'], ['Inventario', 'wms'], ['Reportes', 'calidad'], ['CRM', 'crm'], ['Ventas', 'ecom'], ['Finanzas', 'banca']];
const OUT = ['eCommerce', 'Punto de venta', 'Bancos y pagos', 'Fiscal', 'BI y analítica', 'Logística', 'Marketing', 'Proveedores', 'Apps externas', 'SuiteApps', 'APIs', 'Conectores'];
const inner = MODS.map((m, i) => ({ m, p: pt(R_IN, rad((360 / 8) * i)) }));
const outer = OUT.map((l, i) => ({ l, a: rad((360 / 12) * i + 15), p: pt(R_OUT, rad((360 / 12) * i + 15)) }));
const link = (o: { p: [number, number] }, j: number) => { const q = inner[j]!.p; const mx = (o.p[0] + q[0]) / 2 + (CY - (o.p[1] + q[1]) / 2) * 0.12, my = (o.p[1] + q[1]) / 2 - (CX - (o.p[0] + q[0]) / 2) * 0.12; return `M${o.p[0]} ${o.p[1]} Q${Math.round(mx)} ${Math.round(my)} ${q[0]} ${q[1]}`; };
export function AiBackdrop() {
  const tl = useT();
  const paths = outer.flatMap((o, i) => { const j = Math.round((i * 8) / 12) % 8; return [{ d: link(o, j), k: `o${i}a`, delay: i * 0.35 }, { d: link(o, (j + 1) % 8), k: `o${i}b`, delay: i * 0.35 + 1.6 }]; });
  return (
    <svg className="ai-bg ai-hub" viewBox="0 0 720 660" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="aiCore" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#39c6d6" /><stop offset="1" stopColor="#1c8d9b" /></radialGradient>
        <filter id="aiGlow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      <circle className="ai-halo" cx={CX} cy={CY} r={R_IN - 40} fill="#27b7c7" opacity=".16" filter="url(#aiGlow)" />
      <circle cx={CX} cy={CY} r={R_OUT} fill="none" stroke="#27b7c7" strokeOpacity=".28" strokeWidth="1.2" strokeDasharray="3 9" className="ai-spin" />
      <circle cx={CX} cy={CY} r={R_IN} fill="none" stroke="#27b7c7" strokeOpacity=".4" strokeWidth="1.4" />
      {/* conectores externos → módulos */}
      <g fill="none" stroke="#27b7c7" strokeOpacity=".32" strokeWidth="1.3">{paths.map((p) => <path key={p.k} id={p.k} d={p.d} />)}</g>
      {/* módulos → centro */}
      <g stroke="#27b7c7" strokeOpacity=".4" strokeWidth="1.3">{inner.map((n, i) => <line key={i} x1={CX} y1={CY} x2={n.p[0]} y2={n.p[1]} />)}</g>
      {/* flujos */}
      <g className="ai-flow" fill="#1c8d9b">
        {paths.map((p, i) => (<circle key={p.k} r="3.4"><animateMotion dur={`${4.2 + (i % 4) * 0.5}s`} begin={`${p.delay}s`} repeatCount="indefinite" keyPoints={i % 2 ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear"><mpath href={`#${p.k}`} /></animateMotion></circle>))}
        {inner.map((n, i) => (<circle key={`c${i}`} r="3.6" fill="#27b7c7"><animateMotion dur="3.2s" begin={`${i * 0.4}s`} repeatCount="indefinite" path={`M${CX} ${CY} L${n.p[0]} ${n.p[1]}`} /></circle>))}
      </g>
      {/* integraciones */}
      <g>{outer.map((o, i) => { const right = Math.cos(o.a) >= 0; const tx = o.p[0] + (Math.abs(Math.cos(o.a)) < 0.2 ? 0 : right ? 16 : -16); const anchor = Math.abs(Math.cos(o.a)) < 0.2 ? 'middle' : right ? 'start' : 'end'; const ty = o.p[1] + (Math.abs(Math.cos(o.a)) < 0.2 ? (Math.sin(o.a) > 0 ? 28 : -18) : 4);
        return (<g key={o.l} className="ai-in" style={{ animationDelay: `${900 + i * 90}ms` }}>
          <rect x={o.p[0] - 9} y={o.p[1] - 9} width="18" height="18" rx="5" fill="#fff" stroke="#27b7c7" strokeWidth="1.6" /><circle cx={o.p[0]} cy={o.p[1]} r="3" fill="#27b7c7" />
          <text className="ai-lb out" x={tx} y={ty} textAnchor={anchor}>{tl(o.l)}</text></g>); })}</g>
      {/* módulos NetSuite */}
      <g>{inner.map((n, i) => { const a = rad((360 / 8) * i); const lx = n.p[0] + Math.cos(a) * 52, ly = n.p[1] + Math.sin(a) * 52 + 4; const an = Math.abs(Math.cos(a)) < 0.2 ? 'middle' : Math.cos(a) > 0 ? 'start' : 'end';
        return (<g key={n.m[0]} className="ai-in" style={{ animationDelay: `${300 + i * 110}ms` }}>
          <circle cx={n.p[0]} cy={n.p[1]} r="34" fill="#fff" stroke="#27b7c7" strokeWidth="2.4" />
          <image href={`/img/icon-${n.m[1]}.svg`} x={n.p[0] - 17} y={n.p[1] - 17} width="34" height="34" />
          <text className="ai-lb mod" x={lx} y={ly} textAnchor={an}>{tl(n.m[0])}</text></g>); })}</g>
      {/* núcleo IA */}
      <g className="ai-core"><circle className="ai-ring" cx={CX} cy={CY} r="86" fill="none" stroke="#27b7c7" strokeWidth="1.5" /><circle cx={CX} cy={CY} r="74" fill="url(#aiCore)" />
        <text x={CX} y={CY + 16} textAnchor="middle" className="ai-ia">{tl("IA")}</text><text x={CX} y={CY + 44} textAnchor="middle" className="ai-sub">{tl("NetSuite + IA")}</text></g>
    </svg>
  );
}
