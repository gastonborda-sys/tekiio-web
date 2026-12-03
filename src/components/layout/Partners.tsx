// Presencia de marca Oracle NetSuite (pedido del PO, 2-dic-2026). Logos del design-system (`public/brand/*`), sin modificar.
/** Marca discreta «Oracle NetSuite · Solution Provider Partner» para fondos claros (heros). */
export function OracleMark({ className = '' }: { className?: string }) {
  return <p className={`ns-mark ${className}`}><img src="/brand/netsuite.svg" alt="Oracle NetSuite" width={92} height={33} /><span>Solution Provider Partner</span></p>;
}
/** Franja de pie para bandas oscuras: Partner of the Year 2025 + Oracle NetSuite. El logo POTY es un placeholder hasta que Tekiio entregue el archivo. */
export function Partners() {
  return (
    <div className="ns-band" data-rv style={{ '--d': '240ms' } as React.CSSProperties}>
      <img className="poty" src="/brand/poty-2025.svg" alt="Oracle NetSuite Partner of the Year 2025" width={150} height={49} />
      <span className="ns-sep" aria-hidden="true" />
      <p className="ns-mark inv"><img src="/brand/netsuite-negative.svg" alt="Oracle NetSuite" width={92} height={33} /><span>Solution Provider Partner</span></p>
    </div>
  );
}
