/* Œconomia, grands tournants : la sortie du communisme en Europe de l’Est et en Russie (1989-2004) (11.12.2026).
   Sujet complet, chargé à la demande (table TOURNANTS de chargement.js). */
(function () {
  const { T, S, M, fig, arrow } = OEC.pfx;
  const essentiel = (pts) => `<div class="essentiel"><span>L’essentiel</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const exo = (n, titre, enonce, corrige) => `<div class="exo-t"><b class="exo-n">Exercice ${n} · ${titre}</b>${enonce}<details class="corrige"><summary>Voir le corrigé</summary>${corrige}</details></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const B = (c) => `style="fill:${c}; font:700 12.5px Geist, sans-serif"`;
  const nb = (v) => String(v).replace(".", ",");

  /* Glossaire de secours (chaque sujet garde ses propres définitions, car il peut être ouvert seul) */
  const G = OEC.glossaire = OEC.glossaire || {};
  const g = (k, nom, def) => { if (!G[k]) G[k] = [nom, def]; };
  g("pib", "PIB", "Produit intérieur brut. Valeur de tout ce qu’un pays produit en une année. On l’utilise pour mesurer la taille d’une économie et comparer des dépenses entre elles.");
  g("inflation", "Inflation", "Hausse générale et durable des prix. Avec la même somme d’argent, on achète moins de choses.");
  g("economie-planifiee", "Économie planifiée", "Économie où l’État décide ce qu’on produit, en quelle quantité et à quel prix, selon un plan, au lieu de laisser faire le marché.");
  g("penurie", "Économie de pénurie", "Expression de l’économiste hongrois János Kornai pour décrire les économies planifiées, où les prix fixés trop bas et la mauvaise organisation font que les biens manquent en permanence, avec des files d’attente dans les magasins.");
  g("contrainte-budgetaire-molle", "Contrainte budgétaire molle", "Situation d’une entreprise qui sait que l’État ou les banques publiques la renfloueront si elle perd de l’argent. Elle a donc peu de raisons d’être efficace. L’expression vient de l’économiste hongrois János Kornai.");
  g("transition", "Transition", "Passage d’une économie planifiée à une économie de marché, avec la libéralisation des prix, la privatisation des entreprises et la création des institutions du marché.");
  g("therapie-choc", "Thérapie de choc", "Stratégie qui consiste à mener toutes les grandes réformes en même temps et très vite, plutôt que pas à pas. Elle a été appliquée en Bolivie en 1985, puis en Pologne et en Russie au début des années 1990.");
  g("gradualisme", "Gradualisme", "Stratégie de réforme pas à pas, qui garde une partie de l’ancien système pendant que le nouveau se met en place, par opposition à la thérapie de choc.");
  g("liberalisation-prix", "Libéralisation des prix", "Suppression des prix fixés par l’État. Les prix sont alors déterminés par l’offre et la demande.");
  g("epargne-forcee", "Épargne forcée", "Argent que les ménages accumulent faute de pouvoir le dépenser, parce que les magasins sont vides. Les économistes parlent aussi de surplus monétaire.");
  g("privatisation", "Privatisation", "Vente par l’État de tout ou partie d’une entreprise publique à des actionnaires privés.");
  g("bons-privatisation", "Bons de privatisation", "Titres distribués gratuitement ou presque aux citoyens, qu’ils peuvent échanger contre des actions des entreprises privatisées. On parle aussi de privatisation par coupons.");
  g("oligarque", "Oligarque", "En Russie, homme d’affaires devenu très riche dans les années 1990, souvent en rachetant à bas prix de grandes entreprises publiques grâce à ses liens avec le pouvoir.");
  g("calcul-economique", "Calcul économique", "Comparaison des coûts et des avantages de différents usages des ressources. Mises et Hayek soutenaient qu’elle est impossible sans prix de marché.");
  g("convertibilite", "Monnaie convertible", "Monnaie que chacun peut échanger librement contre des monnaies étrangères, sans autorisation de l’État.");
  g("defaut", "Défaut de paiement", "Situation d’un emprunteur, entreprise ou État, qui ne rembourse pas ses dettes à l’échéance prévue.");
  g("devaluation", "Dévaluation", "Baisse de la valeur d’une monnaie par rapport aux monnaies étrangères. Les importations deviennent plus chères et les exportations meilleur marché.");
  g("esperance-vie", "Espérance de vie", "Nombre moyen d’années qu’un nouveau-né peut espérer vivre si les conditions de mortalité de l’année restent les mêmes.");

  /* =====================================================================
     Figure 1. Une économie de pénurie
     ===================================================================== */
  const figPenurie = fig(330, (() => {
    const box = (x, y, w, t, st, c) => `<rect x="${x}" y="${y}" width="${w}" height="54" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:1.8"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" ${B("var(--ink)")}>${t}</text><text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" ${S}>${st}</text>`;
    let s = `<text x="20" y="24" ${T}>Pourquoi les économies planifiées manquaient de tout</text>`;
    s += box(20, 50, 280, "Prix fixés par l’État", "trop bas, inchangés pendant des années", "var(--serial)");
    s += box(340, 50, 280, "Entreprises jugées sur le plan", "produire la quantité, pas ce que veulent les gens", "var(--serial)");
    s += box(20, 150, 280, "Demande supérieure à l’offre", "files d’attente, rationnement, marché noir", "var(--plum)");
    s += box(340, 150, 280, "Contrainte budgétaire molle", "l’État renfloue les entreprises en perte", "var(--plum)");
    s += arrow(160, 106, 160, 146, "var(--ink-soft)") + arrow(480, 106, 480, 146, "var(--ink-soft)");
    s += box(150, 248, 340, "Pénurie permanente et peu d’innovation", "l’argent s’accumule faute de pouvoir le dépenser", "var(--gold)");
    s += arrow(160, 206, 260, 244, "var(--ink-soft)") + arrow(480, 206, 380, 244, "var(--ink-soft)");
    return s;
  })(), "János Kornai a décrit en 1980 ces économies comme des économies de pénurie. Les prix ne signalent ni ce qui manque ni ce qui est en trop, et les entreprises en perte ne disparaissent jamais. Schéma d’Œconomia d’après Kornai, <i>Economics of Shortage</i>, 1980.", "Schéma : les prix fixés trop bas créent une demande supérieure à l’offre ; les entreprises jugées sur le plan et renflouées en cas de perte ne s’adaptent pas ; il en résulte une pénurie permanente et peu d’innovation.");

  /* =====================================================================
     Figure 2. La production en 1998 par rapport à 1989
     ===================================================================== */
  const PROD = [["Pologne", 117], ["Slovénie", 104], ["Hongrie", 95], ["Rép. tchèque", 95], ["Estonie", 80], ["Russie", 55], ["Ukraine", 37]];
  const figProd = fig(330, (() => {
    const L = 120, R = 600, X = (v) => L + v * (R - L) / 130;
    let s = `<text x="20" y="24" ${T}>PIB réel en 1998, indice 100 en 1989</text>`;
    [0, 25, 50, 75, 100, 125].forEach((v) => { s += `<line x1="${X(v)}" y1="40" x2="${X(v)}" y2="282" style="stroke:var(--line)"/><text x="${X(v)}" y="298" text-anchor="middle" ${M}>${v}</text>`; });
    s += `<line x1="${X(100)}" y1="40" x2="${X(100)}" y2="282" style="stroke:var(--ink-soft); stroke-width:1.5"/>`;
    PROD.forEach(([p, v], i) => {
      const y = 48 + i * 33, c = v >= 100 ? "var(--gold)" : v >= 80 ? "var(--plum)" : "var(--serial)";
      s += `<text x="${L - 8}" y="${y + 17}" text-anchor="end" style="fill:var(--ink); font:600 12px Geist, sans-serif">${p}</text>`;
      s += `<rect x="${L}" y="${y}" width="${X(v) - L}" height="24" rx="3" style="fill:${c}; opacity:.85"><title>${p} : environ ${v}</title></rect><text x="${X(v) + 6}" y="${y + 17}" ${M}>${v}</text>`;
    });
    s += `<text x="${R}" y="320" text-anchor="end" ${M}>au-dessus de 100, la production a dépassé son niveau de 1989</text>`;
    return s;
  })(), "Tous les pays connaissent une forte récession au début de la transition. Neuf ans plus tard, la Pologne a dépassé son niveau de 1989, alors que la production russe a presque diminué de moitié et celle de l’Ukraine de près des deux tiers. Ordres de grandeur arrondis, d’après la BERD, <i>Transition Report</i>, 1999.", "Graphique en barres : en 1998, le PIB réel vaut environ 117 % de son niveau de 1989 en Pologne, 104 % en Slovénie, 95 % en Hongrie et en République tchèque, 80 % en Estonie, 55 % en Russie et 37 % en Ukraine.");

  /* =====================================================================
     Figure 3. Quatre façons de privatiser
     ===================================================================== */
  const figPriv = fig(340, (() => {
    const W = 145;
    let s = `<text x="20" y="24" ${T}>Quatre façons de privatiser des milliers d’entreprises</text>`;
    const cols = [
      ["Bons distribués", "Rép. tchèque, Russie", "var(--gold)", ["Chaque citoyen reçoit", "des bons à échanger", "contre des actions.", "Rapide et populaire,", "mais des fonds et des", "dirigeants rachètent", "vite les bons."]],
      ["Vente à des", "Hongrie, Estonie", "var(--plum)", ["Les entreprises sont", "vendues, souvent à des", "groupes étrangers.", "Plus lent, mais apporte", "capitaux, techniques", "et gestion moderne."]],
      ["Une agence d’État", "Allemagne de l’Est", "var(--note)", ["La Treuhand vend,", "restructure ou ferme", "les entreprises d’État.", "Très coûteux, beaucoup", "de fermetures,", "chômage massif."]],
      ["Prêts contre", "Russie, 1995-1996", "var(--serial)", ["L’État emprunte à des", "banquiers en gageant", "ses grandes entreprises,", "puis les leur laisse", "à bas prix. Naissance", "des oligarques."]]
    ];
    const sub = ["", "investisseurs", "", "actions"];
    cols.forEach(([t, pays, c, lines], i) => {
      const x = 20 + i * (W + 8);
      s += `<rect x="${x}" y="44" width="${W}" height="270" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:1.8"/>`;
      s += `<text x="${x + W / 2}" y="68" text-anchor="middle" ${B(c)}>${t}</text>${sub[i] ? `<text x="${x + W / 2}" y="84" text-anchor="middle" ${B(c)}>${sub[i]}</text>` : ""}`;
      s += `<text x="${x + W / 2}" y="104" text-anchor="middle" style="fill:var(--ink-soft); font:italic 11px Geist, sans-serif">${pays}</text>`;
      lines.forEach((l, k) => { s += `<text x="${x + 10}" y="${132 + k * 22}" style="fill:var(--ink); font:500 11.5px Geist, sans-serif">${l}</text>`; });
    });
    return s;
  })(), "Chaque pays a choisi sa méthode, ou un mélange de plusieurs. Les ventes à des investisseurs extérieurs, plus lentes, ont souvent donné de meilleurs résultats que la distribution de bons, qui laissait les entreprises aux mains de leurs anciens dirigeants. Schéma d’Œconomia.", "Quatre colonnes : distribution de bons en République tchèque et en Russie ; vente à des investisseurs, souvent étrangers, en Hongrie et en Estonie ; agence Treuhand en Allemagne de l’Est ; prêts contre actions en Russie en 1995-1996.");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["fin-communisme"] = {
    auteurs: ["hayek", "mises", "marx", "stiglitz"],
    notions: ["equilibre-general", "institutions-inclusives", "theorie-quantitative", "rente", "alea-moral"],
    liens: { questions: ["etat", "inegalites"], crises: [], lab: 5, tournants: ["chine", "consensus-washington", "thatcher-reagan", "hyperinflation-1923"] },
    quiz: { theme: "etat", quiz: [
      { q: "Pourquoi les magasins des économies planifiées étaient-ils souvent vides ?", o: ["Parce que les ménages n’avaient pas d’argent à dépenser", "Parce que les prix, fixés trop bas, ne reflétaient pas la demande", "Parce que ces pays exportaient toute leur production à l’Ouest", "Parce que la publicité pour les produits était interdite"], c: 1,
        e: "Les prix étaient fixés par l’État et changeaient rarement. Beaucoup de biens étaient trop bon marché par rapport à ce que les gens voulaient acheter, et les entreprises produisaient pour remplir le plan, pas pour satisfaire les clients. Les ménages avaient au contraire de l’argent qu’ils ne pouvaient pas dépenser. János Kornai a parlé d’économie de pénurie." },
      { q: "Que s’est-il passé en Russie quand les prix ont été libérés en janvier 1992 ?", o: ["Ils ont baissé, car les magasins se sont remplis d’un coup", "Ils sont restés stables grâce au contrôle de la banque centrale", "Ils ont été fixés de nouveau par l’État dès février", "Ils ont été multipliés par plus de vingt en un an"], c: 3,
        e: "Libérés d’un coup, les prix ont rejoint ce que les gens étaient prêts à payer, et la banque centrale a continué de créer beaucoup de monnaie. L’inflation a dépassé 2 500 % en 1992. L’épargne accumulée pendant des années, faute de pouvoir la dépenser, a perdu presque toute sa valeur." },
      { q: "Qu’appelle-t-on la privatisation par bons, pratiquée en République tchèque et en Russie ?", o: ["La distribution aux citoyens de titres échangeables contre des actions", "La vente des entreprises aux enchères à des groupes étrangers", "La fermeture des entreprises jugées non rentables par l’État", "Le transfert gratuit des entreprises aux syndicats ouvriers"], c: 0,
        e: "Chaque citoyen recevait des bons, gratuitement ou presque, qu’il pouvait échanger contre des actions des entreprises privatisées. La méthode était rapide et semblait juste. Mais beaucoup de citoyens ont revendu leurs bons à bas prix, et les entreprises sont souvent restées aux mains de leurs anciens dirigeants ou de quelques investisseurs." },
      { q: "Selon Mises et Hayek, pourquoi une économie planifiée ne peut-elle pas bien fonctionner ?", o: ["Les planificateurs fixent des objectifs trop ambitieux", "L’État manque d’ordinateurs assez puissants", "Sans prix de marché, on ne sait pas ce qui est rare", "Les ouvriers refusent de travailler sans propriété"], c: 2,
        e: "Dans les années 1920 et 1930, Ludwig von Mises puis Friedrich Hayek soutiennent que les prix de marché rassemblent une information dispersée entre des millions de personnes, sur ce qui manque et ce qui est en trop. Sans eux, le planificateur ne peut pas savoir comment utiliser au mieux les ressources. C’est le débat sur le calcul économique." },
      { q: "Pourquoi la Pologne s’en est-elle mieux sortie que la Russie, selon de nombreux économistes ?", o: ["Parce qu’elle a réformé bien plus lentement que la Russie", "Parce qu’elle disposait de bien plus de pétrole que la Russie", "Parce qu’elle a privatisé ses grandes entreprises par bons, très vite", "Grâce à des institutions plus solides et à l’ancrage européen"], c: 3,
        e: "La Pologne avait gardé une agriculture privée et des souvenirs plus récents de l’économie de marché. Elle a construit des institutions plus solides, et la perspective d’entrer dans l’Union européenne a fixé un cap et des règles. En Russie, l’État s’est affaibli, les privatisations ont profité à quelques-uns, et la corruption s’est installée. La Pologne a pourtant réformé aussi vite que la Russie, mais privatisé ses grandes entreprises plus lentement." }
    ]},
    html: `
${essentiel([
  "À la fin des années 1980, les économies planifiées d’Europe de l’Est et d’URSS s’essoufflent. Les magasins manquent de tout, la technologie prend du retard et les dettes s’accumulent.",
  "En 1989, les régimes communistes tombent en Europe de l’Est. En 1991, l’URSS disparaît. Près de 400 millions de personnes doivent passer en quelques années d’une économie planifiée à une économie de marché.",
  "Trois chantiers attendent les réformateurs : libérer les prix et stabiliser la monnaie, privatiser des dizaines de milliers d’entreprises et bâtir les institutions du marché. Certains pays choisissent la thérapie de choc, d’autres vont plus lentement.",
  "Tous les pays connaissent une forte récession. Les pays d’Europe centrale, comme la Pologne, retrouvent la croissance au bout de quelques années et entrent dans l’Union européenne en 2004 ; la Russie et l’Ukraine, elles, s’enfoncent dans une crise beaucoup plus longue, marquée par l’essor des oligarques.",
  "Les économistes débattent encore. Faut-il réformer vite ou lentement ? Et faut-il d’abord privatiser, ou d’abord bâtir les institutions qui font fonctionner un marché ?"
])}

<h3>Des économies qui s’essoufflent</h3>
<p>En 1985, un tiers de l’humanité vit dans un pays communiste. En URSS et dans les pays d’Europe de l’Est qu’elle domine depuis 1945, la Pologne, la Tchécoslovaquie, la Hongrie, l’Allemagne de l’Est, la Roumanie et la Bulgarie, l’économie est planifiée. Concrètement, l’État possède presque toutes les entreprises, et un organisme central fixe chaque année ce que chaque usine doit produire, avec quelles matières premières, à quels prix et pour quels clients.</p>
<p>Et le système a d’abord donné des résultats. L’URSS s’est industrialisée en quelques décennies, a gagné la guerre contre l’Allemagne nazie et envoyé le premier homme dans l’espace en 1961. Dans les années 1950 et 1960, la croissance soviétique impressionne, et beaucoup pensent que l’URSS pourrait rattraper les États-Unis.</p>
<p>Mais à partir des années 1970, la machine ralentit. Les dirigeants soviétiques parleront eux-mêmes plus tard de « stagnation ». Que s’est-il passé ? Trois problèmes se combinent.</p>
<p><b>La pénurie.</b> Fixés par l’État, les prix changent rarement, si bien que beaucoup de biens sont bien trop bon marché par rapport à la demande. Les files d’attente devant les magasins font partie du quotidien, et pour obtenir une voiture, il faut parfois attendre dix ans. L’économiste hongrois János Kornai décrit en 1980 ces économies comme des <dfn data-g="penurie">économies de pénurie</dfn>.</p>
${figPenurie}
<p><b>L’absence d’incitations.</b> Les entreprises sont jugées sur la quantité produite, pas sur la qualité ni sur ce que veulent les clients. Une usine de clous jugée au poids fabrique de gros clous lourds ; une usine jugée au nombre fabrique de minuscules clous inutilisables. Et les entreprises en perte ne font jamais faillite, puisque l’État les renfloue, ce que Kornai appelle la <dfn data-g="contrainte-budgetaire-molle">contrainte budgétaire molle</dfn>. C’est une forme d’<a href="#c-alea-moral">aléa moral</a> : protégée contre les pertes, l’entreprise fait moins d’efforts pour les éviter.</p>
<p><b>Le retard technologique.</b> L’économie planifiée sait construire des barrages et des aciéries, mais elle innove peu dans les biens de consommation et l’informatique, et l’écart avec l’Occident se creuse. Pour moderniser leur industrie et soutenir la consommation, les pays d’Europe de l’Est empruntent massivement à l’Ouest dans les années 1970. La facture arrive vite. Dès 1981, la Pologne ne peut plus payer sa dette.</p>
<h4>Un vieux débat, le calcul économique</h4>
<p>Le débat est ancien. Dès les années 1920, l’économiste autrichien <a href="#eco-mises">Ludwig von Mises</a> avait soutenu qu’une économie planifiée ne pouvait pas fonctionner, car sans prix de marché, le planificateur ne sait pas ce qui est rare et ce qui est abondant. Il ne peut pas faire de <dfn data-g="calcul-economique">calcul économique</dfn>, c’est-à-dire comparer les coûts des différents usages des ressources. En 1945, <a href="#eco-hayek">Friedrich Hayek</a> ajoute que les prix rassemblent une information dispersée entre des millions de personnes, que personne ne pourrait centraliser.</p>
<p>Des économistes socialistes, comme le Polonais Oskar Lange, avaient répondu qu’un planificateur pourrait imiter le marché en ajustant les prix par tâtonnement. L’idée est simple. Le planificateur annonce des prix, puis observe : s’il voit des files d’attente devant un produit, c’est que le prix est trop bas, et il l’augmente ; s’il voit des stocks s’accumuler, il le baisse. Il reproduit ainsi le travail du marché décrit par la théorie de l’<a href="#c-equilibre-general">équilibre général</a>, sans propriétaires privés. À quoi Mises et Hayek répondaient qu’un bureau central ne pourrait jamais ajuster assez vite des millions de prix, ni connaître les coûts que seuls les entrepreneurs découvrent sur le terrain.</p>
<p>Pour beaucoup, l’effondrement de 1989 a tranché ce débat. Les héritiers de Lange objectent cependant que l’URSS n’a jamais appliqué son modèle de prix ajustés par tâtonnement.</p>

<h3>1985-1991, l’effondrement</h3>
<p>En 1985, Mikhaïl Gorbatchev devient le dirigeant de l’URSS. Il lance la perestroïka, la « restructuration », qui donne un peu plus d’autonomie aux entreprises et autorise de petites entreprises privées, et la glasnost, la « transparence », qui libère la parole. Le problème, c’est que les réformes s’arrêtent à mi-chemin. Les prix restent fixés, l’État continue de financer les entreprises par la création de monnaie, et les pénuries s’aggravent. À cela s’ajoute la chute du prix du pétrole en 1986, qui prive l’URSS de devises.</p>
<p>En 1989, les régimes communistes d’Europe de l’Est tombent les uns après les autres, presque sans violence, sauf en Roumanie. En Pologne, le syndicat Solidarité, réduit à la clandestinité depuis 1981, remporte presque tous les sièges ouverts à l’opposition lors des élections partiellement libres de juin. Le 9 novembre, le mur de Berlin s’ouvre. Moins d’un an plus tard, le 3 octobre 1990, l’Allemagne est réunifiée. Puis, le 26 décembre 1991, l’URSS est dissoute et laisse la place à quinze États indépendants, dont la Russie, l’Ukraine et les pays baltes.</p>
<p>Près de 400 millions de personnes doivent passer en quelques années d’une économie planifiée à une économie de marché. C’est la <dfn data-g="transition">transition</dfn>. Personne n’avait jamais tenté l’expérience à cette échelle. Une plaisanterie de l’époque résumait le défi : on sait transformer un aquarium en soupe de poissons, mais personne ne sait refaire un aquarium avec une soupe de poissons.</p>

<h3>Les trois chantiers de la transition</h3>
<h4>Libérer les prix et stabiliser la monnaie</h4>
<p>La <dfn data-g="liberalisation-prix">libéralisation des prix</dfn> doit mettre fin aux pénuries. Mais elle bute sur un obstacle. Pendant des années, les ménages ont accumulé de l’argent qu’ils ne pouvaient pas dépenser, faute de biens à acheter. C’est l’<dfn data-g="epargne-forcee">épargne forcée</dfn>. Quand les prix sont libérés, cet argent se précipite sur les biens disponibles et les prix s’envolent. Et si la banque centrale continue de créer de la monnaie pour financer l’État et les entreprises, l’<dfn data-g="inflation">inflation</dfn> s’installe, comme le prédit la <a href="#c-theorie-quantitative">théorie quantitative de la monnaie</a>.</p>
<p>Prenons un exemple simple. Imaginons une ville où l’on trouve 100 manteaux à vendre, au prix officiel de 100 roubles. Les habitants ont mis de côté 40 000 roubles qu’ils aimeraient dépenser en manteaux. Au prix officiel, ils voudraient donc en acheter 400, alors qu’il n’y en a que 100. D’où les files d’attente. Si le prix est libéré, il monte jusqu’à ce que les acheteurs ne réclament plus que les 100 manteaux disponibles, ici vers 400 roubles. Les files disparaissent, mais l’épargne achète quatre fois moins.</p>
<p>Cette hausse ne se produit qu’une fois, et elle corrige les prix trop bas de l’ancien système. Le vrai danger vient ensuite. Si la banque centrale continue de créer de la monnaie, les ménages ont toujours plus de roubles face au même nombre de manteaux, et les prix montent encore, mois après mois. La hausse unique devient une inflation durable.</p>
<p>Il faut donc en même temps réduire le déficit de l’État, cesser de financer les entreprises en perte et contrôler la création de monnaie. C’est ce qu’on appelle la stabilisation.</p>
<h4>Privatiser</h4>
<p>Il faut transférer à des propriétaires privés des dizaines de milliers d’entreprises, des épiceries aux combinats géants de plusieurs dizaines de milliers d’ouvriers. Mais qui peut les acheter ? Les ménages ont peu d’épargne, et elle est souvent laminée par l’inflation. Les étrangers, eux, peuvent certes racheter les meilleures entreprises, mais vendre tout le pays aux étrangers est politiquement difficile. Chaque pays invente donc sa méthode.</p>
${figPriv}
<h4>Bâtir les institutions du marché</h4>
<p>Un marché ne fonctionne pas tout seul. Il faut des droits de propriété sûrs, des tribunaux pour faire respecter les contrats, une loi sur les faillites, des banques qui évaluent les risques, une bourse surveillée, un impôt qui fonctionne et une administration honnête. Or, dans les pays de l’Est, presque tout est à construire. Pour les aider, une quarantaine de pays, dont ceux de l’Est eux-mêmes, fondent en 1990 la Banque européenne pour la reconstruction et le développement, la BERD, qui ouvre ses portes à Londres en avril 1991.</p>

<h3>Thérapie de choc ou gradualisme ?</h3>
<p>Vaut-il mieux arracher le pansement d’un coup ou le décoller doucement ? Sur la méthode, économistes et gouvernements se divisent. Les partisans de la <dfn data-g="therapie-choc">thérapie de choc</dfn>, comme l’Américain Jeffrey Sachs ou le Polonais Leszek Balcerowicz, veulent tout faire très vite, tant que la population soutient les réformes. Une réforme lente, disent-ils, laisse aux anciens dirigeants le temps de s’organiser pour la bloquer.</p>
<p>En face, les partisans du <dfn data-g="gradualisme">gradualisme</dfn> préfèrent avancer pas à pas, pour limiter le coût social et laisser aux institutions le temps de se construire. Ils citent l’exemple de la Chine (voir le grand tournant <a href="#t-chine">sur la Chine</a>).</p>
<h4>La Pologne, le choc qui réussit</h4>
<p>Le 1er janvier 1990, le ministre des Finances Leszek Balcerowicz applique d’un coup un programme radical. Il libère presque tous les prix, rend le złoty <dfn data-g="convertibilite">convertible</dfn>, réduit fortement les subventions et le déficit, et ouvre le pays au commerce. Le choc est rude. Les prix bondissent, et l’inflation dépasse 500 % en moyenne en 1990 avant de refluer. La production recule fortement en 1990 et 1991, et le chômage monte jusqu’à plus de 16 % en 1993.</p>
<p>Pourtant, les magasins se remplissent en quelques semaines, et des centaines de milliers de petites entreprises privées voient le jour. Dès 1992, la Pologne retrouve la croissance, et en 1996, elle devient le premier pays de la région à dépasser son niveau de production de 1989. Elle ne va cependant pas vite en tout, puisqu’elle privatise plus lentement ses grandes entreprises, souvent en les vendant à des investisseurs, et bâtit peu à peu ses institutions.</p>
<p>Ce bilan reste discuté. Ses critiques, comme l’ancien ministre des Finances Grzegorz Kołodko, jugent que le choc initial a été plus brutal que nécessaire. Selon eux, le redressement doit beaucoup aux corrections plus graduelles apportées après 1993.</p>
<h4>L’Allemagne de l’Est, un cas à part</h4>
<p>L’Allemagne de l’Est suit un chemin unique, puisqu’elle est absorbée par l’Allemagne de l’Ouest. Le 1er juillet 1990, l’union monétaire remplace le mark est-allemand par le deutsche mark, au taux de un pour un pour les salaires. Ce choix politique protège le pouvoir d’achat des ménages de l’Est, mais il rend les entreprises de l’Est, peu productives, incapables de vendre à des prix compétitifs.</p>
<p>Imaginons une usine de l’Est qui payait ses ouvriers 1 000 marks est-allemands par mois. Du jour au lendemain, elle doit verser 1 000 deutsche marks, une monnaie forte, alors que ses ouvriers produisent bien moins que ceux de l’Ouest. Ses produits coûtent presque aussi cher que ceux de l’Ouest, sans être aussi bons. Et ses clients habituels d’Europe de l’Est n’ont pas de deutsche marks pour les payer.</p>
<p>C’est une agence publique, la Treuhandanstalt, qui reprend environ 8 500 entreprises, employant plus de 4 millions de personnes. En quatre ans, elle les vend, les restructure ou les ferme. Fin 1994, les entreprises privatisées ne comptent plus qu’environ 1,5 million d’emplois. La production industrielle s’effondre, et le chômage dépasse longtemps 15 % dans l’Est. L’Allemagne de l’Ouest transfère pendant des décennies des sommes considérables pour soutenir la reconstruction.</p>
<h4>La Russie, la transition qui dérape</h4>
<p>Le 2 janvier 1992, le gouvernement de Boris Eltsine, avec le jeune réformateur Iegor Gaïdar, libère la plupart des prix. Mais la banque centrale continue de prêter massivement aux entreprises et aux autres républiques de l’ancienne URSS. L’inflation dépasse 2 500 % en 1992, ce qui veut dire que les prix sont multipliés par environ 26 en un an. En d’autres termes, ce qui coûtait 1 rouble en décembre 1991 en coûte environ 26 un an plus tard.</p>
<p>Pourquoi la banque centrale continue-t-elle de prêter ? Privées de subventions, beaucoup d’entreprises d’État ne peuvent plus payer leurs salaires, et les laisser fermer d’un coup jetterait des millions de personnes au chômage. Sous la pression des directeurs et du Parlement, la banque centrale leur prête donc de l’argent qu’elle crée. Or, plus de monnaie pour la même quantité de biens, c’est plus d’inflation. Et l’épargne de toute une vie disparaît en quelques mois.</p>
<p>La privatisation, elle, est menée au pas de charge par Anatoli Tchoubaïs. En 1992, chaque citoyen reçoit des <dfn data-g="bons-privatisation">bons de privatisation</dfn> d’une valeur nominale, c’est-à-dire inscrite sur le bon, de 10 000 roubles. Beaucoup les revendent pour quelques bouteilles de vodka ou un peu d’argent, et les entreprises passent souvent aux mains de leurs anciens dirigeants.</p>
<p>Comment est-ce possible ? Les salariés et les dirigeants peuvent acheter à prix réduit une grande partie des actions de leur propre entreprise. Les ouvriers, souvent payés avec des mois de retard, revendent ensuite leurs actions au directeur pour un peu d’argent liquide, tandis que des fonds rachètent des bons dans la rue, très bon marché. Aucune loi ne protège encore les petits actionnaires, et personne ne publie d’informations fiables sur la valeur des entreprises. Dès lors, ceux qui ont de l’argent, des informations ou du pouvoir dans l’usine rassemblent les actions entre quelques mains. L’exercice 2 suit ce mécanisme pas à pas.</p>
<p>En 1995 et 1996, l’État, à court d’argent, organise l’opération « prêts contre actions ». Il emprunte à quelques grands banquiers en leur donnant en gage les actions des plus grandes entreprises du pays, le pétrole, le nickel, l’aluminium. Comme l’État ne rembourse pas, les banquiers gardent les entreprises, achetées à une fraction de leur valeur lors d’enchères arrangées. C’est ainsi que naissent les <dfn data-g="oligarque">oligarques</dfn>, qui contrôlent une part énorme de l’économie et pèsent sur la politique.</p>
<p>Les économistes parlent de <a href="#c-rente">rente</a> pour désigner un revenu obtenu non pas en produisant mieux, mais grâce à une position privilégiée. Acheter au prix du plan pour revendre au prix du marché, obtenir une licence d’exportation ou gagner une enchère arrangée en sont autant d’exemples. Et quand chercher une rente rapporte plus que créer une entreprise, les plus habiles dépensent leur énergie dans les couloirs du pouvoir plutôt que dans la production.</p>
<p>La production russe recule pendant presque toute la décennie. En août 1998, la Russie fait <dfn data-g="defaut">défaut</dfn> sur sa dette intérieure et <dfn data-g="devaluation">dévalue</dfn> le rouble. Les conséquences sociales sont dramatiques. L’<dfn data-g="esperance-vie">espérance de vie</dfn> des hommes tombe d’environ 64 ans en 1990 à environ 58 ans en 1994. Six ans de moins en quatre ans seulement, une chute sans précédent en temps de paix dans un pays industrialisé.</p>
${figProd}

<h3>Les résultats</h3>
<p><b>La récession de transition.</b> Tous les pays voient leur production chuter au début de la transition. Les anciennes entreprises s’effondrent avant que les nouvelles ne prennent le relais, et les liens commerciaux entre les pays du bloc soviétique se rompent. Il faut dire qu’une partie de la production n’avait aucune valeur, comme ces machines que personne ne voulait acheter.</p>
<p>Un exemple aide à comprendre cette désorganisation. Prenons une usine de tracteurs, qui dépend de dizaines de fournisseurs, pour l’acier, les moteurs, les pneus ou les vitres. Sous le plan, l’État obligeait chacun à livrer. Une fois le plan disparu, un fournisseur peut préférer vendre ailleurs, plus cher, ou fermer. Or, il suffit qu’un seul manque à l’appel pour que toute la chaîne s’arrête, et aucun contrat sûr ni tribunal ne remplace encore l’ancienne obligation. Les économistes Olivier Blanchard et Michael Kremer ont appelé ce phénomène la « désorganisation ».</p>
<p><b>Deux groupes de pays.</b> Les pays d’Europe centrale et les pays baltes, la Pologne, la République tchèque, la Hongrie, la Slovaquie, la Slovénie, l’Estonie, la Lettonie et la Lituanie, retrouvent la croissance au milieu des années 1990. Ils entrent dans l’Union européenne le 1er mai 2004, suivis de la Roumanie et de la Bulgarie en 2007. Au milieu des années 2020, plusieurs d’entre eux ont un revenu par habitant proche de celui des pays d’Europe du Sud.</p>
<p>À l’inverse, la Russie, l’Ukraine et la plupart des anciennes républiques soviétiques connaissent une crise beaucoup plus longue. La Russie ne retrouve son niveau de production de 1990 qu’à la fin des années 2000, portée par la hausse du prix du pétrole.</p>
<p><b>Les inégalités.</b> Les inégalités augmentent partout, mais de façon très différente. Elles restent modérées en Europe centrale ; elles explosent en Russie, où le coefficient de Gini des revenus passe d’environ 0,26 à la fin des années 1980 à plus de 0,4 au milieu des années 1990.</p>
<p><b>La liberté.</b> La transition n’est pas seulement économique. La plupart des pays d’Europe centrale deviennent des démocraties stables. En Russie, en revanche, après les années chaotiques de la décennie 1990, le pouvoir se concentre de nouveau à partir de l’arrivée de Vladimir Poutine en 2000.</p>

<h3>Ce qu’en disent les économistes aujourd’hui</h3>
<p><b>La vitesse ne suffit pas à tout expliquer.</b> Le débat entre thérapie de choc et gradualisme a longtemps dominé. Il bute pourtant sur un paradoxe : la Pologne, qui a choisi le choc, a réussi, et la Russie, qui l’a aussi choisi, a échoué. Pour beaucoup d’économistes, ce qui compte n’est pas seulement la vitesse, mais l’ordre des réformes, la qualité des institutions et la capacité de l’État à faire respecter les règles.</p>
<p><b>Les institutions d’abord.</b> <a href="#eco-stiglitz">Joseph Stiglitz</a>, économiste en chef de la Banque mondiale de 1997 à 2000, a vivement critiqué la thérapie de choc appliquée en Russie avec l’appui du FMI et du Trésor américain. Selon lui, on a privatisé avant d’avoir des lois, des tribunaux et une surveillance des marchés, ce qui a permis à quelques-uns de s’approprier les richesses du pays. Gérard Roland a montré quant à lui que le gradualisme pouvait être plus sûr politiquement, en créant d’abord des gagnants qui soutiennent les réformes suivantes.</p>
<p><b>La défense des réformateurs.</b> En face, les réformateurs, comme Jeffrey Sachs, Anders Åslund ou Andrei Shleifer, répondent que la Russie n’a pas vraiment appliqué la thérapie de choc. La banque centrale a continué de financer les entreprises, le déficit est resté élevé, et les réformes ont été bloquées par le Parlement et les anciens dirigeants. Pour eux, le problème n’était pas trop de réformes, mais trop peu. Ils soulignent aussi que l’aide occidentale à la Russie a été bien plus faible que ce que demandaient les réformateurs.</p>
<p><b>Le point d’ancrage européen.</b> La perspective d’entrer dans l’Union européenne a joué un rôle décisif pour l’Europe centrale. Elle a fixé un cap, imposé des règles sur la justice, la concurrence et la corruption, et attiré les investisseurs. La Russie et l’Ukraine, elles, n’avaient pas cet ancrage.</p>
<p><b>Le poids de l’héritage.</b> Tous les pays ne partaient pas du même point. Ceux d’Europe centrale avaient connu le communisme pendant quarante ans, la Russie pendant plus de soixante-dix. Les premiers avaient gardé des souvenirs de l’économie de marché, parfois une agriculture privée, comme en Pologne, et ils étaient plus proches de l’Europe de l’Ouest. Ces différences de départ expliquent une partie des écarts.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste ouvert"], [
  ["Les économies planifiées n’ont pas su rivaliser avec les économies de marché, notamment pour la consommation et l’innovation.", "La planification peut-elle être utile dans certains domaines, ou un tâtonnement par les prix aurait-il pu sauver le socialisme, comme le pensait Lange ?"],
  ["Tous les pays ont connu une forte récession au début de la transition, mais les pays d’Europe centrale ont retrouvé la croissance bien plus vite que la Russie et l’Ukraine.", "La Russie a-t-elle échoué à cause d’une thérapie de choc trop brutale, ou de réformes appliquées à moitié ?"],
  ["Privatiser sans institutions solides a permis la captation des grandes entreprises par quelques-uns, notamment en Russie.", "Fallait-il attendre d’avoir bâti les institutions avant de privatiser, au risque de voir les réformes bloquées ?"]
])}

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["1920", "Ludwig von Mises sur l’impossibilité du calcul économique en régime socialiste."],
  ["1945", "Hayek, « L’utilisation de l’information dans la société »."],
  ["1980", "Kornai publie <i>Economics of Shortage</i>. Naissance de Solidarité en Pologne."],
  ["1985", "Gorbatchev arrive au pouvoir. Perestroïka et glasnost."],
  ["Juin 1989", "Victoire de Solidarité aux élections polonaises."],
  ["9 novembre 1989", "Chute du mur de Berlin."],
  ["1er janvier 1990", "Plan Balcerowicz en Pologne."],
  ["1er juillet 1990", "Union monétaire allemande."],
  ["3 octobre 1990", "Réunification de l’Allemagne."],
  ["Avril 1991", "La BERD commence ses activités."],
  ["26 décembre 1991", "Dissolution de l’URSS."],
  ["2 janvier 1992", "Libéralisation des prix en Russie."],
  ["1992-1994", "Privatisation par bons en Russie et en République tchèque."],
  ["1995-1996", "Prêts contre actions en Russie."],
  ["Août 1998", "Défaut et dévaluation en Russie."],
  ["1er mai 2004", "Entrée de huit pays d’Europe centrale et orientale dans l’Union européenne."],
  ["2007", "Entrée de la Roumanie et de la Bulgarie."]
])}

<h3>S’exercer</h3>
${exo(1, "L’épargne forcée · découverte", `<p>Une famille russe a épargné 20 000 roubles en 1991, parce qu’elle ne trouvait rien à acheter. Un manteau coûte alors 400 roubles au prix officiel, quand on en trouve.</p>
<ol><li>Combien de manteaux l’épargne permet-elle d’acheter en 1991, au prix officiel ?</li><li>En 1992, les prix sont multipliés par 26 en moyenne. Combien coûte maintenant le manteau ? Combien de manteaux l’épargne permet-elle d’acheter ?</li><li>Quelle part de son pouvoir d’achat l’épargne a-t-elle perdue ?</li><li>Pourquoi parle-t-on d’épargne forcée ? Pourquoi la libéralisation des prix a-t-elle provoqué une si forte inflation ?</li></ol>`,
`<ol><li>20 000 ÷ 400 = <b>50 manteaux</b>, s’il y en avait dans les magasins.</li><li>Le manteau coûte 400 × 26 = <b>10 400 roubles</b>. L’épargne permet d’acheter 20 000 ÷ 10 400 ≈ <b>1,9 manteau</b>.</li><li>Elle ne vaut plus que 1 ÷ 26 ≈ 4 % de sa valeur. Elle a perdu environ <b>96 %</b> de son pouvoir d’achat.</li><li>Les ménages n’avaient pas choisi d’épargner. Ils accumulaient de l’argent faute de pouvoir le dépenser. Quand les prix sont libérés, tout cet argent se présente en même temps face aux mêmes biens, et les prix s’envolent. Comme la banque centrale continue de créer de la monnaie, l’inflation dure. C’est la théorie quantitative de la monnaie en action.</li></ol>`)}
${exo(2, "La privatisation par bons · intermédiaire", `<p>Une entreprise de 1 000 salariés est privatisée par bons. Son capital est divisé en 100 000 actions. Les salariés et les dirigeants achètent à prix réduit 51 % des actions. Le reste est vendu contre des bons de privatisation, à raison d’une action par bon. L’exemple est simplifié.</p>
<ol><li>Combien d’actions les salariés et dirigeants reçoivent-ils ? Combien sont proposées contre des bons ?</li><li>Les ouvriers, qui ont besoin d’argent, revendent leurs actions au directeur pour quelques roubles. Le directeur rachète ainsi 30 000 actions. Quelle part du capital contrôle-t-il désormais, avec les 5 000 actions qu’il avait reçues ?</li><li>Un fonds d’investissement rachète dans la rue 40 000 bons à 5 dollars chacun et les échange contre des actions. Combien a-t-il payé ? Si l’entreprise vaut en réalité 20 millions de dollars, combien valent ses actions ?</li><li>Pourquoi cette méthode, rapide et égalitaire en apparence, a-t-elle souvent conduit à une forte concentration de la propriété ?</li></ol>`,
`<ol><li>51 % de 100 000, soit <b>51 000 actions</b> pour les salariés et dirigeants, et <b>49 000</b> contre des bons.</li><li>Le directeur détient 5 000 + 30 000 = 35 000 actions, soit <b>35 %</b> du capital. Avec quelques alliés, il contrôle l’entreprise.</li><li>Le fonds a payé 40 000 × 5 = <b>200 000 dollars</b>. Ses actions représentent 40 % de l’entreprise, soit 0,40 × 20 millions = <b>8 millions de dollars</b>, quarante fois sa mise.</li><li>Les citoyens ordinaires, pauvres et mal informés, ont revendu leurs bons très bon marché. Ceux qui avaient de l’argent, des informations ou du pouvoir dans l’entreprise ont pu racheter beaucoup d’actions à bas prix. Sans marché financier transparent ni protection des petits actionnaires, la propriété s’est concentrée entre quelques mains.</li></ol>`)}
${exo(3, "Le coût de la récession de transition · avancé", `<p>On compare deux pays, A et B, dont le PIB vaut 100 en 1989.</p>
<ul><li>Le pays A suit une thérapie de choc. Son PIB baisse de 12 % en 1990 et de 7 % en 1991, puis croît de 5 % par an à partir de 1992.</li><li>Le pays B réforme lentement. Son PIB baisse de 4 % par an de 1990 à 1997, puis croît de 6 % par an à partir de 1998.</li></ul>
<ol><li>Calculez le PIB de A en 1991. En quelle année revient-il à 100 ? Utilisez 1,05<sup>n</sup>.</li><li>Calculez le PIB de B en 1997. Combien d’années de croissance à 6 % lui faut-il pour revenir à 100 ?</li><li>Lequel des deux pays a perdu le plus de production au total, avant de revenir à son niveau de 1989 ? Raisonnez sans calcul précis.</li><li>Ces deux trajectoires ressemblent à celles de la Pologne et de la Russie. Pourquoi serait-il pourtant trompeur d’en conclure que la thérapie de choc est toujours la meilleure solution ?</li></ol>`,
`<ol><li>1990, 100 × 0,88 = 88. 1991, 88 × 0,93 ≈ <b>81,8</b>. Il faut 1,05<sup>n</sup> ≥ 100 ÷ 81,8 ≈ 1,22. 1,05<sup>4</sup> ≈ 1,216 et 1,05<sup>5</sup> ≈ 1,276. Le PIB revient à 100 au bout de 5 ans de croissance, en <b>1996</b>.</li><li>100 × 0,96<sup>8</sup> ≈ 100 × 0,721 ≈ <b>72,1</b>. Il faut 1,06<sup>n</sup> ≥ 100 ÷ 72,1 ≈ 1,39. 1,06<sup>5</sup> ≈ 1,34 et 1,06<sup>6</sup> ≈ 1,42. Il faut <b>6 ans</b>, jusqu’en 2003.</li><li>Le pays <b>B</b>. Sa production reste sous 100 pendant treize ans, de 1990 à 2002, et descend bien plus bas. Le pays A ne reste sous 100 que de 1990 à 1995. La perte cumulée de B est donc bien plus grande, même si sa chute annuelle était plus douce.</li><li>Les deux pays ne diffèrent pas seulement par la vitesse des réformes. La Pologne avait des institutions plus solides, un passé communiste plus court, une agriculture privée et la perspective d’entrer dans l’Union européenne. La Russie a aussi appliqué un choc, en 1992, mais avec un État faible, une banque centrale qui finançait les entreprises et des privatisations captées par quelques-uns. L’exemple de la Chine montre en outre qu’une réforme graduelle peut réussir. On ne peut donc pas isoler l’effet de la vitesse.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-mo2-quantitative">sur la théorie quantitative</a>, <a href="#ex-mo2-weimar">sur l’hyperinflation de Weimar</a> et <a href="#ex-in2-gini">sur le coefficient de Gini</a>, ainsi que le simulateur de la planche à billets, prolongent ce sujet.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>János Kornai, <i>Economics of Shortage</i>, North-Holland, 1980 ; <i>Le Système socialiste. L’économie politique du communisme</i>, Presses universitaires de Grenoble, 1996.</li>
<li>Ludwig von Mises, « Die Wirtschaftsrechnung im sozialistischen Gemeinwesen », <i>Archiv für Sozialwissenschaft und Sozialpolitik</i>, 1920.</li>
<li>Friedrich A. Hayek, « The Use of Knowledge in Society », <i>American Economic Review</i>, vol. 35, n° 4, 1945.</li>
<li>Gérard Roland, <i>Transition and Economics: Politics, Markets, and Firms</i>, MIT Press, 2000.</li>
<li>Banque européenne pour la reconstruction et le développement, <i>Transition Report</i>, 1999, et <i>Transition Report 2013: Stuck in Transition?</i> (${src("https://www.ebrd.com/transition-report", "lire")}).</li>
<li>Jeffrey Sachs, <i>Poland’s Jump to the Market Economy</i>, MIT Press, 1993.</li>
<li>Joseph E. Stiglitz, <i>La Grande Désillusion</i>, Fayard, 2002, chapitre sur la Russie.</li>
<li>Andrei Shleifer et Daniel Treisman, « A Normal Country », <i>Foreign Affairs</i>, vol. 83, n° 2, 2004.</li>
<li>Grzegorz W. Kołodko, <i>From Shock to Therapy: The Political Economy of Postsocialist Transformation</i>, Oxford University Press, 2000.</li>
<li>Anders Åslund, <i>How Capitalism Was Built</i>, Cambridge University Press, 2e éd., 2013.</li>
<li>Branko Milanovic, <i>Income, Inequality, and Poverty during the Transition from Planned to Market Economy</i>, Banque mondiale, 1998.</li>
<li>Chrystia Freeland, <i>Sale of the Century</i>, Crown Business, 2000.</li>
<li>Banque mondiale, Indicateurs du développement dans le monde, espérance de vie à la naissance, Fédération de Russie.</li>
</ul>

${retenir([
  "Les économies planifiées manquaient de tout. Les prix fixés par l’État ne signalaient pas ce qui était rare, et les entreprises en perte étaient toujours renflouées.",
  "Après la chute des régimes communistes en 1989-1991, près de 400 millions de personnes passent à l’économie de marché. Il faut libérer les prix, stabiliser la monnaie, privatiser et bâtir des institutions.",
  "La Pologne choisit la thérapie de choc en 1990 et retrouve vite la croissance. La Russie libère ses prix en 1992, mais connaît une inflation énorme, des privatisations captées par les oligarques et une longue crise.",
  "Tous les pays connaissent une récession de transition, mais les pays d’Europe centrale, ancrés à l’Union européenne, s’en sortent bien mieux que la Russie et l’Ukraine.",
  "Les économistes débattent encore de la vitesse des réformes, mais beaucoup jugent décisifs la qualité des institutions et l’ordre des réformes."
], `les notions <a href="#c-equilibre-general">équilibre général</a>, <a href="#c-institutions-inclusives">institutions inclusives</a>, <a href="#c-theorie-quantitative">théorie quantitative</a>, <a href="#c-rente">rente</a> et <a href="#c-alea-moral">aléa moral</a>, la controverse <a href="#controverse-lange-hayek" data-debat="lange-hayek">entre Lange et Hayek</a>, et les grands tournants <a href="#t-chine">sur la Chine</a>, <a href="#t-consensus-washington">sur le consensus de Washington</a> et <a href="#t-hyperinflation-1923">sur l’hyperinflation de 1923</a>.`)}
`
  };
})();
