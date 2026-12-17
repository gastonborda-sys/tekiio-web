// Presencia de marca Oracle NetSuite (pedido del PO, 2-dic-2026). Logos del design-system (`public/brand/*`), sin modificar.
/** Logo oficial Tekiio + Oracle NetSuite Solution Provider Partner a un solo color (negro sobre fondos claros). */
export function OracleMark({ className = '' }: { className?: string }) {
  return <p className={`ns-mark ${className}`}><img src="/brand/lockup-sp.svg" alt="Tekiio, Oracle NetSuite Solution Provider Partner" width={190} height={36} /></p>;
}
/** Franja de pie para bandas oscuras: solo el sello Latin America Partner of the Year 2025 (archivo oficial de Oracle NetSuite, en blanco sobre fondo oscuro). */
export function Partners() {
  return (
    <div className="ns-band" data-rv style={{ '--d': '240ms' } as React.CSSProperties}>
      <img className="poty" src="/brand/poty-latam-2025.svg" alt="Oracle NetSuite · Latin America Partner of the Year 2025" width={188} height={94} />
    </div>
  );
}
/** Logo Tekiio + Oracle NetSuite en blanco para bandas oscuras (abajo a la derecha, alineado al botón). */
export function WhiteMark() {
  return <img className="wmark" src="/brand/lockup-sp.svg" alt="Tekiio, Oracle NetSuite Solution Provider Partner" width={190} height={36} />;
}
