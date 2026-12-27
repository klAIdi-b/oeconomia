/* Œconomia, application installable : le service worker.
   Il permet d’installer le site comme une application et de le consulter hors ligne.
   Règle simple, pour ne jamais servir une version périmée quand on est connecté :
   - pages et scripts : le réseau d’abord, la copie enregistrée seulement si le réseau manque ;
   - polices et images, qui ne changent presque jamais : la copie enregistrée d’abord.
   Le site dans le navigateur fonctionne exactement comme avant ; ce fichier ne fait qu’ajouter le mode hors ligne.
   La liste FICHIERS est générée par outils/maj-application.py : relancer ce script après avoir ajouté un fichier au site. */
"use strict";

const CACHE = "oeconomia-v3";

/* Fichiers nécessaires à l’ouverture de l’application, enregistrés dès l’installation. */
const COEUR = [
  "./", "index.html", "manifest.webmanifest",
  "images/favicon.svg", "images/icone-180.png", "images/icone-192.png", "images/icone-512.png", "images/icone-masquable-512.png",
  "polices/geist-serif.woff2", "polices/geist.woff2", "polices/geist-mono.woff2",
  "data.js", "chargement.js", "economists.js", "chronique.js", "debates.js", "questions.js", "questions2.js", "concepts.js",
  "epoques.js", "portraits.js", "questions-dossiers-a.js", "questions-dossiers-b.js", "questions-dossiers-c.js",
  "questions3.js", "questions4.js", "questions5.js", "questions6.js", "questions7.js", "questions8.js", "questions-quiz.js",
  "actualites.js", "exercices.js", "methode.js", "impression.js", "progression.js", "parcours.js", "synonymes.js",
  "outils-lecture.js", "confort.js", "editeur.js", "app.js", "pages.js", "retour.js", "dilemmes.js", "personnages.js", "defis.js", "application.js"
];

/* Tout le site, enregistré en arrière-plan après la première visite pour une consultation complète hors ligne. */
/* FICHIERS:debut (généré par outils/maj-application.py, ne pas modifier à la main) */
const FICHIERS = [
  "actualite-chine-excedent-2026.js", "actualite-fed-taux-2026.js", "actualites.js", "app.js", "application.js", "approfondissements.js",
  "carte-donnees.js", "carte.js", "chargement.js", "chiffres.js", "chronique.js", "concepts.js",
  "confort.js", "crises-1929.js", "crises-2008.js", "crises-zone-euro.js", "data.js", "debates.js",
  "defis.js", "dilemmes.js", "economists.js", "editeur.js", "enseigner.js", "epoques.js",
  "examens-1.js", "examens-2.js", "examens-3.js", "examens-reserves.js", "examens.js", "exercices-commerce.js",
  "exercices-croissance.js", "exercices-emploi.js", "exercices-etat.js", "exercices-finance.js", "exercices-inegalites.js", "exercices-jeux.js",
  "exercices-marche.js", "exercices-monnaie.js", "exercices-visions.js", "exercices.js", "fiches-enseignants.js", "images/favicon.svg",
  "images/feuilleton/derailleur-1.webp", "images/icone-180.png", "images/icone-192.png", "images/icone-512.png", "images/icone-masquable-512.png", "images/portraits/acemoglu.jpg",
  "images/portraits/aristote.jpg", "images/portraits/duflo.jpg", "images/portraits/friedman.jpg", "images/portraits/galbraith.jpg", "images/portraits/kahneman.jpg", "images/portraits/kelton.jpg",
  "images/portraits/keynes.jpg", "images/portraits/krugman.jpg", "images/portraits/lucas.jpg", "images/portraits/malthus.jpg", "images/portraits/marshall.jpg", "images/portraits/marx.jpg",
  "images/portraits/mazzucato.jpg", "images/portraits/mill.jpg", "images/portraits/mises.jpg", "images/portraits/ostrom.jpg", "images/portraits/pareto.jpg", "images/portraits/piketty.jpg",
  "images/portraits/polanyi.jpg", "images/portraits/quesnay.jpg", "images/portraits/ricardo.jpg", "images/portraits/robinson.jpg", "images/portraits/samuelson.jpg", "images/portraits/say.jpg",
  "images/portraits/schumpeter.jpg", "images/portraits/sen.jpg", "images/portraits/smith.jpg", "images/portraits/stiglitz.jpg", "images/portraits/summers.jpg", "images/portraits/veblen.jpg",
  "images/portraits/walras.jpg", "images/portraits/waring.jpg", "impression.js", "index.html", "jeux.js", "labs.js",
  "manifest.webmanifest", "methode.js", "notices-lot10a.js", "notices-lot10b.js", "notices-lot10c.js", "notices-lot10d.js",
  "notices-lot10e.js", "notices-lot11a.js", "notices-lot11b.js", "notices-lot12a.js", "notices-lot12b.js", "notices-lot12c.js",
  "notices-lot12d.js", "notices-lot1a.js", "notices-lot1b.js", "notices-lot2a.js", "notices-lot2b.js", "notices-lot2c.js",
  "notices-lot3a.js", "notices-lot3b.js", "notices-lot3c.js", "notices-lot4a.js", "notices-lot4b.js", "notices-lot4c.js",
  "notices-lot5a.js", "notices-lot5b.js", "notices-lot5c.js", "notices-lot6a.js", "notices-lot6b.js", "notices-lot6c.js",
  "notices-lot7a.js", "notices-lot7b.js", "notices-lot7c.js", "notices-lot8a.js", "notices-lot8b.js", "notices-lot8c.js",
  "notices-lot9a.js", "notices-lot9b.js", "notices.js", "outils-lecture.js", "pages.js", "parcours.js",
  "personnages.js", "polices/geist-italique.woff2", "polices/geist-mono.woff2", "polices/geist-serif.woff2", "polices/geist.woff2", "portraits-p10a.js",
  "portraits-p10b.js", "portraits-p11a.js", "portraits-p11b.js", "portraits-p1a.js", "portraits-p1b.js", "portraits-p2a.js",
  "portraits-p2b.js", "portraits-p3a.js", "portraits-p3b.js", "portraits-p4a.js", "portraits-p4b.js", "portraits-p5a.js",
  "portraits-p5b.js", "portraits-p6a.js", "portraits-p6b.js", "portraits-p7a.js", "portraits-p7b.js", "portraits-p8a.js",
  "portraits-p8b.js", "portraits-p9a.js", "portraits.js", "positionnement.js", "progression.js", "questions-dossiers-a.js",
  "questions-dossiers-b.js", "questions-dossiers-c.js", "questions-quiz.js", "questions.js", "questions2.js", "questions3.js",
  "questions4.js", "questions5.js", "questions6.js", "questions7.js", "questions8.js", "quotidien-abonnement.js",
  "quotidien-acheter-louer.js", "quotidien-applis-gratuites.js", "quotidien-assurance.js", "quotidien-bitcoin.js", "quotidien-caisse-maladie.js", "quotidien-chocolat.js",
  "quotidien-concert.js", "quotidien-credit.js", "quotidien-embouteillages.js", "quotidien-epargner.js", "quotidien-essence.js", "quotidien-impots.js",
  "quotidien-leasing.js", "quotidien-loyer.js", "quotidien-mon-inflation.js", "quotidien-occasion.js", "quotidien-pilier-3a.js", "quotidien-pourboire.js",
  "quotidien-salaire-minimum.js", "quotidien-soldes.js", "quotidien-temps-partiel.js", "retour.js", "series.js", "simulateurs-guide.js",
  "synonymes.js", "tournants-bretton-woods.js", "tournants-chine.js", "tournants-consensus-washington.js", "tournants-crise-asiatique.js", "tournants-decolonisation.js",
  "tournants-dette-1982.js", "tournants-etalon-or.js", "tournants-euro.js", "tournants-fin-communisme.js", "tournants-gatt-omc.js", "tournants-hyperinflation-1923.js",
  "tournants-new-deal.js", "tournants-plan-marshall.js", "tournants-thatcher-reagan.js", "tournants-trente-glorieuses.js", "tutorat.js", "word.js"
];
/* FICHIERS:fin */

const IMMUABLE = /\.(woff2|png|jpe?g|svg|webp)$/i;

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(COEUR.map((f) => c.add(new Request(f, { cache: "reload" })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith("oeconomia-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Enregistrement complet, demandé par la page (application.js) une fois l’accueil affiché.
   Les fichiers déjà à jour ne sont pas retéléchargés : le navigateur demande seulement au serveur s’ils ont changé. */
let enCours = null;
async function toutEnregistrer() {
  const c = await caches.open(CACHE);
  const liste = Array.from(new Set(COEUR.concat(FICHIERS)));
  let faits = 0, echecs = 0;
  const annoncer = async (fini) => {
    const cl = await self.clients.matchAll({ type: "window" });
    cl.forEach((w) => w.postMessage({ type: "oec-hors-ligne", faits, total: liste.length, echecs, fini }));
  };
  const file = liste.slice();
  const ouvrier = async () => {
    while (file.length) {
      const f = file.shift();
      try {
        const r = await fetch(new Request(f, { cache: "no-cache" }));
        if (r.ok) await c.put(f, r); else echecs++;
      } catch (err) { echecs++; }
      faits++;
      if (faits % 10 === 0) annoncer(false);
    }
  };
  await Promise.all([ouvrier(), ouvrier(), ouvrier(), ouvrier()]);
  await annoncer(true);
}

self.addEventListener("message", (e) => {
  const d = e.data || {};
  if (d.type === "oec-tout-enregistrer") {
    if (!enCours) enCours = toutEnregistrer().finally(() => { enCours = null; });
    e.waitUntil(enCours);
  }
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* Ouverture d’une page : le réseau d’abord ; hors ligne, la copie enregistrée de cette page, sinon l’accueil. */
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then((r) => {
        if (r.ok) { const copie = r.clone(); caches.open(CACHE).then((c) => c.put(req, copie)); }
        return r;
      }).catch(() => caches.open(CACHE).then((c) =>
        c.match(req, { ignoreSearch: true }).then((r) => r || c.match("index.html")).then((r) => r || c.match("./"))))
    );
    return;
  }

  /* Polices et images : la copie enregistrée d’abord. */
  if (IMMUABLE.test(url.pathname)) {
    e.respondWith(
      caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true }).then((m) => m || fetch(req).then((r) => {
        if (r.ok) c.put(req, r.clone());
        return r;
      })))
    );
    return;
  }

  /* Scripts et autres fichiers : le réseau d’abord, la copie enregistrée en secours. */
  e.respondWith(
    fetch(req).then((r) => {
      if (r.ok && r.type === "basic") { const copie = r.clone(); caches.open(CACHE).then((c) => c.put(req, copie)); }
      return r;
    }).catch(() => caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true })).then((m) => m || Response.error()))
  );
});
