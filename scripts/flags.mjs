// Banderas Tekiio (estilo de la plantilla «Tekiio Rebranding – banderas»: colores suaves, sin saturación plana).
//  · public/flags/<ISO>.svg        rectangular 4:3 (flag-icons, MIT) con la paleta Tekiio  → selectores de país/teléfono
//  · public/flags/round/<ISO>.svg  circular (plantilla oficial de Tekiio para AR BR CL CO MX ES UY US; resto generado con la misma paleta)
//  · src/data/flags_svg.json       banderas circulares (ruta a public/flags/round) (hero, Servicios, globo, Quiénes somos)
// Las 8 circulares de la plantilla ya están en public/flags/round (no se regeneran). Escudo de Perú: dibujo propio estilizado.
import fs from 'node:fs'; import { optimize } from 'svgo';
const C = JSON.parse(fs.readFileSync('src/data/countries.json', 'utf8')); fs.mkdirSync('public/flags/round', { recursive: true });
const hex2 = (h) => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); };
function hls([r, g, b]) { const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; if (mx === mn) return [0, l, 0]; const d = mx - mn, s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); let h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h / 6, l, s]; }
const conv = (hx) => { const [h, l, s] = hls(hex2(hx)); const hd = h * 360;
  if (l > .88 && s < .5) return '#f1f2f3'; if (l < .14) return '#202020';
  if (s < .12) { const v = Math.round(l * 255).toString(16).padStart(2, '0'); return `#${v}${v}${v}`; }
  if (hd < 18 || hd >= 340) return l >= .44 ? '#e03a37' : l >= .3 ? '#d31419' : '#ac191c';
  if (hd < 45) return l > .45 ? '#eb6c0e' : '#bd3919'; if (hd < 70) return '#fabf2c';
  if (hd < 170) return l > .28 ? '#009644' : '#1d602b';
  if (hd < 260) return l > .62 ? '#6fb0e1' : l > .45 ? '#2c72b6' : l > .2 ? '#1e4390' : '#203d84';
  return '#6a3b8c'; };
const recolor = (s) => s.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g, conv);
const COAT = '<g id="pe-coat"><path d="M186 360C170 330 164 270 180 214" fill="none" stroke="#1d602b" stroke-width="13" stroke-linecap="round" stroke-dasharray="9 6"/><path d="M326 360C342 330 348 270 332 214" fill="none" stroke="#1d602b" stroke-width="13" stroke-linecap="round" stroke-dasharray="9 6"/><ellipse cx="256" cy="166" rx="30" ry="9" fill="#1d602b"/><path d="M192 182h128v96c0 36-30 62-64 78-34-16-64-42-64-78z" fill="#fabf2c"/><path d="M198 188h58v76h-58z" fill="#6fb0e1"/><path d="M256 188h58v76h-58z" fill="#f1f2f3"/><path d="M198 264h116v14c0 28-22 48-58 64-36-16-58-36-58-64z" fill="#e03a37"/><ellipse cx="224" cy="226" rx="13" ry="8" fill="#f1f2f3"/><path d="M234 222l6-20 7 3-6 17z" fill="#f1f2f3"/><circle cx="244" cy="201" r="5" fill="#f1f2f3"/><path d="M210 232v14M216 233v14M230 234v14M236 233v14" stroke="#f1f2f3" stroke-width="3" stroke-linecap="round"/><rect x="283" y="214" width="7" height="34" fill="#843612"/><circle cx="286" cy="208" r="16" fill="#1d602b"/><path d="M214 288q40-14 78 6-20 4-38 14-30 6-40-20z" fill="#fabf2c"/><circle cx="262" cy="306" r="4" fill="#fabf2c"/><circle cx="272" cy="316" r="4" fill="#fabf2c"/><circle cx="254" cy="318" r="4" fill="#fabf2c"/></g>';
const opt = (s, p = 2) => optimize(s, { floatPrecision: p, plugins: ['preset-default'] }).data;
const miss = []; const TPL = new Set(['AR', 'BR', 'CL', 'CO', 'MX', 'ES', 'UY', 'US']);
for (const [iso] of C) {
  const f4 = `node_modules/flag-icons/flags/4x3/${iso.toLowerCase()}.svg`; if (!fs.existsSync(f4)) { miss.push(iso); continue; }
  let s = recolor(fs.readFileSync(f4, 'utf8')); if (iso === 'PE') s = s.replace('</svg>', `<g transform="translate(76.8 -9.8) scale(.95)">${COAT}</g></svg>`);
  fs.writeFileSync(`public/flags/${iso}.svg`, opt(s, 1));
}
const ROUND = ['PE', 'EC', 'GT', 'PA', 'PY'];
for (const iso of ROUND) { // circulares generadas (las de la plantilla no se tocan)
  let s = recolor(fs.readFileSync(`node_modules/flag-icons/flags/1x1/${iso.toLowerCase()}.svg`, 'utf8')); if (iso === 'PE') s = s.replace('</svg>', `${COAT}</svg>`);
  s = s.replace(/<svg([^>]*)>/, '<svg$1><clipPath id="rc"><circle cx="256" cy="256" r="256"/></clipPath><g clip-path="url(#rc)">').replace('</svg>', '</g></svg>');
  fs.writeFileSync(`public/flags/round/${iso}.svg`, opt(s, 1));
}
const KEYS = ['AR', 'BR', 'CL', 'CO', 'MX', 'UY', 'ES', 'US', 'EC', 'GT', 'PA', 'PY', 'PE']; const J = Object.fromEntries(KEYS.map((k) => [k, `/flags/round/${k}.svg`]));
fs.writeFileSync('src/data/flags_svg.json', JSON.stringify(J));
console.log(`${C.length - miss.length}/${C.length} rectangulares · circulares: ${KEYS.length} · faltan: ${miss.join(',') || 'ninguna'}`);
