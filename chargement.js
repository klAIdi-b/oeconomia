/* Œconomia — chargement à la demande.
   Les notices des concepts, les portraits complets et les exercices représentent l’essentiel du poids du site.
   Ils ne sont chargés qu’au moment où on ouvre la page concernée, fichier par fichier.
   Ce fichier est généré : s’il faut ajouter une notice, un portrait ou un thème, compléter les tables ci-dessous. */
(function () {
  "use strict";
  const NOTICES = {"institutions-inclusives":"notices.js","demande-effective":"notices-lot1a.js","avantage-comparatif":"notices-lot1a.js","theorie-quantitative":"notices-lot1b.js","destruction-creatrice":"notices-lot1b.js","instabilite-financiere":"notices-lot2a.js","plus-value":"notices-lot2a.js","externalite":"notices-lot2b.js","courbe-phillips":"notices-lot2b.js","r-g":"notices-lot2c.js","biens-communs":"notices-lot2c.js","preference-liquidite":"notices-lot3a.js","aversion-pertes":"notices-lot3a.js","taux-naturel":"notices-lot3b.js","utilite-marginale":"notices-lot3b.js","optimum-pareto":"notices-lot3c.js","capabilites":"notices-lot3c.js","valeur-travail":"notices-lot4a.js","prix-naturel":"notices-lot4a.js","rente":"notices-lot4b.js","paradoxe-epargne":"notices-lot4b.js","stagnation-seculaire":"notices-lot4c.js","asymetrie-information":"notices-lot4c.js","division-travail":"notices-lot5a.js","loi-debouches":"notices-lot5a.js","trappe-liquidite":"notices-lot5b.js","anticipations-rationnelles":"notices-lot5b.js","preteur-dernier-ressort":"notices-lot5c.js","choix-public":"notices-lot5c.js","multiplicateur":"notices-lot6a.js","stagflation":"notices-lot6a.js","alea-moral":"notices-lot6b.js","bien-public":"notices-lot6b.js","courbe-kuznets":"notices-lot6c.js","consommation-ostentatoire":"notices-lot6c.js","offre-demande":"notices-lot7a.js","surplus":"notices-lot7a.js","cout-opportunite":"notices-lot7b.js","concurrence-imparfaite":"notices-lot7b.js","equilibre-general":"notices-lot7c.js","valeur-usage":"notices-lot7c.js","pib":"notices-lot8a.js","cycles":"notices-lot8a.js","hysterese":"notices-lot8b.js","fonctions-monnaie":"notices-lot8b.js","equivalence-ricardienne":"notices-lot8c.js","rendements-croissants":"notices-lot8c.js","encastrement":"notices-lot9a.js","monnaie-endogene":"notices-lot9a.js","travail-non-remunere":"notices-lot9b.js","mode-regulation":"notices-lot9b.js","elasticite":"notices-lot10a.js","modele-solow":"notices-lot10b.js","politique-monetaire":"notices-lot10c.js","taux-de-change":"notices-lot10d.js","equilibre-nash":"notices-lot10e.js","dilemme-prisonnier":"notices-lot11a.js","jeux-repetes":"notices-lot11a.js","coordination":"notices-lot11a.js","menace-credible":"notices-lot11b.js","encheres":"notices-lot11b.js","ultimatum":"notices-lot11b.js"};
  const PORTRAITS = {"smith":"portraits-p1a.js","ricardo":"portraits-p1a.js","marx":"portraits-p1b.js","hayek":"portraits-p1b.js","friedman":"portraits-p2a.js","schumpeter":"portraits-p2a.js","walras":"portraits-p2b.js","marshall":"portraits-p2b.js","malthus":"portraits-p3a.js","say":"portraits-p3a.js","mill":"portraits-p3b.js","pareto":"portraits-p3b.js","aristote":"portraits-p4a.js","khaldoun":"portraits-p4a.js","mun":"portraits-p4b.js","quesnay":"portraits-p4b.js","mises":"portraits-p5a.js","veblen":"portraits-p5a.js","robinson":"portraits-p5b.js","galbraith":"portraits-p5b.js","samuelson":"portraits-p6a.js","minsky":"portraits-p6a.js","lucas":"portraits-p6b.js","kahneman":"portraits-p6b.js","ostrom":"portraits-p7a.js","sen":"portraits-p7a.js","krugman":"portraits-p7b.js","summers":"portraits-p8a.js","acemoglu":"portraits-p8a.js","piketty":"portraits-p8b.js","duflo":"portraits-p8b.js","stiglitz":"portraits-p9a.js","mazzucato":"portraits-p9a.js","polanyi":"portraits-p10a.js","kalecki":"portraits-p10a.js","aglietta":"portraits-p10a.js","waring":"portraits-p10b.js","kelton":"portraits-p10b.js"};
  const EXERCICES = [{"id":"marche","nom":"Marché et prix","file":"exercices-marche.js","n":38,"niv":[12,12,14]},{"id":"monnaie","nom":"Monnaie et inflation","file":"exercices-monnaie.js","n":37,"niv":[12,12,13]},{"id":"croissance","nom":"Croissance et PIB","file":"exercices-croissance.js","n":36,"niv":[12,12,12]},{"id":"emploi","nom":"Emploi et chômage","file":"exercices-emploi.js","n":38,"niv":[12,12,14]},{"id":"commerce","nom":"Commerce international","file":"exercices-commerce.js","n":36,"niv":[12,12,12]},{"id":"inegalites","nom":"Inégalités et répartition","file":"exercices-inegalites.js","n":36,"niv":[12,12,12]},{"id":"etat","nom":"État et biens publics","file":"exercices-etat.js","n":37,"niv":[12,12,13]},{"id":"finance","nom":"Finance","file":"exercices-finance.js","n":36,"niv":[12,12,12]},{"id":"visions","nom":"Autres visions de l’économie","file":"exercices-visions.js","n":36,"niv":[12,12,12]},{"id":"jeux","nom":"Stratégie et jeux","file":"exercices-jeux.js","n":36,"niv":[12,12,12]}];
  /* Examens blancs : épreuves annoncées ; « file » est le fichier de contenu, absent tant que l’épreuve est en préparation */
  const EXAMENS = [{"id":"d1","niveau":1,"num":1,"titre":"Marchés, État et stratégie","themes":"Marché et prix, État et biens publics, stratégie et jeux","duree":60,"total":40,"file":"examens-1.js"},{"id":"d2","niveau":1,"num":2,"titre":"Croissance, emploi et monnaie","themes":"Croissance et PIB, emploi et chômage, monnaie et inflation, finance","duree":60,"total":40,"file":"examens-1.js"},{"id":"d3","niveau":1,"num":3,"titre":"Échanges, inégalités et débats","themes":"Commerce international, inégalités et répartition, autres visions de l’économie","duree":60,"total":40,"file":"examens-1.js"},{"id":"i1","niveau":2,"num":1,"titre":"Marchés, État et stratégie","themes":"Marché et prix, État et biens publics, stratégie et jeux","duree":90,"total":60,"file":"examens-2.js"},{"id":"i2","niveau":2,"num":2,"titre":"Croissance, emploi et monnaie","themes":"Croissance et PIB, emploi et chômage, monnaie et inflation, finance","duree":90,"total":60,"file":"examens-2.js"},{"id":"i3","niveau":2,"num":3,"titre":"Échanges, inégalités et débats","themes":"Commerce international, inégalités et répartition, autres visions de l’économie","duree":90,"total":60,"file":"examens-2.js"},{"id":"a1","niveau":3,"num":1,"titre":"Marchés, État et stratégie","themes":"Marché et prix, État et biens publics, stratégie et jeux","duree":120,"total":80,"file":"examens-3.js"},{"id":"a2","niveau":3,"num":2,"titre":"Croissance, emploi et monnaie","themes":"Croissance et PIB, emploi et chômage, monnaie et inflation, finance","duree":120,"total":80,"file":"examens-3.js"},{"id":"a3","niveau":3,"num":3,"titre":"Échanges, inégalités et débats","themes":"Commerce international, inégalités et répartition, autres visions de l’économie","duree":120,"total":80,"file":"examens-3.js"},{"id":"r1","niveau":1,"num":"R","titre":"Prix, emploi et échanges","themes":"Marché et prix, emploi et chômage, commerce international","duree":60,"total":40,"file":"examens-reserves.js","reserve":true},{"id":"r2","niveau":2,"num":"R","titre":"Marchés, cycles et mondialisation","themes":"Marché et prix, stratégie, croissance et crises, commerce international","duree":90,"total":60,"file":"examens-reserves.js","reserve":true},{"id":"r3","niveau":3,"num":"R","titre":"Concurrence, politique économique et répartition","themes":"Marché et prix, monnaie et inflation, emploi, environnement et autres visions","duree":120,"total":80,"file":"examens-reserves.js","reserve":true}];
  /* Les grands tournants : sujets d’histoire économique, dans l’ordre chronologique ; le texte complet est dans « file », chargé à l’ouverture */
  const TOURNANTS = [{"id":"etalon-or","titre":"L’étalon-or : l’ordre monétaire de la première mondialisation (1871-1936)","court":"L’étalon-or","periode":"1871-1936","debut":1871,"min":17,"chapo":"Pendant un demi-siècle, presque toutes les grandes monnaies valent un poids d’or, et les cours entre elles ne bougent pas. Le système accompagne la première mondialisation, puis enchaîne le monde à la Grande Dépression. Comment fonctionnait-il, pourquoi a-t-il tant séduit, et pourquoi les pays qui l’ont quitté tôt se sont-ils relevés plus vite ?","file":"tournants-etalon-or.js"},{"id":"hyperinflation-1923","titre":"L’hyperinflation allemande de 1923, et ses héritières","court":"L’hyperinflation de 1923","periode":"1914-1923","debut":1914,"min":17,"chapo":"En novembre 1923, il faut 4 200 milliards de marks pour acheter un dollar. Les salaires sont payés deux fois par jour, les épargnants sont ruinés, et la monnaie ne vaut plus le papier sur lequel elle est imprimée. Comment un grand pays industriel en arrive-t-il là, comment en sort-il en quelques semaines, et pourquoi d’autres ont-ils connu pire depuis ?","file":"tournants-hyperinflation-1923.js"},{"id":"new-deal","titre":"Le New Deal : l’Amérique face à la Grande Dépression (1933-1939)","court":"Le New Deal","periode":"1929-1941","debut":1933,"min":16,"chapo":"En 1933, un actif américain sur quatre est au chômage et des milliers de banques ont fermé. Franklin Roosevelt ferme les banques, garantit les dépôts, sort le dollar de l’or et crée des millions d’emplois publics. Ce qui a marché, ce qui a échoué, et ce qu’en pensent les économistes.","file":"tournants-new-deal.js"},{"id":"bretton-woods","titre":"Bretton Woods : l’ordre monétaire d’après-guerre (1944-1973)","court":"Bretton Woods","periode":"1944-1973","debut":1944,"min":21,"chapo":"En juillet 1944, quarante-quatre pays réunis dans un hôtel du New Hampshire fixent les règles monétaires du monde d’après-guerre. Le dollar devient la monnaie centrale, convertible en or, et deux institutions naissent, le FMI et la Banque mondiale. Le système accompagne les années de forte croissance, puis se défait entre 1971 et 1973. Pourquoi a-t-il marché, et pourquoi a-t-il cédé ?","file":"tournants-bretton-woods.js"},{"id":"plan-marshall","titre":"Le plan Marshall et la reconstruction de l’Europe (1947-1952)","court":"Le plan Marshall","periode":"1947-1952","debut":1947,"min":17,"chapo":"En 1947, l’Europe se reconstruit mais n’a plus de dollars pour payer ce qu’elle achète en Amérique. Les États-Unis lui donnent 13 milliards de dollars, à condition qu’elle coopère. Comment fonctionnait l’aide, ce qu’elle a changé, et pourquoi l’URSS l’a refusée.","file":"tournants-plan-marshall.js"},{"id":"gatt-omc","titre":"Du GATT à l’OMC : l’ouverture du commerce mondial (1947-2026)","court":"Du GATT à l’OMC","periode":"1947-2026","debut":1947,"min":16,"chapo":"Après la guerre commerciale des années 1930, vingt-trois pays signent en 1947 un accord pour faire baisser les droits de douane. En un demi-siècle, le commerce mondial explose et l’OMC voit le jour. Puis la machine se grippe. Comment fonctionnent ces règles, qui y a gagné, et pourquoi les droits de douane reviennent-ils ?","file":"tournants-gatt-omc.js"},{"id":"decolonisation","titre":"La décolonisation et la naissance de l’économie du développement (1945-1980)","court":"La décolonisation","periode":"1945-1980","debut":1947,"min":15,"chapo":"En trente ans, plus de quatre-vingts pays deviennent indépendants et veulent rattraper les pays riches. Une nouvelle science naît, l’économie du développement. Pourquoi la Corée du Sud a-t-elle décollé alors que le Ghana, plus riche en 1960, a stagné ? Les économistes en débattent encore.","file":"tournants-decolonisation.js"},{"id":"trente-glorieuses","titre":"Les Trente Glorieuses et les chocs pétroliers (1945-1982)","court":"Trente Glorieuses et chocs pétroliers","periode":"1945-1982","debut":1950,"min":15,"chapo":"De 1950 à 1973, l’Europe et le Japon vivent la croissance la plus rapide de leur histoire. Puis la machine s’enraye, le prix du pétrole est multiplié par dix et le chômage monte en même temps que l’inflation. D’où venait ce miracle, pourquoi s’est-il arrêté, et comment la stagflation a-t-elle changé les idées des économistes ?","file":"tournants-trente-glorieuses.js"},{"id":"chine","titre":"La Chine, de Deng Xiaoping à la deuxième économie du monde (1978-2026)","court":"Les réformes chinoises","periode":"1978-2026","debut":1978,"min":16,"chapo":"En 1978, la Chine est l’un des pays les plus pauvres du monde. Quarante ans plus tard, elle est la deuxième économie de la planète et près de 800 millions de personnes sont sorties de la pauvreté extrême. Comment le pays a-t-il réformé pas à pas, sans changer de régime, et quels défis l’attendent aujourd’hui ?","file":"tournants-chine.js"},{"id":"thatcher-reagan","titre":"Thatcher, Reagan et le tournant libéral (1979-1990)","court":"Thatcher, Reagan et le tournant libéral","periode":"1979-1990","debut":1979,"min":15,"chapo":"En 1979 et 1981, Margaret Thatcher et Ronald Reagan arrivent au pouvoir avec un programme clair, moins d’État, moins d’impôts, une monnaie stricte et des syndicats affaiblis. L’inflation est vaincue, mais le chômage et les inégalités montent. Ce qu’ils ont fait, ce qui a marché, et ce qui reste débattu.","file":"tournants-thatcher-reagan.js"},{"id":"dette-1982","titre":"La crise de la dette latino-américaine (1982-1989)","court":"La crise de la dette de 1982","periode":"1974-1990","debut":1982,"min":15,"chapo":"Le 12 août 1982, le Mexique annonce qu’il ne peut plus payer sa dette. Toute l’Amérique latine plonge dans une crise qui menace les plus grandes banques du monde et coûte à la région une « décennie perdue ». Comment des prêts si faciles sont-ils devenus impossibles à rembourser ?","file":"tournants-dette-1982.js"},{"id":"consensus-washington","titre":"Le consensus de Washington et les réformes libérales (1989-2002)","court":"Le consensus de Washington","periode":"1989-2002","debut":1989,"min":15,"chapo":"En 1989, un économiste résume en dix points ce que Washington recommande aux pays en crise. Stabiliser, ouvrir, privatiser. La liste devient le symbole d’une décennie de réformes. L’inflation est vaincue, mais les crises se succèdent jusqu’à la faillite argentine de 2001. Ce qui a marché, ce qui a échoué, et pourquoi on en débat encore.","file":"tournants-consensus-washington.js"},{"id":"fin-communisme","titre":"La sortie du communisme en Europe de l’Est et en Russie (1989-2004)","court":"La sortie du communisme","periode":"1989-2004","debut":1989,"min":15,"chapo":"Après la chute du mur de Berlin, près de 400 millions de personnes doivent passer en quelques années d’une économie planifiée à une économie de marché. La Pologne réussit, la Russie s’enfonce dans la crise et voit naître les oligarques. Thérapie de choc ou réformes graduelles, qu’est-ce qui a fait la différence ?","file":"tournants-fin-communisme.js"},{"id":"euro","titre":"L’euro, une monnaie sans État (1992-2026)","court":"L’euro","periode":"1992-2026","debut":1992,"min":16,"chapo":"Depuis 1999, une vingtaine de pays européens partagent la même monnaie et la même banque centrale. Pendant dix ans, tout semble aller bien. Puis la crise de la dette frappe la Grèce et le Sud, et l’euro frôle l’éclatement. Pourquoi une monnaie commune est-elle si difficile à faire fonctionner, et comment a-t-elle survécu ?","file":"tournants-euro.js"},{"id":"crise-asiatique","titre":"La crise asiatique de 1997-1998","court":"La crise asiatique","periode":"1993-1999","debut":1997,"min":15,"chapo":"Le 2 juillet 1997, la Thaïlande laisse tomber sa monnaie. En quelques mois, les « dragons » d’Asie, cités en modèles, s’effondrent les uns après les autres. Comment des économies si dynamiques ont-elles pu tomber si vite, le FMI les a-t-il aidées ou enfoncées, et quelles leçons le monde en a-t-il tirées ?","file":"tournants-crise-asiatique.js"}];
  const done = {};          /* fichier → promesse */
  const charges = new Set();  /* fichiers déjà chargés */
  function script(src) {
    if (!done[src]) done[src] = new Promise((ok, ko) => {
      const s = document.createElement("script"); s.src = src; s.async = false;
      s.onload = () => { charges.add(src); ok(); }; s.onerror = () => { delete done[src]; ko(new Error("Chargement impossible : " + src)); };
      document.head.appendChild(s);
    });
    return done[src];
  }
  const busy = (p) => { document.body.classList.add("oec-loading"); return p.finally(() => document.body.classList.remove("oec-loading")); };
  /* Lien public vers une page du site. Sur claude.ai, la page tourne dans un cadre : on reconstruit l’adresse publique. */
  const PUBLIC = "https://claude.ai/artifact/7cm6THQkHe7xCzbPEPxpsH";
  /* Version hébergée hors de claude.ai : outils/generer-site-web.js pose window.OEC_HORS_CLAUDE dans chaque page.
     Le lien partagé pointe alors vers la page statique correspondante (titre, description et adresse propres). */
  const VUES = { histoire: "histoire", questions: "grandes-questions", concepts: "notions", pantheon: "economistes", crises: "crises", controverses: "controverses", actualite: "actualite",
    tutorat: "tutorat", boussole: "boussole", labo: "simulateurs", entrainement: "exercices", methode: "methode", sources: "sources", parcours: "parcours", enseigner: "enseigner", apropos: "a-propos",
    familles: "familles-de-pensee", genealogie: "genealogie", frise: "histoire", chiffres: "chiffres", examens: "examens", accueil: "index",
    decouvrir: "decouvrir", comprendre: "comprendre", debattre: "debattre", "s-entrainer": "s-entrainer", economistes: "economistes", tournants: "grands-tournants" };
  const pageDe = (h) => {
    const m = h.match(/^(eco|c|q|t|parcours|methode|controverse|crise|simulateur)-(.+)$/), P = { eco: "economiste", c: "notion", q: "question", t: "tournant", parcours: "parcours", methode: "methode", controverse: "controverse", crise: "crise", simulateur: "simulateur" };
    if (m) return `${P[m[1]]}-${m[2]}.html`;
    if (h.startsWith("ex-")) return "exercices.html#" + h;
    if (h.startsWith("chiffres-")) return "chiffres.html#" + h;
    if (h.startsWith("examens-")) return "examens.html#" + h;
    return VUES[h] ? VUES[h] + ".html" : "index.html#" + h;
  };
  OEC.pageDe = pageDe;
  OEC.linkTo = (path) => window.OEC_HORS_CLAUDE
    ? location.origin + location.pathname.replace(/[^/]*$/, "") + pageDe(path)
    : (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? location.href.split("#")[0] : PUBLIC) + "#" + path;
  OEC.copyLink = (path, btn) => {
    const url = OEC.linkTo(path);
    const done = () => { const old = btn.textContent; btn.textContent = "Lien copié ✓"; setTimeout(() => (btn.textContent = old), 1800); };
    const manual = () => {               /* presse-papiers bloqué : on affiche le lien à copier */
      let f = btn.parentNode.querySelector(".lien-manuel");
      if (!f) { f = document.createElement("input"); f.className = "lien-manuel"; f.readOnly = true; btn.after(f); }
      f.value = url; f.focus(); f.select();
    };
    try { navigator.clipboard.writeText(url).then(done, manual); } catch (e) { manual(); }
  };
  /* Totaux du site, toujours calculés à partir des données. Dans la page : <span data-total="notions">51</span>
     (chiffre), data-total="notions:L" (lettres avec majuscule), data-total="notions:l" (lettres), et
     data-tpl-title="… {notions:L} …" pour une infobulle. Le chiffre écrit dans la page ne sert que si JavaScript est absent. */
  const UNITES = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
  const DIZ = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante"];
  OEC.lettres = (n, maj) => {
    let s = n < 20 ? UNITES[n] : n < 70 ? DIZ[Math.floor(n / 10)] + (n % 10 === 1 ? " et un" : n % 10 ? "-" + UNITES[n % 10] : "") : String(n);
    return maj ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  };
  const taille = (x) => (Array.isArray(x) ? x.length : x ? Object.keys(x).length : 0);
  OEC.totaux = () => ({
    economistes: taille(OEC.economists), notions: taille(OEC.concepts), questions: taille(OEC.questions), exercices: EXERCICES.reduce((a, t) => a + t.n, 0),
    fiches: taille(OEC.methode), simulateurs: taille(OEC.labNames), krachs: taille(OEC.crises), debats: taille(OEC.debates), epoques: taille(OEC.recits),
    parcours: taille(OEC.parcours && OEC.parcours.list), tournants: TOURNANTS.length
  });
  const ecrire = (cle, T) => { const [k, m] = cle.split(":"), v = T[k]; return v ? (m === "L" ? OEC.lettres(v, true) : m === "l" ? OEC.lettres(v) : String(v)) : null; };
  OEC.remplirTotaux = (root) => {
    const T = OEC.totaux(), R = root || document;
    R.querySelectorAll("[data-total]").forEach((el) => { const v = ecrire(el.dataset.total, T); if (v) el.textContent = v; });
    R.querySelectorAll("[data-tpl-title]").forEach((el) => { el.title = el.dataset.tplTitle.replace(/\{([a-z]+(?::[lL])?)\}/g, (x, c) => ecrire(c, T) || x); });
  };
  /* Encadrés « Les chiffres réels » des notices : séries proposées (la première s’affiche), pays cochés, première année */
  const CHIFFRES_DE = {
    "theorie-quantitative": { s: ["inflation"], p: ["CH", "EA", "US", "BR"] },
    "stagflation": { s: ["inflation", "croissance"], p: ["US", "GB", "FR", "JP"] },
    "courbe-phillips": { s: ["chomage", "inflation"], p: ["US", "EA", "GB"], debut: 1990 },
    "pib": { s: ["croissance", "pibhab"], p: ["CH", "US", "CN", "IN"] },
    "cycles": { s: ["croissance"], p: ["DE", "US", "JP", "GB"] },
    "politique-monetaire": { s: ["taux", "inflation"], p: ["CH", "EA", "US", "GB"], debut: 1990 },
    "trappe-liquidite": { s: ["taux"], p: ["JP", "CH", "EA", "US"], debut: 1990 },
    "r-g": { s: ["croissance", "pibhab"], p: ["US", "FR", "GB", "JP"] }
  };
  /* Arrivée directe sur une rubrique chargée à la demande : ses scripts sont téléchargés tout de suite, en parallèle
     des autres (préchargement seul ; ils s’exécutent quand la rubrique s’ouvre) */
  const A_LA_DEMANDE = { labo: ["jeux.js", "labs.js", "simulateurs-guide.js"], tutorat: ["tutorat.js"] };
  (A_LA_DEMANDE[location.hash.slice(1)] || []).forEach((f) => {
    const l = document.createElement("link"); l.rel = "preload"; l.as = "script"; l.href = f; document.head.appendChild(l);
  });
  OEC.lazy = {
    chiffresDe: (id) => CHIFFRES_DE[id],
    chiffres: () => (OEC.chiffres ? Promise.resolve() : busy(script("series.js").then(() => script("chiffres.js")))),
    script: (f) => busy(script(f)),            /* un fichier à la demande, par ex. word.js */
    noticeFile: (id) => NOTICES[id],
    hasNotice: (id) => !!NOTICES[id],
    exercises: EXERCICES,
    examens: EXAMENS,
    tournants: TOURNANTS,
    tournant(id) { const t = TOURNANTS.find((x) => x.id === id); if (!t || (OEC.tournants && OEC.tournants[id])) return Promise.resolve(); return busy(script(t.file)); },
    totalExercises: EXERCICES.reduce((a, t) => a + t.n, 0),
    /* Les notices dépendent du conteneur défini dans notices.js */
    notice(id) { const f = NOTICES[id]; if (!f || (OEC.notices && OEC.notices[id])) return Promise.resolve(); return busy(script("notices.js").then(() => script(f))); },
    portrait(id) { const f = PORTRAITS[id]; if (!f || (OEC.portraits && OEC.portraits[id])) return Promise.resolve(); return busy(script(f)); },
    theme(id) { const t = EXERCICES.find((x) => x.id === id); if (!t) return Promise.resolve(); return busy(script(t.file)); },
    labo() { return busy(Promise.all(A_LA_DEMANDE.labo.map(script))).then(() => window.OECLABS.init()); },
    ready(r) {             /* ce qu’il faut charger avant d’afficher une page */
      if (r.v === "concept" && NOTICES[r.id] && !(OEC.notices && OEC.notices[r.id])) return this.notice(r.id);
      if (r.v === "tournant" && !(OEC.tournants && OEC.tournants[r.id])) return this.tournant(r.id);
      if (r.v === "eco") {
        const p = [];
        if (PORTRAITS[r.id] && !(OEC.portraits && OEC.portraits[r.id])) p.push(this.portrait(r.id));
        if (!OEC.deep) p.push(busy(script("approfondissements.js")));          /* contexte et héritage de chaque auteur */
        return p.length ? Promise.all(p) : null;
      }
      /* Simulateurs : moteur des jeux, simulateurs et mode d’emploi, chargés et construits à la première ouverture */
      if (r.v === "labo" && !(window.OECLABS && OECLABS.pret)) return this.labo();
      /* ŒconoChat : chargé et construit à la première ouverture */
      if (r.v === "tutorat" && !(window.OECTUTOR && OECTUTOR.pret)) return busy(script("tutorat.js")).then(() => window.OECTUTOR.init());
      if (r.v === "enseigner" && !charges.has("enseigner.js")) return busy(script("jeux.js").then(() => script("enseigner.js")));
      if (r.v === "chiffres" && !OEC.chiffres) return this.chiffres();
      if (r.v === "positionnement" && !charges.has("positionnement.js")) return busy(script("positionnement.js"));
      if (r.v === "examens" && !charges.has("examens.js")) return busy(script("examens.js"));
      return null;
    }
  };
})();
