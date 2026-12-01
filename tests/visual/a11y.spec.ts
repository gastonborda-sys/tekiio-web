import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
// Accesibilidad WCAG 2.2 AA (axe): sin violaciones críticas/serias en cada ruta
const BASE = process.env.BASE_URL ?? 'http://localhost:3000';
const PATHS = ['/es', '/es/soluciones', '/es/soluciones/erp', '/es/industrias', '/es/industrias/salud', '/es/casos-de-exito', '/es/casos-de-exito/payjoy', '/es/quienes-somos', '/es/contacto', '/es/legales', '/es/no-existe'];
for (const p of PATHS) test(`a11y ${p}`, async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await ctx.addInitScript(() => localStorage.setItem('tk-cookies', JSON.stringify({ an: false, mk: false, t: 1 })));
  const page = await ctx.newPage(); await page.goto(BASE + p); await page.waitForTimeout(800);
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  const bad = r.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious').map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0]?.target.join(' ')}`);
  expect(bad).toEqual([]);
});
