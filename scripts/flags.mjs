// Banderas SVG (D-4): flag-icons (MIT, lipis/flag-icons) → public/flags/<ISO>.svg para los 242 países de src/data/countries.json
import fs from 'node:fs'; import { optimize } from 'svgo';
const C = JSON.parse(fs.readFileSync('src/data/countries.json', 'utf8')); fs.mkdirSync('public/flags', { recursive: true });
const missing = [];
for (const [iso] of C) { const f = `node_modules/flag-icons/flags/4x3/${iso.toLowerCase()}.svg`; if (!fs.existsSync(f)) { missing.push(iso); continue; } fs.writeFileSync(`public/flags/${iso}.svg`, optimize(fs.readFileSync(f, 'utf8'), { multipass: true }).data); }
console.log(`${C.length - missing.length}/${C.length} banderas · faltan: ${missing.join(',') || 'ninguna'}`);
