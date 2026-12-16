// Exporta el contenido traducible (jsonb {"es": ...}) de supabase/seed.sql a un único Markdown para traducir a EN y PT-BR.
// Uso: node scripts/i18n-export.mjs  →  docs/i18n/contenido-para-traducir.md  (+ docs/i18n/_claves.json con el mapa clave→texto ES)
import fs from 'node:fs';
const sql = fs.readFileSync('supabase/seed.sql', 'utf8');
const SKIP = new Set(['clients', 'client_evidence', 'search_synonyms', 'media_assets', 'icons']); // nombres propios / datos técnicos
const SKIPCOL = new Set(['search_keywords', 'keywords', 'partners']);
function splitTop(s) { const out = []; let d = 0, q = false, cur = ''; for (let i = 0; i < s.length; i++) { const c = s[i]; if (q) { cur += c; if (c === "'") { if (s[i + 1] === "'") { cur += "'"; i++; } else q = false; } continue; } if (c === "'") { q = true; cur += c; continue; } if (c === '(' || c === '[') d++; if (c === ')' || c === ']') d--; if (c === ',' && d === 0) { out.push(cur.trim()); cur = ''; continue; } cur += c; } if (cur.trim()) out.push(cur.trim()); return out; }
function tuples(body) { const rows = []; let d = 0, q = false, cur = ''; for (let i = 0; i < body.length; i++) { const c = body[i]; if (q) { cur += c; if (c === "'") { if (body[i + 1] === "'") { cur += "'"; i++; } else q = false; } continue; } if (c === "'") { q = true; cur += c; continue; } if (c === '(') { if (d === 0) { cur = ''; d++; continue; } d++; } else if (c === ')') { d--; if (d === 0) { rows.push(cur); cur = ''; continue; } } if (d > 0) cur += c; } return rows; }
const unq = (v) => v.replace(/^'/, '').replace(/'$/, '').replace(/''/g, "'");
const items = []; // {table,id,col,es}
const re = /insert into (\w+) \(([^)]*)\) values([\s\S]*?)(?:\non conflict[^;]*)?;\n/g; let m;
while ((m = re.exec(sql))) {
  const [, table, colsS, body] = m; if (SKIP.has(table)) continue; const cols = colsS.split(',').map((c) => c.trim());
  for (const t of tuples(body)) { const v = splitTop(t); const id = unq(v[0] ?? ''); v.forEach((x, i) => { const jm = /^'([\s\S]*)'::jsonb$/.exec(x); if (!jm || SKIPCOL.has(cols[i])) return; let j; try { j = JSON.parse(jm[1].replace(/''/g, "'")); } catch { return; } if (!j || typeof j !== 'object' || !('es' in j)) return; items.push({ table, id, col: cols[i], es: j.es }); }); }
}
const key = (x) => `${x.table}:${x.id}:${x.col}`;
const keys = new Set(); for (const x of items) { if (keys.has(key(x))) console.warn('clave repetida', key(x)); keys.add(key(x)); }
fs.mkdirSync('docs/i18n', { recursive: true });
const by = {}; for (const x of items) (by[x.table] ??= []).push(x);
let md = `# Tekiio Web — contenido para traducir (ES → EN y PT-BR)\n\n## Instrucciones para el traductor (ChatGPT)\n\n- Traducí cada entrada del español (ES) al **inglés (EN)** y al **portugués de Brasil (PT)**.\n- **No modifiques** las líneas \`### clave\` ni la línea \`ES:\`. Agregá debajo \`EN:\` y \`PT:\` con la traducción (una sola línea por idioma; si el original tiene varias líneas, mantené los saltos como \`\\n\`).\n- Tono: institucional, claro y directo; mismo registro que el original. No agregues ni quites información.\n- **No traduzcas** nombres de marca y producto: Tekiio, Oracle, NetSuite, Oracle NetSuite, SuiteApps, SuiteCloud, Xtract, Suite Hospitality, Plug & Play, ni nombres de empresas, países o ciudades (usá el nombre habitual en cada idioma para países y ciudades: Brasil/Brazil, España/Spain, etc.).\n- Conservá siglas y términos técnicos (ERP, API, WMS, CRM, EDI, SKU, ARCA, AFIP, SII, DIAN, SAT, SUNAT, CFDI, NF-e, etc.) y los símbolos como \`+\`, \`%\`.\n- Si una entrada es una lista separada con \` | \`, devolvé la lista en el mismo orden y con el mismo separador.\n- Devolvé el documento completo, con el mismo formato y orden.\n\nTotal de entradas: ${items.length}\n\n`;
const fmt = (v) => (Array.isArray(v) ? v.join(' | ') : String(v)).replace(/\r?\n/g, '\\n');
for (const [t, xs] of Object.entries(by)) { md += `\n---\n\n## ${t} (${xs.length})\n\n`; for (const x of xs) md += `### ${key(x)}\nES: ${fmt(x.es)}\nEN: \nPT: \n\n`; }
fs.writeFileSync('docs/i18n/contenido-para-traducir.md', md);
fs.writeFileSync('docs/i18n/_claves.json', JSON.stringify(Object.fromEntries(items.map((x) => [key(x), x.es])), null, 1));
console.log('entradas', items.length); for (const [t, xs] of Object.entries(by)) console.log(t.padEnd(24), xs.length);
