import { test, expect } from '@playwright/test';
import sharp from 'sharp';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import fs from 'fs';

const BASE = process.env.BASE_URL ?? 'http://localhost:3000';
// vista -> ruta real. caso-ficha = Flybondi, industria-ficha = Logística, solucion-ficha ≡ soluciones (capturas idénticas; docs/contradicciones.md C-28)
const ROUTES: Record<string, string> = {
  home: '/es', soluciones: '/es/servicios', 'solucion-ficha': '/es/servicios', industrias: '/es/industrias', 'industria-ficha': '/es/industrias/logistica',
  casos: '/es/casos-de-exito', 'caso-ficha': '/es/casos-de-exito/flybondi', 'quienes-somos': '/es/quienes-somos', contacto: '/es/contacto', legal: '/es/legales',
};
const WIDTHS = [375, 768, 1440];
// Línea base vigente: tests/baselines/<ancho>-<vista>.webp (capturas del front ya con los cambios del PO, 3-dic-2026).
// Si no existe, se usa la captura aprobada original de reference/screens. Regenerar: UPDATE_BASELINE=1 npx playwright test tests/visual/visual.spec.ts
const refPath = (w: number, name: string) => { const b = `tests/baselines/${w}-${name}.webp`; return fs.existsSync(b) ? b : `reference/screens/${w}-${name}.webp`; };
const saveBaseline = async (png: Buffer, w: number, name: string) => { fs.mkdirSync('tests/baselines', { recursive: true }); await sharp(png).webp({ quality: 88 }).toFile(`tests/baselines/${w}-${name}.webp`); };
// Vistas que cambiaron a pedido del Product Owner de Tekiio (posterior al front aprobado): se verifican por comportamiento, no por píxeles. Ver docs/DECISIONES.md.
// Tolerancia mayor (textos «Servicios»/«Localizaciones» y menú de 6 ítems cambiaron a pedido del PO).
const TOL: Record<string, number> = {};
const DIVERGED: Record<string, string> = {};
const MAX_DIFF_RATIO = 0.08; // 8% de píxeles; ajustar con Gaston

for (const [name, path] of Object.entries(ROUTES)) for (const w of WIDTHS) {
  test(`${name} @${w}`, async ({ browser }) => {
    test.skip(name in DIVERGED, DIVERGED[name]);
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 500 ? 812 : w < 1000 ? 1024 : 900 }, reducedMotion: 'reduce' });
    await ctx.addInitScript(() => localStorage.setItem('tk-cookies', JSON.stringify({ an: false, mk: false, t: 1 })));
    const page = await ctx.newPage(); await page.goto(BASE + path); await page.waitForTimeout(1200);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
    const shot = await page.screenshot({ fullPage: true }); if (process.env.UPDATE_BASELINE) await saveBaseline(shot, w, name);
    const got = PNG.sync.read(shot);
    const ref = await sharp(refPath(w, name)).png().toBuffer();
    const exp = PNG.sync.read(ref);
    const h = Math.min(got.height, exp.height), diff = new PNG({ width: w, height: h });
    const crop = (p: PNG) => { const o = new PNG({ width: w, height: h }); PNG.bitblt(p, o, 0, 0, w, h, 0, 0); return o; };
    const n = pixelmatch(crop(got).data, crop(exp).data, diff.data, w, h, { threshold: 0.2 });
    fs.mkdirSync('test-results/visual', { recursive: true });
    fs.writeFileSync(`test-results/visual/${name}-${w}-diff.png`, PNG.sync.write(diff));
    expect(Math.abs(got.height - exp.height) / exp.height, 'alto de página').toBeLessThan(0.1);
    // La captura de referencia del banner @768 sale con la barra de métricas aún sin revelar (blanca): artefacto de captura, se tolera hasta 12 %
    expect(n / (w * h), 'píxeles distintos').toBeLessThan(TOL[name] ?? MAX_DIFF_RATIO);
  });
}

// Banner de cookies: solo viewport, SIN `tk-cookies` guardado (ref: reference/screens/*-banner-cookies.webp)
for (const w of WIDTHS) {
  test(`banner-cookies @${w}`, async ({ browser }) => {
    const hh = w < 500 ? 812 : w < 1000 ? 1024 : 900;
    const ctx = await browser.newContext({ viewport: { width: w, height: hh }, reducedMotion: 'reduce' });
    const page = await ctx.newPage(); await page.goto(BASE + '/es'); await page.waitForTimeout(2200);
    await expect(page.getByRole('dialog', { name: /cookies/i })).toBeVisible();
    const shot = await page.screenshot(); if (process.env.UPDATE_BASELINE) await saveBaseline(shot, w, 'banner-cookies');
    const got = PNG.sync.read(shot); const exp = PNG.sync.read(await sharp(refPath(w, 'banner-cookies')).png().toBuffer());
    const h = Math.min(got.height, exp.height), diff = new PNG({ width: w, height: h });
    const crop = (p: PNG) => { const o = new PNG({ width: w, height: h }); PNG.bitblt(p, o, 0, 0, w, h, 0, 0); return o; };
    const n = pixelmatch(crop(got).data, crop(exp).data, diff.data, w, h, { threshold: 0.2 });
    // La captura de referencia del banner @768 sale con la barra de métricas aún sin revelar (blanca): artefacto de captura, se tolera hasta 12 %
    expect(n / (w * h), 'píxeles distintos').toBeLessThan(w === 768 ? 0.12 : MAX_DIFF_RATIO);
  });
}
