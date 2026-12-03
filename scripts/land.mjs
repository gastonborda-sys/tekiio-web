// Genera src/data/gland.json (puntos de tierra, densidad uniforme sobre la esfera) desde Natural Earth 110m (world-atlas).
// Formato: { a: [lat*10, lon*10, ...] } enteros. Uso: node scripts/land.mjs
import fs from 'node:fs';
import { feature } from 'topojson-client';
import { geoContains } from 'd3-geo';
const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json', 'utf8'));
const land = feature(topo, topo.objects.land);
const STEP = 1.15, out = [];
for (let lat = -58; lat <= 84; lat += STEP) {
  const n = Math.max(1, Math.round(360 * Math.cos((lat * Math.PI) / 180) / STEP)), dl = 360 / n;
  for (let i = 0; i < n; i++) { const lon = -180 + i * dl + (Math.round((lat + 58) / STEP) % 2) * dl * 0.5; if (geoContains(land, [lon, lat])) out.push(Math.round(lat * 10), Math.round(lon * 10)); }
}
fs.writeFileSync('src/data/gland.json', JSON.stringify({ a: out }));
console.log('puntos', out.length / 2);
