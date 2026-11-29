/* Œconomia : moteur des jeux de théorie des jeux (sans affichage).
   Ce fichier ne touche jamais à la page. Il décrit les règles, les gains, les stratégies et le calcul des résultats.
   La saisie des choix est séparée du moteur.
   - Aujourd’hui, deux façons de saisir : le joueur seul contre l’ordinateur (simulateur, labs.js),
     et l’enseignant qui reporte les choix de la classe (mode classe, enseigner.js).
   - Demain, un serveur pourra recueillir les choix des élèves sur leurs propres appareils et appeler
     exactement les mêmes fonctions (manche, partie, classe().ajouterManche, stats), sans rien changer aux règles.
   Les états (partie en cours, séance de classe) sont de simples objets JSON, faciles à enregistrer ou à transmettre. */
(function () {
  "use strict";
  const OEC = (window.OEC = window.OEC || {});
  const J = (OEC.jeux = OEC.jeux || {});

  /* Tirage pseudo-aléatoire reproductible : une même graine redonne la même suite de nombres.
     Sert à rejouer une partie « et si j’avais joué autrement ? » face au même hasard. */
  function graine(s) {
    let a = s >>> 0;
    return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  J.graine = graine;

  /* ========== Dilemme du prisonnier répété ==========
     Coups : "C" (coopérer) ou "T" (trahir). Gains en points, plus c’est élevé, mieux c’est.
     Les deux coopèrent : 3 et 3. Les deux trahissent : 1 et 1. Un traître face à un coopérateur : 5 pour le traître, 0 pour l’autre. */
  const GAINS = { CC: [3, 3], CT: [0, 5], TC: [5, 0], TT: [1, 1] };
  function manche(a, b) { return GAINS[a + b].slice(); }

  /* Une stratégie reçoit ses coups passés, ceux de l’adversaire et un nombre h entre 0 et 1 tiré pour ce tour.
     Le moteur tire exactement un nombre par tour et par joueur, ce qui permet de rejouer une partie à l’identique. */
  const STRATEGIES = {
    donnant: { nom: "Donnant-donnant", court: "coopère au premier tour, puis copie votre dernier coup",
      jouer: (mes, ses) => (ses.length ? ses[ses.length - 1] : "C") },
    traitre: { nom: "Toujours trahir", court: "trahit à chaque tour, quoi que vous fassiez",
      jouer: () => "T" },
    gentil: { nom: "Toujours coopérer", court: "coopère à chaque tour, quoi que vous fassiez",
      jouer: () => "C" },
    rancunier: { nom: "Rancunier", court: "coopère tant que vous coopérez, puis trahit pour toujours après votre première trahison",
      jouer: (mes, ses) => (ses.includes("T") ? "T" : "C") },
    hasard: { nom: "Au hasard", court: "joue à pile ou face, sans tenir compte de vos coups",
      jouer: (mes, ses, h) => (h < 0.5 ? "C" : "T") },
    genereux: { nom: "Donnant-donnant généreux", court: "joue comme donnant-donnant, mais pardonne une trahison une fois sur trois",
      jouer: (mes, ses, h) => (!ses.length || ses[ses.length - 1] === "C" ? "C" : h < 1 / 3 ? "C" : "T") }
  };

  /* Partie complète entre deux stratégies (ou fonctions de même forme), sur un nombre de tours donné */
  function partie(stratA, stratB, tours, seed) {
    const fa = typeof stratA === "function" ? stratA : STRATEGIES[stratA].jouer;
    const fb = typeof stratB === "function" ? stratB : STRATEGIES[stratB].jouer;
    const ra = graine(seed || 1), rb = graine((seed || 1) + 7919);
    const A = [], B = []; let sa = 0, sb = 0;
    for (let t = 0; t < tours; t++) {
      const a = fa(A, B, ra()), b = fb(B, A, rb());
      const [ga, gb] = manche(a, b); sa += ga; sb += gb; A.push(a); B.push(b);
    }
    return { a: A, b: B, scoreA: sa, scoreB: sb };
  }

  /* Partie en cours contre l’ordinateur : un objet d’état et des fonctions pures pour le faire avancer */
  function nouvellePartie(opt) {
    const o = opt || {}, cles = Object.keys(STRATEGIES);
    const seed = o.seed || Math.floor(Math.random() * 1e9) + 1, r = graine(seed);
    const adversaire = o.adversaire && STRATEGIES[o.adversaire] ? o.adversaire : cles[Math.floor(r() * cles.length)];
    const tours = o.tours || 8 + Math.floor(r() * 5);
    return { jeu: "dilemme", seed, adversaire, tours, annonce: !!o.annonce, moi: [], lui: [], scoreMoi: 0, scoreLui: 0, fini: false };
  }
  function jouer(etat, coup) {
    if (etat.fini || (coup !== "C" && coup !== "T")) return etat;
    const rb = graine(etat.seed + 7919); let h = 0;
    for (let t = 0; t <= etat.moi.length; t++) h = rb();   /* même tirage que partie(), tour par tour */
    const sien = STRATEGIES[etat.adversaire].jouer(etat.lui, etat.moi, h);
    const [g1, g2] = manche(coup, sien);
    const moi = etat.moi.concat(coup), lui = etat.lui.concat(sien);
    return Object.assign({}, etat, { moi, lui, scoreMoi: etat.scoreMoi + g1, scoreLui: etat.scoreLui + g2, fini: moi.length >= etat.tours });
  }
  /* Ce qu’auraient donné d’autres conduites face au même adversaire, avec le même hasard */
  function sinon(etat) {
    const autres = [["gentil", "Coopérer à chaque tour"], ["traitre", "Trahir à chaque tour"], ["donnant", "Jouer donnant-donnant"]];
    return autres.map(([k, label]) => {
      const p = partie(k, etat.adversaire, etat.tours, etat.seed);
      return { label, vous: p.scoreA, lui: p.scoreB };
    });
  }

  /* ----- Séance de classe : l’enseignant saisit, manche par manche, combien de paires ont fait quoi ----- */
  function classe(donnees) {
    const d = donnees && Array.isArray(donnees.manches) ? donnees : { manches: [] };
    const net = (m) => ({ cc: Math.max(0, m.cc | 0), ct: Math.max(0, m.ct | 0), tt: Math.max(0, m.tt | 0) });
    d.manches = d.manches.map(net);
    function stat(m) {
      const paires = m.cc + m.ct + m.tt, joueurs = 2 * paires;
      if (!paires) return { paires: 0, cooperation: null, gainMoyen: null };
      const coop = (2 * m.cc + m.ct) / joueurs;                       /* part des choix « coopérer » */
      const gains = m.cc * 6 + m.ct * 5 + m.tt * 2;                   /* 3+3, 0+5, 1+1 points par paire */
      return { paires, cooperation: coop, gainMoyen: gains / joueurs, deuxCoop: m.cc / paires, deuxTrahissent: m.tt / paires };
    }
    return {
      donnees: d,
      ajouterManche(m) { d.manches.push(net(m || {})); return this; },
      modifierManche(i, m) { if (d.manches[i]) d.manches[i] = net(Object.assign({}, d.manches[i], m)); return this; },
      retirerManche(i) { d.manches.splice(i, 1); return this; },
      stats() {
        const parManche = d.manches.map(stat), ok = parManche.filter((s) => s.paires);
        /* moyennes pondérées par le nombre de paires de chaque manche (le nombre de paires peut varier) */
        const pds = ok.reduce((a, s) => a + s.paires, 0);
        const moy = (k) => (pds ? ok.reduce((a, s) => a + s[k] * s.paires, 0) / pds : null);
        return { parManche, cooperationMoyenne: moy("cooperation"), gainMoyen: moy("gainMoyen"),
          /* repères théoriques, en points par joueur et par manche */
          reperes: { touteCooperation: 3, touteTrahison: 1 } };
      }
    };
  }

  /* Séance en deux parties (fin cachée, puis fin annoncée) : deux séries de manches gardées côte à côte.
     { parties: [{ manches: [] }, { manches: [] }], partie: 0 } ; passer à la partie 2 n’efface pas la partie 1. */
  function seance(donnees) {
    const d = donnees && Array.isArray(donnees.parties) ? donnees : { parties: [], partie: 0 };
    while (d.parties.length < 2) d.parties.push({ manches: [] });
    d.partie = d.partie === 1 ? 1 : 0;
    const cl = d.parties.map((p) => classe(p));
    return {
      donnees: d,
      courante() { return cl[d.partie]; },
      partie(i) { return cl[i]; },
      changerPartie(i) { d.partie = i === 1 ? 1 : 0; return this; }
    };
  }

  J.dilemme = { GAINS, STRATEGIES, manche, partie, nouvellePartie, jouer, sinon, classe, seance,
    /* La feuille imprimée compte plus de lignes que de manches jouées, pour ne pas révéler la fin */
    MANCHES_FEUILLE: 15, MANCHES_PARTIE2: 5 };
})();
