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

  const somme = (a) => a.reduce((s, x) => s + x, 0);
  const arrondi = (x, d) => Math.round(x * Math.pow(10, d || 0)) / Math.pow(10, d || 0);

  /* ========== Concours de beauté (deviner les deux tiers de la moyenne) ==========
     Chacun écrit un nombre entre 0 et 100. Gagne celui ou celle qui est le plus proche de p fois la moyenne (p = 2/3).
     Les joueurs simulés sont déterministes (pas de hasard) : une même partie donne toujours les mêmes nombres,
     ce qui rend les expériences guidées reproductibles. Leur répartition par « niveaux de raisonnement » est une
     illustration, pas une mesure. */
  const P_BEAUTE = 2 / 3;
  function cible(nombres, p) { return nombres.length ? (p || P_BEAUTE) * somme(nombres) / nombres.length : null; }
  function gagnants(nombres, p) {
    const c = cible(nombres, p); if (c == null) return [];
    const d = nombres.map((x) => Math.abs(x - c)), m = Math.min(...d);
    return d.map((x, i) => (Math.abs(x - m) < 1e-9 ? i : -1)).filter((i) => i >= 0);
  }
  /* Niveau 0 : un nombre « au hasard », en moyenne 50. Niveau k : p puissance k fois ce point de départ. */
  const NIVEAUX = [
    { nom: "Niveau 0", court: "choisit sans anticiper les autres, autour de 50" },
    { nom: "Niveau 1", court: "pense que les autres répondront 50 en moyenne et vise les deux tiers, environ 33" },
    { nom: "Niveau 2", court: "pense que les autres sont de niveau 1 et vise les deux tiers de 33, environ 22" },
    { nom: "Niveau 3", court: "va une étape plus loin, environ 15" }];
  /* 24 joueurs simulés : 6 de niveau 0, 8 de niveau 1, 6 de niveau 2, 4 de niveau 3, avec de petits écarts fixes.
     À partir de la deuxième manche, ils partent de la cible de la manche précédente au lieu de 50. */
  const ECARTS = [-9, -5, -2, 0, 3, 7, -6, -3, -1, 1, 2, 4, 6, -4, -2, 0, 2, 5, -3, -1, 1, 3, -2, 2];
  const REPART = [6, 8, 6, 4];
  function population(depart, p) {
    const pp = p || P_BEAUTE, out = []; let k = 0;
    REPART.forEach((n, niv) => { for (let i = 0; i < n; i++, k++) {
      const base = niv === 0 ? depart : depart * Math.pow(pp, niv), e = ECARTS[k] * (niv === 0 ? 2 : 1) * Math.max(0.25, depart / 50);
      out.push(Math.max(0, Math.min(100, Math.round(base + e)))); } });
    return out;
  }
  function nouveauConcours(opt) { const o = opt || {}; return { jeu: "beaute", p: o.p || P_BEAUTE, manches: o.manches || 3, tours: [], fini: false }; }
  function jouerConcours(etat, x) {
    if (etat.fini) return etat;
    const v = Math.max(0, Math.min(100, Math.round(+x || 0)));
    const prec = etat.tours[etat.tours.length - 1], depart = prec ? prec.cible : 50;
    const autres = population(depart, etat.p), tous = autres.concat(v), c = cible(tous, etat.p), g = gagnants(tous, etat.p);
    const t = { moi: v, autres, moyenne: somme(tous) / tous.length, cible: c, gagne: g.includes(tous.length - 1), meilleur: tous[g[0]], ecart: Math.abs(v - c) };
    const tours = etat.tours.concat(t);
    return Object.assign({}, etat, { tours, fini: tours.length >= etat.manches });
  }
  /* Séance de classe : chaque manche est la liste des nombres écrits par les élèves */
  function classeBeaute(donnees) {
    const d = donnees && Array.isArray(donnees.manches) ? donnees : { manches: [] };
    const net = (l) => (Array.isArray(l) ? l : []).map((x) => Math.round(+x)).filter((x) => isFinite(x) && x >= 0 && x <= 100);
    d.manches = d.manches.map(net);
    const tranches = (l) => { const t = Array(10).fill(0); l.forEach((x) => t[Math.min(9, Math.floor(x / 10))]++); return t; };
    function stat(l) {
      if (!l.length) return { n: 0 };
      const c = cible(l), g = gagnants(l);
      return { n: l.length, moyenne: somme(l) / l.length, mediane: l.slice().sort((a, b) => a - b)[Math.floor((l.length - 1) / 2)], cible: c,
        gagnant: l[g[0]], nbGagnants: g.length, tranches: tranches(l), zero: l.filter((x) => x === 0).length, auDessus67: l.filter((x) => x > 67).length };
    }
    return {
      donnees: d,
      ajouterManche(l) { const v = net(l); if (v.length) d.manches.push(v); return this; },
      retirerManche(i) { d.manches.splice(i, 1); return this; },
      stats() { return { parManche: d.manches.map(stat), equilibre: 0 }; }
    };
  }
  /* Lecture d’une liste saisie ou collée. Séparateurs : espaces, retours à la ligne, « ; » et une virgule suivie d’une espace.
     « 12,5 » et « 12.5 » sont des nombres à virgule. Les entrées vides de sens, négatives ou au-dessus de 100 sont écartées et
     renvoyées à part, pour que l’enseignant les voie : « 12 35, 50 ; 7 abc 150 » donne nombres [12, 35, 50, 7], ignores ["abc", "150"]. */
  function lireListe(texte) {
    const nombres = [], ignores = [];
    String(texte || "").split(/[\s;]+|,\s+/).filter(Boolean).forEach((tok) => {
      const v = /^\d+([.,]\d+)?$/.test(tok) ? Number(tok.replace(",", ".")) : NaN;
      if (isFinite(v) && v >= 0 && v <= 100) nombres.push(v); else ignores.push(tok);
    });
    return { nombres, ignores };
  }
  function lireNombres(texte) { return lireListe(texte).nombres; }
  J.beaute = { P: P_BEAUTE, NIVEAUX, cible, gagnants, population, nouvellePartie: nouveauConcours, jouer: jouerConcours, classe: classeBeaute, lireNombres, lireListe, MANCHES: 3 };

  /* ========== Jeu de l’ultimatum ==========
     Un proposeur partage 10 points. Le répondant accepte (chacun garde sa part) ou refuse (personne ne gagne rien).
     Les répondants et proposeurs simulés suivent des ordres de grandeur prudents tirés de la littérature :
     les offres basses sont souvent refusées, les offres proches de la moitié presque toujours acceptées.
     Ce sont des illustrations, pas des mesures. */
  const SOMME = 10;
  /* Part de répondants simulés qui acceptent chaque offre, de 0 à 10 points */
  const ACCEPTE = [0.1, 0.5, 0.6, 0.7, 0.9, 1, 1, 1, 1, 1, 1];
  /* Offres faites par l’ordinateur quand c’est vous qui répondez (une par manche) */
  const OFFRES_ORDI = [5, 2, 4, 1, 3];
  function repondants(offre, n) { const k = Math.max(0, Math.min(SOMME, Math.round(offre))); return Math.round(ACCEPTE[k] * (n || 10)); }
  function nouvelUltimatum(opt) { const o = opt || {}; return { jeu: "ultimatum", role: o.role === "repondant" ? "repondant" : "proposeur", manches: o.manches || 5, tours: [], fini: false }; }
  /* Comme proposeur : v est l’offre. On montre ce que feraient 10 répondants simulés et le gain moyen qui en découle. */
  function jouerUltimatum(etat, v) {
    if (etat.fini) return etat;
    let t;
    if (etat.role === "proposeur") {
      const offre = Math.max(0, Math.min(SOMME, Math.round(+v || 0))), oui = repondants(offre, 10);
      t = { offre, oui, sur: 10, gainMoyen: (SOMME - offre) * oui / 10, gainSiAccepte: SOMME - offre };
    } else {
      const offre = OFFRES_ORDI[etat.tours.length % OFFRES_ORDI.length], accepte = !!v;
      t = { offre, accepte, gain: accepte ? offre : 0, gainProposeur: accepte ? SOMME - offre : 0 };
    }
    const tours = etat.tours.concat(t);
    return Object.assign({}, etat, { tours, fini: tours.length >= etat.manches });
  }
  function offreSuivante(etat) { return etat.role === "repondant" && !etat.fini ? OFFRES_ORDI[etat.tours.length % OFFRES_ORDI.length] : null; }
  /* Séance de classe : une ligne par paire, l’offre, la réponse et la manche (1 ou 2, les rôles s’inversent en manche 2) */
  function classeUltimatum(donnees) {
    const d = donnees && Array.isArray(donnees.paires) ? donnees : { paires: [] };
    const net = (x) => ({ offre: Math.max(0, Math.min(SOMME, Math.round(+x.offre || 0))), accepte: !!x.accepte, manche: x.manche === 2 ? 2 : 1 });
    d.paires = d.paires.map(net);
    return {
      donnees: d,
      ajouter(x) { d.paires.push(net(x || {})); return this; },
      retirerDerniere() { d.paires.pop(); return this; },
      stats(manche) {
        const P = manche ? d.paires.filter((x) => x.manche === manche) : d.paires, n = P.length;
        const parOffre = Array.from({ length: SOMME + 1 }, (_, o) => { const l = P.filter((x) => x.offre === o); return { offre: o, n: l.length, refus: l.filter((x) => !x.accepte).length }; });
        const maxN = Math.max(...parOffre.map((x) => x.n)), frequentes = maxN ? parOffre.filter((x) => x.n === maxN).map((x) => x.offre) : [];
        return { n, offreMoyenne: n ? somme(P.map((x) => x.offre)) / n : null, offresFrequentes: frequentes,
          tauxRefus: n ? P.filter((x) => !x.accepte).length / n : null, refusBas: (() => { const l = P.filter((x) => x.offre <= 2); return l.length ? l.filter((x) => !x.accepte).length / l.length : null; })(), parOffre };
      }
    };
  }
  J.ultimatum = { SOMME, ACCEPTE, OFFRES_ORDI, repondants, nouvellePartie: nouvelUltimatum, jouer: jouerUltimatum, offreSuivante, classe: classeUltimatum };

  /* ========== Jeu de coordination ==========
     Chacun répond sans se concerter. On gagne si l’on fait le même choix que son partenaire, sauf à la question du partage
     de 100 points (compatible: true), où il suffit que les deux demandes ne dépassent pas 100.
     Pour le joueur seul, 30 partenaires simulés répondent selon des parts fixes (illustration, pas mesure) :
     ils cherchent eux aussi la réponse qui « saute aux yeux », mais pas tous la même. */
  const QUESTIONS = [
    { id: "piece", q: "Pile ou face ?", o: ["Pile", "Face"], simu: [12, 18] },
    { id: "heure", q: "Vous devez retrouver un ami demain dans une ville que vous connaissez mal, sans pouvoir vous joindre. À quelle heure venez-vous ?", o: ["8 h", "10 h", "Midi", "15 h", "18 h"], simu: [3, 4, 16, 3, 4] },
    { id: "lieu", q: "Et à quel endroit de cette ville ?", o: ["La gare principale", "La grande place du centre", "L’office du tourisme", "Le plus grand parc", "Le musée le plus connu"], simu: [14, 9, 3, 2, 2] },
    { id: "nombre", q: "Choisissez un nombre entre 1 et 10.", o: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], simu: [8, 1, 3, 1, 4, 1, 4, 1, 1, 6] },
    { id: "somme", q: "On vous donne 100 points à partager avec votre partenaire, sans vous parler. Si vos deux demandes ne dépassent pas 100, chacun reçoit ce qu’il a demandé, sinon personne ne reçoit rien. Combien demandez-vous ?", o: ["30", "40", "50", "60", "70"], simu: [1, 3, 22, 3, 1], compatible: true }];
  /* Deux réponses i et j vont-elles ensemble ? Même choix, ou demandes dont la somme ne dépasse pas 100 */
  const vaAvec = (q, i, j) => (q.compatible ? +q.o[i] + +q.o[j] <= 100 : i === j);
  function accord(question, choix) {
    const q = QUESTIONS.find((x) => x.id === question) || question; const s = q.simu, n = somme(s);
    const ok = s.reduce((t, x, j) => t + (vaAvec(q, choix, j) ? x : 0), 0);
    return { pareil: ok, sur: n, part: n ? ok / n : 0, plusFrequent: s.indexOf(Math.max(...s)), compatible: !!q.compatible };
  }
  function nouvelleCoordination() { return { jeu: "coordination", tours: [], fini: false, manches: QUESTIONS.length }; }
  function jouerCoordination(etat, choix) {
    if (etat.fini) return etat;
    const q = QUESTIONS[etat.tours.length], a = accord(q, +choix);
    const tours = etat.tours.concat({ question: q.id, choix: +choix, pareil: a.pareil, sur: a.sur, part: a.part, plusFrequent: a.plusFrequent });
    return Object.assign({}, etat, { tours, fini: tours.length >= QUESTIONS.length });
  }
  /* Séance de classe : pour chaque question, combien d’élèves ont choisi chaque option */
  function classeCoordination(donnees) {
    const d = donnees && donnees.reponses ? donnees : { reponses: {} };
    return {
      donnees: d,
      fixer(id, comptes) { const q = QUESTIONS.find((x) => x.id === id); if (q) d.reponses[id] = q.o.map((_, i) => Math.max(0, (comptes[i] | 0))); return this; },
      effacer(id) { delete d.reponses[id]; return this; },
      stats() {
        return QUESTIONS.map((q) => {
          const c = d.reponses[q.id] || q.o.map(() => 0), n = somme(c);
          if (!n) return { id: q.id, n: 0, comptes: c };
          const max = Math.max(...c);
          /* chance que deux élèves pris au hasard aient des réponses qui vont ensemble (même choix, ou demandes compatibles
             pour le partage), comparée à ce que donneraient des réponses au hasard */
          let paires = 0;
          c.forEach((x, i) => c.forEach((y, j) => { if (vaAvec(q, i, j)) paires += i === j ? x * (x - 1) : x * y; }));
          const pareil = n > 1 ? paires / (n * (n - 1)) : null;
          const k = q.o.length; let h = 0; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) if (vaAvec(q, i, j)) h++;
          return { id: q.id, n, comptes: c, plusFrequent: c.indexOf(max), partPlusFrequent: max / n, chanceAccord: pareil, hasard: h / (k * k), compatible: !!q.compatible };
        });
      }
    };
  }
  J.coordination = { QUESTIONS, accord, nouvellePartie: nouvelleCoordination, jouer: jouerCoordination, classe: classeCoordination };
  /* Lecture d’une liste de nombres entiers entre 0 et max (contributions, bateaux…). Mêmes séparateurs que lireListe. */
  function lireEntiers(texte, max) {
    const nombres = [], ignores = [];
    String(texte || "").split(/[\s;,]+/).filter(Boolean).forEach((tok) => {
      const v = /^\d+$/.test(tok) ? Number(tok) : NaN;
      if (isFinite(v) && v >= 0 && v <= max) nombres.push(v); else ignores.push(tok);
    });
    return { nombres, ignores };
  }
  const moyenne = (l) => (l.length ? somme(l) / l.length : null);

  /* ========== Tournoi des stratégies (dilemme du prisonnier répété) ==========
     Chaque stratégie affronte chacune des autres, et une copie d’elle-même, comme dans les tournois de Robert Axelrod (1980).
     Le score d’une stratégie est son gain moyen par tour, sur l’ensemble de ses rencontres.
     Une stratégie « composée » suit quatre règles : son premier coup, sa réponse quand l’autre vient de coopérer,
     sa réponse quand l’autre vient de trahir, et la rancune (après une première trahison de l’autre, trahir jusqu’au bout).
     Option « erreurs » : chaque coup est inversé avec une petite probabilité, comme une main qui glisse. */
  function composee(r) {
    const R = { debut: r.debut === "T" ? "T" : "C", siC: r.siC === "T" ? "T" : "C", siT: r.siT === "C" ? "C" : "T", rancune: !!r.rancune };
    return (mes, ses) => (!ses.length ? R.debut : R.rancune && ses.includes("T") ? "T" : ses[ses.length - 1] === "C" ? R.siC : R.siT);
  }
  /* Décrit une stratégie composée en mots, et la reconnaît quand elle équivaut à une stratégie connue */
  function decrire(r) {
    const g = !!r.rancune, d = r.debut === "T" ? "T" : "C", c = r.siC === "T" ? "T" : "C", t = g || r.siT !== "C" ? "T" : "C";
    if (d === "C" && c === "C" && t === "T") return g ? "équivaut à « rancunier »" : "équivaut à « donnant-donnant »";
    if (c === "C" && t === "C" && d === "C") return "équivaut à « toujours coopérer »";
    if (c === "T" && t === "T" && d === "T") return "équivaut à « toujours trahir »";
    if (d === "T" && c === "C" && t === "T" && !g) return "donnant-donnant méfiant, qui commence par trahir";
    if (c === "T" && t === "C") return "fait toujours le contraire de l’autre";
    return "";
  }
  function rencontre(fa, fb, tours, seed, bruit) {
    const ra = graine(seed), rb = graine(seed + 7919), re = graine(seed + 104729);
    const A = [], B = []; let sa = 0, sb = 0;
    const inv = (c) => (c === "C" ? "T" : "C");
    for (let t = 0; t < tours; t++) {
      let a = fa(A, B, ra()), b = fb(B, A, rb());
      if (bruit) { if (re() < bruit) a = inv(a); if (re() < bruit) b = inv(b); }
      const [ga, gb] = manche(a, b); sa += ga; sb += gb; A.push(a); B.push(b);
    }
    return { a: sa / tours, b: sb / tours };
  }
  /* liste : [{ id, nom, jouer }] ; renvoie le classement, du meilleur au moins bon, avec le détail par adversaire */
  function tournoi(liste, opt) {
    const o = opt || {}, tours = o.tours || 200, reps = o.repetitions || 5, bruit = o.bruit || 0, seed = o.seed || 1;
    const n = liste.length, tab = liste.map(() => Array(n).fill(0));
    for (let i = 0; i < n; i++) for (let j = i; j < n; j++) {
      let sa = 0, sb = 0;
      for (let k = 0; k < reps; k++) { const r = rencontre(liste[i].jouer, liste[j].jouer, tours, seed + i * 97 + j * 13 + k * 1009, bruit); sa += r.a; sb += r.b; }
      if (i === j) { tab[i][i] = (sa + sb) / (2 * reps); } else { tab[i][j] = sa / reps; tab[j][i] = sb / reps; }
    }
    return liste.map((s, i) => ({ id: s.id, nom: s.nom, moyenne: somme(tab[i]) / n, contre: liste.map((x, j) => ({ id: x.id, nom: x.nom, gain: tab[i][j] })) }))
      .sort((a, b) => b.moyenne - a.moyenne);
  }
  const CLASSIQUES = () => Object.keys(STRATEGIES).map((k) => ({ id: k, nom: STRATEGIES[k].nom, jouer: STRATEGIES[k].jouer }));
  /* Séance de classe : les stratégies écrites par les groupes, et deux options */
  function classeTournoi(donnees) {
    const d = donnees && Array.isArray(donnees.strategies) ? donnees : { strategies: [], classiques: true, bruit: false };
    const net = (s) => ({ nom: String(s.nom || "").trim().slice(0, 40) || "Sans nom", debut: s.debut === "T" ? "T" : "C", siC: s.siC === "T" ? "T" : "C", siT: s.siT === "C" ? "C" : "T", rancune: !!s.rancune });
    d.strategies = d.strategies.map(net); d.classiques = d.classiques !== false; d.bruit = !!d.bruit;
    return {
      donnees: d,
      ajouter(s) { d.strategies.push(net(s || {})); return this; },
      retirer(i) { d.strategies.splice(i, 1); return this; },
      options(x) { if ("classiques" in x) d.classiques = !!x.classiques; if ("bruit" in x) d.bruit = !!x.bruit; return this; },
      stats() {
        const liste = d.strategies.map((s, i) => ({ id: "g" + i, nom: s.nom, jouer: composee(s), groupe: true })).concat(d.classiques ? CLASSIQUES() : []);
        if (liste.length < 2) return { classement: [], n: liste.length };
        return { classement: tournoi(liste, { bruit: d.bruit ? 0.05 : 0 }), n: liste.length };
      }
    };
  }
  J.tournoi = { composee, decrire, rencontre, tournoi, classiques: CLASSIQUES, classe: classeTournoi, TOURS: 200, REPETITIONS: 5, BRUIT: 0.05 };

  /* ========== Bien public ==========
     Groupes de 4. Chacun reçoit 10 points par manche et en verse une partie au pot commun. Le pot est doublé,
     puis partagé à parts égales : chaque point versé rapporte 0,5 point à chacun des quatre, donc 2 au groupe.
     Gain d’une manche = 10 − ce que je verse + la moitié du total versé par le groupe.
     Manches avec sanctions : après avoir vu les versements, chacun peut sanctionner. Un point de sanction coûte 1 point
     à celui qui sanctionne et en retire 3 à celui qui est sanctionné (comme chez Fehr et Gächter, 2002).
     Les trois joueurs simulés suivent des règles fixes, inspirées des profils observés en laboratoire
     (Fischbacher, Gächter et Fehr, 2001). Ce sont des illustrations, pas des mesures. */
  const BP = { DOTATION: 10, MULT: 2, TAILLE: 4, COUT: 1, PERTE: 3, MAX_SANCTION: 2, MANCHES: 10, SANS: 5 };
  const PROFILS_BP = [
    { id: "reciproque", nom: "Réciproque", court: "verse à peu près ce que les autres ont versé à la manche précédente, un peu moins sans sanctions, un peu plus avec" },
    { id: "clandestin", nom: "Passager clandestin", court: "ne verse rien, sauf après avoir été sanctionné" },
    { id: "genereux", nom: "Généreux", court: "commence par tout verser, puis se décourage si les autres versent peu, et sanctionne ceux qui donnent bien moins que lui" }];
  function gainsBP(c, s) {
    const n = c.length, pot = (BP.MULT * somme(c)) / n;
    return c.map((x, i) => BP.DOTATION - x + pot - (s ? BP.COUT * somme(s[i]) + BP.PERTE * s.reduce((t, l) => t + l[i], 0) : 0));
  }
  /* Versements des joueurs simulés (indices 1 à 3) à la manche t, d’après l’historique */
  function versementsSimules(tours, t, sanctions) {
    const prec = tours[t - 1], autres = (i) => (prec ? moyenne(prec.c.filter((_, k) => k !== i)) : null);
    const recu = (i) => (prec && prec.s ? prec.s.reduce((a, l) => a + l[i], 0) : 0);
    const r = t === 0 ? 6 : sanctions ? Math.min(10, Math.round(autres(1)) + 1) : Math.max(0, Math.round(autres(1)) - 1);
    const c = !sanctions || t === 0 ? 0 : Math.min(10, prec.c[2] + (recu(2) > 0 ? 4 : 0));
    const g = t === 0 ? 10 : sanctions ? Math.max(8, Math.min(10, Math.round(autres(3)) + 2)) : Math.max(Math.round(autres(3)), prec.c[3] - 2);
    return [r, c, g];
  }
  /* Sanctions des joueurs simulés : le réciproque et le généreux sanctionnent qui verse moins que la moyenne
     et au moins 3 points de moins qu’eux, d’un point par tranche de 3 points d’écart, 2 au plus. */
  function sanctionsSimulees(c) {
    const m = moyenne(c);
    return c.map((ci, i) => c.map((cj, j) => (i === 0 || i === 2 || i === j || cj >= m || ci - cj < 3 ? 0 : Math.min(BP.MAX_SANCTION, Math.floor((ci - cj) / 3)))));
  }
  function nouveauBienPublic(opt) {
    const o = opt || {};
    return { jeu: "bienpublic", manches: o.manches || BP.MANCHES, sans: o.sans == null ? BP.SANS : o.sans, tours: [], attente: null, fini: false };
  }
  const avecSanctions = (etat, t) => t >= etat.sans;
  function cloreManche(etat, c, s) {
    const g = gainsBP(c, s), tours = etat.tours.concat({ c, s, g, sanctions: !!s });
    return Object.assign({}, etat, { tours, attente: null, fini: tours.length >= etat.manches });
  }
  /* Étape 1 : votre versement. Sans sanctions, la manche se termine ; avec sanctions, elle attend vos sanctions. */
  function contribuer(etat, x) {
    if (etat.fini || etat.attente) return etat;
    const t = etat.tours.length, sanc = avecSanctions(etat, t), v = Math.max(0, Math.min(BP.DOTATION, Math.round(+x || 0)));
    const c = [v].concat(versementsSimules(etat.tours, t, sanc));
    return sanc ? Object.assign({}, etat, { attente: { c } }) : cloreManche(etat, c, null);
  }
  /* Étape 2 : vos sanctions, une liste de 3 nombres (0 à 2) pour les joueurs simulés 1, 2 et 3 */
  function sanctionner(etat, mes) {
    if (!etat.attente) return etat;
    const c = etat.attente.c, s = sanctionsSimulees(c);
    s[0] = [0].concat([0, 1, 2].map((k) => Math.max(0, Math.min(BP.MAX_SANCTION, Math.round(+((mes || [])[k]) || 0)))));
    return cloreManche(etat, c, s);
  }
  /* Ce qu’auraient donné d’autres conduites, sans jamais sanctionner, face aux mêmes joueurs simulés */
  function sinonBP(etat) {
    return [[[0, 0], "Verser 0 à chaque manche"], [[10, 10], "Verser 10 à chaque manche"], [[0, 10], "Verser 0 sans sanctions, puis 10 avec"]].map(([v, label]) => {
      let e = nouveauBienPublic({ manches: etat.manches, sans: etat.sans });
      while (!e.fini) { e = contribuer(e, v[avecSanctions(e, e.tours.length) ? 1 : 0]); if (e.attente) e = sanctionner(e, [0, 0, 0]); }
      return { label, vous: somme(e.tours.map((t) => t.g[0])), groupe: somme(e.tours.map((t) => somme(t.g))) };
    });
  }
  /* Séance de classe : pour chaque manche, la liste des versements des élèves (0 à 10) et la présence de sanctions */
  function classeBP(donnees) {
    const d = donnees && Array.isArray(donnees.manches) ? donnees : { manches: [] };
    const net = (m) => ({ sanctions: !!m.sanctions, v: (Array.isArray(m.v) ? m.v : []).map((x) => Math.round(+x)).filter((x) => isFinite(x) && x >= 0 && x <= BP.DOTATION) });
    d.manches = d.manches.map(net);
    function stat(m) {
      const l = m.v, n = l.length;
      if (!n) return { n: 0, sanctions: m.sanctions };
      return { n, sanctions: m.sanctions, moyenne: somme(l) / n, part: somme(l) / (n * BP.DOTATION), zero: l.filter((x) => x === 0).length / n, tout: l.filter((x) => x === BP.DOTATION).length / n,
        /* gain moyen par élève avant sanctions : 10 − versement moyen + 2 × versement moyen = 10 + versement moyen */
        gainMoyen: BP.DOTATION + (BP.MULT - 1) * (somme(l) / n) };
    }
    return {
      donnees: d,
      ajouterManche(v, sanctions) { const m = net({ v, sanctions }); if (m.v.length) d.manches.push(m); return this; },
      retirerManche(i) { d.manches.splice(i, 1); return this; },
      stats() { return { parManche: d.manches.map(stat), reperes: { aucunVersement: BP.DOTATION, toutVerse: BP.DOTATION * BP.MULT } }; }
    };
  }
  J.bienPublic = Object.assign({}, BP, { PROFILS: PROFILS_BP, gains: gainsBP, nouvellePartie: nouveauBienPublic, contribuer, sanctionner, sinon: sinonBP, avecSanctions, classe: classeBP,
    lireVersements: (t) => lireEntiers(t, BP.DOTATION) });

  /* ========== Poule mouillée ==========
     Deux conducteurs foncent l’un vers l’autre. Coups : "C" (céder) ou "F" (foncer). Gains en points :
     les deux cèdent, 3 et 3 ; celui qui fonce face à un joueur qui cède gagne 5, celui qui cède garde 1 ;
     les deux foncent, chacun perd 4 points (−4). Deux équilibres de Nash : l’un cède, l’autre fonce.
     Variante avec engagement : avant la manche, un joueur peut annoncer « je fonce », de façon irrévocable. */
  const GAINS_P = { CC: [3, 3], CF: [1, 5], FC: [5, 1], FF: [-4, -4] };
  const mancheP = (a, b) => GAINS_P[a + b].slice();
  const PROFILS_P = {
    prudent: { nom: "Prudent", court: "cède à chaque manche", jouer: () => "C" },
    tetu: { nom: "Têtu", court: "fonce à chaque manche, et l’annonce d’avance quand c’est permis", jouer: () => "F" },
    imitateur: { nom: "Imitateur", court: "cède à la première manche, puis refait votre dernier coup", jouer: (mes, ses) => (ses.length ? ses[ses.length - 1] : "C") },
    hasard: { nom: "Au hasard", court: "fonce environ une fois sur trois, sans tenir compte de vos coups", jouer: (mes, ses, h) => (h < 1 / 3 ? "F" : "C") }
  };
  function nouvellePoule(opt) {
    const o = opt || {}, cles = Object.keys(PROFILS_P);
    const seed = o.seed || Math.floor(Math.random() * 1e9) + 1, r = graine(seed);
    const adversaire = o.adversaire && PROFILS_P[o.adversaire] ? o.adversaire : cles[Math.floor(r() * cles.length)];
    return { jeu: "poule", seed, adversaire, tours: o.tours || 6, engagement: !!o.engagement, moi: [], lui: [], engage: [], scoreMoi: 0, scoreLui: 0, fini: false };
  }
  /* L’adversaire s’est-il engagé avant cette manche ? Seul le têtu le fait, quand l’engagement est permis. */
  const annonceLui = (etat) => etat.engagement && !etat.fini && etat.adversaire === "tetu";
  /* coup : "C", "F", ou "E" (s’engager à foncer, possible seulement si l’adversaire ne s’est pas engagé avant) */
  function jouerPoule(etat, coup) {
    if (etat.fini || !["C", "F", "E"].includes(coup)) return etat;
    const lui1 = annonceLui(etat);
    if (coup === "E" && (!etat.engagement || lui1)) return etat;
    const rb = graine(etat.seed + 7919); let h = 0;
    for (let t = 0; t <= etat.moi.length; t++) h = rb();
    const moiC = coup === "E" ? "F" : coup;
    /* face à un engagement visible et irrévocable, céder limite la perte (1 au lieu de −4) : les adversaires cèdent */
    const sien = lui1 ? "F" : coup === "E" ? "C" : PROFILS_P[etat.adversaire].jouer(etat.lui, etat.moi, h);
    const [g1, g2] = mancheP(moiC, sien), moi = etat.moi.concat(moiC);
    return Object.assign({}, etat, { moi, lui: etat.lui.concat(sien), engage: etat.engage.concat(coup === "E" ? "moi" : lui1 ? "lui" : ""), scoreMoi: etat.scoreMoi + g1, scoreLui: etat.scoreLui + g2, fini: moi.length >= etat.tours });
  }
  function sinonPoule(etat) {
    const autres = [["C", "Céder à chaque manche"], ["F", "Foncer à chaque manche"]].concat(etat.engagement && etat.adversaire !== "tetu" ? [["E", "Vous engager à chaque manche"]] : []);
    return autres.map(([c, label]) => {
      let e = nouvellePoule({ seed: etat.seed, adversaire: etat.adversaire, tours: etat.tours, engagement: etat.engagement });
      while (!e.fini) e = jouerPoule(e, c);
      return { label, vous: e.scoreMoi, lui: e.scoreLui };
    });
  }
  /* Séance de classe : deux parties (sans engagement, avec engagement), manche par manche, combien de paires ont fait quoi */
  function classePoule(donnees) {
    const d = donnees && Array.isArray(donnees.parties) ? donnees : { parties: [], partie: 0 };
    while (d.parties.length < 2) d.parties.push({ manches: [] });
    d.partie = d.partie === 1 ? 1 : 0;
    const net = (m) => ({ cc: Math.max(0, m.cc | 0), cf: Math.max(0, m.cf | 0), ff: Math.max(0, m.ff | 0) });
    d.parties.forEach((p) => (p.manches = (p.manches || []).map(net)));
    function stat(m) {
      const paires = m.cc + m.cf + m.ff;
      if (!paires) return { paires: 0 };
      return { paires, foncer: (m.cf + 2 * m.ff) / (2 * paires), collisions: m.ff / paires, gainMoyen: (m.cc * 6 + m.cf * 6 - m.ff * 8) / (2 * paires) };
    }
    const cour = () => d.parties[d.partie].manches;
    return {
      donnees: d,
      ajouterManche(m) { cour().push(net(m || {})); return this; },
      retirerManche() { cour().pop(); return this; },
      changerPartie(i) { d.partie = i === 1 ? 1 : 0; return this; },
      stats(i) {
        const M = d.parties[i == null ? d.partie : i].manches.map(stat), ok = M.filter((s) => s.paires), pds = ok.reduce((a, s) => a + s.paires, 0);
        const moy = (k) => (pds ? ok.reduce((a, s) => a + s[k] * s.paires, 0) / pds : null);
        return { parManche: M, collisions: moy("collisions"), foncer: moy("foncer"), gainMoyen: moy("gainMoyen") };
      }
    };
  }
  J.poule = { GAINS: GAINS_P, PROFILS: PROFILS_P, manche: mancheP, nouvellePartie: nouvellePoule, jouer: jouerPoule, annonceLui, sinon: sinonPoule, classe: classePoule, MANCHES: 6 };

  /* ========== Enchère du dollar (Shubik, 1971) ==========
     On met aux enchères un billet fictif de 10 points, par pas de 1 point. Le gagnant paie sa mise et reçoit le billet.
     Le deuxième paie aussi sa mise, et ne reçoit rien. Les adversaires simulés ont chacun une limite fixe. */
  const VALEUR = 10;
  const PROFILS_E = {
    prudent: { nom: "Prudent", court: "abandonne dès que l’enchère dépasserait 5 points", limite: 5 },
    raisonnable: { nom: "Raisonnable", court: "suit jusqu’à 9 points, jamais au-delà de la valeur du billet", limite: 9 },
    obstine: { nom: "Obstiné", court: "refuse de perdre sa mise et suit jusqu’à 18 points", limite: 18 }
  };
  function nouvelleEnchere(opt) {
    const o = opt || {}, cles = Object.keys(PROFILS_E);
    const adversaire = o.adversaire && PROFILS_E[o.adversaire] ? o.adversaire : cles[Math.floor(Math.random() * cles.length)];
    return { jeu: "enchere", adversaire, valeur: VALEUR, miseMoi: 0, miseLui: 0, meneur: null, mises: [], fini: false, gagnant: null };
  }
  /* « encherir » : vous montez d’un point au-dessus de la plus haute mise ; l’adversaire répond aussitôt.
     « abandonner » : l’enchère s’arrête, celui qui mène gagne. */
  function jouerEnchere(etat, action) {
    if (etat.fini) return etat;
    const e = Object.assign({}, etat, { mises: etat.mises.slice() });
    const haut = Math.max(e.miseMoi, e.miseLui);
    if (action === "abandonner") {
      e.fini = true; e.gagnant = e.meneur === "moi" ? "moi" : e.meneur === "lui" ? "lui" : null;
      if (!e.meneur) { e.miseLui = 1; e.mises.push({ qui: "lui", m: 1 }); e.gagnant = "lui"; }   /* personne n’a misé : l’adversaire l’emporte pour 1 point */
      return bilanEnchere(e);
    }
    if (action !== "encherir" || e.meneur === "moi") return etat;
    e.miseMoi = haut + 1; e.meneur = "moi"; e.mises.push({ qui: "moi", m: e.miseMoi });
    const suivante = e.miseMoi + 1;
    if (suivante <= PROFILS_E[e.adversaire].limite) { e.miseLui = suivante; e.meneur = "lui"; e.mises.push({ qui: "lui", m: suivante }); }
    else { e.fini = true; e.gagnant = "moi"; return bilanEnchere(e); }
    return e;
  }
  function bilanEnchere(e) {
    const gMoi = e.gagnant === "moi" ? VALEUR - e.miseMoi : -e.miseMoi, gLui = e.gagnant === "lui" ? VALEUR - e.miseLui : -e.miseLui;
    return Object.assign(e, { gainMoi: gMoi, gainLui: gLui, encaisse: e.miseMoi + e.miseLui });
  }
  /* Séance de classe : pour chaque enchère, la mise gagnante et la mise du deuxième */
  function classeEnchere(donnees) {
    const d = donnees && Array.isArray(donnees.encheres) ? donnees : { encheres: [] };
    const net = (x) => ({ g: Math.max(0, Math.round(+x.g || 0)), d: Math.max(0, Math.round(+x.d || 0)) });
    d.encheres = d.encheres.map(net).filter((x) => x.g >= x.d);
    return {
      donnees: d,
      ajouter(x) { const v = net(x || {}); if (v.g >= v.d && v.g > 0) d.encheres.push(v); return this; },
      retirerDerniere() { d.encheres.pop(); return this; },
      stats() {
        const E = d.encheres, n = E.length;
        return { n, valeur: VALEUR, parEnchere: E.map((x) => ({ gagnante: x.g, deuxieme: x.d, encaisse: x.g + x.d, gainVainqueur: VALEUR - x.g, perteDeuxieme: x.d })),
          encaisseMoyen: n ? somme(E.map((x) => x.g + x.d)) / n : null, auDessus: E.filter((x) => x.g > VALEUR).length, auDessusTotal: E.filter((x) => x.g + x.d > VALEUR).length };
      }
    };
  }
  J.enchere = { VALEUR, PROFILS: PROFILS_E, nouvellePartie: nouvelleEnchere, jouer: jouerEnchere, classe: classeEnchere };

  /* ========== Le lac des quatre flottes, en classe ==========
     Mêmes règles que le simulateur « Tragédie des communs » (labs.js) : un bateau pêche le stock divisé par 100,
     coûte 3 points par saison, et le stock restant se renouvelle selon une croissance logistique (taux 0,45, maximum 1000).
     Le stock ne dépend que du total des bateaux du lac : l’enseignant saisit ce total, lac par lac. */
  const LAC = { K: 1000, R: 0.45, Q: 0.01, COUT: 3, DEPART: 800, SAISONS: 10, SANS: 5, MAX_FLOTTE: 10 };
  const renouvellement = (s) => LAC.R * s * (1 - s / LAC.K);
  function saisonLac(S, bateaux) {
    const b = Math.max(0, Math.round(+bateaux || 0)), parBateau0 = LAC.Q * S, prise0 = b * parBateau0, ech = prise0 > S ? S / prise0 : 1;
    const prise = prise0 * ech, reste = Math.max(0, S - prise);
    return { bateaux: b, parBateau: parBateau0 * ech, prise, reste, nouveau: reste + renouvellement(reste), gainParBateau: parBateau0 * ech - LAC.COUT };
  }
  /* Table imprimable du renouvellement, par tranches de 50 poissons */
  const tableRenouvellement = (pas) => Array.from({ length: Math.floor(LAC.K / (pas || 50)) + 1 }, (_, i) => { const s = i * (pas || 50); return { stock: s, plus: Math.round(renouvellement(s)) }; });
  function classeLac(donnees) {
    const d = donnees && Array.isArray(donnees.lacs) ? donnees : { lacs: [{ totaux: [] }, { totaux: [] }, { totaux: [] }, { totaux: [] }] };
    d.lacs = d.lacs.map((l) => ({ totaux: (l.totaux || []).map((x) => Math.max(0, Math.min(4 * LAC.MAX_FLOTTE + 20, Math.round(+x || 0)))) }));
    if (!d.lacs.length) d.lacs.push({ totaux: [] });
    function suivi(l) {
      let S = LAC.DEPART; const stocks = [S], saisons = [];
      l.totaux.forEach((b) => { const s = saisonLac(S, b); saisons.push(s); S = s.nouveau; stocks.push(S); });
      return { stocks, saisons, gainTotal: somme(saisons.map((s) => s.bateaux * s.gainParBateau)), stock: S };
    }
    return {
      donnees: d,
      /* une saison = un total de bateaux par lac, tous les lacs en même temps */
      ajouterSaison(totaux) { if (!Array.isArray(totaux) || totaux.length !== d.lacs.length) return this; d.lacs.forEach((l, i) => l.totaux.push(Math.max(0, Math.round(+totaux[i] || 0)))); return this; },
      retirerSaison() { d.lacs.forEach((l) => l.totaux.pop()); return this; },
      nombreLacs(n) { const k = Math.max(1, Math.min(10, n | 0)), s = d.lacs[0] ? d.lacs[0].totaux.length : 0; if (s) return this; while (d.lacs.length < k) d.lacs.push({ totaux: [] }); d.lacs.length = k; return this; },
      stats() {
        const L = d.lacs.map(suivi), saisons = L[0] ? L[0].saisons.length : 0;
        const stockMoyen = Array.from({ length: saisons + 1 }, (_, t) => moyenne(L.map((l) => l.stocks[t])));
        return { lacs: L, saisons, stockMoyen, reperes: { durable: LAC.K / 2, depart: LAC.DEPART } };
      }
    };
  }
  J.lac = Object.assign({}, LAC, { saison: saisonLac, renouvellement, tableRenouvellement, classe: classeLac });

})();
