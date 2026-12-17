// Genera docs/sql-i18n-NN.sql: agrega las claves "en" y "pt" a las columnas jsonb de contenido (sin tocar "es"). Idempotente.
import fs from 'node:fs';
const T = JSON.parse(fs.readFileSync('docs/i18n/traducciones.json', 'utf8')), C = JSON.parse(fs.readFileSync('docs/i18n/_claves.json', 'utf8'));
const q = (s) => "'" + String(s).replace(/'/g, "''") + "'";
const groups = new Map(); // table|col -> [[id, json]]
for (const [k, v] of Object.entries(T)) {
  const [table, id, col] = [k.split(':')[0], k.split(':')[1], k.split(':').slice(2).join(':')];
  const es = C[k]; const isArr = Array.isArray(es);
  const en = isArr ? v.en.split(',').map((x) => x.trim()) : v.en, pt = isArr ? v.pt.split(',').map((x) => x.trim()) : v.pt;
  const g = `${table}|${col}`; if (!groups.has(g)) groups.set(g, []); groups.get(g).push([id, JSON.stringify({ en, pt })]);
}
const stmts = [];
for (const [g, rows] of groups) {
  const [table, col] = g.split('|'); const pk = ({ countries: 'iso', solution_details: 'solution_id', cookie_categories: 'key' })[table] ?? 'id';
  for (let i = 0; i < rows.length; i += 60) {
    const part = rows.slice(i, i + 60);
    stmts.push(`update ${table} t set ${col} = t.${col} || v.j from (values\n${part.map(([id, j]) => `  (${q(id)}, ${q(j)}::jsonb)`).join(',\n')}\n) as v(id, j) where t.${pk}::text = v.id;`);
  }
}
let n = 1, cur = '', files = [];
for (const s of stmts) { if (cur.length + s.length > 90000) { files.push(cur); cur = ''; } cur += s + '\n\n'; }
files.push(cur);
files.forEach((c, i) => fs.writeFileSync(`docs/sql-i18n-${String(i + 1).padStart(2, '0')}.sql`, `-- Traducciones EN/PT-BR (parte ${i + 1} de ${files.length}). Idempotente: se puede correr más de una vez.\nbegin;\n${c}commit;\n`));
console.log(stmts.length, 'sentencias en', files.length, 'archivos');
