// Bandera SVG rectangular 4:3 (flag-icons, MIT). Reemplaza el sprite PNG del prototipo (D-4). Clase `.fl`: ref Main.dc.html:L805
export const Flag = ({ iso, className = '' }: { iso: string; className?: string }) => (
  <span className={`fl ${className}`} aria-hidden="true" style={iso ? { backgroundImage: `url(/flags/${iso}.svg)` } : undefined} />
);
