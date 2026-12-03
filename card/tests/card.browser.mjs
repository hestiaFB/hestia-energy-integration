// The card in a browser, on an invented home's view (tests/vue-inventee.json, made by the Python tests' invented home):
// review of 3 Dec. 2026. A card in error waits before asking again, whatever the home does; the detail sheet takes
// the focus, keeps it, closes with Échap and gives the focus back.
// node tests/card.browser.mjs (after npm run build)
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { once } from 'node:events';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const bundle = readFileSync(new URL('../../custom_components/hestia_energy/frontend/hestia-energy-card.js', import.meta.url));
const view = readFileSync(new URL('./vue-inventee.json', import.meta.url), 'utf8');
const server = createServer((req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  if (path === '/') { res.setHeader('Content-Type', 'text/html'); res.end('<!doctype html><title>Carte Énergie</title><home-assistant></home-assistant>'); }
  else if (path === '/card.js') { res.setHeader('Content-Type', 'text/javascript'); res.end(bundle); }
  else { res.writeHead(404); res.end(); }
});
server.listen(0, '127.0.0.1'); await once(server, 'listening');
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(origin);
  await page.evaluate(async () => {
    customElements.define('home-assistant', class extends HTMLElement {});
    if (!customElements.get('ha-card')) customElements.define('ha-card', class extends HTMLElement {});
    await import('/card.js');
  });
  await page.waitForFunction(() => !!customElements.get('hestia-energy-card'));

  // 1. Hestia Énergie answers with an error: the card says so, and asks again only after its wait.
  const asked = await page.evaluate(async () => {
    let asks = 0;
    const connection = { subscribeMessage: () => { asks++; return Promise.reject({ code: 'not_ready', message: 'Hestia Énergie n’est pas activée.' }); } };
    const card = document.createElement('hestia-energy-card');
    card.setConfig({ type: 'custom:hestia-energy-card', card: 'complete' });
    document.body.append(card);
    card.hass = { connection, states: {}, language: 'fr' };
    await new Promise(r => setTimeout(r, 50));
    // The home changes twenty times: each change gives the card a new hass, on the same connection.
    for (let i = 0; i < 20; i++) { card.hass = { connection, states: { n: i }, language: 'fr' }; await new Promise(r => setTimeout(r, 5)); }
    const text = card.shadowRoot.textContent;
    card.remove();
    return { asks, text };
  });
  assert.equal(asked.asks, 1, `asked ${asked.asks} times instead of once`);
  assert.match(asked.text, /pas activée/);

  // 2. The detail sheet: opened from a button, focus inside, Tab goes round, Échap closes, the focus comes back.
  const sheet = await page.evaluate(async raw => {
    const message = JSON.parse(raw);
    const connection = { subscribeMessage: async callback => { setTimeout(() => callback({ version: 1, view: message }), 0); return async () => {}; } };
    const card = document.createElement('hestia-energy-card');
    card.setConfig({ type: 'custom:hestia-energy-card', card: 'complete' });
    document.body.append(card);
    card.hass = { connection, states: {}, language: 'fr' };
    for (let i = 0; i < 50 && !card.shadowRoot?.querySelector('button.go'); i++) await new Promise(r => setTimeout(r, 20));
    const opener = card.shadowRoot.querySelector('button.go');
    if (!opener) return { error: 'no detail button' };
    opener.focus(); opener.click();
    await card.updateComplete; await new Promise(r => setTimeout(r, 0));
    const root = card.shadowRoot;
    const inside = root.querySelector('.sheet')?.contains(root.activeElement) ?? false;
    const ov = root.querySelector('.ov');
    for (let i = 0; i < 30; i++) ov.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, composed: true, cancelable: true }));
    const stillInside = root.querySelector('.sheet')?.contains(root.activeElement) ?? false;
    root.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }));
    await card.updateComplete; await new Promise(r => setTimeout(r, 0));
    return { inside, stillInside, closed: !root.querySelector('.ov'), back: root.activeElement === opener };
  }, view);
  assert.equal(sheet.error, undefined, sheet.error);
  assert.ok(sheet.inside, 'the focus goes into the sheet');
  assert.ok(sheet.stillInside, 'Tab stays in the sheet');
  assert.ok(sheet.closed, 'Échap closes the sheet');
  assert.ok(sheet.back, 'the focus comes back to the button');
  assert.deepEqual(errors, []);
  console.log('Carte : erreur sans boucle, feuille de détail au clavier : OK');
} finally {
  await browser.close();
  server.close();
}
