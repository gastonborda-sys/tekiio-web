// Anclaje de comentarios a elementos del DOM (en vez de coordenadas absolutas): la marca acompaña al elemento aunque cambie el layout.
export type Anchor = { sel: string; ax: number; ay: number; aw?: number; ah?: number };
const inFbk = (el: Element) => !!el.closest('[data-fbk],.fbk');
const fixedish = (el: Element | null) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') return true; } return false; };
const stableId = (id: string) => !!id && !/^[:\d]|[:]|^radix|^react/i.test(id) && document.querySelectorAll(`#${CSS.escape(id)}`).length === 1;
/** Selector estable: #id único o ruta tag:nth-of-type desde el id más cercano / body. */
export function cssPath(el: Element): string {
  const parts: string[] = [];
  for (let e: Element | null = el; e && e !== document.documentElement; e = e.parentElement) {
    if (e === document.body) { parts.unshift('body'); break; }
    if (stableId(e.id)) { parts.unshift(`#${CSS.escape(e.id)}`); break; }
    const tag = e.tagName.toLowerCase(); const sib = e.parentElement ? Array.from(e.parentElement.children).filter((c) => c.tagName === e!.tagName) : [];
    parts.unshift(sib.length > 1 ? `${tag}:nth-of-type(${sib.indexOf(e) + 1})` : tag);
  }
  return parts.join(' > ');
}
/** Elige el elemento bajo el punto (coordenadas de documento) y calcula la posición relativa. */
export function anchorAt(pageX: number, pageY: number, pageW = 0, pageH = 0): Anchor {
  const cx = pageX + pageW / 2 - scrollX, cy = pageY + pageH / 2 - scrollY;
  const stack = document.elementsFromPoint(Math.min(Math.max(cx, 0), innerWidth - 1), Math.min(Math.max(cy, 0), innerHeight - 1));
  let el = stack.find((e) => !inFbk(e) && e !== document.documentElement && !fixedish(e)) ?? document.body;
  if (el === document.documentElement) el = document.body;
  const svg = el.closest('svg'); if (svg && svg !== el) el = svg;                         // no anclar a piezas internas de un SVG
  while (el !== document.body && el.parentElement && getComputedStyle(el).display.startsWith('inline')) el = el.parentElement; // ni a texto en línea
  const r = el.getBoundingClientRect(); const L = r.left + scrollX, T = r.top + scrollY; const w = r.width || 1, h = r.height || 1;
  const a: Anchor = { sel: cssPath(el), ax: (pageX - L) / w, ay: (pageY - T) / h };
  if (pageW || pageH) { a.aw = pageW / w; a.ah = pageH / h; }
  return a;
}
export type Placed = { left: number; top: number; width?: number; height?: number };
/** Resuelve la posición actual en el documento; null si el elemento no existe o está oculto (colapsable, slide inactivo…). */
export function place(t: { sel: string | null; ax: number | null; ay: number | null; aw: number | null; ah: number | null }): Placed | null {
  if (!t.sel || t.ax == null || t.ay == null) return null;
  let el: Element | null = null; try { el = document.querySelector(t.sel); } catch { return null; }
  if (!el) return null;
  const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return null;
  const cv = (el as Element & { checkVisibility?: (o?: object) => boolean }).checkVisibility; if (cv && !cv.call(el, { checkOpacity: true, checkVisibilityCSS: true })) return null;
  const L = r.left + scrollX, T = r.top + scrollY;
  const o: Placed = { left: Math.round(L + t.ax * r.width), top: Math.round(T + t.ay * r.height) };
  if (t.aw != null && t.ah != null) { o.width = Math.round(t.aw * r.width); o.height = Math.round(t.ah * r.height); }
  return o;
}

/** Índice (0-based) del slide del hero al que está anclado un comentario; null si no es del hero. */
export const heroSlideOf = (sel: string | null | undefined): number | null => { const m = sel?.match(/^#hero\b.*?article:nth-of-type\((\d+)\)/); return m ? Number(m[1]) - 1 : null; };
/** Pide al carrusel del hero mostrar un slide (y lo deja en pausa). */
export const showHeroSlide = (n: number) => window.dispatchEvent(new CustomEvent('tk-hero-goto', { detail: n }));
