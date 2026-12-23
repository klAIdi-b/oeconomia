// Visite d'Œconomia dans un vrai navigateur. Lancé par la skill /verify.
//   node .claude/skills/verify/parcours.mjs            contrôle courant (une page de chaque sorte, toutes les rubriques)
//   node .claude/skills/verify/parcours.mjs --tout     toutes les notices, portraits, dossiers et sujets
//   node .claude/skills/verify/parcours.mjs vq-loyer   seulement les adresses qui contiennent ce texte
// Ne modifie rien. Code de sortie 1 si un point échoue.
// À installer une fois, hors du dépôt ou avec --no-save : npm i --no-save playwright && npx playwright install chromium
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const tout = process.argv.includes('--tout');
const filtre = process.argv.slice(2).find((a) => !a.startsWith('--')) || '';
let chromium;
try { ({ chromium } = await import('playwright')); } catch {
  console.log('Playwright manque. Lancez : npm i --no-save playwright && npx playwright install chromium');
  process.exit(2);
}
// Encodage annoncé comme sur GitHub Pages : index.html ne le déclare pas lui-même.
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const serveur = createServer(async (q, r) => {
  try {
    let c = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if (c.endsWith('/') || c.endsWith('\\')) c += 'index.html';
    const corps = await readFile(join(RACINE, c));
    r.writeHead(200, { 'content-type': TYPES[extname(c)] || 'application/octet-stream' }).end(corps);
  } catch { r.writeHead(404).end(); }
});
await new Promise((ok) => serveur.listen(0, '127.0.0.1', ok));
const BASE = `http://127.0.0.1:${serveur.address().port}/`;

const echecs = [];
let reussis = 0;
const point = (ok, texte, detail = '') => { if (ok) reussis++; else { echecs.push(texte); console.log(`ÉCHEC  ${texte}${detail ? ' : ' + detail : ''}`); } };

// 1. Hors ligne : chaque script du site est dans la liste FICHIERS de sw.js, et chaque fichier cité existe.
if (!filtre) {
  const liste = new Set([...(await readFile(join(RACINE, 'sw.js'), 'utf8')).split('const FICHIERS = [')[1].split('];')[0].matchAll(/"([^"]+)"/g)].map((m) => m[1]));
  const scripts = (await readdir(RACINE)).filter((f) => f.endsWith('.js') && f !== 'sw.js');
  const oublies = scripts.filter((f) => !liste.has(f));
  point(!oublies.length, 'Tous les scripts sont disponibles hors ligne (sw.js)', oublies.join(', '));
  for (const f of liste) { try { await readFile(join(RACINE, f)); } catch { point(false, `sw.js cite ${f}, introuvable`); } }
}

const nav = await chromium.launch();
const ctx = await nav.newContext({ viewport: { width: 360, height: 740 }, locale: 'fr-CH', serviceWorkers: 'block' });
const page = await ctx.newPage();
let soucis = [];
page.on('pageerror', (e) => soucis.push('erreur de script, ' + e.message));
page.on('request', (q) => { if (/^https?:/.test(q.url()) && !q.url().startsWith(BASE)) soucis.push('contact avec un autre site, ' + q.url()); });
page.on('response', (s) => { if (s.status() >= 400) soucis.push('fichier introuvable, ' + s.url().slice(BASE.length)); });

await page.goto(BASE); await page.waitForFunction(() => window.OEC && OEC.lazy && document.querySelector('h1'));
const accueil = await page.locator('h1:visible').first().innerText();
const { rubriques, fiches } = await page.evaluate(() => ({
  rubriques: [...new Set([...document.querySelectorAll('[data-view]')].map((x) => x.dataset.view))].filter((v) => !['accueil', 'question', 'tournant', 'eco', 'concept'].includes(v)),
  fiches: {
    c: OEC.concepts.map((x) => x.id), eco: OEC.economists.map((x) => x.id), q: OEC.questions.map((x) => x.id),
    t: OEC.lazy.tournants.filter((x) => !x.rubrique).map((x) => x.id), dc: OEC.lazy.tournants.filter((x) => x.rubrique === 'crises').map((x) => x.id),
    vq: OEC.lazy.tournants.filter((x) => x.rubrique === 'quotidien').map((x) => x.id), ad: OEC.lazy.tournants.filter((x) => x.rubrique === 'actualite').map((x) => x.id),
  },
}));
const pages = Object.entries(fiches).flatMap(([p, ids]) => (tout || filtre ? ids : ids.slice(-1)).map((id) => `${p}-${id}`));
const adresses = [...rubriques, ...pages].filter((h) => h.includes(filtre));
if (!adresses.length) point(false, `Aucune adresse ne contient « ${filtre} »`);

// 2. Chaque adresse ouvre sa propre page (une adresse inconnue ramène à l'accueil), lisible sur un téléphone.
for (const h of adresses) {
  soucis = [];
  await page.goto(BASE + '#' + h);
  await page.waitForFunction(() => !document.body.classList.contains('oec-loading')).catch(() => {});
  await page.waitForTimeout(250);
  const e = await page.evaluate(() => {
    const t = [...document.querySelectorAll('h1,h2')].find((x) => x.offsetParent);
    const v = document.body.innerText;
    return { titre: t ? t.innerText : '', taille: v.length, trop: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      casse: /\bundefined\b|\[object Object\]|\bNaN\b/.exec(v)?.[0] || '', tiret: v.includes('\u2014') };
  });
  point(e.titre && e.titre !== accueil, `#${h} : ouvre sa page`, e.titre ? 'retombe sur l\'accueil' : 'aucun titre');
  point(e.taille > 600, `#${h} : a un contenu`, `${e.taille} caractères`);
  point(e.trop <= 0, `#${h} : rien ne dépasse à 360 px`, `${e.trop} px de trop`);
  point(!e.casse, `#${h} : aucun texte cassé`, e.casse);
  point(!e.tiret, `#${h} : aucun tiret cadratin visible`);
  point(!soucis.length, `#${h} : sans erreur`, soucis[0]);
}

await nav.close(); serveur.close();
console.log(`\n${reussis} point(s) réussi(s), ${echecs.length} échec(s), ${adresses.length} page(s) ouverte(s).`);
console.log(echecs.length ? 'NE PAS PUBLIER avant d\'avoir corrigé.' : 'VISITE RÉUSSIE.');
process.exit(echecs.length ? 1 : 0);
