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

  // 3. Every format, and the settings of the editor (maquette « Éditeur des cartes Énergie », 27 Dec. 2026): each card
  // draws, without an error, with its parts ticked, left out or reordered.
  const formats = await page.evaluate(async raw => {
    const message = JSON.parse(raw);
    const connection = { subscribeMessage: async callback => { setTimeout(() => callback({ version: 1, view: message }), 0); return async () => {}; } };
    const cases = [
      ...['complete', 'horloge', 'maintenant', 'aujourdhui', 'mois', 'conseils', 'soleil', 'chauffage', 'veille', 'eau', 'gaz', 'appareils', 'pointe',
        'contrat', 'chauffe_eau', 'etiquette', 'batterie_virtuelle', 'tuile', 'mini'].map(card => ({ card })),
      { card: 'complete', tete: 'bandeau', section_mois: false, maintenant: ['phrase'], usage: ['jauge'], rubriques: ['gaz', 'soleil'], grises: true, chiffre: 'kwh', comparer: false, note: false },
      { card: 'complete', tete: 'rien', section_maintenant: false, section_aujourdhui: false, section_usage: false, section_economiser: false },
      { card: 'maintenant', contenu: ['phrase', 'flux'], unite: 'w', bulles: false, titres: false },
      { card: 'aujourdhui', contenu: ['heures', 'tuiles'], chiffre: 'kwh' },
      { card: 'mois', contenu: [] },
      { card: 'conseils', contenu: ['tuiles'], periode: 'mois' },
      { card: 'contrat', contenu: ['journee', 'prix'] },
      { card: 'chauffe_eau', contenu: ['plan'], cout: 'mois', marche_forcee: false },
      { card: 'appareils', appareils: 'tous' },
      { card: 'tuile', valeur: 'euros', phrase: 'rien', pastille: false },
      { card: 'mini', valeurs: ['prix', 'jour', 'periode'], mots: false },
    ];
    const out = [];
    for (const c of cases) {
      const card = document.createElement('hestia-energy-card');
      card.setConfig({ type: 'custom:hestia-energy-card', ...c });
      card.preview = true;
      document.body.append(card);
      card.hass = { connection, states: {}, language: 'fr' };
      for (let i = 0; i < 50 && !card.shadowRoot?.querySelector('ha-card'); i++) await new Promise(r => setTimeout(r, 20));
      await new Promise(r => setTimeout(r, 30)); await card.updateComplete;
      const root = card.shadowRoot;
      out.push({ c, cards: root?.querySelectorAll('ha-card').length ?? 0, text: (root?.textContent ?? '').replace(/\s+/g, ' ').trim(),
        panels: [...(root?.querySelectorAll('.nw-panel-head h3') ?? [])].map(h => h.textContent.trim()),
        bubbles: root?.querySelectorAll('.flow2.still').length ?? 0, force: !!root?.querySelector('.whb') });
      card.remove();
    }
    // The editor: a format change drops the list of parts; a setting at its default is not written.
    const ed = document.createElement('hestia-energy-card-editor');
    const seen = [];
    ed.addEventListener('config-changed', e => seen.push(e.detail.config));
    ed.setConfig({ type: 'custom:hestia-energy-card', card: 'contrat', contenu: ['prix'] });
    document.body.append(ed); await ed.updateComplete;
    const tiles = [...ed.shadowRoot.querySelectorAll('.formats button')].map(b => b.querySelector('b').textContent);
    ed.shadowRoot.querySelectorAll('.formats button')[0].click(); await ed.updateComplete;
    const forms = ed.shadowRoot.querySelectorAll('ha-form');
    forms[1].dispatchEvent(new CustomEvent('value-changed', { detail: { value: { ...forms[1].data, unite: 'w', titres: true } } }));
    const schemas = {};
    for (const card of ['complete', 'horloge', 'tuile', 'mini', 'chauffe_eau']) {
      ed.setConfig({ type: 'custom:hestia-energy-card', card }); await ed.updateComplete;
      schemas[card] = ed.shadowRoot.querySelectorAll('ha-form')[1].schema.map(s => s.type === 'grid' ? s.schema.map(x => x.name).join('+') : s.title ?? s.name);
    }
    ed.remove();
    // Palette « Crépuscule »: the top of the card in colour with its ring, the theme and the dimmed colours on the element.
    const sunny = structuredClone(message);
    Object.assign(sunny.direct, { achat_w: 0, revente_w: 1800, soleil_w: 2400, maison_w: 600,
      bandeau: { id: 'soleil_en_trop', couleur: 'vert', pastille: 'Bon moment', titre: 'Bon moment pour lancer une machine : le soleil est en trop.',
        pourquoi: '1,8 kW partent au réseau pour presque rien.', rubrique: 'Bon moment', court: 'Lancez une machine', ligne: 'Le soleil est en trop.' } });
    const sunnyConn = { subscribeMessage: async callback => { setTimeout(() => callback({ version: 1, view: sunny }), 0); return async () => {}; } };
    const earlyConn = { subscribeMessage: async callback => { setTimeout(() => callback({ version: 1, view: { ...sunny, heures: { aujourdhui: [], hier: [] } } }), 0); return async () => {}; } };
    const crests = [];
    for (const c of [{ card: 'complete', couleurs: 'tamisees' }, { card: 'tuile' }, { card: 'maintenant' }, { card: 'horloge' }, { card: 'complete', tete: 'rien' }, { card: 'maintenant', bandeau: false }, { card: 'tuile', bandeau: false },
      { card: 'complete', tete: 'bandeau' }, { card: 'horloge', bandeau: false }, { card: 'horloge', early: true }]) {
      const card = document.createElement('hestia-energy-card');
      card.setConfig({ type: 'custom:hestia-energy-card', ...c });
      document.body.append(card);
      // « early »: no hour measured yet, so no clock.
      card.hass = { connection: c.early ? earlyConn : sunnyConn, states: {}, language: 'fr', themes: { darkMode: false } };
      for (let i = 0; i < 50 && !card.shadowRoot?.querySelector('ha-card'); i++) await new Promise(r => setTimeout(r, 20));
      await new Promise(r => setTimeout(r, 30)); await card.updateComplete;
      const crest = card.shadowRoot.querySelector('.crest');
      crests.push({ c, theme: card.getAttribute('theme'), couleurs: card.getAttribute('couleurs'), tone: crest?.dataset.c,
        title: crest?.querySelector('.nw-band-title')?.textContent, ring: crest?.querySelector('.cadran b')?.textContent, gauge: crest?.querySelector('.gauge p')?.textContent,
        dials: card.shadowRoot.querySelectorAll('.dial').length, inside: !!crest?.querySelector('.dial'),
        arcs: crest?.querySelectorAll('.cadran .arc').length ?? 0 });
      card.remove();
    }
    document.documentElement.style.setProperty('--primary-text-color', '#e5e9f0');
    const nord = document.createElement('hestia-energy-card');
    nord.setConfig({ type: 'custom:hestia-energy-card' }); document.body.append(nord);
    nord.hass = { connection: sunnyConn, states: {}, language: 'fr', themes: { darkMode: false } };
    const shade = nord.getAttribute('theme');
    nord.remove(); document.documentElement.style.removeProperty('--primary-text-color');
    return { out, tiles, seen, schemas, crests, shade };
  }, view);
  for (const f of formats.out) {
    assert.ok(f.cards >= 1, `${JSON.stringify(f.c)}: no card`);
    assert.ok(f.text.length > 10, `${JSON.stringify(f.c)}: empty card`);
    assert.doesNotMatch(f.text, /undefined|NaN|\[object/, `${JSON.stringify(f.c)}: ${f.text.slice(0, 200)}`);
  }
  const of = c => formats.out.find(f => JSON.stringify(f.c) === JSON.stringify(c));
  assert.equal(of({ card: 'maintenant', contenu: ['phrase', 'flux'], unite: 'w', bulles: false, titres: false }).bubbles, 1, 'bubbles stop');
  assert.ok(!of({ card: 'chauffe_eau', contenu: ['plan'], cout: 'mois', marche_forcee: false }).force, 'no forced run button');
  assert.deepEqual(of({ card: 'contrat', contenu: ['journee', 'prix'] }).panels.filter(h => /prix|journée/i.test(h)).length > 0, true);
  assert.deepEqual(formats.tiles, ['En ce moment', 'Aujourd’hui', 'Ce mois-ci', 'Conseils', 'Soleil', 'Chauffage', 'Veille', 'Eau', 'Gaz', 'Appareils', 'Pointe',
    'Contrat', 'Chauffe-eau', 'Étiquette', 'Batterie virtuelle']);
  assert.deepEqual(formats.seen[0], { type: 'custom:hestia-energy-card', card: 'maintenant' }, 'a new format drops the parts');
  assert.deepEqual(formats.seen[1], { type: 'custom:hestia-energy-card', card: 'maintenant', unite: 'w' }, 'only what changed is written');
  const [full, tile, now, clockC, plain, nowOff, tileOff, banner, clockOff, early] = formats.crests;
  assert.equal(full.theme, 'light', 'the theme follows Home Assistant');
  assert.equal(full.couleurs, 'tamisees', 'dimmed colours on the element');
  assert.equal(tile.couleurs, null, 'normal colours by default');
  for (const c of [full, tile, now, clockC]) {
    assert.equal(c.tone, 'benefit', `${JSON.stringify(c.c)}: the top of the card in colour`);
    assert.equal(c.title, 'Lancez une machine');
  }
  // One circle only: the clock in the top of the card, with the figure as a gauge; the ring where there is no clock.
  for (const c of [full, clockC]) {
    assert.ok(c.inside && c.dials === 1, `${JSON.stringify(c.c)}: one clock, in the top of the card`);
    assert.equal(c.ring, undefined, 'no ring beside the clock');
    assert.match(c.gauge, /1,8 kW en trop sur 2,4 kW de soleil/);
  }
  for (const c of [tile, now, banner, early]) {
    assert.equal(c.ring, '1,8', `${JSON.stringify(c.c)}: the ring says the sun sent away`);
    assert.equal(c.arcs, 2, 'the sun sent away and the sun used');
    assert.equal(c.gauge, undefined);
  }
  assert.ok(clockOff.dials === 1 && !clockOff.inside, 'without the advice, the clock alone');
  assert.equal(formats.shade, 'dark', 'a dark theme without its dark mode keeps the dark shades');
  assert.equal(plain.tone, undefined, '« En haut : Rien » keeps the plain head');
  assert.equal(nowOff.tone, undefined, '« Le conseil en grand en haut » off: « En ce moment » as before 1.3.0');
  assert.equal(tileOff.tone, undefined, '« Le conseil en grand en haut » off: the tile as before 1.3.0');
  assert.deepEqual(formats.schemas.complete, ['name+couleurs', 'Haut de la carte', 'En ce moment', 'Aujourd’hui et ce mois-ci', 'Votre contrat, bien utilisé', 'Pour économiser', 'En détail', 'Fonctionnalités']);
  assert.deepEqual(formats.schemas.tuile, ['name+couleurs', 'Affichage', 'Fonctionnalités']);
  assert.deepEqual(formats.schemas.chauffe_eau, ['name+couleurs', 'Contenu', 'Affichage', 'Fonctionnalités']);
  console.log(`Carte : ${formats.out.length} formats et réglages dessinés, éditeur : OK`);
  assert.deepEqual(errors, []);
  console.log('Carte : erreur sans boucle, feuille de détail au clavier : OK');
} finally {
  await browser.close();
  server.close();
}
