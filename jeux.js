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
})();
