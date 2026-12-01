// Extrae del prototipo (reference/Main.dc.html) los datos que NO están en reference/data.
// Salida: src/data/*.json (los de reference/data se copian tal cual). Ejecutar: node scripts/extract.mjs
import fs from 'node:fs'; import vm from 'node:vm';
const src = fs.readFileSync('reference/Main.dc.html', 'utf8').split('\n');
const lines = src.join('\n');
const start = src.findIndex((l) => l.startsWith('const FOTOS')); // L1757
const end = src.findIndex((l) => l.startsWith('class Component extends DCLogic'));
const names = ['METRICS','COUNTRIES','TZC','LANGS','T','OFFICE','REASONS','IC','FV','SX','SOL_GROUPS','FISCAL','NS','SOL_ITEMS','STEPS','FIS_GEN','FIS','SOL_DETAIL','NAV','FOOT','OFFICES','GLOBE','GLAND','INDS','CASOS','INTEGR','IND_KW','SEC_ORDER','SYN','WHY','IND8','CASES','CASE_DET','SIZES','PNP','AB_DIF','NET','TRUST','VIDEOS','SHOW_SERVICES'];
const code = src.slice(start, end).join('\n') + `\n;({${names.join(',')}})`;
const ctx = vm.createContext({ console });
const D = vm.runInContext(code, ctx);
const out = (n, v) => fs.writeFileSync(`src/data/${n}.json`, JSON.stringify(v, null, 1));
const lower = (s) => s.toLowerCase();
const map = { metrics: D.METRICS, countries: D.COUNTRIES, tzc: D.TZC, langs: D.LANGS, contact_t: D.T, office: D.OFFICE, reasons: D.REASONS, ic: D.IC, flags_svg: D.FV, sx: D.SX, sol_groups: D.SOL_GROUPS, fiscal: D.FISCAL, ns: D.NS, sol_items: D.SOL_ITEMS, steps: D.STEPS, sol_detail: D.SOL_DETAIL, nav: D.NAV, foot: D.FOOT, offices: D.OFFICES, globe: D.GLOBE, gland: D.GLAND, inds: D.INDS, home_cases: D.CASOS, integr: D.INTEGR, ind_kw: D.IND_KW, sec_order: D.SEC_ORDER, syn: D.SYN, why: D.WHY, ind8: D.IND8, cases: D.CASES, case_det: D.CASE_DET, sizes: D.SIZES, pnp: D.PNP, ab_dif: D.AB_DIF, net: D.NET, trust: D.TRUST, videos: D.VIDEOS };
for (const [k, v] of Object.entries(map)) out(k, v);
// Legales: HTML de L1618-1619 → secciones/artículos
const legalLines = src.slice(1617, 1619).join('\n');
const secs = [...legalLines.matchAll(/<section id="(lg-[a-z]+)"[^>]*><h2[^>]*>(.*?)<\/h2><p class="lg-upd">(.*?)<\/p>(.*?)<\/section>/gs)];
const legal = secs.map((m) => ({ id: m[1], title: m[2], updated: m[3], articles: [...m[4].replace(/ onClick="\{\{[^}]*\}\}"/g, '').matchAll(/<div class="lg-art"><h3>(.*?)<\/h3>(.*?)<\/div>(?=<div class="lg-art">|$)/gs)].map((a) => ({ h: a[1], html: a[2] })) }));
out('legal', legal);
// Hero (L1110-1165): slides con copy en el template
const hero = [...lines.matchAll(/<article class="slide[^"]*"[^>]*aria-label="(\d) de 3">.*?--pos: ([^"]*)".*?<img src="\/_blob\/([0-9a-f]{32})".*?<p class="eyebrow"><span>(.*?)<\/span>.*?<span class="t1">(.*?)<\/span><span class="t2">(.*?)<\/span>.*?<p class="lead">(.*?)<\/p>.*?>([^<>]+)<\/x-import>/gs)]
  .map((m) => ({ n: +m[1], pos: m[2], image: m[3], eyebrow: m[4], t1: m[5], t2: m[6], lead: m[7], cta: m[8] }));
out('hero', hero);
console.log(Object.fromEntries(Object.entries({ ...map, legal, hero }).map(([k, v]) => [k, Array.isArray(v) ? v.length : Object.keys(v).length])));
// Grafo de integraciones del hero (L1146): SVG estático; /_blob se resuelve en render con assets.json
const g = lines.match(/<div class="graph"[^>]*>(<svg viewBox="0 0 1000 640".*?<\/svg>)<\/div>/s);
out('hero_graph', { svg: g[1] });
console.log('hero-graph.svg', g[1].length);
