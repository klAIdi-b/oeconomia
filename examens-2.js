/* Œconomia, examens blancs du niveau Intermédiaire (1 h 30, 60 points chacun).
   Moteur et format des questions : voir examens.js. Les réponses des calculs sont recalculées ici à partir des données de l’énoncé ;
   outils/mesure-examens.js vérifie qu’elles figurent dans la correction et que les barèmes tombent juste. */
(function () {
  "use strict";
  const D = (OEC.examensData = OEC.examensData || {});
  const P = (...a) => a.map((t) => `<p>${t}</p>`).join("");
  const fmt = (x, d = 2) => { const k = Math.pow(10, d), v = (x < 0 ? -1 : 1) * Math.round(Math.abs(x) * k + 1e-9) / k; return v.toLocaleString("fr-CH", { maximumFractionDigits: d }).replace(/[  ]/g, " ").replace(/^-/, "−"); };
  const r1 = (x) => Math.round(x * 10) / 10, r2 = (x) => Math.round(x * 100) / 100;
  const tab = (tete, lignes) => `<table><thead><tr>${tete.map((t) => `<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>${lignes.map((l) => `<tr><th scope="row">${l[0]}</th>${l.slice(1).map((v) => `<td style="white-space:nowrap">${v}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

  const CONSIGNES_2 = [
    "Durée 1 h 30. Calculatrice autorisée, sans document ni téléphone.",
    "Les points de chaque question sont indiqués. Comptez environ une minute et demie par point, et gardez 20 minutes pour l’argumentation.",
    "Pour les calculs, arrondissez comme demandé et notez vos étapes : sur papier, la démarche compte autant que le résultat.",
    "Les questions sont indépendantes. Si vous bloquez sur l’une d’elles, passez à la suivante."
  ];

  /* ===================== Épreuve 1 : marchés, État et stratégie ===================== */
  const tx = { a: 100, c: 20, t: 10 }; tx.p = (tx.a + tx.c) / 2; tx.q = tx.a - tx.p; tx.sc = tx.q * (tx.a - tx.p) / 2;
  tx.pa = (tx.a + tx.c + tx.t) / 2; tx.qt = tx.a - tx.pa; tx.recette = tx.qt * tx.t; tx.ps = (tx.q - tx.qt) * tx.t / 2;
  const mo = { a: 100, b: 2, cm: 20 }; mo.q = (mo.a - mo.cm) / (2 * mo.b); mo.p = mo.a - mo.b * mo.q; mo.profit = (mo.p - mo.cm) * mo.q; mo.qc = (mo.a - mo.cm) / mo.b; mo.ps = (mo.p - mo.cm) * (mo.qc - mo.q) / 2;
  const ca = { coop: 10, trahir: 15, punition: 5, trahir2: 20 }; ca.gain = ca.trahir - ca.coop; ca.perte = ca.coop - ca.punition;
  ca.delta = (ca.trahir - ca.coop) / (ca.trahir - ca.punition); ca.delta2 = r2((ca.trahir2 - ca.coop) / (ca.trahir2 - ca.punition));
  const co2 = { t: 100000, prix: 80, cout: 50, reduc: 30000 }; co2.facture = co2.t * co2.prix / 1e6; co2.gain = (co2.prix - co2.cout) * co2.reduc;

  D.i1 = { id: "i1", niveau: 2, num: 1, titre: "Marchés, État et stratégie", duree: 90, total: 60,
    themes: "Marché et prix, État et biens publics, stratégie et jeux",
    consignes: CONSIGNES_2,
    parties: [
      { titre: "Questions de cours", consigne: "Une seule réponse juste par question à choix.", questions: [
        { id: "i1-a1", type: "qcm", pts: 2, notion: "elasticite", ex: "marche-2", methode: "elasticite",
          enonce: P("Le prix des billets de train augmente de 10 %. Toutes choses égales par ailleurs, le nombre de voyages en autocar sur la même ligne augmente de 4 %. Que peut-on en conclure ?"),
          options: ["Le train et l’autocar sont des compléments, avec une élasticité croisée de −0,4.",
            "Le train et l’autocar sont des substituts, avec une élasticité croisée de 0,4.",
            "La demande de voyages en autocar est élastique, avec une élasticité-prix de 2,5.",
            "Le train est un bien inférieur, puisque sa demande baisse quand son prix monte."],
          c: 1,
          pourquoi: ["Pour des compléments, la hausse du prix de l’un ferait baisser la demande de l’autre. Ici, elle augmente, et l’élasticité croisée est positive.",
            null,
            "L’élasticité-prix met en rapport la quantité d’un bien et <b>son propre</b> prix. Ici, on relie l’autocar au prix du train, c’est une élasticité croisée.",
            "Un bien inférieur se définit par la réaction de sa demande au <b>revenu</b>, pas au prix. Et une demande qui baisse quand le prix monte est le cas normal."],
          explication: P("Élasticité croisée = 4 % / 10 % = <b>+0,4</b>. Elle est positive, donc les deux biens sont des <b>substituts</b>. Plus elle est forte, plus les voyageurs passent facilement de l’un à l’autre.") },
        { id: "i1-a2", type: "qcm", pts: 2, notion: "asymetrie-information", ex: "etat-2",
          enonce: P("George Akerlof a décrit en 1970 le « marché des tacots ». Pourquoi les bonnes voitures d’occasion risquent-elles d’y disparaître ?"),
          options: ["Parce que les acheteurs paient un prix moyen qui décourage les vendeurs de bonnes voitures.",
            "Parce que les garagistes s’entendent entre eux pour garder les meilleures voitures.",
            "Parce que l’État taxe davantage les voitures récentes que les voitures anciennes.",
            "Parce que les acheteurs préfèrent toujours les voitures neuves aux voitures d’occasion."],
          c: 0,
          pourquoi: [null,
            "Une entente entre garagistes serait un problème de concurrence. Akerlof explique la disparition sans aucune entente, par la seule différence d’information.",
            "Le mécanisme d’Akerlof ne fait intervenir aucune taxe. Il tient à ce que le vendeur connaît mieux la voiture que l’acheteur.",
            "Si c’était vrai, il n’y aurait aucun marché de l’occasion. Le problème vient de l’incertitude sur la qualité, pas d’un goût pour le neuf."],
          explication: P("Le vendeur connaît la qualité, pas l’acheteur. Celui-ci ne propose qu’un prix moyen. Les propriétaires de bonnes voitures, jugeant ce prix trop bas, se retirent, la qualité moyenne baisse, le prix aussi, et ainsi de suite. C’est la <b>sélection adverse</b>, qui explique l’intérêt des garanties et des contrôles techniques.") },
        { id: "i1-a3", type: "qcm", pts: 2, notion: "externalite", ex: "etat-2", dossier: "climat",
          enonce: P("Selon Arthur Cecil Pigou, à quel niveau faut-il fixer une taxe sur une activité polluante pour corriger l’externalité ?"),
          options: ["Au niveau du profit que l’entreprise tire de chaque unité vendue",
            "Au dommage marginal causé aux tiers par la dernière unité produite",
            "Au coût total de la dépollution, réparti sur toutes les entreprises",
            "Au niveau qui ramène la production à zéro, pour supprimer le dommage"],
          c: 1,
          pourquoi: ["Taxer le profit ne dit rien du dommage causé. La taxe pigouvienne vise le coût que l’activité impose aux autres.",
            null,
            "Répartir un coût total ne change pas le calcul de chaque producteur à la marge. C’est le dommage de la <b>dernière</b> unité qui compte.",
            "L’objectif n’est pas zéro pollution, mais la quantité où le bénéfice d’une unité de plus égale son coût total, dommage compris."],
          explication: P("La taxe pigouvienne égale le <b>dommage marginal externe</b> au niveau optimal de production. Le pollueur paie alors le coût qu’il impose aux autres, et le marché produit la quantité socialement optimale.") },
        { id: "i1-a4", type: "vf", pts: 6, notion: ["surplus", "concurrence-imparfaite", "biens-communs", "menace-credible", "encheres"], ex: ["marche-2", "etat-2", "jeux-2"],
          affirmations: [
            ["Un prix plafond fixé au-dessus du prix d’équilibre n’a aucun effet sur le marché.", true, "Le prix d’équilibre respecte déjà le plafond. Le plafond n’est contraignant que s’il est <b>en dessous</b> de ce prix."],
            ["Pour un monopole, la recette marginale est supérieure au prix de vente.", false, "Elle est <b>inférieure</b>. Pour vendre une unité de plus, le monopole doit baisser son prix sur toutes les unités vendues."],
            ["Elinor Ostrom a montré que des communautés gèrent parfois durablement une ressource commune, sans privatisation ni État central.", true, "Pêcheries, alpages ou systèmes d’irrigation, elle a décrit des règles locales qui évitent la surexploitation. Elle a reçu le prix Nobel en 2009."],
            ["Une menace devient crédible dès qu’elle est annoncée publiquement par celui qui la fait.", false, "Une menace n’est crédible que si celui qui l’annonce a intérêt à l’exécuter le moment venu. L’annonce ne suffit pas."],
            ["Dans une enchère scellée au second prix, offrir sa vraie valeur est une stratégie dominante.", true, "Le prix payé ne dépend pas de sa propre offre. Offrir plus fait risquer de payer trop cher, offrir moins fait risquer de perdre un bien rentable."],
            ["Une taxe sur un bien à la demande parfaitement rigide est payée en totalité par les vendeurs.", false, "C’est l’inverse. Les acheteurs ne réduisent pas leurs achats, et les vendeurs peuvent répercuter <b>toute</b> la taxe sur le prix."]
          ] }
      ] },
      { titre: "Calculs", consigne: "Calculatrice autorisée. Arrondissez comme indiqué dans chaque question.", questions: [
        { id: "i1-b1", type: "calcul", notion: "surplus", ex: "marche-2", methode: "equations",
          enonce: P(`Sur un marché, la demande et l’offre s’écrivent <b>Qd = ${tx.a} − P</b> et <b>Qo = P − ${tx.c}</b>, avec P en euros et Q en milliers d’unités.`,
            `Calculez le prix d’équilibre et le surplus des consommateurs. L’État instaure ensuite une taxe de ${tx.t} euros par unité, payée par les vendeurs. Calculez le prix payé par les acheteurs, la recette fiscale et la perte sèche.`),
          fig: () => OEC.exo.graphe({ xmax: 80, ymax: 100, xlab: "Q", ylab: "P", gy: [[100, "100"]],
            lignes: [{ pts: [[0, 100], [80, 20]], col: "d", lab: "D", at: [80, 20], dx: 6 }, { pts: [[0, 20], [80, 100]], col: "o", lab: "O", at: [80, 100], dx: 6 }],
            caption: "Le marché avant la taxe", aria: "Droite de demande décroissante et droite d’offre croissante qui se croisent" }),
          champs: [
            { label: "Prix d’équilibre sans taxe", rep: tx.p, unite: "€", pts: 1 },
            { label: "Surplus des consommateurs sans taxe", rep: tx.sc, unite: "milliers d’€", pts: 1 },
            { label: "Prix payé par les acheteurs avec la taxe", rep: tx.pa, unite: "€", pts: 1 },
            { label: "Recette fiscale", rep: tx.recette, unite: "milliers d’€", pts: 1 },
            { label: "Perte sèche", rep: tx.ps, unite: "milliers d’€", pts: 2 }
          ],
          correction: P(`Sans taxe, ${tx.a} − P = P − ${tx.c}, donc <b>P = ${tx.p} €</b> et Q = ${tx.q}. Le surplus des consommateurs est le triangle sous la demande et au-dessus du prix, soit ${tx.q} × (${tx.a} − ${tx.p}) / 2 = <b>${fmt(tx.sc)}</b> milliers d’euros.`,
            `Avec la taxe, les vendeurs reçoivent P − ${tx.t}. L’offre devient Qo = (P − ${tx.t}) − ${tx.c} = P − ${tx.c + tx.t}. Donc ${tx.a} − P = P − ${tx.c + tx.t}, d’où <b>P = ${tx.pa} €</b> pour les acheteurs, ${tx.pa - tx.t} € pour les vendeurs, et Q = ${tx.qt}.`,
            `Recette fiscale = ${tx.qt} × ${tx.t} = <b>${tx.recette}</b> milliers d’euros. Perte sèche = (${tx.q} − ${tx.qt}) × ${tx.t} / 2 = <b>${tx.ps}</b> milliers d’euros, la valeur des échanges qui n’ont plus lieu.`,
            "Les pentes de l’offre et de la demande étant égales, acheteurs et vendeurs supportent chacun la moitié de la taxe, soit 5 €.") },
        { id: "i1-b2", type: "calcul", notion: "concurrence-imparfaite", ex: "marche-2", methode: "equations",
          enonce: P(`Une entreprise en monopole fait face à la demande <b>P = ${mo.a} − ${mo.b}Q</b>. Son coût marginal est constant et vaut ${mo.cm} ; elle n’a pas de coût fixe. Sa recette marginale s’écrit Rm = ${mo.a} − ${2 * mo.b}Q.`,
            "Calculez la quantité, le prix et le profit du monopole, puis la quantité qu’échangerait un marché concurrentiel et la perte sèche due au monopole."),
          champs: [
            { label: "Quantité du monopole", rep: mo.q, pts: 1 },
            { label: "Prix du monopole", rep: mo.p, pts: 1 },
            { label: "Profit", rep: mo.profit, pts: 1 },
            { label: "Quantité en concurrence", rep: mo.qc, pts: 1 },
            { label: "Perte sèche du monopole", rep: mo.ps, pts: 2 }
          ],
          correction: P(`Le monopole choisit Rm = Cm, soit ${mo.a} − ${2 * mo.b}Q = ${mo.cm}, donc <b>Q = ${mo.q}</b>. Il fixe le prix sur la demande, P = ${mo.a} − ${mo.b} × ${mo.q} = <b>${mo.p}</b>.`,
            `Profit = (${mo.p} − ${mo.cm}) × ${mo.q} = <b>${mo.profit}</b>.`,
            `En concurrence, le prix égale le coût marginal, ${mo.a} − ${mo.b}Q = ${mo.cm}, d’où <b>Q = ${mo.qc}</b>.`,
            `Perte sèche = (${mo.p} − ${mo.cm}) × (${mo.qc} − ${mo.q}) / 2 = <b>${mo.ps}</b>. Ce sont des échanges utiles aux deux parties que le monopole empêche pour garder un prix élevé.`) },
        { id: "i1-b3", type: "calcul", notion: ["jeux-repetes", "dilemme-prisonnier"], ex: "jeux-2", dossier: "cooperation",
          enonce: P(`Deux entreprises forment un cartel. Chaque période, si elles respectent l’accord, chacune gagne ${ca.coop}. Celle qui triche seule gagne ${ca.trahir} cette période-là. Ensuite, l’autre la punit pour toujours, et chacune ne gagne plus que ${ca.punition} par période.`,
            "On note δ (delta) la valeur, aujourd’hui, d’un franc gagné à la période suivante. Tricher ne rapporte que si ce qu’on gagne tout de suite dépasse ce qu’on perd ensuite. Le cartel tient donc si δ est au moins égal à (gain de la triche) / (gain de la triche + perte par période)."),
          champs: [
            { label: "Gain immédiat de la triche", rep: ca.gain, pts: 1 },
            { label: "Perte par période après la triche", rep: ca.perte, pts: 1 },
            { label: "Valeur minimale de δ (à 0,01 près)", rep: ca.delta, tol: 0.01, pts: 2 },
            { label: `δ minimal si la triche rapportait ${ca.trahir2} (à 0,01 près)`, rep: ca.delta2, tol: 0.01, pts: 1 },
            { label: "Avec δ = 0,6, le cartel du premier cas tient-il ?", choix: ["oui", "non"], rep: 0, pts: 1 }
          ],
          correction: P(`Tricher rapporte tout de suite ${ca.trahir} − ${ca.coop} = <b>${ca.gain}</b>, puis fait perdre ${ca.coop} − ${ca.punition} = <b>${ca.perte}</b> à chaque période suivante.`,
            `Le seuil vaut ${ca.gain} / (${ca.gain} + ${ca.perte}) = <b>${fmt(ca.delta)}</b>. Si la triche rapporte ${ca.trahir2}, le gain immédiat passe à ${ca.trahir2 - ca.coop} et le seuil à ${ca.trahir2 - ca.coop} / (${ca.trahir2 - ca.coop} + ${ca.perte}) = <b>${fmt(ca.delta2)}</b>.`,
            "Avec δ = 0,6, supérieur à 0,5, l’avenir pèse assez lourd, et le cartel tient (<b>oui</b>). La coopération est d’autant plus facile que les entreprises sont patientes, se rencontrent souvent et que la triche rapporte peu. C’est pourquoi les autorités de la concurrence surveillent les marchés où peu d’entreprises se font face longtemps.") }
      ] },
      { titre: "Document sur le marché européen du carbone", consigne: "Lisez le document, puis répondez aux questions.",
        support: P("Depuis 2005, les centrales électriques, les grandes usines et, depuis 2012, les vols aériens à l’intérieur de l’Europe doivent détenir un permis pour chaque tonne de CO₂ qu’ils émettent. Le nombre total de permis est plafonné et baisse chaque année. Les entreprises peuvent acheter et vendre ces permis sur un marché.",
          "Pendant les années 2012 à 2017, la tonne s’échangeait le plus souvent à moins de 10 euros, car trop de permis avaient été distribués et la crise de 2008 avait réduit la production. Après une réforme adoptée en 2018, qui retire une partie des permis en excès à partir de 2019, le prix a fortement monté. Il a dépassé 80 euros en 2022 et 2023, et brièvement 100 euros en février 2023.",
          "En 2023, les émissions des installations couvertes étaient inférieures d’environ 47 % à leur niveau de 2005.") +
          `<p class="ex-source">D’après la Commission européenne, système d’échange de quotas d’émission de l’UE (SEQE-UE), rapports 2023 et 2024.</p>`,
        questions: [
        { id: "i1-c1", type: "qcm", pts: 2, notion: ["offre-demande", "externalite"], ex: "etat-2", dossier: "climat",
          enonce: P("D’après le document, pourquoi le prix du permis est-il resté si bas jusqu’en 2017 ?"),
          options: ["Il y avait trop de permis en circulation pour une activité réduite par la crise.",
            "Les entreprises avaient trouvé des moyens de polluer sans détenir de permis.",
            "L’État fixait lui-même un prix bas pour protéger les industries européennes.",
            "La demande de permis était si forte que les vendeurs ont dû baisser leurs prix."],
          c: 0,
          pourquoi: [null,
            "Le document ne parle d’aucune fraude. Il explique le prix bas par le nombre de permis en circulation.",
            "Dans un marché de permis, l’État fixe la <b>quantité</b>, et c’est l’échange qui fixe le prix.",
            "Une demande forte ferait monter le prix, pas baisser."],
          explication: P("Le nombre de permis, fixé à l’avance, était trop élevé par rapport aux besoins réduits par la crise. L’offre dépassait la demande, et le prix est tombé. La réforme a retiré des permis, ce qui a fait remonter le prix.") },
        { id: "i1-c2", type: "calcul", notion: "externalite", methode: "proportions",
          enonce: P(`Une cimenterie émet ${fmt(co2.t)} tonnes de CO₂ par an, et la tonne vaut ${co2.prix} euros. Elle pourrait réduire ses émissions de ${fmt(co2.reduc)} tonnes pour un coût de ${co2.cout} euros par tonne évitée.`, "Quelle est sa facture de permis si elle ne change rien (en millions d’euros) ? Combien gagne-t-elle si elle réduit ses émissions et revend les permis libérés ?"),
          champs: [
            { label: "Facture de permis sans réduction", rep: co2.facture, unite: "millions d’€", pts: 1 },
            { label: "Gain net de la réduction", rep: co2.gain / 1e6, unite: "millions d’€", tol: 0.01, pts: 2 }
          ],
          correction: P(`Facture = ${fmt(co2.t)} × ${co2.prix} = ${fmt(co2.t * co2.prix)} €, soit <b>${fmt(co2.facture)}</b> millions d’euros.`,
            `Chaque tonne évitée coûte ${co2.cout} € mais libère un permis qui vaut ${co2.prix} €. Gain = (${co2.prix} − ${co2.cout}) × ${fmt(co2.reduc)} = ${fmt(co2.gain)} €, soit <b>${fmt(co2.gain / 1e6)}</b> million d’euros. Le prix du permis pousse l’entreprise à réduire là où c’est le moins cher.`) },
        { id: "i1-c3", type: "qcm", pts: 2, notion: "externalite", ex: "etat-3", dossier: "climat",
          enonce: P("Quelle est la principale différence entre une taxe carbone et un marché de permis comme celui du document ?"),
          options: ["La taxe fixe le prix du CO₂, tandis que le marché de permis en fixe la quantité totale.",
            "La taxe réduit les émissions, alors que le marché de permis ne les réduit jamais.",
            "La taxe ne touche que les ménages, tandis que les permis ne touchent que l’industrie.",
            "La taxe est décidée par les entreprises, et le marché de permis par l’État seul."],
          c: 0,
          pourquoi: [null,
            "Le document montre l’inverse. Les émissions couvertes ont baissé d’environ 47 % depuis 2005.",
            "Une taxe carbone peut toucher les entreprises comme les ménages. Tout dépend de ce qu’elle couvre.",
            "C’est l’État qui décide d’une taxe. Dans le marché de permis, il fixe le plafond, et les entreprises échangent ensuite."],
          explication: P("Avec une <b>taxe</b>, l’État connaît le prix du CO₂, mais pas la quantité qui sera émise. Avec un <b>marché de permis</b>, il fixe la quantité totale, mais le prix varie, comme le montre le document. En théorie, les deux outils mènent au même résultat si l’on connaît parfaitement les coûts de réduction.") },
        { id: "i1-c4", type: "court", pts: 4, notion: "externalite", ex: "etat-3", lignes: 8,
          enonce: P("En 5 à 7 lignes, expliquez pourquoi un marché de permis permet de réduire les émissions au moindre coût pour l’ensemble de l’économie."),
          criteres: [
            ["Chaque entreprise compare le coût de réduire une tonne et le prix du permis.", 1],
            ["Celles qui réduisent à faible coût réduisent beaucoup et vendent leurs permis ; celles pour qui c’est coûteux achètent des permis.", 1],
            ["À l’équilibre, chaque entreprise réduit jusqu’à ce que le coût de la dernière tonne évitée égale le prix du permis. Ce coût est le même partout, et le coût total est le plus bas possible.", 1],
            ["Le plafond fixe la quantité totale d’émissions, quel que soit le partage entre entreprises.", 1]
          ],
          corrige: P("Le plafond fixe la quantité totale de CO₂. Chaque entreprise compare alors ce que lui coûte la réduction d’une tonne et le prix du permis. Si réduire coûte moins cher que le permis, elle réduit et revend ses permis, sinon elle en achète. Les réductions se font donc d’abord là où elles coûtent le moins. À l’équilibre, toutes les entreprises réduisent jusqu’au point où le coût de la dernière tonne évitée égale le prix du permis. On ne pourrait pas atteindre le même plafond pour moins cher en déplaçant l’effort d’une entreprise à l’autre.") },
        { id: "i1-c5", type: "court", pts: 4, notion: "externalite", dossier: "climat", lignes: 8,
          enonce: P("En 5 à 7 lignes, présentez <b>deux limites</b> ou critiques de ce type de marché."),
          criteres: [
            ["Une première limite, expliquée (par exemple un prix trop instable pour planifier les investissements, ou des permis donnés gratuitement à certaines industries).", 2],
            ["Une deuxième limite, expliquée (par exemple le risque que des usines partent produire là où il n’y a pas de prix du carbone, ou l’effet sur le budget des ménages modestes quand le système s’étend au chauffage et aux carburants).", 2]
          ],
          corrige: P("D’abord, le prix est très instable, de moins de 10 à plus de 80 euros en quelques années. Une entreprise qui doit investir pour vingt ans a du mal à prévoir la rentabilité d’une installation moins polluante. Ensuite, si l’Europe impose un prix du carbone et pas ses concurrents, certaines productions risquent de partir à l’étranger, sans baisse des émissions mondiales. C’est la « fuite de carbone », que l’Union combat avec des permis gratuits puis avec un ajustement carbone aux frontières.",
            "On peut citer aussi l’effet sur les ménages modestes quand le système s’étendra au chauffage et aux carburants, prévu à partir de 2028, ou les profits exceptionnels de certaines entreprises qui ont reçu des permis gratuits.") }
      ] },
      { titre: "Argumentation", consigne: "Rédigez un texte structuré, avec une introduction, deux parties et une conclusion.", questions: [
        { id: "i1-d1", type: "redaction", pts: 15, normatif: true, notion: ["offre-demande", "surplus", "elasticite"], ex: "marche-2", methode: "argumenter", dossier: "logement", lignes: 30,
          enonce: P("<b>Faut-il plafonner les loyers ?</b>", "Répondez en 25 à 30 lignes. Mobilisez l’analyse de l’offre et de la demande, distinguez le court et le long terme, appuyez-vous sur au moins un exemple ou une étude, et présentez les arguments des deux camps avant de conclure."),
          criteres: [
            ["Pose le problème en partant d’un constat (loyers élevés pour les ménages modestes).", 1],
            ["Définit le plafond comme un prix maximum fixé sous le prix d’équilibre.", 1],
            ["Annonce un plan cohérent avec la question.", 1],
            ["Explique, avec l’offre et la demande, qu’un plafond contraignant crée une pénurie.", 1],
            ["Décrit au moins une conséquence concrète (files d’attente, logements mal entretenus, marché parallèle).", 1],
            ["Distingue le court terme (offre peu élastique) et le long terme (moins de logements à louer).", 1],
            ["Présente au moins deux arguments favorables (stabilité des locataires en place, rapport de force inégal, mixité des quartiers).", 2],
            ["Explique pourquoi le logement n’est pas un marché ordinaire (déménager coûte cher, besoin essentiel).", 1],
            ["Cite précisément au moins une étude ou un exemple réel (San Francisco, Berlin, règles suisses, Suède).", 2],
            ["Relie cet exemple à l’argument qu’il appuie.", 1],
            ["Envisage au moins une autre réponse (construire davantage, aides au logement, logement social).", 1],
            ["Sépare dans la conclusion ce que les faits établissent de ce qui relève des valeurs.", 1],
            ["Donne une réponse personnelle argumentée, cohérente avec le développement.", 1]
          ],
          corrige: P("Dans de nombreuses villes, le loyer absorbe une part croissante du revenu des ménages. Plafonner les loyers semble une réponse simple. C’est pourtant l’une des mesures que les économistes critiquent le plus souvent. Faut-il pour autant y renoncer ?",
            "Dans le modèle de l’offre et de la demande, un plafond sous le prix d’équilibre crée une pénurie. La demande augmente, car le logement est moins cher, tandis que l’offre ne suit pas. À court terme, le nombre de logements change peu, et le plafond transfère surtout du revenu des propriétaires vers les locataires en place. À long terme, l’offre devient plus élastique. Les propriétaires vendent, transforment ou entretiennent moins leurs biens, et les investisseurs construisent moins. À San Francisco, Rebecca Diamond et ses coauteurs ont montré en 2019 que les propriétaires soumis au contrôle des loyers ont réduit d’environ 15 % l’offre de logements à louer, ce qui a fait monter les loyers ailleurs dans la ville. À Berlin, un gel des loyers adopté en 2020 a été annulé en 2021 par la Cour constitutionnelle allemande, faute de compétence du Land. Entre-temps, les annonces de location avaient fortement baissé.",
            "Les partisans répondent que le marché du logement n’est pas un marché ordinaire. Déménager coûte cher, et un locataire menacé d’une forte hausse est en position de faiblesse. Un encadrement modéré, qui limite les hausses en cours de bail plutôt que le niveau des loyers, protège la stabilité des familles et la mixité des quartiers. La même étude de San Francisco montre d’ailleurs que le contrôle a permis à de nombreux locataires en place de rester dans leur quartier. Les règles suisses, qui lient les loyers aux coûts et au taux hypothécaire de référence, en sont un exemple.",
            "Les faits montrent qu’un plafond strict réduit l’offre à long terme et profite surtout aux locataires déjà installés. Un encadrement souple des hausses peut protéger sans trop décourager l’offre. Mais la vraie réponse à la pénurie est de construire davantage. Le poids à donner à la protection des locataires en place, face aux nouveaux arrivants, reste un choix de valeurs."),
          sources: "Diamond, McQuade et Qian, « The Effects of Rent Control Expansion on Tenants, Landlords, and Inequality », <i>American Economic Review</i>, 2019 ; Cour constitutionnelle fédérale allemande, décision du 25 mars 2021 (publiée le 15 avril 2021)." }
      ] }
    ] };

  /* ===================== Épreuve 2 : croissance, emploi et monnaie ===================== */
  const cc = { gy: 3, gk: 4, gl: 1, a: 0.3 }; cc.ptf = r1(cc.gy - cc.a * cc.gk - (1 - cc.a) * cc.gl); cc.part = r1(cc.ptf / cc.gy * 100); cc.gyl = cc.gy - cc.gl;
  const mu = { c: 0.8, g: 10, t: 0.25, m: 0.2 }; mu.k1 = r2(1 / (1 - mu.c)); mu.dy1 = mu.k1 * mu.g; mu.k2 = r2(1 / (1 - mu.c * (1 - mu.t))); mu.dy2 = mu.k2 * mu.g; mu.k3 = r2(1 / (1 - mu.c * (1 - mu.t) + mu.m));
  const ta = { i: 3, pi: 5, rs: 1, cible: 2, ecart: -1 }; ta.rap = ta.i - ta.pi; ta.rex = r1(((1 + ta.i / 100) / (1 + ta.pi / 100) - 1) * 100); ta.taylor = ta.rs + ta.pi + 0.5 * (ta.pi - ta.cible) + 0.5 * ta.ecart; ta.hausse = ta.taylor - ta.i;
  const USA = { an: [2019, 2020, 2021, 2022, 2023, 2024], cho: [3.7, 8.1, 5.3, 3.7, 3.6, 4.0], inf: [1.8, 1.2, 4.7, 8.0, 4.1, 2.9] };
  const ipc = r1(100 * (1 + USA.inf[2] / 100) * (1 + USA.inf[3] / 100) * (1 + USA.inf[4] / 100)), ipcV = r1(ipc - 100), pa = r1((1.12 / (ipc / 100) - 1) * 100);

  D.i2 = { id: "i2", niveau: 2, num: 2, titre: "Croissance, emploi et monnaie", duree: 90, total: 60,
    themes: "Croissance et PIB, emploi et chômage, monnaie et inflation, finance",
    consignes: CONSIGNES_2,
    parties: [
      { titre: "Questions de cours", consigne: "Une seule réponse juste par question à choix.", questions: [
        { id: "i2-a1", type: "qcm", pts: 2, notion: "modele-solow", ex: "croissance-2", dossier: "croissance",
          enonce: P("Dans le modèle de Solow, qu’est-ce qui permet une croissance durable du PIB par habitant à long terme ?"),
          options: ["Une hausse permanente du taux d’épargne, qui accroît le capital sans fin",
            "Le progrès technique, qui rend le travail et le capital plus productifs",
            "La croissance de la population, qui augmente le nombre de travailleurs",
            "Une baisse des taux d’intérêt, qui encourage l’investissement des firmes"],
          c: 1,
          pourquoi: ["Une épargne plus forte élève le <b>niveau</b> du PIB par habitant, mais les rendements décroissants du capital finissent par arrêter la croissance.",
            null,
            "Plus de travailleurs augmente le PIB total, pas le PIB <b>par habitant</b>. Dans le modèle, une population qui croît vite fait même baisser le capital par travailleur.",
            "Le modèle de Solow est un modèle de long terme sans monnaie. Des taux plus bas peuvent stimuler l’investissement un temps, mais butent aussi sur les rendements décroissants."],
          explication: P("Le capital a des rendements décroissants. Accumuler des machines ne suffit donc pas à faire croître le PIB par habitant pour toujours. Seul le <b>progrès technique</b> permet une croissance durable. Solow le traitait comme venu de l’extérieur du modèle, ce que la théorie de la croissance endogène a cherché à expliquer.") },
        { id: "i2-a2", type: "qcm", pts: 2, notion: ["courbe-phillips", "stagflation"], ex: "emploi-2", dossier: "chomage",
          enonce: P("Pourquoi les années 1970 ont-elles remis en cause la courbe de Phillips dans sa version la plus simple ?"),
          options: ["Parce que l’inflation a baissé alors que le chômage restait très faible.",
            "Parce que le chômage et l’inflation ont augmenté en même temps.",
            "Parce que les salaires ont cessé de réagir au niveau du chômage.",
            "Parce que les banques centrales ont cessé de publier leurs données."],
          c: 1,
          pourquoi: ["C’est l’inverse de ce qui s’est passé. L’inflation a fortement monté dans les années 1970.",
            null,
            "Les salaires ont au contraire suivi l’inflation, parfois par indexation automatique. C’est ce qui a nourri la spirale des prix.",
            "Les données existaient. C’est leur contenu, chômage et inflation en hausse ensemble, qui a contredit la relation simple."],
          explication: P("Avec les chocs pétroliers, les pays riches ont connu la <b>stagflation</b>, une inflation forte avec un chômage élevé. Milton Friedman et Edmund Phelps avaient prévenu que l’arbitrage disparaît à long terme dès que les anticipations s’ajustent.") },
        { id: "i2-a3", type: "qcm", pts: 2, notion: "monnaie-endogene", ex: "monnaie-2", dossier: "monnaie",
          enonce: P("Comment se crée l’essentiel de la monnaie dans une économie moderne ?"),
          options: ["Par la banque centrale, qui imprime les billets selon les besoins",
            "Par les banques commerciales, quand elles accordent des crédits",
            "Par l’État, quand il dépense plus que ses recettes fiscales",
            "Par les ménages, quand ils déposent leur épargne à la banque"],
          c: 1,
          pourquoi: ["Les billets ne représentent qu’une petite part de la monnaie, souvent moins d’un dixième. L’essentiel est fait de dépôts bancaires.",
            null,
            "Un déficit est financé en empruntant. Il ne crée de la monnaie nouvelle que si des banques ou la banque centrale achètent la dette, et ce n’est pas la source principale de la monnaie.",
            "Déposer de l’argent le fait changer de forme, de billets en dépôt, sans en créer davantage."],
          explication: P("Quand une banque accorde un crédit, elle inscrit la somme sur le compte de l’emprunteur, et de la monnaie nouvelle apparaît. Quand le crédit est remboursé, elle disparaît. La Banque d’Angleterre l’a rappelé dans un article de 2014, qui rejoint l’analyse post-keynésienne de la <b>monnaie endogène</b>.") },
        { id: "i2-a4", type: "vf", pts: 6, notion: ["hysterese", "taux-naturel", "multiplicateur", "equivalence-ricardienne", "trappe-liquidite"], ex: ["emploi-2", "etat-2", "monnaie-2"],
          affirmations: [
            ["L’hystérèse désigne le fait qu’un chômage élevé et long peut devenir durable, même après la reprise.", true, "Les chômeurs de longue durée perdent des compétences et des contacts, ce qui rend leur retour à l’emploi plus difficile."],
            ["Le chômage frictionnel disparaît totalement quand l’économie est en plein emploi.", false, "Il existe toujours, car il faut du temps pour qu’un demandeur d’emploi et un poste vacant se trouvent."],
            ["Pour Milton Friedman, une politique qui maintient le chômage sous son taux naturel finit par accélérer l’inflation.", true, "Les salariés finissent par anticiper l’inflation et réclament des hausses de salaire, si bien que l’inflation s’emballe."],
            ["Selon l’équivalence ricardienne, une baisse d’impôts financée par la dette stimule fortement la consommation.", false, "C’est l’inverse. Les ménages prévoient les impôts futurs qui rembourseront la dette et épargnent la baisse d’impôts."],
            ["Le multiplicateur budgétaire est plus faible dans une économie très ouverte aux importations.", true, "Une partie de chaque franc dépensé part à l’étranger et ne relance pas la production nationale."],
            ["Dans une trappe à liquidité, baisser encore les taux d’intérêt relance fortement l’investissement.", false, "Les taux sont déjà proches de zéro. Les baisser davantage n’a presque plus d’effet, ce qui redonne un rôle à la politique budgétaire."]
          ] }
      ] },
      { titre: "Calculs", consigne: "Calculatrice autorisée. Arrondissez comme indiqué dans chaque question.", questions: [
        { id: "i2-b1", type: "calcul", notion: "modele-solow", ex: "croissance-2", methode: "variation",
          enonce: P(`Dans un pays, le PIB croît de ${cc.gy} % par an, le capital de ${cc.gk} % et le nombre d’heures travaillées de ${cc.gl} %. La part du capital dans le revenu vaut α = ${fmt(cc.a)}.`,
            "La comptabilité de la croissance donne la croissance de la productivité globale des facteurs (PGF) : g(PGF) = g(PIB) − α × g(capital) − (1 − α) × g(travail). Calculez-la (à 0,1 % près), sa part dans la croissance du PIB (à 0,1 % près), puis la croissance du PIB par heure travaillée."),
          champs: [
            { label: "Croissance de la PGF", rep: cc.ptf, unite: "% par an", tol: 0.05, pts: 3 },
            { label: "Part de la PGF dans la croissance du PIB", rep: cc.part, unite: "%", tol: 0.2, pts: 1 },
            { label: "Croissance du PIB par heure travaillée", rep: cc.gyl, unite: "% par an", tol: 0.05, pts: 2 }
          ],
          correction: P(`g(PGF) = ${cc.gy} − ${fmt(cc.a)} × ${cc.gk} − ${fmt(1 - cc.a)} × ${cc.gl} = ${cc.gy} − ${fmt(cc.a * cc.gk)} − ${fmt((1 - cc.a) * cc.gl)} = <b>${fmt(cc.ptf)} %</b> par an.`,
            `Part de la PGF = ${fmt(cc.ptf)} / ${cc.gy} × 100 = <b>${fmt(cc.part)} %</b>. Un peu plus d’un tiers de la croissance ne vient ni de plus de capital ni de plus de travail.`,
            `PIB par heure ≈ croissance du PIB − croissance des heures = ${cc.gy} − ${cc.gl} = <b>${cc.gyl} %</b> par an.`) },
        { id: "i2-b2", type: "calcul", notion: "multiplicateur", ex: "etat-2", methode: "equations",
          enonce: P(`Dans une économie, les ménages consomment ${fmt(mu.c * 100)} % de chaque franc de revenu disponible supplémentaire (propension marginale à consommer c = ${fmt(mu.c)}). L’État augmente ses dépenses de ${mu.g} milliards.`,
            `Calculez le multiplicateur et la hausse du PIB dans trois cas, à 0,01 près pour les multiplicateurs : économie fermée sans impôt sur le revenu, k = 1 / (1 − c) ; avec un impôt de ${fmt(mu.t * 100)} % sur tout revenu supplémentaire, k = 1 / (1 − c(1 − t)) ; et avec en plus des importations égales à ${fmt(mu.m * 100)} % du revenu supplémentaire, k = 1 / (1 − c(1 − t) + m).`),
          champs: [
            { label: "Multiplicateur sans impôt", rep: mu.k1, pts: 1 },
            { label: "Hausse du PIB sans impôt", rep: mu.dy1, unite: "milliards", pts: 1 },
            { label: "Multiplicateur avec impôt", rep: mu.k2, pts: 2 },
            { label: "Hausse du PIB avec impôt", rep: mu.dy2, unite: "milliards", pts: 1 },
            { label: "Multiplicateur avec impôt et importations", rep: mu.k3, tol: 0.01, pts: 1 }
          ],
          correction: P(`Sans impôt, k = 1 / (1 − ${fmt(mu.c)}) = <b>${fmt(mu.k1)}</b>, et le PIB augmente de ${fmt(mu.k1)} × ${mu.g} = <b>${fmt(mu.dy1)}</b> milliards.`,
            `Avec l’impôt, chaque franc de revenu ne laisse que ${fmt(1 - mu.t)} franc disponible. k = 1 / (1 − ${fmt(mu.c)} × ${fmt(1 - mu.t)}) = 1 / ${fmt(1 - mu.c * (1 - mu.t))} = <b>${fmt(mu.k2)}</b>, et le PIB augmente de <b>${fmt(mu.dy2)}</b> milliards.`,
            `Avec les importations, k = 1 / (${fmt(1 - mu.c * (1 - mu.t))} + ${fmt(mu.m)}) = <b>${fmt(mu.k3)}</b>. Les impôts et les importations sont des « fuites » qui réduisent l’effet multiplicateur. Les études empiriques trouvent le plus souvent des multiplicateurs entre 0,5 et 2, plus élevés en récession selon plusieurs études, ce qui reste débattu.`) },
        { id: "i2-b3", type: "calcul", notion: "politique-monetaire", ex: "monnaie-3", methode: "reel",
          enonce: P(`Une banque centrale fixe son taux directeur à ${ta.i} %. L’inflation est de ${ta.pi} %, sa cible de ${ta.cible} %, et la production est inférieure de 1 % à son niveau potentiel (écart de production de −1 %). Le taux d’intérêt réel neutre est estimé à ${ta.rs} %.`,
            "Calculez le taux réel approché (i − π), puis exact ((1 + i) / (1 + π) − 1, avec i et π en décimales, à 0,1 % près). La règle de Taylor recommande i = r* + π + 0,5 × (π − cible) + 0,5 × écart de production. Calculez le taux recommandé et l’écart avec le taux actuel."),
          champs: [
            { label: "Taux réel approché", rep: ta.rap, unite: "%", tol: 0.05, pts: 1 },
            { label: "Taux réel exact", rep: ta.rex, unite: "%", tol: 0.05, pts: 1 },
            { label: "Taux recommandé par la règle de Taylor", rep: ta.taylor, unite: "%", tol: 0.05, pts: 2 },
            { label: "La politique actuelle est", choix: ["trop accommodante", "trop restrictive", "conforme à la règle"], rep: 0, pts: 1 },
            { label: "Hausse de taux suggérée", rep: ta.hausse, unite: "points de pourcentage", tol: 0.05, pts: 1 }
          ],
          correction: P(`Taux réel approché = ${ta.i} − ${ta.pi} = <b>${fmt(ta.rap)} %</b>. Taux exact = 1,03 / 1,05 − 1 = <b>${fmt(ta.rex)} %</b>.`,
            `Règle de Taylor : i = ${ta.rs} + ${ta.pi} + 0,5 × (${ta.pi} − ${ta.cible}) + 0,5 × (−1) = ${ta.rs} + ${ta.pi} + 1,5 − 0,5 = <b>${fmt(ta.taylor)} %</b>.`,
            `Le taux actuel de ${ta.i} % est bien en dessous, avec un taux réel négatif. La politique est <b>trop accommodante</b>, et la règle suggère une hausse de <b>${fmt(ta.hausse)}</b> points. La règle n’est qu’un repère, car r* et l’écart de production sont incertains et mal mesurés en temps réel.`) }
      ] },
      { titre: "Document sur l’inflation et le chômage aux États-Unis", consigne: "Lisez le graphique, puis répondez aux questions.",
        support: () => OEC.exo.barres({ cats: USA.an.map(String), vals: USA.cho, vals2: USA.inf, noms: ["Chômage (%)", "Inflation (%)"], ymax: 9.5, dec: 1, h: 300,
            caption: "États-Unis, taux de chômage et inflation annuelle moyenne, 2019 à 2024. Sources : Banque mondiale (estimations de l’OIT pour le chômage, prix à la consommation pour l’inflation), extraction du 7 décembre 2026.",
            aria: "Barres du chômage et de l’inflation aux États-Unis de 2019 à 2024" }) +
          P("Le taux directeur de la Réserve fédérale est passé de 0,13 % fin 2021 à 4,38 % fin 2022 et 5,38 % fin 2023 (Banque des règlements internationaux)."),
        questions: [
        { id: "i2-c1", type: "qcm", pts: 2, notion: "courbe-phillips", ex: "emploi-2", methode: "graphiques",
          enonce: P("Entre 2022 et 2023, l’inflation américaine est presque divisée par deux, alors que le chômage reste vers 3,6 %. Que suggère ce constat ?"),
          options: ["La baisse de l’inflation n’a pas exigé de hausse du chômage, contrairement à la courbe de Phillips simple.",
            "La courbe de Phillips est confirmée, car l’inflation et le chômage ont baissé ensemble en 2023.",
            "La hausse des taux de la Réserve fédérale a fait monter le chômage, ce qui a fait baisser l’inflation.",
            "Le chômage a cessé d’être mesuré correctement, ce qui rend toute conclusion impossible."],
          c: 0,
          pourquoi: [null,
            "Le chômage n’a presque pas bougé entre 2022 et 2023. La courbe de Phillips simple prévoyait au contraire qu’il monte quand l’inflation baisse.",
            "Le graphique montre un chômage à peu près stable en 2023, de 3,7 à 3,6 %. Les taux ont freiné la demande sans hausse visible du chômage.",
            "Rien n’indique un problème de mesure. Le chômage est mesuré chaque mois par une grande enquête auprès des ménages."],
          explication: P("Selon la relation de Phillips, ramener l’inflation exige de faire monter le chômage. Or la désinflation de 2023 s’est faite avec un chômage presque stable. Une explication fréquente est qu’une grande partie de l’inflation venait de chocs d’offre (énergie, chaînes d’approvisionnement), qui se sont résorbés. Ce constat reste discuté.") },
        { id: "i2-c2", type: "calcul", notion: "theorie-quantitative", methode: "indices",
          enonce: P("En prenant l’indice des prix égal à 100 en moyenne 2020, calculez sa valeur en moyenne 2023 à partir des taux d’inflation du graphique (à 0,1 près), puis la hausse cumulée des prix."),
          champs: [
            { label: "Indice des prix en 2023", rep: ipc, tol: 0.15, pts: 2 },
            { label: "Hausse cumulée de 2020 à 2023", rep: ipcV, unite: "%", tol: 0.15, pts: 1 }
          ],
          correction: P(`Indice 2023 = 100 × 1,047 × 1,080 × 1,041 = <b>${fmt(ipc)}</b>. Hausse cumulée = <b>${fmt(ipcV)} %</b>, nettement plus que la somme des trois taux, 16,8 %, car les hausses se composent.`) },
        { id: "i2-c3", type: "calcul", notion: "theorie-quantitative", methode: "reel",
          enonce: P("L’indice des prix américain vaut 117,7 en moyenne 2023 (base 100 en 2020). Un salarié américain a vu son salaire augmenter de 12 % au total entre 2020 et 2023. De combien son pouvoir d’achat a-t-il varié (à 0,1 % près) ?"),
          champs: [{ label: "Variation du pouvoir d’achat", rep: pa, unite: "%", tol: 0.15, pts: 2 }],
          correction: P(`Pouvoir d’achat = 1,12 / ${fmt(ipc / 100, 4)} − 1 = <b>${fmt(pa)} %</b>. Malgré une hausse de 12 % en dollars courants, ce salarié peut acheter moins qu’en 2020.`) },
        { id: "i2-c4", type: "court", pts: 4, notion: ["stagflation", "politique-monetaire"], ex: "monnaie-2", dossier: "monnaie", lignes: 8,
          enonce: P("En 5 à 7 lignes, proposez <b>deux explications</b> de la poussée d’inflation de 2021 et 2022, l’une du côté de l’offre et l’autre du côté de la demande."),
          criteres: [
            ["Explication par l’offre, développée (goulets d’étranglement après la pandémie, hausse des prix de l’énergie et de l’alimentation avec la guerre en Ukraine).", 2],
            ["Explication par la demande, développée (plans de relance, épargne accumulée pendant les confinements, politique monétaire très accommodante, marché du travail tendu).", 2]
          ],
          corrige: P("Du côté de l’offre, la reprise de 2021 a buté sur des usines et des ports désorganisés par la pandémie, avec des pénuries de puces électroniques et des frets maritimes très chers. En 2022, la guerre en Ukraine a fait flamber les prix de l’énergie et des céréales.",
            "Du côté de la demande, les ménages américains avaient accumulé beaucoup d’épargne grâce aux aides publiques, et de grands plans de relance ont soutenu les dépenses, alors que les taux restaient proches de zéro. Le débat porte sur le poids de chaque cause. Les économistes qui insistent sur la demande reprochent à la banque centrale d’avoir réagi trop tard.") },
        { id: "i2-c5", type: "court", pts: 4, notion: ["politique-monetaire", "instabilite-financiere"], ex: "monnaie-3", dossier: "finance", lignes: 8,
          enonce: P("En 5 à 7 lignes, expliquez pourquoi la Réserve fédérale a relevé son taux de 0,13 % à 5,38 % en deux ans, et quels risques elle prenait."),
          criteres: [
            ["Le but : freiner la demande et le crédit, et surtout empêcher que l’inflation s’installe dans les anticipations et les salaires.", 2],
            ["Les risques : une récession et une hausse du chômage, et des tensions financières pour ceux qui avaient emprunté ou placé à taux bas (par exemple la faillite de Silicon Valley Bank en mars 2023).", 2]
          ],
          corrige: P("Avec une inflation de 8 %, la Réserve fédérale craignait que les ménages et les entreprises s’habituent à une hausse rapide des prix et l’intègrent dans leurs salaires et leurs contrats, comme dans les années 1970. En relevant fortement son taux, elle a rendu le crédit plus cher, freiné la demande et montré sa détermination à revenir à 2 %.",
            "Elle risquait de provoquer une récession et une hausse du chômage. Elle a aussi fragilisé les institutions qui détenaient des obligations achetées à taux bas, dont la valeur a chuté. En mars 2023, Silicon Valley Bank a fait faillite après une fuite de ses déposants, et les autorités ont dû intervenir pour éviter la contagion.") }
      ] },
      { titre: "Argumentation", consigne: "Rédigez un texte structuré, avec une introduction, deux parties et une conclusion.", questions: [
        { id: "i2-d1", type: "redaction", pts: 15, notion: ["r-g", "equivalence-ricardienne", "multiplicateur"], ex: "etat-2", methode: "argumenter", dossier: "dette", lignes: 30,
          enonce: P("<b>La dette publique est-elle un fardeau pour les générations futures ?</b>", "Répondez en 25 à 30 lignes. Mobilisez au moins deux notions du cours (par exemple écart entre taux d’intérêt et croissance, multiplicateur, équivalence ricardienne), appuyez-vous sur des données réelles et présentez des points de vue opposés avant de conclure."),
          criteres: [
            ["Définit la dette publique et indique qu’on la mesure en pour cent du PIB.", 1],
            ["Donne des ordres de grandeur réels (par exemple une dette bien plus élevée au Japon qu’en Suisse).", 1],
            ["Pose une problématique claire et annonce un plan.", 1],
            ["Présente au moins deux arguments du fardeau (impôts futurs, charge d’intérêts, éviction, marge réduite en cas de crise).", 2],
            ["Explique au moins l’un de ces arguments par un mécanisme, pas seulement par une affirmation.", 1],
            ["Explique que la dette se renouvelle et que c’est son rapport au PIB qui compte.", 1],
            ["Explique avec l’écart r − g pourquoi ce rapport peut baisser sans remboursement.", 2],
            ["Montre que tout dépend de l’usage de la dette (investissements utiles, relance en récession).", 1],
            ["Cite au moins un débat d’économistes avec précision (Reinhart et Rogoff, Blanchard, théorie monétaire moderne).", 2],
            ["Distingue dans la conclusion au moins deux situations (monnaie propre ou non, niveau des taux, usage des fonds).", 2],
            ["Donne une réponse nuancée, cohérente avec le développement.", 1]
          ],
          corrige: P("Quand l’État dépense plus qu’il ne perçoit, il emprunte, et sa dette s’accumule. Mesurée en pour cent du PIB, elle va en 2024 d’environ 38 % en Suisse à 113 % en France, 122 % aux États-Unis et près de 240 % au Japon, selon la base Public Finances in Modern History du FMI. Les générations futures devront-elles payer pour nous ?",
            "L’argument du fardeau est simple. Une dette doit être servie, et les intérêts prélèvent une part croissante des recettes publiques. Si l’État emprunte beaucoup, il peut faire monter les taux et évincer l’investissement privé. Une dette élevée laisse aussi moins de marge pour réagir à la prochaine crise. En 2010, Carmen Reinhart et Kenneth Rogoff ont avancé qu’au-delà de 90 % du PIB la croissance ralentissait nettement. En 2013, des chercheurs ont relevé une erreur de calcul, des données écartées et une pondération discutable, ce qui a fortement affaibli ce seuil.",
            "Mais une dette ne se rembourse jamais vraiment, elle se renouvelle. Ce qui compte est son rapport au PIB. Si le taux d’intérêt r reste inférieur à la croissance nominale g, comme ce fut souvent le cas entre 2010 et 2021, le ratio peut baisser même avec un léger déficit, comme l’a rappelé Olivier Blanchard en 2019. Tout dépend aussi de l’usage. Une dette qui finance des écoles, des réseaux ou la transition énergétique laisse aux générations futures des actifs utiles. En récession, une relance financée par la dette peut éviter des pertes durables de production.",
            "La dette n’est donc pas un fardeau en soi. Elle le devient quand les taux dépassent durablement la croissance, quand elle finance des dépenses courantes sans rendement futur, ou quand elle est libellée dans une monnaie que le pays ne contrôle pas. Le niveau de risque acceptable reste en partie un choix politique."),
          sources: "FMI, Perspectives de l’économie mondiale et Public Finances in Modern History ; Reinhart et Rogoff, <i>American Economic Review</i>, 2010 ; Herndon, Ash et Pollin, <i>Cambridge Journal of Economics</i>, 2014 ; Blanchard, <i>American Economic Review</i>, 2019." }
      ] }
    ] };

  /* ===================== Épreuve 3 : échanges, inégalités et débats ===================== */
  const ch = { avant: 1.10, apres: 0.94, prix: 940 }; ch.e0 = r2(ch.prix / ch.avant); ch.e1 = r2(ch.prix / ch.apres); ch.v = r1((ch.e1 / ch.e0 - 1) * 100); ch.dep = r1((ch.apres / ch.avant - 1) * 100);
  const q5 = [5, 10, 15, 25, 45]; const cum = q5.reduce((a, x, k) => (a.push((a[k - 1] || 0) + x), a), []);
  const g60 = cum[2], s8020 = q5[4] / q5[0], aire = r2(cum.reduce((s, x, k) => s + ((k ? cum[k - 1] : 0) + x) / 2 * 0.2, 0) / 100), gini = r2(1 - 2 * aire);
  const rg = { r: 5, g: 2, n: 20 }; rg.kw = r2(Math.pow(1 + rg.r / 100, rg.n)); rg.ky = r2(Math.pow(1 + rg.g / 100, rg.n)); rg.ratio = r2(Math.pow(1 + rg.r / 100, rg.n) / Math.pow(1 + rg.g / 100, rg.n));
  const psz = { b80: 20, b14: 12, t80: 11, t14: 20 }; psz.r80 = r1((psz.t80 / 1) / (psz.b80 / 50)); psz.r14 = r1((psz.t14 / 1) / (psz.b14 / 50)); psz.k = r2(psz.r14 / psz.r80);

  D.i3 = { id: "i3", niveau: 2, num: 3, titre: "Échanges, inégalités et débats", duree: 90, total: 60,
    themes: "Commerce international, inégalités et répartition, autres visions de l’économie",
    consignes: CONSIGNES_2,
    parties: [
      { titre: "Questions de cours", consigne: "Une seule réponse juste par question à choix.", questions: [
        { id: "i3-a1", type: "qcm", pts: 2, notion: "taux-de-change", ex: "commerce-2", dossier: "commerce",
          enonce: P("Le franc suisse s’apprécie fortement face à l’euro. Toutes choses égales par ailleurs, quel est l’effet le plus probable ?"),
          options: ["Les exportations suisses deviennent plus chères pour les acheteurs européens.",
            "Les importations européennes deviennent plus chères pour les ménages suisses.",
            "Les touristes européens trouvent leurs séjours en Suisse moins chers qu’avant.",
            "Les entreprises suisses qui exportent voient leurs marges augmenter sans effort."],
          c: 0,
          pourquoi: [null,
            "C’est l’inverse. Avec un franc plus fort, il faut moins de francs pour payer un produit facturé en euros.",
            "Les touristes européens doivent payer plus d’euros pour obtenir les mêmes francs. Leur séjour coûte plus cher.",
            "Pour rester compétitives, les entreprises exportatrices doivent souvent baisser leurs prix en euros, ce qui réduit leurs marges."],
          explication: P("Quand le franc s’apprécie, un même prix en francs correspond à davantage d’euros. Les produits suisses deviennent plus chers à l’étranger, et les produits étrangers moins chers en Suisse. C’est ce qu’ont vécu les exportateurs suisses après l’abandon du cours plancher par la BNS en janvier 2015.") },
        { id: "i3-a2", type: "qcm", pts: 2, notion: "courbe-kuznets", ex: "inegalites-2", dossier: "inegalites",
          enonce: P("Que prévoyait Simon Kuznets en 1955 sur le lien entre développement et inégalités ?"),
          options: ["Que les inégalités baissent sans cesse à mesure que le revenu moyen augmente",
            "Que les inégalités augmentent d’abord avec l’industrialisation, puis diminuent",
            "Que les inégalités augmentent sans fin, car le capital rapporte plus que le travail",
            "Que les inégalités restent stables quel que soit le niveau de développement"],
          c: 1,
          pourquoi: ["Kuznets prévoyait une phase de <b>hausse</b> au début de l’industrialisation, quand une partie de la population quitte l’agriculture pour des emplois mieux payés.",
            null,
            "C’est plutôt la thèse de Thomas Piketty, avec son inégalité r > g, qui conteste justement l’optimisme de Kuznets.",
            "Kuznets décrivait au contraire une évolution en deux temps, la forme d’un U renversé."],
          explication: P("Kuznets décrivait une courbe en <b>U renversé</b>, avec une hausse des inégalités au début de l’industrialisation, puis une baisse quand la majorité de la population profite de la croissance. La remontée des inégalités dans plusieurs pays riches depuis les années 1980 a relancé le débat.") },
        { id: "i3-a3", type: "qcm", pts: 2, notion: "encastrement", ex: "visions-2", dossier: "valeur",
          enonce: P("Dans <i>La Grande Transformation</i> (1944), que reproche Karl Polanyi à l’idée d’un marché autorégulateur ?"),
          options: ["De traiter le travail, la terre et la monnaie comme des marchandises",
            "D’empêcher la croissance en laissant trop de place aux syndicats",
            "De ne pas assez récompenser l’effort des entrepreneurs innovants",
            "De reposer sur la valeur-travail, ce qui fausse le calcul des prix"],
          c: 0,
          pourquoi: [null,
            "Polanyi ne reproche pas au marché une place trop grande des syndicats. Il voit au contraire leur essor comme une protection de la société contre le marché.",
            "C’est plutôt l’argument de Schumpeter sur l’entrepreneur. Polanyi s’intéresse à la place du marché dans la société.",
            "La valeur-travail est une thèse de Ricardo et de Marx, pas une base du marché autorégulateur décrit par Polanyi."],
          explication: P("Pour Polanyi, le travail, la terre et la monnaie sont des « marchandises fictives », car ils ne sont pas produits pour être vendus. Les livrer entièrement au marché menace la société, qui réagit en se protégeant. Il appelle cela le <b>double mouvement</b>.") },
        { id: "i3-a4", type: "vf", pts: 6, notion: ["avantage-comparatif", "r-g", "capabilites", "rendements-croissants", "valeur-travail"], ex: ["commerce-2", "inegalites-2", "visions-2"],
          affirmations: [
            ["Selon le modèle de Heckscher et Ohlin, un pays exporte les biens qui utilisent beaucoup le facteur de production dont il est bien doté.", true, "Un pays riche en capital exporte des biens à forte intensité en capital, un pays riche en main-d’œuvre des biens à forte intensité en travail."],
            ["Selon Thomas Piketty, quand le rendement du capital dépasse la croissance, les patrimoines hérités ont tendance à perdre du poids.", false, "C’est l’inverse. Si r > g, les patrimoines accumulés croissent plus vite que les revenus du travail et pèsent de plus en plus lourd."],
            ["Pour Amartya Sen, le développement se mesure par les libertés réelles des personnes, pas seulement par leur revenu.", true, "Sen parle de « capabilités », ce que les personnes sont réellement capables d’être et de faire. Ses travaux ont inspiré l’indice de développement humain."],
            ["La nouvelle théorie du commerce de Paul Krugman explique surtout les échanges entre pays très différents.", false, "Elle explique au contraire le commerce entre pays <b>semblables</b>, qui échangent des variétés d’un même produit grâce aux rendements croissants."],
            ["Le mercantilisme voyait dans l’accumulation de métaux précieux une source de puissance pour l’État.", true, "Les mercantilistes cherchaient un excédent commercial pour faire entrer l’or et l’argent dans le royaume."],
            ["Pour Marx, la valeur d’une marchandise dépend surtout de son utilité pour l’acheteur.", false, "Pour Marx, comme pour Ricardo avant lui, la valeur vient du <b>travail</b> socialement nécessaire pour la produire."]
          ] }
      ] },
      { titre: "Calculs", consigne: "Calculatrice autorisée. Arrondissez comme indiqué dans chaque question.", questions: [
        { id: "i3-b1", type: "calcul", notion: "taux-de-change", ex: "commerce-2", methode: "variation",
          enonce: P(`Une montre suisse coûte ${ch.prix} francs, un prix qui ne change pas. Prenons un euro qui passe de ${fmt(ch.avant)} à ${fmt(ch.apres)} franc.`,
            "Calculez son prix en euros avant et après (au centime près), la variation de ce prix (à 0,1 % près) et la variation de la valeur de l’euro en francs (à 0,1 % près)."),
          champs: [
            { label: "Prix en euros avant", rep: ch.e0, unite: "€", tol: 0.01, pts: 1 },
            { label: "Prix en euros après", rep: ch.e1, unite: "€", tol: 0.01, pts: 1 },
            { label: "Variation du prix en euros", rep: ch.v, unite: "%", tol: 0.15, pts: 2 },
            { label: "Variation de la valeur de l’euro (négative si l’euro baisse)", rep: ch.dep, unite: "%", tol: 0.15, pts: 2 }
          ],
          correction: P(`Avant, ${ch.prix} / ${fmt(ch.avant)} = <b>${fmt(ch.e0)} €</b>. Après, ${ch.prix} / ${fmt(ch.apres)} = <b>${fmt(ch.e1)} €</b>.`,
            `Le prix en euros augmente de (${fmt(ch.e1)} / ${fmt(ch.e0)} − 1) × 100 = <b>+${fmt(ch.v)} %</b>, alors que le prix en francs n’a pas changé.`,
            `L’euro perd (${fmt(ch.apres)} / ${fmt(ch.avant)} − 1) × 100 = <b>${fmt(ch.dep)} %</b> de sa valeur en francs. Les deux pourcentages diffèrent, car ils ne sont pas calculés par rapport à la même base.`) },
        { id: "i3-b2", type: "calcul", ex: "inegalites-2", methode: "proportions", dossier: "inegalites",
          enonce: P(`Dans un pays, les cinq quintiles de la population, des 20 % les plus modestes aux 20 % les plus aisés, reçoivent respectivement ${q5.join(" %, ")} % du revenu total.`,
            "Calculez la part du revenu reçue par les 60 % les plus modestes, le rapport S80/S20, puis l’aire sous la courbe de Lorenz par la méthode des trapèzes (à 0,01 près) et le coefficient de Gini, égal à 1 − 2 × aire (à 0,01 près)."),
          fig: () => OEC.exo.graphe({ xmax: 100, ymax: 100, xlab: "% de la population", ylab: "% du revenu", gx: [[20, "20"], [40, "40"], [60, "60"], [80, "80"], [100, "100"]], gy: [[50, "50"], [100, "100"]], h: 320,
            lignes: [{ pts: [[0, 0], [100, 100]], col: "g", dash: true, lab: "égalité parfaite", at: [52, 64], anc: "end" }, { pts: [[0, 0], [20, cum[0]], [40, cum[1]], [60, cum[2]], [80, cum[3]], [100, 100]], col: "p", lab: "Lorenz", at: [70, 38] }],
            caption: "Courbe de Lorenz du pays", aria: "Courbe de Lorenz sous la diagonale d’égalité parfaite" }),
          champs: [
            { label: "Part des 60 % les plus modestes", rep: g60, unite: "%", pts: 1 },
            { label: "Rapport S80/S20", rep: s8020, pts: 1 },
            { label: "Aire sous la courbe de Lorenz", rep: aire, tol: 0.005, pts: 2 },
            { label: "Coefficient de Gini", rep: gini, tol: 0.005, pts: 2 }
          ],
          correction: P(`Parts cumulées : ${cum.join(" %, ")} %. Les 60 % les plus modestes reçoivent <b>${g60} %</b> du revenu. S80/S20 = ${q5[4]} / ${q5[0]} = <b>${s8020}</b>.`,
            `Aire = 0,2 × [(0 + 0,05) + (0,05 + 0,15) + (0,15 + 0,30) + (0,30 + 0,55) + (0,55 + 1)] / 2 = 0,2 × 3,1 / 2 = <b>${fmt(aire)}</b>.`,
            `Gini = 1 − 2 × ${fmt(aire)} = <b>${fmt(gini)}</b>. C’est un niveau proche de celui des États-Unis ou du Royaume-Uni pour les revenus disponibles, plus élevé que celui de la plupart des pays d’Europe continentale.`) },
        { id: "i3-b3", type: "calcul", notion: "r-g", ex: "inegalites-3", methode: "interets",
          enonce: P(`Un patrimoine rapporte ${rg.r} % par an, entièrement réinvestis. Le revenu national croît de ${rg.g} % par an.`,
            `Par combien le patrimoine et le revenu national sont-ils multipliés en ${rg.n} ans (à 0,01 près) ? Par combien le poids du patrimoine rapporté au revenu national est-il multiplié (à 0,01 près) ?`),
          champs: [
            { label: "Coefficient du patrimoine", rep: rg.kw, tol: 0.01, pts: 1 },
            { label: "Coefficient du revenu national", rep: rg.ky, tol: 0.01, pts: 1 },
            { label: "Coefficient du rapport patrimoine / revenu", rep: rg.ratio, tol: 0.01, pts: 2 },
            { label: "Si le propriétaire consomme 3 points de rendement par an, ce rapport", choix: ["reste stable", "augmente encore", "baisse"], rep: 0, pts: 2 }
          ],
          correction: P(`Patrimoine : 1,05<sup>20</sup> = <b>${fmt(rg.kw)}</b>. Revenu : 1,02<sup>20</sup> = <b>${fmt(rg.ky)}</b>. Rapport : (1,05 / 1,02)<sup>20</sup> ≈ <b>${fmt(rg.ratio)}</b> (avec les coefficients arrondis, ${fmt(rg.kw)} / ${fmt(rg.ky)} ≈ 1,78, aussi accepté). En 20 ans, le poids du patrimoine dans l’économie a presque doublé.`,
            "S’il consomme 3 points, le patrimoine ne croît plus que de 5 − 3 = 2 % par an, au même rythme que le revenu, et le rapport <b>reste stable</b>. Pour Piketty, l’inégalité r > g pousse à la concentration surtout quand les grandes fortunes peuvent réinvestir une large part de leurs revenus.") }
      ] },
      { titre: "Document sur le partage des revenus aux États-Unis", consigne: "Lisez le document, puis répondez aux questions.",
        support: P("Thomas Piketty, Emmanuel Saez et Gabriel Zucman ont reconstitué en 2018 la répartition du revenu national américain avant impôts, à partir des déclarations fiscales et des comptes nationaux.") +
          tab(["Part du revenu national avant impôts", "1980", "2014"], [["50 % les moins aisés", `environ ${psz.b80} %`, `environ ${psz.b14} %`], ["1 % les plus aisés", `environ ${psz.t80} %`, `environ ${psz.t14} %`]]) +
          `<p class="ex-source">Source : Piketty, Saez et Zucman, « Distributional National Accounts: Methods and Estimates for the United States », <i>Quarterly Journal of Economics</i>, 2018. Valeurs arrondies.</p>`,
        questions: [
        { id: "i3-c1", type: "calcul", methode: "proportions", dossier: "inegalites",
          enonce: P("Le revenu moyen d’un groupe est proportionnel à sa part du revenu divisée par sa part de la population. Combien de fois le revenu moyen du 1 % le plus aisé dépassait-il celui des 50 % les moins aisés en 1980, puis en 2014 (à 0,1 près) ? Par combien cet écart a-t-il été multiplié (à 0,01 près) ?"),
          champs: [
            { label: "Rapport en 1980", rep: psz.r80, tol: 0.05, pts: 1 },
            { label: "Rapport en 2014", rep: psz.r14, tol: 0.15, pts: 1 },
            { label: "Coefficient multiplicateur de l’écart", rep: psz.k, tol: 0.02, pts: 1 }
          ],
          correction: P(`1980 : (${psz.t80} / 1) / (${psz.b80} / 50) = ${psz.t80} / ${fmt(psz.b80 / 50)} = <b>${fmt(psz.r80)}</b>. 2014 : ${psz.t14} / ${fmt(psz.b14 / 50)} = <b>${fmt(psz.r14)}</b>.`,
            `L’écart a été multiplié par ${fmt(psz.r14)} / ${fmt(psz.r80)} ≈ <b>${fmt(psz.k)}</b>. En 1980, un membre du 1 % gagnait en moyenne environ 27 fois plus qu’un membre de la moitié la moins aisée. En 2014, plus de 80 fois plus.`) },
        { id: "i3-c2", type: "qcm", pts: 2, notion: "courbe-kuznets", ex: "inegalites-2", methode: "documents",
          enonce: P("Que montre ce document ?"),
          options: ["Depuis 1980, la part du 1 % le plus aisé a monté et celle de la moitié du bas a reculé.",
            "Depuis 1980, le revenu moyen des 50 % les moins aisés a forcément baissé en dollars.",
            "Depuis 1980, les impôts et les transferts ont réduit les inégalités de revenu américaines.",
            "Depuis 1980, les inégalités ont augmenté dans tous les pays riches dans les mêmes proportions."],
          c: 0,
          pourquoi: [null,
            "Le document donne des <b>parts</b> du revenu national, qui a beaucoup augmenté. Une part plus petite d’un gâteau plus grand peut correspondre à un revenu stable en dollars.",
            "Le document porte sur les revenus <b>avant</b> impôts et transferts. Il ne dit rien de leur effet.",
            "Le document ne concerne que les États-Unis. En Europe continentale, la hausse a été nettement plus faible."],
          explication: P("Les parts se sont presque inversées. Le 1 % le plus aisé a vu sa part passer d’environ 11 % à 20 %, alors que celle de la moitié la moins aisée tombait d’environ 20 % à 12 %. Pour une même population, l’écart des revenus moyens a donc environ triplé.") },
        { id: "i3-c3", type: "qcm", pts: 2, notion: "courbe-kuznets", ex: "inegalites-2", dossier: "inegalites",
          enonce: P("En quoi ces chiffres interrogent-ils la courbe de Kuznets ?"),
          options: ["Ils montrent une remontée des inégalités dans un pays déjà riche, que la courbe ne prévoyait pas.",
            "Ils confirment la courbe, car les inégalités ont baissé à mesure que le pays s’enrichissait.",
            "Ils ne disent rien de la courbe, qui ne concerne que les pays agricoles très pauvres.",
            "Ils montrent que les inégalités ne baissent que dans les pays très ouverts au commerce."],
          c: 0,
          pourquoi: [null,
            "Les inégalités ont augmenté aux États-Unis depuis 1980, pas baissé.",
            "La courbe de Kuznets décrit toute la trajectoire du développement, y compris la phase des pays industrialisés, où elle prévoyait une baisse.",
            "Le document ne porte que sur les États-Unis et ne dit rien de l’ouverture au commerce. Il ne permet aucune comparaison entre pays."],
          explication: P("Kuznets prévoyait qu’une fois industrialisés, les pays verraient leurs inégalités baisser. La forte remontée américaine depuis 1980 contredit cette seconde phase, à moins d’imaginer une nouvelle « vague » liée au progrès technique et à la mondialisation, comme le propose Branko Milanovic.") },
        { id: "i3-c4", type: "court", pts: 4, notion: ["r-g", "avantage-comparatif"], ex: "inegalites-3", dossier: "inegalites", lignes: 8,
          enonce: P("En 5 à 7 lignes, proposez <b>deux explications</b> de cette évolution."),
          criteres: [
            ["Une première explication développée, par exemple le progrès technique qui favorise les plus qualifiés, ou la concurrence des pays à bas salaires sur l’emploi industriel.", 2],
            ["Une deuxième explication développée, par exemple la baisse de l’impôt sur les hauts revenus, le recul des syndicats et du salaire minimum réel, ou la montée des revenus du capital et des très hautes rémunérations.", 2]
          ],
          corrige: P("Le progrès technique, avec l’informatique, a augmenté la demande de travail qualifié et remplacé de nombreuses tâches routinières, ce qui a creusé l’écart entre diplômés et non-diplômés. La concurrence des importations venues de pays à bas salaires a aussi pesé sur les emplois industriels peu qualifiés.",
            "Des choix politiques ont joué. Le taux marginal le plus élevé de l’impôt fédéral sur le revenu est passé de 70 % en 1980 à 28 % en 1988, les syndicats ont perdu des membres et le salaire minimum fédéral a perdu de sa valeur réelle. Les très hautes rémunérations et les revenus du capital ont fortement progressé.") },
        { id: "i3-c5", type: "court", pts: 4, ex: "inegalites-3", methode: "documents", lignes: 8,
          enonce: P("En 5 à 7 lignes, présentez <b>deux limites</b> de ces chiffres ou de leur mesure."),
          criteres: [
            ["Une première limite développée, par exemple qu’il s’agit de revenus avant impôts et transferts, qui exagèrent l’écart des niveaux de vie.", 2],
            ["Une deuxième limite développée, par exemple les choix de méthode contestés par d’autres chercheurs (Auten et Splinter trouvent une hausse bien plus faible), le passage des déclarations fiscales aux comptes nationaux, ou des ménages de tailles différentes.", 2]
          ],
          corrige: P("D’abord, ces parts portent sur le revenu avant impôts. Les impôts progressifs et les transferts sociaux, comme l’assurance maladie publique ou les crédits d’impôt, réduisent l’écart des niveaux de vie réels.",
            "Ensuite, passer des déclarations fiscales au revenu national demande des hypothèses, par exemple pour répartir les revenus non déclarés. Gerald Auten et David Splinter, avec d’autres choix de méthode, trouvent que la part du 1 % le plus aisé après impôts n’a que peu augmenté depuis les années 1960. Le débat reste ouvert, même si la plupart des études concluent à une hausse des inégalités."),
          sources: "Auten et Splinter, « Income Inequality in the United States: Using Tax Data to Measure Long-Term Trends », <i>Journal of Political Economy</i>, 2024." }
      ] },
      { titre: "Argumentation", consigne: "Rédigez un texte structuré, avec une introduction, deux parties et une conclusion.", questions: [
        { id: "i3-d1", type: "redaction", pts: 15, normatif: true, notion: ["r-g", "courbe-kuznets"], ex: "inegalites-3", methode: "argumenter", dossier: "inegalites", lignes: 30,
          enonce: P("<b>Faut-il taxer davantage les grandes fortunes ?</b>", "Répondez en 25 à 30 lignes. Mobilisez au moins deux notions du cours, appuyez-vous sur des exemples réels, présentez les arguments des deux camps et distinguez ce que montrent les faits de ce qui relève des valeurs."),
          criteres: [
            ["Distingue impôt sur le revenu et impôt sur la fortune.", 1],
            ["Rappelle que le patrimoine est plus concentré que le revenu.", 1],
            ["Pose une problématique claire et annonce un plan.", 1],
            ["Présente au moins deux arguments favorables (r > g et concentration, héritage et égalité des chances, faible imposition effective, besoins de recettes).", 2],
            ["Mobilise une notion du cours pour l’un d’eux (par exemple r > g chez Piketty).", 1],
            ["Présente au moins deux arguments opposés (départ des contribuables et des capitaux, coût de l’évaluation, double imposition, effet sur l’investissement).", 2],
            ["Explique au moins l’un d’eux par un mécanisme, pas seulement par une affirmation.", 1],
            ["Cite au moins deux exemples réels avec précision (cantons suisses, ISF supprimé en France en 2018, recul du nombre de pays, impôt minimum sur les milliardaires).", 3],
            ["Sépare dans la conclusion ce que les faits établissent de ce qui relève des valeurs.", 1],
            ["Discute au moins une modalité (taux, seuil, évaluation, coopération internationale).", 1],
            ["Donne une réponse personnelle argumentée, cohérente avec le développement.", 1]
          ],
          corrige: P("Le patrimoine est beaucoup plus concentré que le revenu. Dans la plupart des pays riches, les 10 % les plus fortunés en détiennent plus de la moitié. Faut-il pour autant taxer davantage les grandes fortunes, au risque de les voir partir ?",
            "Les partisans s’appuient sur Thomas Piketty. Si le rendement du capital dépasse la croissance, les fortunes héritées pèsent de plus en plus lourd, au détriment de l’égalité des chances. Ils rappellent aussi que les plus grandes fortunes paient souvent peu d’impôt sur le revenu, car elles réinvestissent leurs gains au lieu de les percevoir. En 2024, la présidence brésilienne du G20 a ainsi mis à l’étude un impôt minimum de 2 % sur les milliardaires, proposé par Gabriel Zucman.",
            "Les opposants soulignent que le capital est mobile. Selon l’OCDE, une douzaine de pays membres taxaient la fortune nette en 1990, contre quatre en 2017. La France a remplacé en 2018 son impôt de solidarité sur la fortune par un impôt limité à l’immobilier, en invoquant les départs de contribuables et le frein à l’investissement. Évaluer chaque année des actions non cotées ou des œuvres d’art est aussi coûteux et contestable. La Suisse, où tous les cantons taxent la fortune, montre pourtant qu’un tel impôt peut durer s’il reste modéré, avec un barème bas et une large base.",
            "Les faits établissent que la fortune est très concentrée et que sa mobilité limite ce qu’un pays peut taxer seul. Décider quelle concentration est acceptable, et ce que l’on doit à la collectivité, relève de valeurs. Une imposition modérée, coordonnée entre pays et fondée sur une bonne évaluation, semble plus réaliste que des taux élevés décidés isolément."),
          sources: "OCDE, <i>The Role and Design of Net Wealth Taxes in the OECD</i>, 2018 ; Piketty, <i>Le Capital au XXIe siècle</i>, 2013 ; Zucman, rapport à la présidence brésilienne du G20, 2024." }
      ] }
    ] };
})();
