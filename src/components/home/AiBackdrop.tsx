// Fondo del slide de IA: red de nodos en turquesa Tekiio (SVG, animación sutil; respeta prefers-reduced-motion). Se reemplaza por imagen definitiva si Tekiio la entrega.
const N: [number, number][] = [[140, 90], [300, 40], [430, 150], [270, 230], [120, 270], [380, 330], [520, 60], [560, 240], [650, 140], [700, 310], [80, 170], [470, 260]];
const L: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [1, 6], [2, 7], [6, 8], [7, 8], [7, 9], [3, 5], [5, 11], [11, 7], [10, 0], [10, 4], [2, 11], [8, 9], [5, 9]];
export function AiBackdrop() {
  return (
    <svg className="ai-bg" viewBox="0 0 780 380" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <g stroke="#27b7c7" strokeOpacity=".35" strokeWidth="1.4" fill="none">{L.map(([a, b]) => <line key={`${a}-${b}`} x1={N[a]![0]} y1={N[a]![1]} x2={N[b]![0]} y2={N[b]![1]} />)}</g>
      <g fill="#27b7c7">{N.map(([x, y], i) => <circle key={i} className="ai-n" style={{ animationDelay: `${(i % 6) * 350}ms` }} cx={x} cy={y} r={i % 3 === 0 ? 9 : 6} />)}</g>
    </svg>
  );
}
