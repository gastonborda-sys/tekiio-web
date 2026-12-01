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

// Los títulos con animación «sweep» deben terminar visibles (sin reduced-motion, como en un navegador real)
for (const p of PATHS) {
  test(`títulos visibles tras scroll ${p}`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.addInitScript(() => localStorage.setItem('tk-cookies', JSON.stringify({ an: false, mk: false, t: 1 })));
    const page = await ctx.newPage(); await page.goto(BASE + p); await page.waitForTimeout(500);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, document.body.scrollHeight); });
    await page.waitForTimeout(1200);
    const hidden = await page.evaluate(() => Array.from(document.querySelectorAll<HTMLElement>('[data-rv]')).filter((e) => !e.classList.contains('rv-in')).map((e) => e.textContent?.slice(0, 30)));
    expect(hidden, 'elementos aún ocultos').toEqual([]);
  });
}
