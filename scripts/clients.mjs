// Genera src/data/clients.json (ABM de clientes C01–C120) desde docs/abm/*. Idempotente. Ejecutar: node scripts/clients.mjs
import fs from 'node:fs';
const md = fs.readFileSync('docs/abm/README_CLIENTES.md', 'utf8').split('\n');
const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
const links = (s) => [...s.matchAll(/\[[^\]]*\]\((https?:[^)]+)\)/g)].map((m) => m[1]);
const csv = (t) => { const rows = []; let r = [], f = '', q = false; for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { r.push(f); f = ''; } else if (c === '\n') { r.push(f); rows.push(r); r = []; f = ''; } else if (c !== '\r') f += c; } return rows.filter((x) => x.length > 1); };
const ind = Object.fromEntries(csv(fs.readFileSync('docs/abm/ABM_Clientes_Industria_Tamano.csv', 'utf8').replace(/^﻿/, '')).slice(1).map((r) => [r[0], { empresa: r[1], industria: r[2], tamano: r[3], estado: r[4], fuente: r[5], publicacion: r[7], obs: r[8] }]));
const trust = JSON.parse(fs.readFileSync('src/data/trust.json', 'utf8')); const dark = trust.map((t) => !!t[2]);
const CASE = { C04: 'flybondi', C07: 'payjoy', C10: 'betwarrior', C13: 'telcomnfe', C16: 'xtract', C18: 'fch', C45: 'tecnoaccion' };
const sec = (a, b) => md.slice(md.findIndex((l) => l.startsWith(a)), md.findIndex((l) => l.startsWith(b)));
const rowsOf = (lines) => lines.filter((l) => /^\| C\d+ /.test(l)).map(cells);
const out = {};
const isoList = (s) => (s.match(/\b[A-Z]{2}\b/g) ?? []).filter((x) => x !== 'EE' && x !== 'UU');
// --- inventario existente C01–C45
rowsOf(sec('## 3.', '## 4.')).forEach(([id, name, logo, pais, val, src], k) => {
  const global = /^GLOBAL$/.test(pais); const st = /^Verificado/.test(val) ? 'verificado' : /^Parcial/.test(val) ? 'parcial' : 'pendiente';
  out[id] = { id, name, logo: logo.replace(/`/g, ''), logoState: 'archivo', scope: global ? 'global' : 'por_pais', countries: global ? [] : isoList(pais.replace(/Sin país.*/, '')), countryStatus: st, use: id === 'C45' ? 'solo_caso' : 'carrusel_home', status: 'activo', blocked: id === 'C03', order: k, dark: dark[k] ?? false, ...(CASE[id] ? { caseCode: CASE[id] } : {}), evidence: { note: val, sources: links(src) } };
});
// --- altas C46–C120 (borrador)
rowsOf(sec('## 5.', '## 6.')).forEach(([id, name, logo, pais, val, src], k) => {
  const local = (logo.match(/\]\((logos\/[^)]+)\)/) ?? [])[1]; const cand = links(logo).filter((u) => !local || !u.includes(local)).pop() ?? links(logo)[0];
  const pend = /por validar|Sin verificar|Pendiente/.test(pais); const global = /^GLOBAL/.test(pais); const isos = global ? [] : isoList(pais);
  out[id] = { id, name, logo: local ? '/img/clients/' + local.split('/')[1] : null, logoState: local ? 'archivo' : cand ? 'enlace_pendiente' : 'sin_archivo', ...(cand && !local ? { logoCandidate: cand } : {}), ...(local && cand ? { logoSource: cand } : {}), scope: global ? 'global' : 'por_pais', countries: pend ? [] : isos, ...(pend && isos.length ? { countriesPending: isos } : {}), countryStatus: 'pendiente', use: 'carrusel_home', status: 'borrador', blocked: false, order: 100 + (+id.slice(1) - 46), dark: false, whiteLogo: /blanc/i.test(val + logo), evidence: { note: val, sources: links(src) } };
});
for (const id of Object.keys(out)) { const d = ind[id]; if (!d) throw new Error('sin industria ' + id); const conf = /requiere/.test(d.estado); Object.assign(out[id], { industry: d.industria, size: conf ? null : d.tamano, sizeStatus: d.estado, ...(d.obs && d.obs !== 'Sin observaciones.' ? { sizeNote: d.obs } : {}) }); out[id].evidence.sizeSource = d.fuente; }
const arr = Object.values(out).sort((a, b) => +a.id.slice(1) - +b.id.slice(1)); if (arr.length !== 120) throw new Error('esperaba 120, hay ' + arr.length);
fs.writeFileSync('src/data/clients.json', JSON.stringify(arr, null, 1) + '\n');
const c = (f) => arr.filter(f).length; console.log({ total: arr.length, activos: c((x) => x.status === 'activo'), borradores: c((x) => x.status === 'borrador'), conArchivo: c((x) => x.status === 'borrador' && x.logo), sinArchivo: c((x) => x.status === 'borrador' && !x.logo), globales: c((x) => x.scope === 'global'), blancos: c((x) => x.whiteLogo) });
