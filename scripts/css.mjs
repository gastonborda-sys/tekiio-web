// Porta el CSS del prototipo (Main.dc.html L14–L1062) a src/styles/prototype.css conservando los nombres de clase (fidelidad con capturas).
// Quita el :root duplicado (los tokens viven en tokens.css) y mapea /_blob/<id> a /img/. Ejecutar: node scripts/css.mjs
import fs from 'node:fs';
const A = JSON.parse(fs.readFileSync('src/data/assets.json', 'utf8'));
let css = fs.readFileSync('reference/Main.dc.html', 'utf8').split('\n').slice(13, 1062).join('\n');
css = css.replace(/:root\{[^}]*\}/, '');
// Sprite PNG de banderas descartado (D-4: banderas SVG): se reemplaza por <Flag> con public/flags/<ISO>.svg
css = css.replace('url(/_blob/354db8fe9e6d558989a960f552614d94)', 'none');
css = css.replace(/url\(\/_blob\/([0-9a-f]{32})\)/g, (_, i) => `url(${A[i]})`);
fs.writeFileSync('src/styles/prototype.css', '/* GENERADO por scripts/css.mjs desde reference/Main.dc.html L14-L1062. No editar a mano: editar el prototipo o ajustar el script. */\n' + css);
console.log((css.length / 1024).toFixed(0) + ' KB');
