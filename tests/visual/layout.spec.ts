import { test, expect } from '@playwright/test';
// Sin scroll horizontal en 375/768/1280/1440 para todas las rutas (CHECKLIST Fase 1)
const BASE = process.env.BASE_URL ?? 'http://localhost:3000';
const PATHS = ['/es', '/es/soluciones', '/es/soluciones/erp', '/es/industrias', '/es/industrias/salud', '/es/casos-de-exito', '/es/casos-de-exito/payjoy', '/es/quienes-somos', '/es/contacto', '/es/legales'];
for (const p of PATHS) for (const w of [375, 768, 1280, 1440]) {
  test(`sin scroll horizontal ${p} @${w}`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    await ctx.addInitScript(() => localStorage.setItem('tk-cookies', JSON.stringify({ an: false, mk: false, t: 1 })));
    const page = await ctx.newPage(); await page.goto(BASE + p); await page.waitForTimeout(600);
    const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    expect(sw, 'scrollWidth').toBeLessThanOrEqual(iw);
  });
}
