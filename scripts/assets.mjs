// Pipeline de assets: reference/assets/<id>.<ext> → public/{img,video}/<nombre-semántico>.<ext>; SVG con SVGO, JPG/PNG → WebP.
// Genera src/data/assets.json: { "<id>": "/img/<nombre>.<ext>" }. Ejecutar: node scripts/assets.mjs
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp'; import { optimize } from 'svgo';
const J = (n) => JSON.parse(fs.readFileSync(`src/data/${n}.json`, 'utf8'));
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const id = (u) => (u || '').replace('/_blob/', '');
const N = {};
const set = (u, name) => { const i = id(u); if (i && !N[i]) N[i] = name; };
J('trust').forEach((t) => set(t[1], `logo-${slug(t[0])}`));
J('metrics').forEach((m) => set(m.img, `metric-${slug(m.label)}`));
J('inds').forEach((p) => { set(p.img, `industry-${slug(p.label)}`); set(p.icon, `industry-icon-${slug(p.label)}`); });
J('cases').forEach((c) => { set(c.img, `case-${c.id}-photo`); set(c.logo, `case-${c.id}-logo`); });
J('home_cases').forEach((c) => { set(c.img, `home-case-${slug(c.name)}-photo`); set(c.logo, `home-case-${slug(c.name)}-logo`); });
Object.entries(J('ic')).forEach(([k, v]) => set(v, `icon-${k}`));
J('videos').forEach((v, i) => set(v, `hero-video-${i + 1}`));
J('hero').forEach((h) => set(h.image, `hero-slide-${h.n}`));
const tpl = fs.readFileSync('reference/Main.dc.html', 'utf8');
set('d313408a8614f8942d5280f9328f5f75', 'hero-contacto-casos'); set('22296796299b3fd9c0bb9c939118c783', 'hero-industrias');
set('26f8cab515a0c539d9797bc76d637a67', 'bg-cierre'); set('354db8fe9e6d558989a960f552614d94', 'flags-sprite');
set('d99c7d9d23e55fa8817353636ce66c46', 'graph-hub-netsuite');
[...tpl.matchAll(/<image href="\/_blob\/([0-9a-f]{32})"/g)].forEach((m, i) => set(m[1], `graph-icon-${i}`));
const out = {}; const rep = [];
fs.mkdirSync('public/img', { recursive: true }); fs.mkdirSync('public/video', { recursive: true });
for (const f of fs.readdirSync('reference/assets')) {
  const [h, ext] = [f.split('.')[0], path.extname(f).slice(1)]; const name = N[h] || `asset-${h.slice(0, 8)}`;
  if (name === 'flags-sprite') continue; // descartado (banderas SVG, D-4)
  const inp = `reference/assets/${f}`; let dest;
  if (ext === 'mp4') { dest = `/video/${name}.mp4`; fs.copyFileSync(inp, 'public' + dest); }
  else if (ext === 'svg') { dest = `/img/${name}.svg`; fs.writeFileSync('public' + dest, optimize(fs.readFileSync(inp, 'utf8'), { multipass: true }).data); }
  else if (name === 'flags-sprite') { dest = `/img/${name}.png`; fs.copyFileSync(inp, 'public' + dest); }
  else { dest = `/img/${name}.webp`; await sharp(inp).webp({ quality: 82 }).toFile('public' + dest); }
  out[h] = dest; rep.push([fs.statSync(inp).size, fs.statSync('public' + dest).size]);
}
fs.writeFileSync('src/data/assets.json', JSON.stringify(out, null, 1));
const a = rep.reduce((s, r) => s + r[0], 0), b = rep.reduce((s, r) => s + r[1], 0);
console.log(`${Object.keys(out).length} assets · ${(a / 1024).toFixed(0)} KB → ${(b / 1024).toFixed(0)} KB · sin nombre semántico: ${Object.values(out).filter((v) => v.includes('asset-')).length}`);
