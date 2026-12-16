// ref: reference/ds/bundle.js:L129-L143 (Metrica, Regla 01) · Main.dc.html:L1167-L1192 · captura *-home
export type MetricaProps = { value: string | number; sign?: string; unit?: string; label?: string; context?: string; size?: number; align?: 'center' | 'left' };
export function Metrica({ value, sign = '', unit = '', label, context, size = 128, align = 'center', lblMore = 'Más de ', lblPct = ' por ciento' }: MetricaProps & { lblMore?: string; lblPct?: string }) {
  const C = size;
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: align === 'center' ? 'center' : 'flex-start' }}>
      <p role="img" aria-label={`${sign ? lblMore : ''}${value}${unit ? lblPct : ''}${label ? ', ' + label : ''}`}
        style={{ margin: 0, display: 'flex', alignItems: 'flex-start', fontFamily: 'var(--font-figure)', fontWeight: 700, color: 'var(--color-ink-figure)', lineHeight: 1, whiteSpace: 'nowrap' }}>
        {sign && <span aria-hidden="true" style={{ fontSize: 0.81 * C, lineHeight: 1, color: 'var(--color-cyan)', marginRight: 0.03 * C }}>{sign}</span>}
        <span aria-hidden="true" style={{ fontSize: C, lineHeight: 1 }}>{value}</span>
        {unit && <span aria-hidden="true" style={{ fontSize: 0.67 * C, lineHeight: 1, color: 'var(--color-cyan)', marginLeft: 0.02 * C }}>{unit}</span>}
      </p>
      {label && <p style={{ margin: `${0.14 * C}px 0 0`, font: 'var(--text-body)', fontWeight: 300, fontSize: 0.21 * C, lineHeight: 1.2, textTransform: 'uppercase', color: 'var(--color-teal)', textAlign: align }}>{label}</p>}
      <span aria-hidden="true" style={{ marginTop: 0.12 * C, width: 1.02 * C, height: 0.049 * C, borderRadius: 'var(--radius-pill)', background: 'var(--color-cyan)' }} />
      {context && <p style={{ margin: `${0.1 * C}px 0 0`, font: 'var(--text-body)', fontSize: 0.15 * C, color: 'var(--color-ink-muted)', textAlign: align }}>{context}</p>}
    </div>
  );
}
