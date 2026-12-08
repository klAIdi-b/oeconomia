/* Œconomia, examens blancs du niveau Avancé (2 h, 80 points chacun), niveau d’un examen de première année d’université.
   Moteur et format des questions : voir examens.js. Les réponses des calculs sont recalculées ici à partir des données de l’énoncé ;
   outils/mesure-examens.js vérifie qu’elles figurent dans la correction et que les barèmes tombent juste. */
(function () {
  "use strict";
  const D = (OEC.examensData = OEC.examensData || {});
  const P = (...a) => a.map((t) => `<p>${t}</p>`).join("");
  const fmt = (x, d = 2) => { const k = Math.pow(10, d), v = (x < 0 ? -1 : 1) * Math.round(Math.abs(x) * k + 1e-9) / k; return v.toLocaleString("fr-CH", { maximumFractionDigits: d }).replace(/[  ]/g, " ").replace(/^-/, "−"); };
  const r1 = (x) => Math.round(x * 10) / 10, r2 = (x) => Math.round(x * 100) / 100;
  const tab = (tete, lignes) => `<table><thead><tr>${tete.map((t) => `<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>${lignes.map((l) => `<tr><th scope="row">${l[0]}</th>${l.slice(1).map((v) => `<td style="white-space:nowrap">${v}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

  const CONSIGNES_3 = [
    "Durée 2 heures. Calculatrice autorisée, sans document ni téléphone.",
    "Les points de chaque question sont indiqués. Comptez environ une minute et demie par point, et gardez 30 minutes pour la dissertation.",
    "Pour les calculs, arrondissez comme demandé et justifiez chaque étape : sur papier, la démarche compte autant que le résultat.",
    "Les questions sont indépendantes. Si vous bloquez sur l’une d’elles, passez à la suivante."
  ];

  /* ===================== Épreuve 1 : marchés, État et stratégie ===================== */
  const cn = { a: 120, c: 30 }; cn.qi = (cn.a - cn.c) / 3; cn.p = cn.a - 2 * cn.qi; cn.pi = (cn.p - cn.c) * cn.qi;
  cn.qm = (cn.a - cn.c) / 2; cn.pm = cn.a - cn.qm; cn.pim = (cn.pm - cn.c) * cn.qm / 2; cn.qc = cn.a - cn.c; cn.ps = (cn.p - cn.c) * (cn.qc - 2 * cn.qi) / 2;
  const cd = { R: 120, px: 2, py: 3, px2: 3 }; cd.x = cd.R / (2 * cd.px); cd.y = cd.R / (2 * cd.py); cd.x2 = cd.R / (2 * cd.px2);
  cd.U = Math.sqrt(cd.x * cd.y); cd.Rc = r2(2 * cd.U * Math.sqrt(cd.px2 * cd.py)); cd.xc = cd.U * Math.sqrt(cd.py / cd.px2); cd.es = r2(cd.xc - cd.x); cd.er = r2(cd.x2 - cd.xc);
  const pg = { a: 100, c: 20, dmg: 20 }; pg.q = (pg.a - pg.c) / 2; pg.qo = (pg.a - pg.c - pg.dmg) / 2; pg.p = pg.a - pg.qo; pg.recette = pg.qo * pg.dmg; pg.ps = (pg.q - pg.qo) * pg.dmg / 2;
  const en = { v: [50, 42, 35, 30], n: 4, vi: 80 }; en.prix = en.v[1]; en.surplus = en.v[0] - en.v[1]; en.offre = en.vi * (en.n - 1) / en.n; en.rev = 100 * (en.n - 1) / (en.n + 1);

  D.a1 = { id: "a1", niveau: 3, num: 1, titre: "Marchés, État et stratégie", duree: 120, total: 80,
    themes: "Marché et prix, État et biens publics, stratégie et jeux",
    consignes: CONSIGNES_3,
    parties: [
      { titre: "Questions de cours", consigne: "Une seule réponse juste par question à choix.", questions: [
        { id: "a1-a1", type: "qcm", pts: 2, notion: ["optimum-pareto", "equilibre-general"], ex: "marche-3",
          enonce: P("Que dit le second théorème de l’économie du bien-être ?"),
          options: ["Tout équilibre de concurrence parfaite est un optimum de Pareto, quelle que soit la répartition.",
            "Tout optimum de Pareto peut être atteint par le marché, si l’on redistribue d’abord les dotations.",
            "Un optimum de Pareto est toujours plus juste qu’une situation qui n’est pas optimale au sens de Pareto.",
            "Le marché atteint l’optimum de Pareto même en présence d’externalités et de biens publics."],
          c: 1,
          pourquoi: ["C’est le <b>premier</b> théorème. Le second part de l’optimum visé et dit comment l’atteindre.",
            null,
            "L’optimum de Pareto ne dit rien de la justice. Une situation où une personne a tout peut être optimale au sens de Pareto.",
            "Les deux théorèmes supposent justement l’absence d’externalités et de biens publics. Ce sont des défaillances du marché."],
          explication: P("Le second théorème sépare l’<b>efficacité</b> et la <b>répartition</b>. Si l’on veut une autre répartition, on peut redistribuer les ressources de départ, par des transferts forfaitaires, puis laisser jouer le marché. En pratique, les transferts réels modifient les incitations, ce qui limite la portée du théorème.") },
        { id: "a1-a2", type: "qcm", pts: 2, notion: "equilibre-nash", ex: "jeux-3",
          enonce: P("Dans le jeu pierre, papier, ciseaux, quel est l’équilibre de Nash ?"),
          options: ["Il n’y en a aucun, car chaque coup peut toujours être battu par un autre.",
            "Chaque joueur joue toujours pierre, car c’est le coup le plus fréquent.",
            "Chaque joueur tire chaque coup au hasard, avec une chance sur trois.",
            "Les joueurs alternent les coups dans un ordre fixé à l’avance."],
          c: 2,
          pourquoi: ["Il n’y a pas d’équilibre en stratégies <b>pures</b>, mais Nash a montré que tout jeu fini en a au moins un si l’on admet les stratégies mixtes.",
            "Si l’un joue toujours pierre, l’autre a intérêt à jouer toujours papier. Ce n’est donc pas un équilibre.",
            null,
            "Un ordre fixe est prévisible, et l’adversaire peut le battre à chaque coup."],
          explication: P("Si l’adversaire joue chaque coup avec une probabilité de 1/3, tous les coups rapportent le même gain espéré, et aucun joueur ne peut faire mieux en changeant seul. C’est un équilibre en <b>stratégies mixtes</b>.") },
        { id: "a1-a3", type: "qcm", pts: 2, notion: ["alea-moral", "asymetrie-information"], ex: "etat-3",
          enonce: P("Pourquoi les contrats d’assurance automobile prévoient-ils souvent une franchise, c’est-à-dire une part du dommage laissée à l’assuré ?"),
          options: ["Pour que l’assuré garde intérêt à la prudence une fois assuré.",
            "Pour attirer surtout les conducteurs qui ont déjà eu des accidents.",
            "Pour que l’assureur n’ait jamais à rembourser les gros sinistres.",
            "Pour respecter une loi qui interdit d’assurer la totalité d’un dommage."],
          c: 0,
          pourquoi: [null,
            "C’est l’inverse. Les conducteurs prudents acceptent plus volontiers une franchise, qui sert aussi à les distinguer des autres.",
            "La franchise réduit le remboursement des petits dommages. Les gros sinistres restent en grande partie couverts.",
            "La franchise est un choix de contrat, pas une obligation légale générale."],
          explication: P("Une fois assuré, on est moins incité à éviter le dommage. C’est l’<b>aléa moral</b>. La franchise laisse une partie du coût à l’assuré et lui redonne intérêt à la prudence.") },
        { id: "a1-a4", type: "qcm", pts: 2, notion: "concurrence-imparfaite", ex: "marche-3",
          enonce: P("Deux entreprises identiques vendent le même produit, au même coût marginal constant, et se font concurrence par les prix (modèle de Bertrand). Quel est l’équilibre ?"),
          options: ["Chacune fixe le prix de monopole et partage le marché.",
            "Chacune vend au coût marginal et ne fait aucun profit.",
            "Le prix se situe entre le coût marginal et le prix de monopole.",
            "L’une sort du marché et l’autre fixe le prix de monopole."],
          c: 1,
          pourquoi: ["Au prix de monopole, chacune aurait intérêt à baisser un peu son prix pour prendre tout le marché.",
            null,
            "C’est le résultat du modèle de Cournot, où la concurrence porte sur les quantités.",
            "Rien ne pousse une entreprise à sortir. Elle peut toujours vendre au coût marginal sans perte."],
          explication: P("Tant que le prix dépasse le coût marginal, chacune peut prendre tout le marché en baissant un peu son prix. La surenchère s’arrête au <b>coût marginal</b>. Deux entreprises suffisent pour obtenir le résultat de la concurrence parfaite, c’est le « paradoxe de Bertrand ».") },
        { id: "a1-a5", type: "vf", pts: 4, notion: ["externalite", "bien-public", "encheres", "menace-credible"], ex: ["etat-3", "jeux-3"],
          affirmations: [
            ["Selon Coase, une négociation peu coûteuse entre parties peut corriger une externalité.", true, "Si les droits de propriété sont clairs, peu importe à qui on les attribue, les parties trouvent l’accord efficace. Le théorème montre aussi pourquoi cela échoue souvent, quand les parties sont très nombreuses."],
            ["Un bien public pur se définit comme un bien produit et financé par l’État.", false, "Un bien public se définit par la <b>non-rivalité</b> et la <b>non-exclusion</b>, pas par celui qui le produit. Un phare privé reste un bien public."],
            ["Dans un jeu séquentiel, on trouve l’équilibre parfait en raisonnant à rebours.", true, "C’est la récurrence à rebours. Elle écarte les menaces qu’un joueur n’aurait pas intérêt à exécuter."],
            ["Dans une enchère ascendante, le gagnant paie toujours sa propre valeur maximale pour le bien.", false, "Il paie à peu près la valeur du <b>deuxième</b> enchérisseur, au moment où celui-ci abandonne."]
          ] },
        { id: "a1-a6", type: "court", pts: 4, notion: "biens-communs", ex: "etat-3", dossier: "cooperation", lignes: 8,
          enonce: P("En 5 à 7 lignes, comparez la « tragédie des communs » décrite par Garrett Hardin en 1968 et les résultats d’Elinor Ostrom."),
          criteres: [
            ["Hardin : chaque usager d’une ressource libre d’accès a intérêt à la surexploiter, d’où la nécessité de privatiser ou de confier la ressource à l’État.", 2],
            ["Ostrom : des communautés gèrent durablement des communs par des règles locales (accès limité, surveillance, sanctions graduées), exemples à l’appui.", 2]
          ],
          corrige: P("Pour Hardin, chaque éleveur qui ajoute une bête sur un pâturage commun en garde tout le gain et ne supporte qu’une part du dommage. Chacun ajoute donc des bêtes, jusqu’à ruiner le pâturage. Il n’y voyait que deux remèdes, la propriété privée ou le contrôle de l’État.",
            "Ostrom a étudié des centaines de cas réels, comme les alpages de Törbel en Valais, les pêcheries ou l’irrigation en Espagne. Elle a montré que des communautés évitent la surexploitation pendant des siècles grâce à des règles qu’elles se donnent, avec un accès limité, une surveillance mutuelle et des sanctions graduées. Le commun n’est pas condamné, mais il faut des institutions adaptées.") }
      ] },
      { titre: "Calculs", consigne: "Calculatrice autorisée. Arrondissez comme indiqué dans chaque question.", questions: [
        { id: "a1-b1", type: "calcul", notion: ["concurrence-imparfaite", "equilibre-nash"], ex: "marche-3", methode: "equations",
          enonce: P(`Deux entreprises produisent un bien identique. La demande du marché s’écrit <b>P = ${cn.a} − Q</b>, avec Q = q₁ + q₂. Chacune a un coût marginal constant de ${cn.c} et aucun coût fixe. Elles choisissent leurs quantités en même temps (modèle de Cournot).`,
            `Le profit de l’entreprise 1 s’écrit π₁ = (${cn.a} − q₁ − q₂ − ${cn.c}) × q₁. Déduisez sa meilleure réponse, puis calculez l’équilibre de Cournot. Comparez ensuite avec un cartel qui partage la production de monopole en deux et avec la concurrence parfaite.`),
          champs: [
            { label: "Meilleure réponse de l’entreprise 1 si q₂ = 30", rep: (cn.a - cn.c - 30) / 2, pts: 1 },
            { label: "Quantité de chaque entreprise", rep: cn.qi, pts: 1 },
            { label: "Prix d’équilibre", rep: cn.p, pts: 1 },
            { label: "Profit de chaque entreprise", rep: cn.pi, pts: 1 },
            { label: "Profit de chaque entreprise dans le cartel", rep: cn.pim, pts: 2 },
            { label: "Quantité totale en concurrence parfaite", rep: cn.qc, pts: 1 },
            { label: "Perte sèche du duopole de Cournot", rep: cn.ps, pts: 1 }
          ],
          correction: P(`La dérivée du profit par rapport à q₁ s’annule pour ${cn.a - cn.c} − 2q₁ − q₂ = 0, d’où la meilleure réponse q₁ = (${cn.a - cn.c} − q₂) / 2. Si q₂ = 30, q₁ = <b>${(cn.a - cn.c - 30) / 2}</b>.`,
            `Par symétrie, q₁ = q₂ = q et q = (${cn.a - cn.c} − q) / 2, d’où <b>q = ${cn.qi}</b>. La quantité totale vaut ${2 * cn.qi} et le prix <b>${cn.p}</b>. Chaque entreprise gagne (${cn.p} − ${cn.c}) × ${cn.qi} = <b>${fmt(cn.pi)}</b>.`,
            `Un monopole produirait Q = ${cn.qm} (Rm = ${cn.a} − 2Q = ${cn.c}) au prix de ${cn.pm}, pour un profit de ${fmt((cn.pm - cn.c) * cn.qm)}. Partagé en deux, chacune gagne <b>${fmt(cn.pim)}</b>, plus qu’à l’équilibre de Cournot. Mais chacune aurait alors intérêt à produire davantage, d’où la fragilité des cartels.`,
            `En concurrence parfaite, P = ${cn.c} et <b>Q = ${cn.qc}</b>. La perte sèche du duopole vaut (${cn.p} − ${cn.c}) × (${cn.qc} − ${2 * cn.qi}) / 2 = <b>${fmt(cn.ps)}</b>. Avec n entreprises, la quantité de Cournot vaut n / (n + 1) × ${cn.qc} et se rapproche de la concurrence à mesure que n augmente.`) },
        { id: "a1-b2", type: "calcul", notion: "utilite-marginale", ex: "marche-3", methode: "equations",
          enonce: P(`Une consommatrice a l’utilité <b>U = √(xy)</b> et un revenu de ${cd.R} francs. Les prix sont p<sub>x</sub> = ${cd.px} et p<sub>y</sub> = ${cd.py}. Avec cette utilité, le taux marginal de substitution vaut y / x.`,
            `Le prix de x passe à ${cd.px2}. Calculez ses choix avant et après, puis le revenu qui lui permettrait de garder son utilité de départ au nouveau prix (revenu compensé, à 0,01 près) et la décomposition de Hicks de la baisse de x en effet de substitution et effet de revenu (à 0,01 près). Gardez U sans l’arrondir dans vos calculs.`),
          champs: [
            { label: "x au départ", rep: cd.x, pts: 1 },
            { label: "y au départ", rep: cd.y, pts: 1 },
            { label: "x après la hausse de prix", rep: cd.x2, pts: 1 },
            { label: "Revenu compensé", rep: cd.Rc, unite: "francs", tol: 0.1, pts: 2 },
            { label: "Effet de substitution sur x (négatif si x baisse)", rep: cd.es, tol: 0.02, pts: 2 },
            { label: "Effet de revenu sur x (négatif si x baisse)", rep: cd.er, tol: 0.02, pts: 1 }
          ],
          correction: P(`À l’optimum, le TMS égale le rapport des prix, y / x = p<sub>x</sub> / p<sub>y</sub>, donc p<sub>x</sub>x = p<sub>y</sub>y. Elle dépense la moitié de son revenu pour chaque bien, x = R / (2p<sub>x</sub>) et y = R / (2p<sub>y</sub>).`,
            `Au départ, x = ${cd.R} / ${2 * cd.px} = <b>${cd.x}</b> et y = ${cd.R} / ${2 * cd.py} = <b>${cd.y}</b>, pour une utilité U = √${cd.x * cd.y} ≈ ${fmt(cd.U)}. Après la hausse, x = ${cd.R} / ${2 * cd.px2} = <b>${cd.x2}</b>, y ne change pas.`,
            `Pour garder U au nouveau prix, il faut x = y = ${fmt(cd.U)} (car p<sub>x</sub> = p<sub>y</sub> = 3). Le revenu compensé vaut 3 × ${fmt(cd.U)} + 3 × ${fmt(cd.U)} = <b>${fmt(cd.Rc)}</b> francs.`,
            `Effet de substitution = ${fmt(cd.xc)} − ${cd.x} = <b>${fmt(cd.es)}</b>. Effet de revenu = ${cd.x2} − ${fmt(cd.xc)} = <b>${fmt(cd.er)}</b>. Les deux effets jouent dans le même sens, car x est un bien normal. Leur somme donne la baisse totale de ${cd.x - cd.x2}.`) },
        { id: "a1-b3", type: "calcul", notion: "externalite", ex: "etat-3", methode: "equations", dossier: "climat",
          enonce: P(`Sur un marché, la demande s’écrit <b>P = ${pg.a} − Q</b> et le coût marginal privé des producteurs <b>Cm = ${pg.c} + Q</b>. Chaque unité produite cause en plus un dommage de ${pg.dmg} à des tiers.`,
            "Calculez la quantité échangée sans intervention, la quantité socialement optimale, le montant de la taxe pigouvienne par unité, le prix payé par les acheteurs avec cette taxe, sa recette et la perte sèche que l’on évite."),
          fig: () => OEC.exo.graphe({ xmax: 60, ymax: 100, xlab: "Q", ylab: "P", gy: [[100, "100"]],
            lignes: [{ pts: [[0, 100], [60, 40]], col: "d", lab: "D", at: [60, 40], dx: 6 }, { pts: [[0, 20], [60, 80]], col: "o", lab: "Cm privé", at: [56, 76], anc: "end" }, { pts: [[0, 40], [55, 95]], col: "r", lab: "Cm social", at: [44, 90], anc: "end" }],
            zones: [{ pts: [[pg.qo, pg.p], [pg.q, pg.a - pg.q], [pg.q, pg.c + pg.q + pg.dmg]], col: "r" }],
            caption: "Coût privé, coût social et perte sèche (triangle) sans intervention", aria: "Demande décroissante, coût marginal privé et coût marginal social parallèles, triangle de perte sèche" }),
          champs: [
            { label: "Quantité sans intervention", rep: pg.q, pts: 1 },
            { label: "Quantité socialement optimale", rep: pg.qo, pts: 2 },
            { label: "Prix payé avec la taxe", rep: pg.p, pts: 1 },
            { label: "Montant de la taxe par unité", rep: pg.dmg, pts: 1 },
            { label: "Recette de la taxe", rep: pg.recette, pts: 1 },
            { label: "Perte sèche évitée", rep: pg.ps, pts: 2 }
          ],
          correction: P(`Sans intervention, ${pg.a} − Q = ${pg.c} + Q, d’où <b>Q = ${pg.q}</b>. Le coût marginal social vaut ${pg.c + pg.dmg} + Q. À l’optimum, ${pg.a} − Q = ${pg.c + pg.dmg} + Q, d’où <b>Q = ${pg.qo}</b> et un prix de <b>${pg.p}</b>.`,
            `La taxe pigouvienne égale le dommage marginal, soit <b>${pg.dmg}</b> par unité. Elle rapporte ${pg.qo} × ${pg.dmg} = <b>${pg.recette}</b>. Les producteurs reçoivent ${pg.p - pg.dmg}, et leur coût marginal ${pg.c} + ${pg.qo} = ${pg.c + pg.qo} est bien égal à ce prix net.`,
            `Sans intervention, les ${pg.q - pg.qo} unités entre ${pg.qo} et ${pg.q} coûtent à la société plus qu’elles ne valent pour les acheteurs. Perte sèche = (${pg.q} − ${pg.qo}) × ${pg.dmg} / 2 = <b>${pg.ps}</b>, le triangle du graphique.`) }
      ] },
      { titre: "Document sur les enchères de licences de téléphonie mobile", consigne: "Lisez le document, puis répondez aux questions.",
        support: P("En 2000, plusieurs pays européens ont mis aux enchères les licences de téléphonie mobile de troisième génération (UMTS).",
          "Au Royaume-Uni, une enchère ascendante portant sur cinq licences, dont une réservée à un nouvel entrant, a rapporté environ 22,5 milliards de livres en avril 2000, soit environ 650 euros par habitant. L’Allemagne a obtenu environ 50 milliards d’euros en août.",
          "En Suisse, l’enchère de décembre 2000 portait sur quatre licences. Plusieurs candidats se sont retirés ou regroupés juste avant, si bien qu’il restait quatre candidats pour quatre licences. Elle a rapporté environ 205 millions de francs, à peine plus que les prix minimaux, soit moins de 30 francs par habitant.") +
          `<p class="ex-source">D’après Paul Klemperer, « How (Not) to Run Auctions: the European 3G Telecom Auctions », <i>European Economic Review</i>, 2002, et la Commission fédérale de la communication (ComCom).</p>`,
        questions: [
        { id: "a1-c1", type: "qcm", pts: 2, notion: "encheres", ex: "jeux-3", methode: "documents",
          enonce: P("Pourquoi l’enchère suisse a-t-elle rapporté si peu par rapport à l’enchère britannique ?"),
          options: ["Les licences suisses n’avaient presque aucune valeur pour les opérateurs.",
            "Il y avait autant de candidats que de licences, donc aucune concurrence.",
            "Les enchères au second prix rapportent toujours moins que les autres.",
            "La loi suisse limitait le prix de chaque licence à 50 millions de francs."],
          c: 1,
          pourquoi: ["Les opérateurs ont ensuite investi des milliards pour bâtir leurs réseaux. Les licences avaient une valeur, mais personne n’a dû la payer.",
            null,
            "Le théorème d’équivalence du revenu dit au contraire que, sous certaines hypothèses, les formats d’enchères rapportent en moyenne autant.",
            "Les montants fixés par l’autorité étaient des prix <b>minimaux</b>. Ils n’empêchaient pas les offres plus élevées."],
          explication: P("Une enchère ne rapporte que si les enchérisseurs se font concurrence. Avec quatre candidats pour quatre licences, chacun pouvait obtenir une licence au prix minimal. Klemperer en tire une leçon. Bien concevoir une enchère, c’est d’abord attirer assez de candidats et empêcher les ententes.") },
        { id: "a1-c2", type: "calcul", notion: "encheres", ex: "jeux-3",
          enonce: P(`Quatre entreprises participent à une enchère scellée au second prix pour une licence. Leurs valeurs, en millions, sont ${en.v.join(", ")}. Chacune offre sa vraie valeur. Quel prix paie le gagnant, et quel est son surplus ?`),
          champs: [
            { label: "Prix payé", rep: en.prix, unite: "millions", pts: 2 },
            { label: "Surplus du gagnant", rep: en.surplus, unite: "millions", pts: 1 }
          ],
          correction: P(`L’entreprise qui valorise la licence à ${en.v[0]} gagne, mais paie la deuxième offre, soit <b>${en.prix}</b> millions. Son surplus vaut ${en.v[0]} − ${en.prix} = <b>${en.surplus}</b> millions.`) },
        { id: "a1-c3", type: "calcul", notion: "encheres", ex: "jeux-3", methode: "equations",
          enonce: P(`On suppose maintenant ${en.n} enchérisseurs dont les valeurs sont tirées au hasard, de façon uniforme, entre 0 et 100. Dans une enchère au premier prix, la stratégie d’équilibre consiste à offrir b = v × (n − 1) / n. Le revenu espéré du vendeur vaut alors 100 × (n − 1) / (n + 1).`,
            `Quelle offre fait un enchérisseur dont la valeur est ${en.vi} ? Quel est le revenu espéré du vendeur ? Selon le théorème d’équivalence du revenu, combien rapporterait en moyenne une enchère au second prix ?`),
          champs: [
            { label: `Offre pour une valeur de ${en.vi}`, rep: en.offre, pts: 2 },
            { label: "Revenu espéré au premier prix", rep: en.rev, pts: 2 },
            { label: "Revenu espéré au second prix", rep: en.rev, pts: 1 }
          ],
          correction: P(`Offre = ${en.vi} × ${en.n - 1} / ${en.n} = <b>${en.offre}</b>. L’enchérisseur réduit son offre pour garder un surplus s’il gagne.`,
            `Revenu espéré = 100 × ${en.n - 1} / ${en.n + 1} = <b>${en.rev}</b>. Au second prix, le vendeur reçoit la deuxième valeur la plus élevée, dont l’espérance vaut aussi 100 × ${en.n - 1} / ${en.n + 1} = <b>${en.rev}</b>. Les deux formats rapportent en moyenne autant, comme le prévoit le théorème d’équivalence du revenu (Vickrey, Myerson).`) },
        { id: "a1-c4", type: "qcm", pts: 2, notion: "encheres", ex: "jeux-3",
          enonce: P("Dans quel cas le théorème d’équivalence du revenu ne s’applique-t-il plus ?"),
          options: ["Quand les enchérisseurs sont neutres face au risque.",
            "Quand les valeurs sont indépendantes d’un enchérisseur à l’autre.",
            "Quand les enchérisseurs craignent le risque de perdre l’enchère.",
            "Quand le bien est attribué à celui qui l’estime le plus."],
          c: 2,
          pourquoi: ["La neutralité face au risque fait partie des <b>hypothèses</b> du théorème.",
            "Les valeurs indépendantes sont aussi une hypothèse du théorème. C’est quand elles sont liées entre elles qu’il cesse de valoir.",
            null,
            "Attribuer le bien à celui qui l’estime le plus est une condition du théorème, pas une exception."],
          explication: P("Un enchérisseur qui craint de perdre offre davantage au premier prix pour augmenter ses chances. Le premier prix rapporte alors plus que le second. Le théorème suppose des enchérisseurs neutres face au risque, des valeurs indépendantes et symétriques.") },
        { id: "a1-c5", type: "court", pts: 4, notion: "encheres", ex: "jeux-3", lignes: 8,
          enonce: P("En 5 à 7 lignes, expliquez la « malédiction du vainqueur » et dites si elle a pu jouer dans les enchères de 2000."),
          criteres: [
            ["Quand la valeur du bien est la même pour tous mais incertaine, le gagnant est celui qui l’a le plus surestimée, et il risque de payer trop cher.", 2],
            ["Lien avec 2000 : les opérateurs ont payé très cher à l’époque de la bulle internet, puis ont dû déprécier ces licences et s’endetter, ce qui suggère une surestimation.", 2]
          ],
          corrige: P("Quand la valeur d’un bien est la même pour tous mais que chacun l’estime avec erreur, l’enchère est gagnée par celui qui l’a le plus surestimée. S’il offre son estimation, il paie en moyenne trop cher. Un enchérisseur rationnel doit donc réduire son offre, d’autant plus que les concurrents sont nombreux.",
            "Les licences UMTS avaient en partie ce caractère, car la valeur de la téléphonie mobile future était incertaine pour tous. Achetées au sommet de la bulle internet, elles ont ensuite été fortement dépréciées, et plusieurs opérateurs se sont lourdement endettés. Cela suggère une surestimation, même si d’autres facteurs ont joué, comme la crainte d’être exclu du marché.") },
        { id: "a1-c6", type: "court", pts: 4, notion: ["encheres", "bien-public"], ex: "etat-3", lignes: 8,
          enonce: P("En 5 à 7 lignes, l’État doit-il chercher à tirer le revenu le plus élevé possible de ces enchères ? Présentez un argument pour et un argument contre."),
          criteres: [
            ["Argument pour, expliqué : les fréquences sont une ressource publique rare, et un prix élevé rapporte des recettes sans fausser les décisions, puisque le prix payé ne change pas le coût de chaque appel.", 2],
            ["Argument contre, expliqué : le but premier est d’attribuer les fréquences à ceux qui les exploiteront le mieux et de garder de la concurrence ; un prix trop élevé peut retarder les investissements, fragiliser les opérateurs ou se reporter sur les clients.", 2]
          ],
          corrige: P("Pour un prix élevé, on peut dire que les fréquences appartiennent à la collectivité. Les vendre cher fait payer leur valeur à ceux qui en profitent et rapporte des recettes. En théorie, ce prix ne change pas les décisions des opérateurs, car il est payé une fois pour toutes et ne modifie pas le coût marginal de leur service.",
            "Contre cette idée, l’objectif d’une enchère publique est d’abord l’efficacité. Il s’agit d’attribuer les licences à ceux qui les exploiteront le mieux, et de garder assez d’opérateurs pour une vraie concurrence. Des prix très élevés ont fragilisé des opérateurs et ont pu retarder leurs investissements dans les réseaux.") }
      ] },
      { titre: "Dissertation", consigne: "Rédigez une dissertation structurée, avec une introduction qui pose une problématique, deux ou trois parties argumentées et une conclusion.", questions: [
        { id: "a1-d1", type: "redaction", pts: 20, normatif: true, notion: ["optimum-pareto", "externalite", "asymetrie-information", "biens-communs", "choix-public"], ex: "etat-3", methode: "argumenter", lignes: 40,
          enonce: P("<b>Le marché est-il le meilleur moyen d’allouer les ressources ?</b>", "Répondez en 35 à 40 lignes. Mobilisez les théorèmes du bien-être, au moins deux défaillances du marché et au moins une limite de l’intervention publique. Appuyez-vous sur des exemples réels et des auteurs, et présentez des points de vue opposés avant de conclure."),
          criteres: [
            ["Définit l’allocation des ressources et pose une problématique claire.", 2],
            ["Annonce un plan cohérent avec la problématique.", 2],
            ["Présente la force du marché : premier théorème du bien-être, information transmise par les prix (Hayek), incitations, avec exemples.", 4],
            ["Analyse au moins deux défaillances du marché (externalités, biens publics, information asymétrique, pouvoir de marché) avec des exemples précis.", 4],
            ["Discute les limites de l’État (choix publics, information limitée, capture) et les solutions intermédiaires (marchés de permis, communs d’Ostrom, régulation).", 4],
            ["Conclusion nuancée, qui distingue efficacité et équité (second théorème) et sépare ce que l’analyse établit de ce qui relève des valeurs.", 4]
          ],
          corrige: P("Toute société doit décider quoi produire, comment et pour qui. Le marché répond à ces questions par les prix, sans plan central. Faut-il pour autant lui confier toute l’allocation des ressources ?",
            "Le premier théorème du bien-être établit que, sous des hypothèses précises, l’équilibre de concurrence parfaite est un optimum de Pareto. Friedrich Hayek ajoute un argument plus large. Les prix rassemblent une information dispersée qu’aucun planificateur ne pourrait réunir. L’échec des économies planifiées au XXe siècle, avec leurs pénuries chroniques, est souvent cité à l’appui.",
            "Mais les hypothèses du théorème sont souvent violées. Les externalités, comme le CO₂, font produire trop de biens polluants. Les biens publics, comme la recherche fondamentale ou la défense, seraient sous-produits. L’information asymétrique peut faire disparaître des marchés entiers, comme Akerlof l’a montré, et justifie l’assurance maladie obligatoire dans de nombreux pays. Le pouvoir de marché réduit les quantités et élève les prix.",
            "L’État n’est pas pour autant un remède parfait. L’école des choix publics, avec James Buchanan, rappelle que les élus et les administrations ont leurs propres intérêts, et que les groupes organisés peuvent capturer les régulateurs. D’où des solutions intermédiaires. Les marchés de permis d’émission utilisent le prix pour atteindre un objectif fixé politiquement. Elinor Ostrom a montré que des communautés gèrent bien certaines ressources, ni par le marché ni par l’État.",
            "Le marché est un outil d’allocation puissant là où ses conditions sont réunies, et défaillant ailleurs. Le second théorème rappelle enfin que l’efficacité ne dit rien de la justice de la répartition. Choisir la répartition souhaitée relève des valeurs, et la question devient moins « marché ou État » que « quelle combinaison, pour quel bien »."),
          sources: "Arrow, « An Extension of the Basic Theorems of Classical Welfare Economics », 1951 ; Debreu, <i>Theory of Value</i>, 1959 ; Hayek, « The Use of Knowledge in Society », <i>American Economic Review</i>, 1945 ; Akerlof, <i>Quarterly Journal of Economics</i>, 1970 ; Ostrom, <i>Governing the Commons</i>, 1990." }
      ] }
    ] };

  /* ===================== Épreuve 2 : croissance, emploi et monnaie ===================== */
  const so = { s: 0.2, n: 0.01, d: 0.04 }; so.k = Math.pow(so.s / (so.n + so.d), 2); so.y = Math.sqrt(so.k); so.c = r2((1 - so.s) * so.y); so.sg = 0.5; so.kg = Math.pow(so.sg / (so.n + so.d), 2); so.cg = (1 - so.sg) * Math.sqrt(so.kg);
  const dt = { d: 100, r: 3, g: 1, r2: 2, g2: 3 }; dt.sp = r2((dt.r - dt.g) / (100 + dt.g) * dt.d); dt.sp2 = r2((dt.r2 - dt.g2) / (100 + dt.g2) * dt.d); dt.d1 = r2(dt.d * (1 + dt.r / 100) / (1 + dt.g / 100));
  const ob = { n: 1000, cp: 30, t: 5, y: 0.05 }; ob.prix = r2(ob.cp * (1 - Math.pow(1 + ob.y, -ob.t)) / ob.y + ob.n * Math.pow(1 + ob.y, -ob.t));
  const go = { div: 4, k: 0.06, g: 0.02, k2: 0.07 }; go.p = go.div / (go.k - go.g); go.p2 = r2(go.div / (go.k2 - go.g)); go.v = r1((go.p2 / go.p - 1) * 100);
  const DET = [["Japon", 236.7], ["Italie", 135.3], ["États-Unis", 122.3], ["France", 113.1], ["Allemagne", 63.9], ["Suisse", 37.5]];
  const st = (r, g, d) => r2((r - g) / (100 + g) * d);
  const sfr = st(3, 3.2, 113.1), sjp = st(1, 2.5, 236.7), sjp2 = st(3, 2.5, 236.7);

  D.a2 = { id: "a2", niveau: 3, num: 2, titre: "Croissance, emploi et monnaie", duree: 120, total: 80,
    themes: "Croissance et PIB, emploi et chômage, monnaie et inflation, finance",
    consignes: CONSIGNES_3,
    parties: [
      { titre: "Questions de cours", consigne: "Une seule réponse juste par question à choix.", questions: [
        { id: "a2-a1", type: "qcm", pts: 2, notion: "modele-solow", ex: "croissance-3", dossier: "croissance",
          enonce: P("Dans le modèle de Solow sans progrès technique, que provoque une hausse durable du taux d’épargne ?"),
          options: ["Une hausse permanente du taux de croissance du PIB par habitant",
            "Une croissance plus forte un temps, puis un niveau de vie plus élevé",
            "Une baisse du capital par travailleur, car on consomme moins aujourd’hui",
            "Aucun effet, car l’épargne supplémentaire est entièrement thésaurisée"],
          c: 1,
          pourquoi: ["Les rendements décroissants du capital ramènent la croissance du PIB par habitant à zéro une fois le nouvel état stationnaire atteint.",
            null,
            "Plus d’épargne signifie plus d’investissement, donc davantage de capital par travailleur.",
            "Dans le modèle, l’épargne est entièrement investie. Elle n’est pas gardée sous forme de monnaie."],
          explication: P("Plus d’épargne relève le capital par travailleur de l’état stationnaire. La croissance s’accélère pendant la transition, puis retombe. C’est un effet de <b>niveau</b>, pas de taux. La consommation à long terme n’augmente que si l’on reste sous la règle d’or.") },
        { id: "a2-a2", type: "qcm", pts: 2, notion: "anticipations-rationnelles", ex: "monnaie-3",
          enonce: P("Que dit la « critique de Lucas » (1976) ?"),
          options: ["Les relations estimées sur le passé changent quand la politique économique change, car les agents adaptent leurs anticipations.",
            "Les banques centrales ne devraient jamais publier leurs prévisions, pour ne pas influencer les marchés financiers.",
            "Les modèles macroéconomiques sont inutiles, car l’économie est trop complexe pour être décrite en équations.",
            "Les politiques budgétaires sont toujours plus efficaces que les politiques monétaires pour stabiliser l’activité."],
          c: 0,
          pourquoi: [null,
            "Lucas ne parle pas de communication. Les banques centrales publient d’ailleurs de plus en plus leurs prévisions pour guider les anticipations.",
            "Lucas ne rejette pas les modèles. Il demande des modèles fondés sur les comportements, dont les paramètres ne changent pas avec la politique.",
            "La critique porte sur la méthode d’évaluation de toute politique, monétaire comme budgétaire."],
          explication: P("Une courbe de Phillips estimée sur les années 1960 décrivait des comportements formés sous une certaine politique. Si la banque centrale tente d’en profiter, les agents anticipent autrement et la relation se déplace. D’où l’essor des modèles à fondements microéconomiques.") },
        { id: "a2-a3", type: "qcm", pts: 2, notion: "instabilite-financiere", ex: "monnaie-3", dossier: "crises",
          enonce: P("Selon Hyman Minsky, comment les crises financières naissent-elles ?"),
          options: ["D’un choc extérieur imprévisible qui frappe une économie stable",
            "De la stabilité elle-même, qui pousse à s’endetter de plus en plus",
            "D’une hausse des salaires qui réduit les profits des entreprises",
            "D’une création monétaire excessive par la seule banque centrale"],
          c: 1,
          pourquoi: ["Pour Minsky, l’instabilité est <b>interne</b> au système financier. Elle ne vient pas d’un choc extérieur.",
            null,
            "Minsky ne fonde pas les crises sur le partage salaires-profits, mais sur la structure de l’endettement.",
            "Le crédit qui alimente la fragilité est surtout créé par les banques commerciales, pas par la banque centrale."],
          explication: P("Pour Minsky, « la stabilité est déstabilisante ». Les bonnes années rassurent prêteurs et emprunteurs, qui passent de financements prudents à des financements spéculatifs, puis à des montages qui ne tiennent que si les prix des actifs montent. Le retournement provoque des ventes forcées, ce que Paul McCulley a appelé le « moment Minsky ». La crise de 2008 a ravivé l’intérêt pour ses travaux.") },
        { id: "a2-a4", type: "qcm", pts: 2, notion: ["preteur-dernier-ressort", "politique-monetaire"], ex: "monnaie-3", dossier: "crises",
          enonce: P("Quel principe Walter Bagehot a-t-il formulé en 1873 pour une banque centrale face à une panique bancaire ?"),
          options: ["Ne jamais prêter, pour que les banques imprudentes fassent faillite.",
            "Prêter largement aux banques solvables, contre garanties et à un taux élevé.",
            "Racheter toutes les banques en difficulté, pour éviter les pertes des déposants.",
            "Prêter à toutes les banques au taux le plus bas, pour relancer le crédit."],
          c: 1,
          pourquoi: ["Laisser des banques solvables tomber par simple panique peut propager la crise à tout le système.",
            null,
            "Bagehot ne propose pas de nationaliser les banques. Il demande de prêter contre de bonnes garanties, ce qui écarte en pratique les établissements qui n’en ont plus.",
            "Un taux bas pour toutes inciterait à l’imprudence. Bagehot demande un taux élevé et de bonnes garanties."],
          explication: P("Dans <i>Lombard Street</i>, Bagehot décrit le rôle de <b>prêteur en dernier ressort</b>. Il faut prêter largement pour arrêter la panique, mais seulement aux banques solvables, contre de bonnes garanties, et à un taux pénalisant pour ne pas encourager l’imprudence.") },
        { id: "a2-a5", type: "vf", pts: 4, notion: ["equivalence-ricardienne", "trappe-liquidite", "hysterese", "monnaie-endogene"], ex: ["monnaie-3", "emploi-3"],
          affirmations: [
            ["L’équivalence ricardienne suppose notamment que les ménages peuvent emprunter librement et anticipent les impôts futurs.", true, "Si des ménages ne peuvent pas emprunter ou ne regardent pas aussi loin, une baisse d’impôts financée par la dette augmente leur consommation."],
            ["Une banque centrale ne peut pas fixer son taux directeur sous zéro.", false, "La BCE, la BNS et la Banque du Japon l’ont fait dans les années 2010. La BNS a appliqué −0,75 % de 2015 à 2022."],
            ["L’hystérèse implique qu’une récession peut réduire durablement la production potentielle.", true, "Chômage de longue durée, investissement perdu et compétences dépréciées laissent des traces après la reprise."],
            ["Les réserves des banques auprès de la banque centrale limitent de façon stricte et mécanique le crédit qu’elles accordent.", false, "En pratique, les banques prêtent d’abord, puis se procurent les réserves nécessaires. La banque centrale agit surtout par le prix, son taux directeur."]
          ] },
        { id: "a2-a6", type: "court", pts: 4, notion: ["politique-monetaire", "trappe-liquidite"], ex: "monnaie-3", dossier: "monnaie", lignes: 8,
          enonce: P("En 5 à 7 lignes, expliquez ce qu’est l’assouplissement quantitatif et par quels canaux il est censé agir sur l’économie."),
          criteres: [
            ["Définition : la banque centrale achète en grande quantité des titres (surtout des obligations d’État) en créant des réserves, quand son taux directeur est déjà proche de zéro.", 2],
            ["Au moins deux canaux expliqués : baisse des taux à long terme, hausse des prix des actifs et effet de richesse, signal que les taux resteront bas, dépréciation de la monnaie.", 2]
          ],
          corrige: P("Quand son taux directeur est déjà proche de zéro, la banque centrale peut acheter massivement des obligations, surtout d’État, en créant des réserves. La Banque du Japon l’a fait dès 2001, la Réserve fédérale à partir de 2008 et la BCE en 2015.",
            "Ces achats font monter le prix des obligations et baisser les taux à long terme, ce qui rend le crédit immobilier et l’investissement moins chers. Les investisseurs se reportent sur d’autres actifs, dont les prix montent. Les achats montrent aussi que les taux resteront bas longtemps, et ils tendent à déprécier la monnaie. Leur efficacité sur l’inflation reste débattue.") }
      ] },
      { titre: "Calculs", consigne: "Calculatrice autorisée. Arrondissez comme indiqué dans chaque question.", questions: [
        { id: "a2-b1", type: "calcul", notion: "modele-solow", ex: "croissance-3", methode: "equations",
          enonce: P(`Dans un modèle de Solow, la production par travailleur s’écrit <b>y = √k</b>. Le taux d’épargne vaut s = ${fmt(so.s)}, la population croît de n = ${fmt(so.n * 100)} % par an et le capital se déprécie au taux δ = ${fmt(so.d * 100)} %.`,
            "À l’état stationnaire, l’investissement compense exactement la dépréciation et la croissance de la population : s × √k = (n + δ) × k. Calculez le capital, la production et la consommation par travailleur à l’état stationnaire. La règle d’or, qui maximise la consommation, est atteinte ici pour s = 0,5. Calculez alors la consommation par travailleur."),
          fig: () => OEC.exo.graphe({ xmax: 120, ymax: 11.5, xlab: "k", ylab: "par travailleur", h: 300, gy: [[10, "10"]],
            lignes: [{ f: (k) => Math.sqrt(k), de: 0, a: 120, col: "n", lab: "y = √k", at: [92, 10.8], anc: "end" }, { f: (k) => so.s * Math.sqrt(k), de: 0, a: 120, col: "o", lab: "s√k", at: [118, 1.6], anc: "end" }, { f: (k) => (so.n + so.d) * k, de: 0, a: 120, col: "r", lab: "(n + δ)k", at: [112, 6.9], anc: "end" }],
            caption: "Le diagramme de Solow avec s = 0,2", aria: "Courbe de production, courbe d’investissement et droite de dépréciation par travailleur" }),
          champs: [
            { label: "Capital par travailleur à l’état stationnaire", rep: so.k, pts: 2 },
            { label: "Production par travailleur", rep: so.y, pts: 1 },
            { label: "Consommation par travailleur", rep: so.c, pts: 1 },
            { label: "Capital par travailleur à la règle d’or", rep: so.kg, pts: 2 },
            { label: "Consommation par travailleur à la règle d’or", rep: so.cg, pts: 2 }
          ],
          correction: P(`À l’état stationnaire, ${fmt(so.s)} √k = ${fmt(so.n + so.d)} k, donc √k = ${fmt(so.s)} / ${fmt(so.n + so.d)} = ${fmt(so.y)} et <b>k* = ${fmt(so.k)}</b>. La production vaut <b>y* = ${fmt(so.y)}</b> et la consommation (1 − ${fmt(so.s)}) × ${fmt(so.y)} = <b>${fmt(so.c)}</b>.`,
            `Avec s = 0,5, √k = 0,5 / ${fmt(so.n + so.d)} = 10, donc <b>k = ${fmt(so.kg)}</b>, y = 10 et c = 0,5 × 10 = <b>${fmt(so.cg)}</b>.`,
            "Épargner davantage réduit la consommation au début, mais la relève à long terme tant que l’on reste sous la règle d’or. Avec y = k<sup>α</sup>, la règle d’or est atteinte quand le taux d’épargne égale α, ici 0,5.") },
        { id: "a2-b2", type: "calcul", notion: "r-g", ex: "etat-3", methode: "equations", dossier: "dette",
          enonce: P(`La dette publique d’un pays vaut ${dt.d} % du PIB. Le taux d’intérêt nominal moyen de la dette est r = ${dt.r} % et la croissance nominale du PIB g = ${dt.g} %.`,
            "Le solde primaire (hors intérêts) qui stabilise la dette en pour cent du PIB vaut (r − g) / (1 + g) × d. Dans la formule, r et g s’écrivent en décimales (3 % = 0,03). Calculez-le (à 0,01 près), puis refaites le calcul avec r = 2 % et g = 3 %. Enfin, si l’État n’a aucun solde primaire avec r = 3 % et g = 1 %, quelle sera la dette dans un an (à 0,01 près) ?"),
          champs: [
            { label: "Solde primaire stabilisant avec r = 3 % et g = 1 %", rep: dt.sp, unite: "% du PIB", tol: 0.01, pts: 3 },
            { label: "Solde primaire stabilisant avec r = 2 % et g = 3 % (négatif pour un déficit)", rep: dt.sp2, unite: "% du PIB", tol: 0.01, pts: 3 },
            { label: "Dette dans un an sans solde primaire", rep: dt.d1, unite: "% du PIB", tol: 0.01, pts: 2 }
          ],
          correction: P(`Avec r = ${dt.r} % et g = ${dt.g} %, (0,03 − 0,01) / 1,01 × ${dt.d} = <b>${fmt(dt.sp)}</b> % du PIB. L’État doit dégager un excédent primaire pour que la dette ne monte pas.`,
            `Avec r = 2 % et g = 3 %, (0,02 − 0,03) / 1,03 × ${dt.d} = <b>${fmt(dt.sp2)}</b> % du PIB. L’État peut garder un léger <b>déficit</b> primaire, et le ratio reste stable, car la croissance « dilue » la dette.`,
            `Sans solde primaire, d’ = ${dt.d} × 1,03 / 1,01 = <b>${fmt(dt.d1)}</b> % du PIB. Quand r dépasse g, la dette croît d’elle-même, par « effet boule de neige ».`) },
        { id: "a2-b3", type: "calcul", notion: "instabilite-financiere", ex: "monnaie-3", methode: "interets", dossier: "finance",
          enonce: P(`Une obligation de valeur nominale ${fmt(ob.n)} francs paie un coupon annuel de ${ob.cp} francs pendant ${ob.t} ans, puis rembourse sa valeur nominale. Les taux du marché pour cette durée montent à ${fmt(ob.y * 100)} %.`,
            `Calculez son prix (au centime près). Une action verse un dividende de ${go.div} francs l’an prochain, qui croîtra ensuite de ${fmt(go.g * 100)} % par an. Les investisseurs exigent ${fmt(go.k * 100)} %. Selon le modèle de Gordon (P = D / (k − g)), quel est son prix ? Que devient-il si le rendement exigé passe à ${fmt(go.k2 * 100)} %, et de combien varie-t-il ?`),
          champs: [
            { label: "Prix de l’obligation", rep: ob.prix, unite: "francs", tol: 0.05, pts: 3 },
            { label: "Prix de l’action", rep: go.p, unite: "francs", tol: 0.01, pts: 2 },
            { label: `Prix de l’action avec ${fmt(go.k2 * 100)} %`, rep: go.p2, unite: "francs", tol: 0.01, pts: 2 },
            { label: "Variation du prix de l’action", rep: go.v, unite: "%", tol: 0.05, pts: 1 }
          ],
          correction: P(`Prix de l’obligation = ${ob.cp} × (1 − 1,05<sup>−5</sup>) / 0,05 + ${fmt(ob.n)} / 1,05<sup>5</sup> = ${fmt(ob.cp * (1 - Math.pow(1.05, -5)) / 0.05)} + ${fmt(ob.n * Math.pow(1.05, -5))} = <b>${fmt(ob.prix)}</b> francs. Quand les taux montent au-dessus du coupon, le prix des obligations existantes baisse.`,
            `Action : ${go.div} / (${fmt(go.k)} − ${fmt(go.g)}) = <b>${fmt(go.p)}</b> francs. Avec ${fmt(go.k2 * 100)} %, ${go.div} / ${fmt(go.k2 - go.g)} = <b>${fmt(go.p2)}</b> francs, soit <b>${fmt(go.v)} %</b>.`,
            "Une hausse d’un point du rendement exigé fait perdre un cinquième de la valeur de l’action. C’est pourquoi les hausses de taux de 2022 ont fait chuter à la fois les obligations et les actions.") }
      ] },
      { titre: "Document sur les dettes publiques", consigne: "Lisez le document, puis répondez aux questions.",
        support: tab(["Pays", "Dette publique brute en 2024 (% du PIB)"], DET.map((l) => [l[0], fmt(l[1], 1)])) +
          `<p class="ex-source">Source : FMI, base Public Finances in Modern History (février 2025), dette brute des administrations publiques. Le WEO d’octobre 2026, révisé, donne des valeurs un peu différentes, par exemple 213,6 % pour le Japon.</p>` +
          P("Au Japon, plus de 85 % de la dette publique est détenue par des résidents, dont plus de 40 % par la Banque du Japon. La France, l’Italie et l’Allemagne s’endettent en euros, une monnaie qu’aucune d’elles ne contrôle seule."),
        questions: [
        { id: "a2-c1", type: "calcul", notion: "r-g", ex: "etat-3", methode: "equations", dossier: "dette",
          enonce: P("Avec la formule du solde primaire stabilisant, (r − g) / (1 + g) × d, où r et g s’écrivent en décimales, calculez (à 0,01 près) le solde qui stabilise la dette de la France si r = 3 % et g = 3,2 %, puis du Japon si r = 1 % et g = 2,5 %. Que devient le solde nécessaire au Japon si r monte à 3 % ?"),
          champs: [
            { label: "France (négatif pour un déficit)", rep: sfr, unite: "% du PIB", tol: 0.01, pts: 2 },
            { label: "Japon avec r = 1 % (négatif pour un déficit)", rep: sjp, unite: "% du PIB", tol: 0.01, pts: 2 },
            { label: "Japon avec r = 3 %", rep: sjp2, unite: "% du PIB", tol: 0.01, pts: 2 }
          ],
          correction: P(`France : (0,03 − 0,032) / 1,032 × 113,1 = <b>${fmt(sfr)}</b> % du PIB. Japon : (0,01 − 0,025) / 1,025 × 236,7 = <b>${fmt(sjp)}</b> % du PIB, un déficit primaire important reste compatible avec une dette stable.`,
            `Si r monte à 3 %, (0,03 − 0,025) / 1,025 × 236,7 = <b>${fmt(sjp2)}</b> % du PIB. Le Japon devrait passer d’un large déficit primaire à un excédent, un effort de plus de 4,5 points de PIB. Plus la dette est élevée, plus le solde nécessaire est sensible aux taux.`) },
        { id: "a2-c2", type: "qcm", pts: 2, notion: ["r-g", "monnaie-endogene"], ex: "etat-3", dossier: "dette", methode: "documents",
          enonce: P("D’après le document, qu’est-ce qui aide le plus le Japon à porter une dette aussi élevée sans crise ?"),
          options: ["Sa dette est détenue surtout chez lui, dans sa monnaie, et sa banque centrale en achète beaucoup.",
            "Sa dette est surtout détenue par des fonds étrangers, qui lui prêtent à des taux très bas par confiance.",
            "Sa croissance très rapide depuis 1990 réduit chaque année le poids de la dette dans le PIB.",
            "Sa dette est garantie par celle des autres pays du G7, qui s’engagent à la rembourser."],
          c: 0,
          pourquoi: [null,
            "Le document dit l’inverse. Plus de 85 % de la dette japonaise est détenue par des résidents.",
            "La croissance japonaise est faible depuis 1990. Si elle était forte, la dette ne serait pas montée si haut.",
            "Aucune garantie de ce type n’existe entre les pays du G7."],
          explication: P("Un pays qui emprunte dans sa propre monnaie, auprès de ses résidents, ne peut pas être forcé au défaut comme un pays qui emprunte en devises. Sa banque centrale peut toujours acheter sa dette. Le risque se déplace vers l’inflation et la monnaie.") },
        { id: "a2-c3", type: "qcm", pts: 2, notion: "r-g", ex: "etat-3", dossier: "dette",
          enonce: P("Pourquoi la France, avec une dette deux fois plus faible que le Japon, peut-elle être plus exposée à une crise de financement ?"),
          options: ["Parce qu’elle emprunte en euros, une monnaie que sa banque centrale nationale ne peut pas créer seule.",
            "Parce que sa dette est surtout libellée en dollars, ce qui la rend sensible au taux de change.",
            "Parce que la Constitution française interdit tout déficit public depuis l’entrée dans l’euro.",
            "Parce que sa croissance est toujours inférieure à son taux d’intérêt, ce qui rend sa dette insoutenable."],
          c: 0,
          pourquoi: [null,
            "La dette publique française est presque entièrement en euros.",
            "Il n’existe pas d’interdiction constitutionnelle du déficit en France. Les règles européennes fixent des limites, souvent dépassées.",
            "Dans le cas étudié, avec r = 3 % et g = 3,2 %, la croissance dépasse légèrement le taux."],
          explication: P("En 2010-2012, la Grèce, l’Irlande, le Portugal, l’Espagne et l’Italie ont vu leurs taux s’envoler, car les marchés craignaient un défaut, et aucune banque centrale nationale ne pouvait racheter leur dette. La crise ne s’est calmée qu’en 2012, quand Mario Draghi a promis de faire « tout ce qu’il faudra » pour préserver l’euro.") },
        { id: "a2-c4", type: "court", pts: 5, notion: ["r-g", "stagnation-seculaire"], ex: "etat-3", dossier: "dette", lignes: 10,
          enonce: P("En 6 à 8 lignes, expliquez comment le Japon a pu accumuler une dette de plus de 230 % du PIB, et quels risques cela comporte."),
          criteres: [
            ["Origine : éclatement de la bulle de 1990, croissance faible et déflation, relances budgétaires répétées, vieillissement qui pèse sur les dépenses sociales.", 2],
            ["Pourquoi c’est soutenable jusqu’ici : taux très bas, détention intérieure, achats de la Banque du Japon, épargne élevée.", 2],
            ["Risque : une remontée durable des taux ou de l’inflation alourdirait la charge d’intérêts et fragiliserait la Banque du Japon ou le yen.", 1]
          ],
          corrige: P("Après l’éclatement de la bulle boursière et immobilière de 1990, le Japon a connu des décennies de croissance faible et de baisse des prix. L’État a multiplié les plans de relance, tandis que le vieillissement augmentait les dépenses de santé et de retraite. Avec une croissance nominale proche de zéro, le ratio n’a cessé de monter.",
            "La dette reste finançable, car les taux sont très bas, que les épargnants japonais la détiennent en grande partie et que la Banque du Japon en détient plus de 40 %. Le risque apparaît si l’inflation et les taux remontent durablement, comme depuis 2022. La charge d’intérêts augmenterait, et la Banque du Japon, qui détient beaucoup de titres à taux bas, subirait des pertes.") },
        { id: "a2-c5", type: "court", pts: 5, notion: ["monnaie-endogene", "r-g"], ex: "monnaie-3", dossier: "monnaie", lignes: 10,
          enonce: P("En 6 à 8 lignes, présentez la thèse de la théorie monétaire moderne (MMT) sur la dette publique, puis une critique sérieuse."),
          criteres: [
            ["Thèse : un État qui émet sa propre monnaie ne peut pas être contraint à la faillite dans cette monnaie ; la vraie limite de la dépense est l’inflation, pas le financement (Kelton, Wray).", 2],
            ["Rôle des impôts selon la MMT : retirer du pouvoir d’achat pour contenir l’inflation, plus que financer les dépenses.", 1],
            ["Critique sérieuse : difficulté de lever des impôts au bon moment pour freiner l’inflation, risque pour l’indépendance de la banque centrale et la confiance dans la monnaie, expérience de l’inflation de 2021-2022.", 2]
          ],
          corrige: P("Pour la théorie monétaire moderne, défendue notamment par Stephanie Kelton et Randall Wray, un État qui émet sa propre monnaie ne peut pas être à court de cette monnaie. Il peut toujours payer ses dettes en monnaie nationale. La vraie limite à la dépense publique est l’inflation, qui apparaît quand la demande dépasse les capacités de production. Les impôts servent surtout à retirer du pouvoir d’achat pour contenir les prix.",
            "Ses critiques, de Lawrence Summers à des économistes keynésiens, répondent que les hausses d’impôts sont lentes et politiquement difficiles. Elles ne peuvent pas freiner l’inflation au bon moment. Financer l’État par la création monétaire menace aussi l’indépendance de la banque centrale et la confiance dans la monnaie. La poussée d’inflation de 2021 et 2022, après de très fortes dépenses publiques, est souvent citée à l’appui. Les partisans de la MMT répondent que cette inflation venait surtout de chocs d’offre.") }
      ] },
      { titre: "Dissertation", consigne: "Rédigez une dissertation structurée, avec une introduction qui pose une problématique, deux ou trois parties argumentées et une conclusion.", questions: [
        { id: "a2-d1", type: "redaction", pts: 20, normatif: true, notion: ["politique-monetaire", "instabilite-financiere", "courbe-phillips", "preteur-dernier-ressort"], ex: "monnaie-3", methode: "argumenter", dossier: "monnaie", lignes: 40,
          enonce: P("<b>Les banques centrales doivent-elles se limiter à la stabilité des prix ?</b>", "Répondez en 35 à 40 lignes. Mobilisez au moins trois notions du cours, appuyez-vous sur des exemples réels (BCE, Réserve fédérale, BNS…) et des auteurs, et présentez des points de vue opposés avant de conclure."),
          criteres: [
            ["Rappelle les mandats existants (BCE centrée sur les prix, double mandat de la Réserve fédérale, BNS) et pose une problématique claire.", 2],
            ["Annonce un plan cohérent avec la problématique.", 2],
            ["Arguments pour un mandat étroit : crédibilité, ancrage des anticipations, indépendance démocratique justifiée par un objectif simple, leçons des années 1970.", 4],
            ["Arguments pour un mandat plus large : emploi (Phillips), stabilité financière (Minsky, 2008), prêteur en dernier ressort, éventuellement climat ou inégalités.", 4],
            ["Discute les risques d’un mandat large : conflits d’objectifs, politisation, effets de redistribution, frontière avec la politique budgétaire.", 4],
            ["Conclusion nuancée, qui sépare les faits établis des choix politiques et propose une réponse argumentée.", 4]
          ],
          corrige: P("Depuis les années 1990, la plupart des banques centrales sont indépendantes et visent une inflation d’environ 2 %. La BCE a la stabilité des prix pour mandat principal, la Réserve fédérale vise aussi le plein emploi, et la BNS doit tenir compte de la conjoncture. Les crises de 2008 et de 2020 les ont pourtant conduites bien au-delà. Faut-il revenir à un mandat étroit ?",
            "En faveur d’un mandat étroit, l’expérience des années 1970 a montré qu’une banque centrale qui cherche à réduire le chômage au prix de l’inflation finit par avoir les deux. Milton Friedman et Edmund Phelps l’avaient prévu. Un objectif simple, chiffré et contrôlable renforce la crédibilité et ancre les anticipations, ce qui rend la lutte contre l’inflation moins coûteuse. Il justifie aussi l’indépendance, car des responsables non élus ne devraient pas arbitrer entre des objectifs politiques.",
            "Mais la crise de 2008 a montré qu’une inflation stable n’empêche pas les bulles et l’endettement excessif décrits par Minsky. Les banques centrales ont dû jouer le prêteur en dernier ressort, comme le recommandait déjà Bagehot, et beaucoup ont ajouté la stabilité financière à leurs missions. En récession profonde, viser seulement l’inflation peut aussi laisser le chômage s’installer, avec des effets d’hystérèse.",
            "Un mandat large comporte ses risques. Plus les objectifs sont nombreux, plus ils peuvent entrer en conflit, et plus les choix deviennent politiques. Les achats massifs de titres ont fait monter les prix des actifs, profitant surtout aux plus riches. Intégrer le climat, comme l’a fait en partie la BCE, est soutenu par certains et jugé hors mandat par d’autres.",
            "La stabilité des prix reste l’objectif central, et les faits montrent que la crédibilité a de la valeur. La stabilité financière en est devenue un complément difficile à séparer. Aller au-delà, vers la redistribution ou le climat, relève de choix politiques qu’il appartient plutôt aux parlements de trancher."),
          sources: "Bagehot, <i>Lombard Street</i>, 1873 ; Friedman, « The Role of Monetary Policy », <i>American Economic Review</i>, 1968 ; Minsky, <i>Stabilizing an Unstable Economy</i>, 1986 ; traité sur le fonctionnement de l’Union européenne, article 127 ; loi sur la Banque nationale suisse, article 5." }
      ] }
    ] };

  /* ===================== Épreuve 3 : échanges, inégalités et débats ===================== */
  const ri = { pd: 90, pv: 80, ad: 100, av: 120 }; ri.cop = r2(ri.pd / ri.pv); ri.coa = r2(ri.ad / ri.av); ri.gainA = ri.av - ri.ad; ri.gainP = ri.pd - ri.pv;
  const ppa = { chf: 1200, eur: 1000, e: 0.94 }; ppa.k = ppa.chf / ppa.eur; ppa.sur = r1((ppa.k / ppa.e - 1) * 100); ppa.reel = r2(ppa.e * ppa.eur / ppa.chf);
  const imp = (R) => Math.max(0, Math.min(R, 60000) - 20000) * 0.2 + Math.max(0, R - 60000) * 0.4;
  const ib = { r1: 15000, r2: 50000, r3: 150000 }; ib.i2 = imp(ib.r2); ib.i3 = imp(ib.r3); ib.tm = r1(ib.i3 / ib.r3 * 100); ib.av = ib.r3 / ib.r1; ib.ap = r2((ib.r3 - ib.i3) / (ib.r1 - imp(ib.r1)));
  const PH = { CN: [8014, 25067], IN: [4254, 10039], US: [61314, 76931], CH: [76162, 85732] }, NA = 18;
  const tx = (k) => r1((Math.pow(PH[k][1] / PH[k][0], 1 / NA) - 1) * 100);
  const tCN = tx("CN"), tIN = tx("IN"), tUS = tx("US"), tCH = tx("CH"), dIN = r1(70 / tIN);
  const ratt = Math.round(Math.log(PH.US[1] / PH.IN[1]) / Math.log((1 + tIN / 100) / (1 + tUS / 100)));

  D.a3 = { id: "a3", niveau: 3, num: 3, titre: "Échanges, inégalités et débats", duree: 120, total: 80,
    themes: "Commerce international, inégalités et répartition, autres visions de l’économie",
    consignes: CONSIGNES_3,
    parties: [
      { titre: "Questions de cours", consigne: "Une seule réponse juste par question à choix.", questions: [
        { id: "a3-a1", type: "qcm", pts: 2, notion: "avantage-comparatif", ex: "commerce-3", dossier: "commerce",
          enonce: P("Que prédit le théorème de Stolper et Samuelson (1941) pour un pays riche en capital qui s’ouvre au commerce avec des pays riches en main-d’œuvre peu qualifiée ?"),
          options: ["Une hausse de la rémunération réelle de tous les facteurs, grâce aux gains de l’échange",
            "Une baisse de la rémunération réelle du travail peu qualifié et une hausse de celle du capital",
            "Une égalisation immédiate des salaires de tous les pays au niveau du pays le plus riche",
            "Une baisse des profits, car les entreprises doivent affronter de nouveaux concurrents"],
          c: 1,
          pourquoi: ["Les gains de l’échange profitent au pays dans son ensemble, mais pas à tous ses facteurs. Le facteur rare y perd en termes réels.",
            null,
            "Le modèle prévoit une tendance à l’égalisation des prix des facteurs, mais vers un niveau intermédiaire, et sous des hypothèses très fortes.",
            "Le capital, facteur abondant dans ce pays, voit au contraire sa rémunération augmenter."],
          explication: P("L’ouverture fait monter le prix des biens qui utilisent le facteur abondant (ici le capital) et baisser celui des biens qui utilisent le facteur rare (le travail peu qualifié). La rémunération réelle du facteur rare <b>baisse</b>. Le commerce crée des gagnants et des perdants à l’intérieur de chaque pays, ce qui justifie des politiques de compensation.") },
        { id: "a3-a2", type: "qcm", pts: 2, notion: ["taux-de-change", "politique-monetaire"], ex: "commerce-3", dossier: "monnaie",
          enonce: P("Selon le « triangle d’incompatibilité » issu des travaux de Robert Mundell, un pays ne peut pas avoir en même temps…"),
          options: ["un taux de change fixe, une libre circulation des capitaux et une politique monétaire autonome.",
            "un excédent commercial, une monnaie forte et un chômage faible sur une longue période.",
            "une inflation faible, une croissance forte et un budget public parfaitement équilibré.",
            "une banque centrale indépendante, une dette publique élevée et des taux d’intérêt bas."],
          c: 0,
          pourquoi: [null,
            "La Suisse ou l’Allemagne ont souvent combiné ces trois éléments. Ce n’est pas une impossibilité logique.",
            "Rien n’empêche ces trois objectifs d’être atteints ensemble, même si c’est difficile.",
            "Le Japon combine ces trois éléments depuis longtemps."],
          explication: P("Avec des capitaux libres et un change fixe, le taux d’intérêt doit suivre celui du pays d’ancrage, sinon les capitaux fuient ou affluent. Il faut donc renoncer à l’un des trois. La zone euro a renoncé à la politique monétaire nationale, la Suisse garde un change flexible, la Chine a longtemps limité les mouvements de capitaux.") },
        { id: "a3-a3", type: "qcm", pts: 2, notion: "rendements-croissants", ex: "commerce-3", dossier: "commerce",
          enonce: P("Pourquoi, selon la « nouvelle géographie économique » de Paul Krugman, les activités industrielles tendent-elles à se concentrer dans quelques régions ?"),
          options: ["Parce que les ressources naturelles nécessaires ne se trouvent qu’à ces endroits",
            "Parce que rendements croissants et proximité des clients s’y renforcent",
            "Parce que les États y imposent l’installation des usines par voie réglementaire",
            "Parce que les salaires y sont plus bas que dans toutes les autres régions"],
          c: 1,
          pourquoi: ["Le modèle montre justement qu’une concentration peut apparaître entre régions <b>identiques</b> au départ, sans avantage naturel.",
            null,
            "Le modèle explique la concentration par les décisions des entreprises et des travailleurs, sans intervention de l’État.",
            "Les régions où l’industrie se concentre ont souvent des salaires <b>plus élevés</b>, ce qui attire encore des travailleurs."],
          explication: P("Avec des rendements croissants, une entreprise préfère produire en un seul lieu, de préférence près d’un grand marché. Or le marché est grand là où les entreprises et leurs salariés sont déjà installés. Ce cercle cumulatif explique les grands pôles industriels, même partis d’un petit avantage historique.") },
        { id: "a3-a4", type: "qcm", pts: 2, notion: "capabilites", ex: "visions-3", dossier: "inegalites",
          enonce: P("Qu’a soutenu Amartya Sen dans son étude de la famine du Bengale de 1943 ?"),
          options: ["Que la famine venait d’une production de riz bien plus faible que d’habitude",
            "Que la famine venait surtout de la chute des revenus de certains groupes",
            "Que la famine venait d’une croissance trop rapide de la population de la région",
            "Que la famine venait du refus des paysans de vendre leur récolte sur les marchés"],
          c: 1,
          pourquoi: ["Sen a montré que la production de 1943 n’était pas particulièrement faible, plus élevée par exemple que celle de 1941, sans famine.",
            null,
            "Sen écarte l’explication malthusienne. La famine a frappé brusquement, sans lien avec la croissance démographique.",
            "Le problème n’était pas l’offre des paysans, mais l’incapacité des plus pauvres à acheter une nourriture devenue très chère."],
          explication: P("Dans <i>Poverty and Famines</i> (1981), Sen montre que des groupes comme les ouvriers agricoles ou les pêcheurs ont perdu leurs « droits d’accès » à la nourriture. Leurs revenus ont stagné pendant que les prix explosaient, en pleine économie de guerre. Il en tire l’idée qu’une famine est un échec d’accès, plus qu’un manque de production. Cette lecture a été discutée par d’autres historiens, comme Cormac Ó Gráda.") },
        { id: "a3-a5", type: "vf", pts: 4, notion: ["avantage-comparatif", "courbe-kuznets", "r-g", "encastrement"], ex: ["commerce-3", "inegalites-3"],
          affirmations: [
            ["Selon la thèse de Prebisch et Singer, les termes de l’échange des pays exportateurs de matières premières tendent à se dégrader à long terme.", true, "Les prix des produits de base auraient tendance à baisser par rapport à ceux des biens manufacturés, ce qui a inspiré les politiques d’industrialisation par substitution aux importations."],
            ["Le coefficient de Gini peut être décomposé simplement en une somme de contributions des différents pays ou groupes.", false, "Ce n’est pas le cas en général, car les groupes se chevauchent. Les indices de Theil, eux, se décomposent en inégalités entre groupes et à l’intérieur des groupes."],
            ["Le paradoxe de Leontief (1953) a montré que les exportations américaines utilisaient plus de travail par unité de capital que les productions concurrentes des importations.", true, "Ce résultat contredisait Heckscher et Ohlin, puisque les États-Unis étaient le pays le plus riche en capital. Il a suscité de nombreuses explications, dont la qualification de la main-d’œuvre."],
            ["Pour Piketty, la forte baisse des inégalités entre 1914 et 1945 s’explique surtout par la croissance rapide de la productivité.", false, "Il l’explique surtout par les <b>chocs</b> sur les patrimoines (guerres, inflation, crise de 1929) et par les politiques fiscales qui ont suivi."]
          ] },
        { id: "a3-a6", type: "court", pts: 4, notion: "taux-de-change", ex: "commerce-3", lignes: 8,
          enonce: P("En 5 à 7 lignes, expliquez ce qu’est la parité de pouvoir d’achat (PPA) et pourquoi les taux de change de marché s’en écartent souvent longtemps."),
          criteres: [
            ["Définition : le taux de change de PPA égalise le prix d’un même panier dans les deux pays ; à long terme, le change devrait s’en rapprocher par l’arbitrage.", 2],
            ["Au moins deux raisons des écarts : biens et services non échangeables (loyers, coiffeur), coûts de transport et barrières, mouvements de capitaux et monnaies refuges, différences de productivité (effet Balassa-Samuelson).", 2]
          ],
          corrige: P("Le taux de change de PPA est celui qui rendrait un même panier de biens aussi cher dans les deux pays. Si un bien était moins cher à l’étranger, les acheteurs s’y fourniraient, ce qui devrait ramener le change vers la PPA à long terme.",
            "En pratique, beaucoup de services ne s’échangent pas entre pays, comme les loyers ou les soins. Les transports, les droits de douane et les normes freinent l’arbitrage. Les taux de change dépendent aussi des flux de capitaux, et une monnaie refuge comme le franc peut rester chère longtemps. Enfin, les pays riches ont des prix plus élevés pour les services, car leurs salaires suivent la productivité des secteurs exportateurs, c’est l’effet Balassa-Samuelson.") }
      ] },
      { titre: "Calculs", consigne: "Calculatrice autorisée. Arrondissez comme indiqué dans chaque question.", questions: [
        { id: "a3-b1", type: "calcul", notion: "avantage-comparatif", ex: "commerce-3", methode: "proportions", dossier: "commerce",
          enonce: P(`Dans l’exemple de David Ricardo (1817), produire une unité de drap demande ${ri.pd} heures de travail au Portugal et ${ri.ad} en Angleterre ; une unité de vin demande ${ri.pv} heures au Portugal et ${ri.av} en Angleterre.`,
            "Calculez le coût d’opportunité du drap en vin dans chaque pays (à 0,01 près). Dans quel bien le Portugal doit-il se spécialiser ? Si l’on échange une unité de drap contre une unité de vin, combien d’heures chaque pays gagne-t-il par unité échangée ?"),
          champs: [
            { label: "Coût d’opportunité du drap au Portugal", rep: ri.cop, unite: "vin", tol: 0.01, pts: 1 },
            { label: "Coût d’opportunité du drap en Angleterre", rep: ri.coa, unite: "vin", tol: 0.01, pts: 1 },
            { label: "Le Portugal se spécialise dans", choix: ["le drap", "le vin"], rep: 1, pts: 1 },
            { label: "Un échange à 1 drap pour 1 vin profite-t-il aux deux pays ?", choix: ["oui", "non"], rep: 0, pts: 1 },
            { label: "Heures gagnées par l’Angleterre par unité", rep: ri.gainA, unite: "heures", pts: 2 },
            { label: "Heures gagnées par le Portugal par unité", rep: ri.gainP, unite: "heures", pts: 2 }
          ],
          correction: P(`Au Portugal, une unité de drap coûte ${ri.pd} / ${ri.pv} = <b>${fmt(ri.cop)}</b> unité de vin. En Angleterre, ${ri.ad} / ${ri.av} ≈ <b>${fmt(ri.coa)}</b>. Le Portugal a un avantage absolu dans les deux biens, mais un avantage comparatif dans le <b>vin</b>, et l’Angleterre dans le drap.`,
            `Le prix d’échange doit se situer entre ${fmt(ri.coa)} et ${fmt(ri.cop)} vin par drap. À 1 pour 1, l’échange profite aux deux (<b>oui</b>). L’Angleterre produit un drap en ${ri.ad} heures et l’échange contre un vin qui lui en aurait coûté ${ri.av}, soit un gain de <b>${ri.gainA}</b> heures. Le Portugal produit un vin en ${ri.pv} heures et obtient un drap qui lui en aurait coûté ${ri.pd}, soit un gain de <b>${ri.gainP}</b> heures.`) },
        { id: "a3-b2", type: "calcul", notion: "taux-de-change", ex: "commerce-3", methode: "proportions",
          enonce: P(`Un même panier de biens coûte ${fmt(ppa.chf)} francs en Suisse et ${fmt(ppa.eur)} euros dans la zone euro. Sur le marché, un euro vaut ${fmt(ppa.e)} franc.`,
            "Calculez le taux de change de PPA (en francs par euro), l’écart du franc par rapport à cette parité, égal à (taux de PPA / taux de marché − 1) × 100 (à 0,1 % près) et le taux de change réel, égal au taux de marché multiplié par le prix étranger et divisé par le prix suisse (à 0,01 près)."),
          champs: [
            { label: "Taux de change de PPA", rep: ppa.k, unite: "CHF par €", tol: 0.01, pts: 2 },
            { label: "Le franc est, par rapport à la PPA,", choix: ["surévalué", "sous-évalué"], rep: 0, pts: 1 },
            { label: "Écart par rapport à la PPA", rep: ppa.sur, unite: "%", tol: 0.15, pts: 3 },
            { label: "Taux de change réel", rep: ppa.reel, tol: 0.01, pts: 2 }
          ],
          correction: P(`Taux de PPA = ${fmt(ppa.chf)} / ${fmt(ppa.eur)} = <b>${fmt(ppa.k)}</b> franc par euro. Sur le marché, il suffit de ${fmt(ppa.e)} franc pour un euro. Le franc vaut donc plus que sa parité, il est <b>surévalué</b>.`,
            `Écart = ${fmt(ppa.k)} / ${fmt(ppa.e)} − 1 = <b>${fmt(ppa.sur)} %</b>. Taux de change réel = ${fmt(ppa.e)} × ${fmt(ppa.eur)} / ${fmt(ppa.chf)} = <b>${fmt(ppa.reel)}</b>. Un panier européen ne coûte que 78 % du panier suisse, une fois converti en francs.`,
            "Cet écart durable s’explique surtout par le prix élevé des services en Suisse et par le rôle de valeur refuge du franc.") },
        { id: "a3-b3", type: "calcul", ex: "inegalites-3", methode: "proportions", dossier: "inegalites",
          enonce: P("Un barème d’impôt sur le revenu prévoit trois tranches : 0 % jusqu’à 20 000 francs, 20 % sur la part du revenu entre 20 000 et 60 000 francs, 40 % sur la part au-delà de 60 000 francs.",
            `Calculez l’impôt d’un contribuable qui gagne ${fmt(ib.r2)} francs, puis de celui qui gagne ${fmt(ib.r3)} francs, son taux moyen (à 0,1 % près) et son taux marginal. Avant impôt, le plus riche gagne ${ib.av} fois plus qu’un contribuable à ${fmt(ib.r1)} francs. Combien de fois plus après impôt (à 0,01 près) ?`),
          champs: [
            { label: `Impôt à ${fmt(ib.r2)} francs`, rep: ib.i2, unite: "francs", pts: 2 },
            { label: `Impôt à ${fmt(ib.r3)} francs`, rep: ib.i3, unite: "francs", pts: 2 },
            { label: "Taux moyen à 150 000 francs", rep: ib.tm, unite: "%", tol: 0.05, pts: 1 },
            { label: "Taux marginal à 150 000 francs", rep: 40, unite: "%", pts: 1 },
            { label: "Rapport des revenus après impôt", rep: ib.ap, tol: 0.01, pts: 2 }
          ],
          correction: P(`À ${fmt(ib.r2)} francs, 20 % × (${fmt(ib.r2)} − 20 000) = <b>${fmt(ib.i2)}</b> francs.`,
            `À ${fmt(ib.r3)} francs, 20 % × 40 000 + 40 % × 90 000 = 8 000 + 36 000 = <b>${fmt(ib.i3)}</b> francs. Taux moyen = ${fmt(ib.i3)} / ${fmt(ib.r3)} = <b>${fmt(ib.tm)} %</b>, taux marginal <b>40 %</b>. Le taux moyen reste bien inférieur au taux marginal, car seule la part la plus haute du revenu est taxée à 40 %.`,
            `Le contribuable à ${fmt(ib.r1)} francs ne paie rien. Après impôt, ${fmt(ib.r3 - ib.i3)} / ${fmt(ib.r1)} = <b>${fmt(ib.ap)}</b>, contre ${ib.av} avant. L’impôt progressif réduit l’écart d’environ 30 %.`) }
      ] },
      { titre: "Document sur la convergence des niveaux de vie", consigne: "Lisez le document, puis répondez aux questions.",
        support: P("PIB par habitant en parité de pouvoir d’achat, en dollars internationaux constants de 2021.") + tab(["Pays", "2007", "2025"], [["Chine", fmt(PH.CN[0], 0), fmt(PH.CN[1], 0)], ["Inde", fmt(PH.IN[0], 0), fmt(PH.IN[1], 0)], ["États-Unis", fmt(PH.US[0], 0), fmt(PH.US[1], 0)], ["Suisse", fmt(PH.CH[0], 0), fmt(PH.CH[1], 0)]]) +
          `<p class="ex-source">Source : Banque mondiale, World Development Indicators (NY.GDP.PCAP.PP.KD), extraction du 7 décembre 2026 ; chiffres de 2025 provisoires.</p>`,
        questions: [
        { id: "a3-c1", type: "calcul", notion: "modele-solow", ex: "croissance-3", methode: "variation", dossier: "croissance",
          enonce: P(`Calculez le taux de croissance annuel moyen du PIB par habitant sur les ${NA} années de 2007 à 2025, avec la formule (valeur finale / valeur initiale)<sup>1/${NA}</sup> − 1, pour la Chine, l’Inde et les États-Unis (à 0,1 % près).`),
          champs: [
            { label: "Chine", rep: tCN, unite: "% par an", tol: 0.05, pts: 2 },
            { label: "Inde", rep: tIN, unite: "% par an", tol: 0.05, pts: 2 },
            { label: "États-Unis", rep: tUS, unite: "% par an", tol: 0.05, pts: 2 }
          ],
          correction: P(`Chine : (${fmt(PH.CN[1], 0)} / ${fmt(PH.CN[0], 0)})<sup>1/18</sup> − 1 = <b>${fmt(tCN, 1)} %</b> par an. Inde : <b>${fmt(tIN, 1)} %</b>. États-Unis : <b>${fmt(tUS, 1)} %</b>. La Suisse, déjà très riche, progresse d’environ ${fmt(tCH, 1)} % par an.`,
            "Les pays partis de plus bas croissent nettement plus vite, ce qui est compatible avec un rattrapage.") },
        { id: "a3-c2", type: "calcul", notion: "modele-solow", ex: "croissance-3", methode: "interets",
          enonce: P(`Prenez 4,9 % par an pour l’Inde et 1,3 % pour les États-Unis. Avec la règle de 70, en combien d’années le PIB par habitant de l’Inde double-t-il à ce rythme (à 0,1 an près) ? Si l’Inde et les États-Unis gardaient leurs rythmes respectifs, en combien d’années environ l’Inde rattraperait-elle le niveau américain de 2025 (à l’année près) ?`),
          champs: [
            { label: "Années pour doubler", rep: dIN, unite: "ans", tol: 0.15, pts: 2 },
            { label: "Années pour rattraper les États-Unis", rep: ratt, unite: "ans", tol: 2, pts: 2 }
          ],
          correction: P(`Doublement : 70 / ${fmt(tIN, 1)} ≈ <b>${fmt(dIN, 1)}</b> ans.`,
            `Rattrapage : il faut combler un rapport de ${fmt(PH.US[1] / PH.IN[1], 2)}, avec un écart de croissance de ${fmt(1 + tIN / 100, 3)} / ${fmt(1 + tUS / 100, 3)} par an. Nombre d’années = ln(${fmt(PH.US[1] / PH.IN[1], 2)}) / ln(${fmt((1 + tIN / 100) / (1 + tUS / 100), 4)}) ≈ <b>${ratt}</b> ans. Même à un rythme soutenu, le rattrapage prend plus d’un demi-siècle.`) },
        { id: "a3-c3", type: "qcm", pts: 2, notion: ["modele-solow", "institutions-inclusives"], ex: "croissance-3", dossier: "croissance",
          enonce: P("Pourquoi les économistes parlent-ils de convergence <b>conditionnelle</b> plutôt qu’absolue ?"),
          options: ["Parce que les pays pauvres ne rattrapent les riches que sous certaines conditions, comme les institutions ou l’éducation.",
            "Parce que tous les pays pauvres rattrapent les riches, mais seulement à la condition d’être ouverts au commerce.",
            "Parce que la convergence ne se produit que pendant les périodes où l’économie mondiale connaît une forte croissance.",
            "Parce que le PIB des pays pauvres est souvent mal mesuré, ce qui rend toute comparaison conditionnelle."],
          c: 0,
          pourquoi: [null,
            "De nombreux pays pauvres ne rattrapent pas les riches, ouverts ou non. L’ouverture ne suffit pas.",
            "La convergence conditionnelle dépend des caractéristiques de chaque pays, pas du rythme de l’économie mondiale.",
            "Les difficultés de mesure existent, mais le terme « conditionnelle » renvoie aux déterminants de l’état stationnaire de chaque pays."],
          explication: P("Le modèle de Solow prévoit que chaque pays converge vers son <b>propre</b> état stationnaire, qui dépend de son épargne, de sa démographie, de son capital humain et de ses institutions. Les pays pauvres ne rattrapent les riches que si ces conditions se rapprochent. Daron Acemoglu et James Robinson insistent sur le rôle des institutions.") },
        { id: "a3-c4", type: "court", pts: 4, notion: ["modele-solow", "destruction-creatrice"], ex: "croissance-3", dossier: "croissance", lignes: 8,
          enonce: P("En 5 à 7 lignes, expliquez pourquoi la Chine a pu croître aussi vite pendant cette période."),
          criteres: [
            ["Rattrapage : faible capital par habitant au départ, rendements élevés de l’investissement, très fort taux d’investissement.", 2],
            ["Au moins un autre facteur expliqué : imitation des techniques étrangères, exode rural vers l’industrie, ouverture au commerce et à l’investissement étranger, réformes de marché depuis 1978.", 2]
          ],
          corrige: P("Partie d’un capital par habitant très faible, la Chine a investi plus de 40 % de son PIB pendant des années, dans les usines, les infrastructures et le logement. Comme le prévoit Solow, le rendement du capital y était élevé.",
            "Elle a aussi profité du transfert de centaines de millions de travailleurs des campagnes vers l’industrie, plus productive, et de l’imitation des techniques étrangères grâce aux investissements des multinationales. Son entrée dans l’OMC en 2001 lui a ouvert les marchés mondiaux. Le ralentissement récent montre que ce rattrapage s’essouffle quand l’écart se réduit.") },
        { id: "a3-c5", type: "court", pts: 4, notion: "pib", ex: "croissance-3", methode: "documents", lignes: 8,
          enonce: P("En 5 à 7 lignes, présentez <b>deux limites</b> de ces chiffres pour comparer les niveaux de vie."),
          criteres: [
            ["Une limite liée à la PPA ou à la mesure, expliquée (prix difficiles à comparer, valeurs de 2025 provisoires, qualité des statistiques nationales).", 2],
            ["Une limite liée au PIB par habitant, expliquée (moyenne qui cache la répartition, travail non marchand, environnement, santé et éducation).", 2]
          ],
          corrige: P("La parité de pouvoir d’achat repose sur des comparaisons de prix difficiles entre des pays très différents, et les valeurs de 2025 sont des estimations. La qualité des statistiques varie aussi d’un pays à l’autre.",
            "Surtout, le PIB par habitant est une moyenne. Il ne dit rien de sa répartition. Il ignore le travail domestique, la dégradation de l’environnement et la qualité de la santé ou de l’éducation. Des indicateurs comme l’indice de développement humain ou les mesures de pauvreté complètent l’image.") }
      ] },
      { titre: "Dissertation", consigne: "Rédigez une dissertation structurée, avec une introduction qui pose une problématique, deux ou trois parties argumentées et une conclusion.", questions: [
        { id: "a3-d1", type: "redaction", pts: 20, notion: ["avantage-comparatif", "courbe-kuznets", "r-g", "encastrement"], ex: "commerce-3", methode: "argumenter", dossier: "commerce", lignes: 40,
          enonce: P("<b>La mondialisation a-t-elle accru les inégalités ?</b>", "Répondez en 35 à 40 lignes. Distinguez les inégalités entre pays et à l’intérieur des pays, mobilisez au moins trois notions ou théories du cours, appuyez-vous sur des données et des études réelles, et présentez des points de vue opposés avant de conclure."),
          criteres: [
            ["Définit la mondialisation et distingue inégalités entre pays, à l’intérieur des pays et mondiales.", 2],
            ["Pose une problématique claire et annonce un plan cohérent.", 2],
            ["Montre la baisse des inégalités entre pays et de la pauvreté mondiale, avec le rattrapage de l’Asie (données, courbe de l’éléphant de Lakner et Milanovic).", 4],
            ["Montre la hausse des inégalités dans de nombreux pays riches et ses mécanismes (Stolper-Samuelson, choc chinois d’Autor, Dorn et Hanson, mobilité du capital).", 4],
            ["Discute le poids relatif de la mondialisation face à d’autres causes (progrès technique, institutions, fiscalité) et les différences entre pays.", 4],
            ["Conclusion nuancée, qui sépare les faits établis des débats ouverts et évoque des réponses (compensation, fiscalité, Rodrik).", 4]
          ],
          corrige: P("Depuis les années 1980, les échanges de biens, de capitaux et d’idées ont fortement augmenté. Dans le même temps, la Chine et l’Inde ont décollé, tandis que les inégalités ont monté dans plusieurs pays riches. La mondialisation a-t-elle rendu le monde plus inégal ? La réponse dépend de l’inégalité que l’on mesure.",
            "Entre pays, les écarts se sont réduits. Le PIB par habitant de la Chine a plus que triplé depuis 2007, celui de l’Inde a plus que doublé, quand celui des États-Unis augmentait d’un quart. La part de la population mondiale en extrême pauvreté est passée de plus d’un tiers en 1990 à moins d’un dixième avant la pandémie, au seuil de 2,15 dollars par jour, selon la Banque mondiale. La « courbe de l’éléphant » de Christoph Lakner et Branko Milanovic montre que, de 1988 à 2008, les classes moyennes des pays émergents ont été parmi les grands gagnants.",
            "À l’intérieur des pays riches, la même courbe montre une stagnation des classes moyennes et populaires. Le théorème de Stolper et Samuelson prévoit que le travail peu qualifié y perd avec l’ouverture. David Autor, David Dorn et Gordon Hanson ont mesuré qu’aux États-Unis les régions les plus exposées aux importations chinoises ont perdu durablement des emplois industriels. La mobilité du capital a aussi rendu plus difficile l’imposition des hauts revenus et des entreprises.",
            "La plupart des études attribuent cependant une part plus grande au progrès technique, qui favorise les plus qualifiés. Les institutions comptent aussi. Des pays exposés à la même mondialisation, comme la Suède, pourtant plus ouverte, et les États-Unis, ont des évolutions très différentes, selon leur fiscalité, leurs syndicats et leur protection sociale. Dani Rodrik rappelle qu’une mondialisation trop poussée peut limiter ces choix nationaux.",
            "La mondialisation a réduit les inégalités entre pays et la pauvreté mondiale, et contribué, avec d’autres causes, à les accroître dans de nombreux pays riches. Son effet net dépend des politiques qui l’accompagnent. La façon de répartir ses gains, par la compensation des perdants ou la fiscalité, relève de choix collectifs."),
          sources: "Lakner et Milanovic, <i>World Bank Economic Review</i>, 2016 ; Autor, Dorn et Hanson, <i>American Economic Review</i>, 2013 ; Stolper et Samuelson, <i>Review of Economic Studies</i>, 1941 ; Rodrik, <i>The Globalization Paradox</i>, 2011 ; Banque mondiale, Poverty and Inequality Platform." }
      ] }
    ] };
})();
