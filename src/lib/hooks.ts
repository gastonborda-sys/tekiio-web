'use client';
import { useEffect, useState } from 'react';
export function useMediaQuery(q: string, initial = false) {
  const [m, setM] = useState(initial);
  useEffect(() => { const mq = window.matchMedia(q); const f = () => setM(mq.matches); f(); mq.addEventListener('change', f); return () => mq.removeEventListener('change', f); }, [q]);
  return m;
}
/** ref: Main.dc.html btnSize (vw ≥ 1024 → lg, si no md) */
export const useBtnSize = () => (useMediaQuery('(min-width:1024px)') ? 'lg' : 'md') as 'lg' | 'md';
