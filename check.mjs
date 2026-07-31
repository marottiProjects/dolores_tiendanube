import { chromium } from 'playwright-core';

const EXE = '/root/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome';
const BASE = 'http://127.0.0.1:4321/index.html';

const ROUTES = [
  ['home', '#/'],
  ['categoria', '#/categoria/difusores'],
  ['familia', '#/categoria/citricos'],
  ['producto', '#/producto'],
  ['puntos', '#/puntos-de-venta'],
  ['conocenos', '#/conocenos'],
  ['carrito', '#/carrito'],
  ['ingresar', '#/ingresar'],
  ['contacto', '#/contacto'],
  ['condiciones', '#/condiciones']
];

const VIEWPORTS = [
  ['mobile-320', 320, 720],
  ['mobile-390', 390, 844],
  ['tablet-768', 768, 1024],
  ['desktop-1280', 1280, 900]
];

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
const errors = [];
let problems = 0;

for (const [vpName, w, h] of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') errors.push(`${vpName} ${m.text()}`); });
  page.on('pageerror', e => errors.push(`${vpName} PAGEERROR ${e.message}`));

  for (const [name, hash] of ROUTES) {
    await page.goto(BASE + hash, { waitUntil: 'networkidle' });
    await page.waitForTimeout(120);

    const audit = await page.evaluate(() => {
      const doc = document.documentElement;
      const overflow = doc.scrollWidth - doc.clientWidth;
      // elementos que se salen del viewport
      const wide = [];
      const inScroller = (el) => !!el.closest('.chips, .hdr-nav-track');
      document.querySelectorAll('body *').forEach(el => {
        if (el.closest('.skip') || inScroller(el)) return;
        const r = el.getBoundingClientRect();
        if (r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1)) {
          wide.push(el.tagName.toLowerCase() + '.' + (el.className || '').toString().split(' ')[0]
            + ' [' + Math.round(r.left) + '→' + Math.round(r.right) + ']');
        }
      });
      // targets tactiles chicos
      const small = [];
      // sólo controles autónomos: los links dentro de párrafos/migas son texto en línea
      document.querySelectorAll('a.btn,button,input,summary,a.link-underline,a.cart-btn,.ftr-social a,.drawer-nav a,.hdr-nav-track a').forEach(el => {
        const r = el.getBoundingClientRect();
        const hit = el.querySelector(':scope::after') ? r : r;
        if (r.width > 0 && r.height > 0 && hit.height < 40) {
          small.push(el.tagName.toLowerCase() + '.' + (el.className || '').toString().split(' ')[0]
            + ' h=' + Math.round(r.height));
        }
      });
      return { overflow, wide: [...new Set(wide)].slice(0, 6), small: [...new Set(small)].slice(0, 6) };
    });

    if (audit.overflow > 0 || audit.wide.length) {
      problems++;
      console.log(`✗ ${vpName} ${name}  overflow=${audit.overflow}px  ${audit.wide.join(' | ')}`);
    }
    if (vpName.startsWith('mobile') && audit.small.length) {
      console.log(`  · ${vpName} ${name} targets <40px: ${audit.small.join(' | ')}`);
    }
  }
  await ctx.close();
}

// capturas
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
for (const [name, hash] of ROUTES) {
  await page.goto(BASE + hash, { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);
  await page.screenshot({ path: `shots/mobile-${name}.png`, fullPage: false });
}
// drawer abierto
await page.goto(BASE + '#/', { waitUntil: 'networkidle' });
await page.click('[data-drawer-open]');
await page.waitForTimeout(300);
await page.screenshot({ path: 'shots/mobile-drawer.png' });
await ctx.close();

const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page2 = await ctx2.newPage();
await page2.goto(BASE + '#/', { waitUntil: 'networkidle' });
await page2.waitForTimeout(200);
await page2.screenshot({ path: 'shots/desktop-home.png' });
await ctx2.close();

await browser.close();

console.log(errors.length ? '\nErrores de consola:\n' + errors.join('\n') : '\nSin errores de consola.');
console.log(problems ? `\n${problems} rutas con desborde.` : '\nSin desbordes horizontales.');
