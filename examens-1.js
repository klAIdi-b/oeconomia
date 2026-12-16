/* Œconomia, examens blancs du niveau Découverte (1 heure, 40 points chacun).
   Moteur et format des questions : voir examens.js. Les réponses des calculs sont recalculées ici à partir des données de l’énoncé ;
   outils/mesure-examens.js vérifie qu’elles figurent dans la correction et que les barèmes tombent juste. */
(function () {
  "use strict";
  const D = (OEC.examensData = OEC.examensData || {});
  const P = (...a) => a.map((t) => `<p>${t}</p>`).join("");
  const fmt = (x, d = 2) => { const k = Math.pow(10, d), v = (x < 0 ? -1 : 1) * Math.round(Math.abs(x) * k + 1e-9) / k; return v.toLocaleString("fr-CH", { maximumFractionDigits: d }).replace(/[  ]/g, " ").replace(/^-/, "−"); };
  const r1 = (x) => Math.round(x * 10) / 10;

  const CONSIGNES_1 = [
    "Durée 1 heure. Calculatrice autorisée (avec touche puissance), sans document ni téléphone.",
    "Les points de chaque question sont indiqués. Comptez environ une minute et demie par point.",
    "Pour les calculs, arrondissez comme demandé et notez vos étapes sur une feuille.",
    "Les questions sont indépendantes. Si vous bloquez sur l’une d’elles, passez à la suivante."
  ];

  /* ===================== Épreuve 1 : marchés, État et stratégie ===================== */
  const cafe = { p0: 4, p1: 4.4, q0: 500, q1: 470 };
  cafe.vp = r1((cafe.p1 - cafe.p0) / cafe.p0 * 100); cafe.vq = r1((cafe.q1 - cafe.q0) / cafe.q0 * 100); cafe.e = Math.round(cafe.vq / cafe.vp * 100) / 100;
  const fraise = { a: 120, b: 4, c: 20, d: 6, plafond: 8 };
  fraise.p = (fraise.a - fraise.c) / (fraise.b + fraise.d); fraise.q = fraise.a - fraise.b * fraise.p;
  fraise.qd = fraise.a - fraise.b * fraise.plafond; fraise.qo = fraise.c + fraise.d * fraise.plafond; fraise.penurie = fraise.qd - fraise.qo;
  const cacao = { avant: 2500, apres: 10000 }; cacao.k = cacao.apres / cacao.avant; cacao.v = (cacao.k - 1) * 100;
  const choco = { hausse: 10, e: -0.4 }; choco.vq = choco.hausse * choco.e; choco.coef = (1 + choco.hausse / 100) * (1 + choco.vq / 100); choco.vr = r1((choco.coef - 1) * 100);

  D.d1 = { id: "d1", niveau: 1, num: 1, titre: "Marchés, État et stratégie", duree: 60, total: 40,
    themes: "Marché et prix, État et biens publics, stratégie et jeux",
    consignes: CONSIGNES_1,
    parties: [
      { titre: "Questions de cours", consigne: "Une seule réponse juste par question à choix.", questions: [
        { id: "d1-a1", type: "qcm", pts: 2, notion: "offre-demande", ex: "marche-1",
          enonce: P("Une vague de froid donne envie de chocolat chaud à beaucoup de gens. Toutes choses égales par ailleurs, que se passe-t-il sur le marché de la poudre de cacao pour boissons ?"),
          options: ["L’offre se déplace vers la gauche, si bien que le prix monte et que la quantité échangée baisse.",
            "On glisse le long de la courbe de demande, puisque seul le goût des consommateurs a changé.",
            "La demande se déplace vers la droite, si bien que le prix et la quantité échangée augmentent.",
            "La demande se déplace vers la droite, mais le prix baisse grâce aux économies d’échelle."],
          c: 2,
          pourquoi: ["Rien n’a changé pour les producteurs, ni leurs coûts ni leurs capacités. C’est l’envie des acheteurs qui a changé, donc la demande.",
            "On glisse le long d’une courbe quand le prix du bien change. Un changement de goût, lui, déplace toute la courbe de demande.",
            null,
            "Les économies d’échelle jouent à long terme, et pas toujours. À court terme, une demande plus forte face à la même offre fait monter le prix."],
          explication: P("Le froid change l’envie d’acheter à chaque prix. C’est donc la <b>demande</b> qui se déplace vers la droite. Face à une offre inchangée, le nouvel équilibre se fixe à un <b>prix plus élevé</b> et à une <b>quantité plus grande</b>.") },
        { id: "d1-a2", type: "qcm", pts: 2, notion: "bien-public", ex: "etat-1",
          enonce: P("Les économistes appellent « bien public » un bien <b>non rival</b> (ce que je consomme n’en prive pas les autres) et <b>non excluable</b> (on ne peut empêcher personne d’en profiter). Lequel de ces biens en est un ?"),
          options: ["Une place assise dans un train régional à l’heure de pointe",
            "Un feu d’artifice tiré au-dessus d’un lac",
            "Une piscine municipale dont l’entrée est payante",
            "Une autoroute à péage où le trafic reste fluide"],
          c: 1,
          pourquoi: ["Une place assise est rivale, puisque si je la prends, vous restez debout. Elle est aussi excluable, car il faut un billet.",
            null,
            "Le guichet permet d’exclure ceux qui ne paient pas. La piscine est donc excluable, même si elle appartient à la commune.",
            "Tant qu’elle n’est pas encombrée, l’autoroute est presque non rivale. Mais le péage exclut ceux qui ne paient pas, ce qui en fait un bien de club."],
          explication: P("Tout le monde voit le feu d’artifice depuis les rives, et un spectateur de plus ne gêne pas les autres. Il est donc <b>non rival</b> et <b>non excluable</b>. Personne ne peut faire payer chaque spectateur, ce qui explique qu’une commune ou des sponsors le financent.") },
        { id: "d1-a3", type: "vf", pts: 4, notion: ["cout-opportunite", "externalite", "dilemme-prisonnier", "concurrence-imparfaite"], ex: ["marche-1", "etat-1", "jeux-1"],
          affirmations: [
            ["Le coût d’opportunité d’une soirée au cinéma comprend aussi la meilleure activité à laquelle on renonce ce soir-là.", true, "Le coût d’opportunité est la valeur de la meilleure option sacrifiée. Il comprend le prix du billet, mais aussi le temps qu’on aurait pu employer autrement."],
            ["Quand une usine pollue sans payer les dégâts, le marché produit trop peu du bien qu’elle fabrique.", false, "C’est l’inverse. Le coût de la pollution n’entre pas dans le prix, qui est donc trop bas, et le marché produit <b>trop</b> de ce bien."],
            ["Dans le dilemme du prisonnier, chaque joueur a intérêt à ne pas coopérer, quoi que fasse l’autre.", true, "Ne pas coopérer est une stratégie dominante pour chacun. Pourtant, si les deux coopéraient, ils gagneraient tous deux davantage."],
            ["Un monopole qui maximise son profit vend moins cher qu’un marché concurrentiel, car il produit en grande série.", false, "Sans concurrent, le monopole a intérêt à vendre <b>plus cher</b> et en <b>moindre quantité</b> qu’un marché concurrentiel."]
          ] }
      ] },
      { titre: "Calculs", consigne: "Calculatrice autorisée. Arrondissez comme indiqué dans chaque question.", questions: [
        { id: "d1-b1", type: "calcul", notion: "elasticite", ex: "marche-1", methode: "elasticite", lignes: 5,
          enonce: P(`Un café de quartier fait passer le prix de son espresso de 4,00 à 4,40 francs. Ses ventes passent de ${cafe.q0} à ${cafe.q1} tasses par semaine.`, "Calculez les variations en pour cent (à 0,1 près), puis l’élasticité-prix de la demande (à 0,01 près)."),
          champs: [
            { label: "Variation du prix", rep: cafe.vp, unite: "%", tol: 0.05, pts: 1 },
            { label: "Variation de la quantité vendue (avec son signe)", rep: cafe.vq, unite: "%", tol: 0.05, pts: 1 },
            { label: "Élasticité-prix de la demande (avec son signe)", rep: cafe.e, tol: 0.01, pts: 1 },
            { label: "La demande d’espresso est", choix: ["élastique", "peu élastique", "parfaitement rigide"], rep: 1, pts: 1 }
          ],
          correction: P(`Variation du prix = (4,40 − 4,00) / 4,00 × 100 = <b>+${fmt(cafe.vp)} %</b>.`,
            `Variation de la quantité = (${cafe.q1} − ${cafe.q0}) / ${cafe.q0} × 100 = <b>${fmt(cafe.vq)} %</b>.`,
            `Élasticité = variation de la quantité / variation du prix = ${fmt(cafe.vq)} / ${fmt(cafe.vp)} = <b>${fmt(cafe.e)}</b>.`,
            `En valeur absolue, ${fmt(-cafe.e)} est inférieur à 1. La demande est donc <b>peu élastique</b>, car les clients réagissent peu au prix. La recette du café augmente, de ${fmt(cafe.p0 * cafe.q0)} à ${fmt(cafe.p1 * cafe.q1)} francs par semaine.`) },
        { id: "d1-b2", type: "calcul", notion: "offre-demande", ex: "marche-2", methode: "equations", lignes: 6,
          enonce: P(`Sur le marché local des fraises, la demande et l’offre de chaque semaine s’écrivent <b>Qd = ${fraise.a} − ${fraise.b}P</b> et <b>Qo = ${fraise.c} + ${fraise.d}P</b>, où P est le prix en euros par kilo et Q la quantité en centaines de kilos.`,
            `Calculez le prix et la quantité d’équilibre. La commune impose ensuite un prix maximal de ${fraise.plafond} euros le kilo. Quelle pénurie en résulte ?`),
          champs: [
            { label: "Prix d’équilibre", rep: fraise.p, unite: "€ par kilo", pts: 1 },
            { label: "Quantité d’équilibre", rep: fraise.q, unite: "centaines de kilos", pts: 1 },
            { label: `Pénurie au prix maximal de ${fraise.plafond} €`, rep: fraise.penurie, unite: "centaines de kilos", pts: 2 }
          ],
          correction: P(`À l’équilibre, Qd = Qo, soit ${fraise.a} − ${fraise.b}P = ${fraise.c} + ${fraise.d}P. Donc ${fraise.a - fraise.c} = ${fraise.b + fraise.d}P et <b>P = ${fmt(fraise.p)} €</b>.`,
            `On remplace dans la demande. Q = ${fraise.a} − ${fraise.b} × ${fmt(fraise.p)} = <b>${fmt(fraise.q)}</b> centaines de kilos. L’offre donne le même résultat, ${fraise.c} + ${fraise.d} × ${fmt(fraise.p)} = ${fmt(fraise.q)}.`,
            `Au prix maximal de ${fraise.plafond} €, Qd = ${fraise.a} − ${fraise.b} × ${fraise.plafond} = ${fraise.qd} et Qo = ${fraise.c} + ${fraise.d} × ${fraise.plafond} = ${fraise.qo}. La pénurie vaut ${fraise.qd} − ${fraise.qo} = <b>${fraise.penurie}</b> centaines de kilos, et des clients repartent sans fraises.`) },
        { id: "d1-b3", type: "calcul", notion: ["equilibre-nash", "dilemme-prisonnier"], ex: "jeux-1", lignes: 4,
          enonce: P("Deux chaînes de cafés, Arôme et Bohème, décident en même temps, sans se concerter, de lancer ou non une campagne de publicité. Le tableau donne leurs profits annuels en millions (Arôme ; Bohème).") +
            `<table><thead><tr><th scope="col"></th><th scope="col">Bohème fait de la publicité</th><th scope="col">Bohème n’en fait pas</th></tr></thead><tbody><tr><th scope="row">Arôme fait de la publicité</th><td>3 ; 3</td><td>8 ; 1</td></tr><tr><th scope="row">Arôme n’en fait pas</th><td>1 ; 8</td><td>6 ; 6</td></tr></tbody></table>`,
          champs: [
            { label: "Meilleur choix d’Arôme si Bohème fait de la publicité", choix: ["publicité", "pas de publicité"], rep: 0, pts: 1 },
            { label: "Meilleur choix d’Arôme si Bohème n’en fait pas", choix: ["publicité", "pas de publicité"], rep: 0, pts: 1 },
            { label: "Équilibre de Nash", choix: ["les deux font de la publicité", "aucune ne fait de publicité", "seule Arôme fait de la publicité", "seule Bohème fait de la publicité"], rep: 0, pts: 1 },
            { label: "Profit total des deux chaînes à l’équilibre", rep: 6, unite: "millions", pts: 1 }
          ],
          correction: P("Si Bohème fait de la publicité, Arôme gagne 3 avec la publicité et 1 sans. Elle choisit donc <b>la publicité</b>. Si Bohème n’en fait pas, Arôme gagne 8 avec et 6 sans, et elle choisit encore <b>la publicité</b>. C’est sa stratégie dominante, et le jeu est symétrique pour Bohème.",
            "L’équilibre de Nash est donc la case où <b>les deux font de la publicité</b>, car aucune ne gagnerait à changer seule de choix. Leur profit total vaut 3 + 3 = <b>6</b> millions.",
            "C’est un dilemme du prisonnier. Sans publicité, elles gagneraient 6 + 6 = 12 millions. Mais chacune craint que l’autre en profite, et une promesse de renoncer à la publicité ne serait pas crédible sans moyen de la faire respecter.") }
      ] },
      { titre: "Document sur la flambée du cacao", consigne: "Lisez le document, puis répondez aux questions.",
        support: P("La Côte d’Ivoire et le Ghana produisent à eux deux environ la moitié du cacao mondial. En 2023 et en 2024, des pluies excessives, puis la sécheresse et une maladie des cacaoyers (le virus du <i>swollen shoot</i>) y ont fait chuter les récoltes.",
          "Sur le marché à terme de New York, la tonne de cacao, qui valait environ 2 500 dollars au début de 2023, a dépassé 10 000 dollars au printemps 2024. Les chocolatiers ont relevé leurs prix et réduit le poids de certaines tablettes.") +
          `<p class="ex-source">D’après l’Organisation internationale du cacao (ICCO), rapports trimestriels 2024, et les cotations de l’ICE Futures US.</p>`,
        questions: [
        { id: "d1-c1", type: "qcm", pts: 2, notion: "offre-demande", ex: "marche-1", methode: "graphiques",
          enonce: P("Le graphique représente le marché mondial du cacao. Quel événement du document correspond au passage de E à E′ ?"),
          fig: () => OEC.exo.marche({ shift: "offre-", caption: "Marché mondial du cacao", label2: "Graphique d’offre et de demande où la courbe d’offre se déplace vers la gauche, de E à E′" }),
          options: ["Une hausse de la demande de cacao des chocolatiers européens",
            "La chute des récoltes causée par le climat et la maladie",
            "Une subvention versée par l’État aux planteurs de cacao",
            "Une forte baisse du prix des engrais pour les plantations"],
          c: 1,
          pourquoi: ["Une hausse de la demande déplacerait la courbe D vers la droite. Sur le graphique, c’est la courbe O qui bouge.",
            null,
            "Une subvention baisse le coût de production. L’offre se déplacerait vers la droite et le prix baisserait.",
            "Des engrais moins chers rendent la production moins coûteuse. L’offre se déplacerait vers la droite, pas vers la gauche."],
          explication: P("La courbe d’offre O se déplace vers la gauche, en O′. À chaque prix, les planteurs ont moins de cacao à vendre, parce que les <b>récoltes</b> ont chuté. Le nouvel équilibre E′ combine un <b>prix plus élevé</b> et une <b>quantité plus faible</b>.") },
        { id: "d1-c2", type: "calcul", notion: "offre-demande", methode: "multiplicateur", lignes: 3,
          enonce: P(`D’après le document, le prix de la tonne de cacao est passé d’environ ${fmt(cacao.avant)} à ${fmt(cacao.apres)} dollars. Par combien a-t-il été multiplié, et de combien de pour cent a-t-il augmenté ?`),
          champs: [
            { label: "Coefficient multiplicateur", rep: cacao.k, pts: 1 },
            { label: "Variation du prix", rep: cacao.v, unite: "%", tol: 0.5, pts: 1 }
          ],
          correction: P(`Coefficient multiplicateur = ${fmt(cacao.apres)} / ${fmt(cacao.avant)} = <b>${fmt(cacao.k)}</b>.`,
            `Variation = (coefficient − 1) × 100 = (${fmt(cacao.k)} − 1) × 100 = <b>+${fmt(cacao.v)} %</b>. Attention au piège. Un prix multiplié par ${fmt(cacao.k)} augmente de ${fmt(cacao.v)} %, et non de ${fmt(cacao.k * 100)} %.`) },
        { id: "d1-c3", type: "calcul", notion: "elasticite", ex: "marche-2", methode: "elasticite", lignes: 4,
          enonce: P(`Un chocolatier relève de ${choco.hausse} % le prix de ses tablettes. On suppose que l’élasticité-prix de la demande de ses tablettes vaut ${fmt(choco.e)}.`, "De combien varient la quantité vendue et sa recette (à 0,1 % près) ?"),
          champs: [
            { label: "Variation de la quantité vendue (avec son signe)", rep: choco.vq, unite: "%", tol: 0.05, pts: 1 },
            { label: "Variation de la recette", rep: choco.vr, unite: "%", tol: 0.15, pts: 2 }
          ],
          correction: P(`Variation de la quantité ≈ élasticité × variation du prix = ${fmt(choco.e)} × ${choco.hausse} = <b>${fmt(choco.vq)} %</b>.`,
            `La recette est le prix multiplié par la quantité. Son coefficient multiplicateur vaut ${fmt(1 + choco.hausse / 100)} × ${fmt(1 + choco.vq / 100)} = ${fmt(choco.coef, 3)}, soit une variation de <b>+${fmt(choco.vr)} %</b>.`,
            "Avec une demande peu élastique, la hausse du prix l’emporte sur la baisse des ventes, et la recette augmente. L’approximation +10 − 4 = +6 % donne presque le même ordre de grandeur, mais le calcul exact passe par les coefficients multiplicateurs.") },
        { id: "d1-c4", type: "court", pts: 3, notion: ["offre-demande", "elasticite"], ex: "marche-2", lignes: 7,
          enonce: P("Un prix aussi élevé peut-il durer ? En 4 à 6 lignes, décrivez <b>deux réactions</b>, l’une du côté de l’offre et l’autre du côté de la demande, qui pourraient le faire baisser dans les années suivantes."),
          criteres: [
            ["Côté offre, attirés par le prix élevé, les planteurs soignent ou replantent leurs arbres, et d’autres pays développent leurs plantations. L’offre se déplace vers la droite.", 1],
            ["Côté demande, les chocolatiers réduisent la part de cacao, changent leurs recettes ou leurs formats, et certains consommateurs achètent moins. La quantité demandée baisse.", 1],
            ["Précise que ces réactions prennent du temps (un cacaoyer met plusieurs années à produire) ou qu’elles dépendent de la météo et de la maladie.", 1]
          ],
          corrige: P("Du côté de l’offre, un prix aussi élevé rend la culture du cacao très rentable. Les planteurs ont intérêt à soigner leurs arbres et à en replanter, et des pays comme l’Équateur ou le Brésil à étendre leurs plantations. L’offre se déplace alors vers la droite, ce qui fait baisser le prix. Mais un jeune cacaoyer met plusieurs années avant de produire, si bien que cette réaction est lente.",
            "Du côté de la demande, les chocolatiers cherchent à utiliser moins de cacao (recettes avec plus de lait ou de noisettes, tablettes plus petites), et certains consommateurs achètent moins de chocolat devenu cher. La quantité demandée baisse, ce qui soulage aussi le prix.") }
      ] },
      { titre: "Argumentation", consigne: "Rédigez un texte suivi, avec une introduction, des arguments et une conclusion.", questions: [
        { id: "d1-d1", type: "redaction", pts: 10, normatif: true, notion: ["externalite", "elasticite"], ex: "etat-1", methode: "argumenter", lignes: 22,
          enonce: P("<b>Faut-il taxer les boissons sucrées ?</b>", "Répondez en 15 à 20 lignes. Utilisez au moins deux notions du cours (par exemple externalité, élasticité-prix), présentez les arguments des deux camps, puis donnez votre conclusion."),
          criteres: [
            ["Pose l’enjeu. Une forte consommation de sucre entraîne des maladies dont une partie des coûts est payée par d’autres (assurance maladie, collectivité), ce qui ressemble à une externalité négative.", 2],
            ["Explique le mécanisme. La taxe renchérit ces boissons, et la baisse de la consommation dépend de l’élasticité-prix de la demande.", 2],
            ["Présente au moins un argument favorable, appuyé sur un exemple ou un fait (baisse des achats, recettes reformulées par les fabricants, recettes fiscales affectées à la prévention).", 2],
            ["Présente au moins une critique sérieuse (taxe qui pèse davantage sur les ménages modestes, report vers d’autres produits sucrés, liberté de choix).", 2],
            ["Conclut de façon argumentée et nuancée, en séparant ce que montrent les faits de ce qui relève d’un choix de valeurs.", 2]
          ],
          corrige: P("Boire beaucoup de sodas augmente le risque d’obésité, de diabète et de caries. Une partie des soins est payée par l’assurance maladie, donc par tous. Le buveur ne supporte pas tout le coût de son choix, comme dans une externalité négative. Faut-il alors taxer ces boissons ?",
            "Une taxe renchérit les boissons sucrées. Si la demande réagit au prix, c’est-à-dire si elle n’est pas parfaitement rigide, les achats baissent. Au Mexique, une taxe d’environ 10 % introduite en 2014 a été suivie d’une baisse des achats de l’ordre de 6 % la première année, selon une étude publiée dans le <i>BMJ</i> en 2016. Au Royaume-Uni, une taxe qui dépend de la teneur en sucre, en vigueur depuis 2018, a surtout poussé les fabricants à réduire le sucre de leurs recettes. Les recettes fiscales peuvent en outre financer la prévention.",
            "Les critiques sont sérieuses. La taxe pèse plus lourd, en proportion du revenu, sur les ménages modestes, qui consomment davantage de ces boissons. Les consommateurs peuvent se reporter vers d’autres produits sucrés non taxés, et l’effet sur l’obésité reste plus difficile à mesurer que l’effet sur les achats. Enfin, certains y voient une atteinte à la liberté de choisir ce que l’on boit.",
            "Les faits montrent qu’une taxe de ce type réduit les achats et pousse à changer les recettes. Savoir si cela justifie de limiter la liberté de choix et de faire payer davantage les ménages modestes relève d’un choix de valeurs. Une taxe modérée, dont les recettes financent la prévention dans les quartiers les plus touchés, peut être un compromis défendable."),
          sources: "Colchero et al., « Beverage purchases from stores in Mexico under the excise tax on sugar sweetened beverages », <i>BMJ</i>, 2016 ; Organisation mondiale de la santé, <i>Taxes on sugary drinks: Why do it?</i>, 2017 ; HM Revenue and Customs, Soft Drinks Industry Levy, 2018." }
      ] }
    ] };
  /* ===================== Épreuve 2 : croissance, emploi et monnaie ===================== */
  const r2 = (x) => Math.round(x * 100) / 100;
  const pib = { n0: 500, n1: 530, prix: 2 }; pib.vn = r1((pib.n1 / pib.n0 - 1) * 100); pib.vr = r1((pib.n1 / pib.n0 / (1 + pib.prix / 100) - 1) * 100); pib.reel = r1(pib.n1 / (1 + pib.prix / 100));
  const cho = { actifs: 4800000, chomeurs: 220000, decourages: 30000 }; cho.t0 = r1(cho.chomeurs / cho.actifs * 100); cho.t1 = r1((cho.chomeurs - cho.decourages) / (cho.actifs - cho.decourages) * 100);
  const epa = { k: 5000, t: 3, n: 10 }; epa.compose = r2(epa.k * Math.pow(1 + epa.t / 100, epa.n)); epa.simple = epa.k * (1 + epa.t / 100 * epa.n); epa.ecart = r2(epa.compose - epa.simple); epa.double = r1(70 / epa.t);
  const INF = { CH: [0.6, 2.8, 2.1, 1.1], EA: [2.6, 8.4, 5.4, 2.4], US: [4.7, 8.0, 4.1, 2.9], GB: [2.5, 7.9, 6.8, 3.3] };
  const TX = { CH: [-0.75, 1, 1.75, 0.5], EA: [0, 2.5, 4.5, 3], US: [0.13, 4.38, 5.38, 4.38], GB: [0.25, 3.5, 5.25, 4.75] };
  const NOMS = { CH: "Suisse", EA: "Zone euro", US: "États-Unis", GB: "Royaume-Uni" };
  const cumul = (a, b) => r1(((1 + a / 100) * (1 + b / 100) - 1) * 100);
  const infEA = cumul(INF.EA[1], INF.EA[2]), infCH = cumul(INF.CH[1], INF.CH[2]);
  const tableau = (T, unite) => `<table><thead><tr><th scope="col"></th>${[2021, 2022, 2023, 2024].map((y) => `<th scope="col">${y}</th>`).join("")}</tr></thead><tbody>${Object.keys(T).map((k) => `<tr><th scope="row">${NOMS[k]}</th>${T[k].map((v) => `<td>${fmt(v)}${unite}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

  D.d2 = { id: "d2", niveau: 1, num: 2, titre: "Croissance, emploi et monnaie", duree: 60, total: 40,
    themes: "Croissance et PIB, emploi et chômage, monnaie et inflation, finance",
    consignes: CONSIGNES_1,
    parties: [
      { titre: "Questions de cours", consigne: "Une seule réponse juste par question à choix.", questions: [
        { id: "d2-a1", type: "qcm", pts: 2, notion: "pib", ex: "croissance-1", dossier: "croissance",
          enonce: P("Parmi ces opérations, laquelle est comptée dans le PIB d’un pays ?"),
          options: ["L’achat d’une voiture d’occasion entre deux particuliers",
            "Les heures passées à cuisiner pour sa propre famille",
            "Le salaire versé à une infirmière d’un hôpital public",
            "L’achat d’actions d’une entreprise cotée en Bourse"],
          c: 2,
          pourquoi: ["La voiture a déjà été comptée l’année où elle a été produite. La revendre ne crée aucune production nouvelle.",
            "Le travail domestique a une vraie valeur, mais il n’est pas vendu sur un marché et n’entre donc pas dans le PIB. C’est une critique classique de cet indicateur.",
            null,
            "Acheter des actions est une opération financière, un simple échange de titres. Elle ne correspond à aucune production de biens ou de services."],
          explication: P("Le PIB mesure la production de l’année. Les services publics, comme les soins d’un hôpital, n’ont pas de prix de vente. Ils sont donc comptés à leur coût de production, c’est-à-dire surtout aux <b>salaires</b> versés.") },
        { id: "d2-a2", type: "qcm", pts: 2, notion: "fonctions-monnaie", ex: "monnaie-1", dossier: "monnaie",
          enonce: P("Une boulangerie affiche ses prix en francs, du pain à 4,20 francs au gâteau à 32 francs. Quelle fonction de la monnaie est surtout utilisée ici ?"),
          options: ["La monnaie sert d’unité de compte pour comparer",
            "La monnaie sert d’intermédiaire dans les échanges",
            "La monnaie sert de réserve de valeur pour plus tard",
            "La monnaie sert à mesurer la richesse du pays"],
          c: 0,
          pourquoi: [null,
            "La monnaie sert d’intermédiaire au moment où l’on paie. Ici, personne n’achète encore rien, on lit seulement les prix.",
            "La réserve de valeur sert à garder du pouvoir d’achat pour plus tard, par exemple en épargnant. Afficher un prix ne garde rien.",
            "Mesurer la richesse d’un pays est le rôle du PIB. Afficher un prix sert à comparer des biens entre eux."],
          explication: P("En exprimant tous les prix dans la même unité, la monnaie permet de <b>comparer</b> la valeur des biens d’un coup d’œil. C’est sa fonction d’<b>unité de compte</b>.") },
        { id: "d2-a3", type: "vf", pts: 4, notion: ["theorie-quantitative", "politique-monetaire"], ex: ["emploi-1", "monnaie-1", "finance-1"],
          affirmations: [
            ["Une personne sans emploi qui ne cherche pas de travail n’est pas comptée comme chômeuse.", true, "Pour être chômeur au sens du Bureau international du travail, il faut être sans emploi, disponible et chercher activement un travail."],
            ["Quand l’inflation est de 3 %, le prix de chaque bien augmente exactement de 3 %.", false, "L’inflation est une <b>moyenne</b>. Certains prix montent beaucoup plus, d’autres baissent."],
            ["Avec un taux d’intérêt de 2 % et une inflation de 3 %, le pouvoir d’achat d’une épargne placée diminue.", true, "Le taux d’intérêt réel est d’environ 2 − 3 = −1 %. L’épargne rapporte moins que la hausse des prix."],
            ["Placer toute son épargne dans les actions d’une seule entreprise réduit le risque du placement.", false, "C’est l’inverse. Si l’entreprise fait faillite, tout est perdu. <b>Diversifier</b> entre plusieurs placements réduit le risque."]
          ] }
      ] },
      { titre: "Calculs", consigne: "Calculatrice autorisée. Arrondissez comme indiqué dans chaque question.", questions: [
        { id: "d2-b1", type: "calcul", notion: "pib", ex: "croissance-1", methode: "reel",
          enonce: P(`Le PIB d’un pays, mesuré aux prix de chaque année, passe de ${pib.n0} à ${pib.n1} milliards. Entre les deux années, les prix ont augmenté de ${pib.prix} % en moyenne.`, "Calculez la croissance nominale et la croissance réelle (à 0,1 % près), puis le PIB de la deuxième année aux prix de la première (à 0,1 milliard près)."),
          champs: [
            { label: "Croissance nominale", rep: pib.vn, unite: "%", tol: 0.05, pts: 1 },
            { label: "Croissance réelle", rep: pib.vr, unite: "%", tol: 0.15, pts: 2 },
            { label: "PIB de la deuxième année aux prix de la première", rep: pib.reel, unite: "milliards", tol: 0.15, pts: 1 }
          ],
          correction: P(`Croissance nominale = (${pib.n1} − ${pib.n0}) / ${pib.n0} × 100 = <b>${fmt(pib.vn)} %</b>.`,
            `PIB réel = ${pib.n1} / 1,02 = <b>${fmt(pib.reel)}</b> milliards aux prix de la première année.`,
            `Croissance réelle = (${fmt(pib.reel)} / ${pib.n0} − 1) × 100, soit 1,06 / 1,02 − 1 = <b>${fmt(pib.vr)} %</b>. L’approximation 6 − 2 = 4 % est proche, mais le calcul exact divise les coefficients multiplicateurs.`) },
        { id: "d2-b2", type: "calcul", ex: "emploi-1", methode: "proportions", dossier: "chomage",
          enonce: P(`Dans un pays, la population active compte ${fmt(cho.actifs)} personnes, dont ${fmt(cho.chomeurs)} chômeurs.`,
            `L’année suivante, ${fmt(cho.decourages)} de ces chômeurs, découragés, cessent de chercher un emploi. Rien d’autre ne change. Calculez les deux taux de chômage (à 0,1 % près).`),
          champs: [
            { label: "Taux de chômage la première année", rep: cho.t0, unite: "%", tol: 0.05, pts: 2 },
            { label: "Taux de chômage l’année suivante", rep: cho.t1, unite: "%", tol: 0.05, pts: 2 }
          ],
          correction: P(`Taux de chômage = chômeurs / population active × 100 = ${fmt(cho.chomeurs)} / ${fmt(cho.actifs)} × 100 = <b>${fmt(cho.t0)} %</b>.`,
            `Les découragés ne sont plus chômeurs, et ils sortent aussi de la population active. Il reste ${fmt(cho.chomeurs - cho.decourages)} chômeurs pour ${fmt(cho.actifs - cho.decourages)} actifs, soit <b>${fmt(cho.t1)} %</b>.`,
            "Le taux de chômage baisse alors que personne n’a trouvé d’emploi. C’est pourquoi les statisticiens suivent aussi le taux d’emploi et le nombre de personnes découragées.") },
        { id: "d2-b3", type: "calcul", notion: "r-g", ex: "finance-1", methode: "interets",
          enonce: P(`Vous placez ${fmt(epa.k)} euros à ${epa.t} % par an pendant ${epa.n} ans, en laissant les intérêts sur le compte (intérêts composés).`, "Calculez le capital final et sa différence avec des intérêts simples (au centime près), puis, avec la règle de 70, le temps nécessaire pour doubler le capital (à 0,1 an près)."),
          champs: [
            { label: "Capital après 10 ans", rep: epa.compose, unite: "€", tol: 0.5, pts: 2 },
            { label: "Différence avec des intérêts simples", rep: epa.ecart, unite: "€", tol: 0.5, pts: 1 },
            { label: "Temps de doublement", rep: epa.double, unite: "ans", tol: 0.15, pts: 1 }
          ],
          correction: P(`Capital final = ${fmt(epa.k)} × 1,03<sup>10</sup> = <b>${fmt(epa.compose)} €</b>.`,
            `Avec des intérêts simples, on gagne chaque année 3 % de ${fmt(epa.k)}, soit 150 €, donc ${fmt(epa.simple)} € après 10 ans. La différence, <b>${fmt(epa.ecart)} €</b>, correspond aux intérêts gagnés sur les intérêts.`,
            `Avec la règle de 70, il faut environ 70 / 3 ≈ <b>${fmt(epa.double)} ans</b> pour doubler le capital.`) }
      ] },
      { titre: "Document sur la poussée d’inflation de 2021 à 2024", consigne: "Lisez les deux tableaux, puis répondez aux questions.",
        support: P("<b>Tableau 1.</b> Inflation, hausse moyenne des prix à la consommation sur l’année") + tableau(INF, " %") +
          P("<b>Tableau 2.</b> Taux directeur de la banque centrale, en fin d’année") + tableau(TX, " %") +
          `<p class="ex-source">Sources : Banque mondiale (inflation ; pour le Royaume-Uni, l’indice CPI de l’ONS donne 9,1 % en 2022), Eurostat (zone euro), Banque des règlements internationaux (taux directeurs ; zone euro, taux de refinancement jusqu’en 2023, taux de la facilité de dépôt en 2024). Données de la page <a href="#chiffres">Les chiffres</a>, extraites le 7 décembre 2026.</p>`,
        questions: [
        { id: "d2-c1", type: "qcm", pts: 2, notion: "theorie-quantitative", ex: "monnaie-1", methode: "tableaux",
          enonce: P("En 2023, l’inflation baisse dans les quatre économies par rapport à 2022. Qu’est-ce que cela signifie pour le niveau des prix ?"),
          options: ["Les prix ont encore monté, mais moins vite qu’en 2022.",
            "Les prix sont revenus à leur niveau de 2021.",
            "Les prix ont baissé en 2023 par rapport à 2022.",
            "Les prix n’ont plus bougé, ce qui protège le pouvoir d’achat."],
          c: 0,
          pourquoi: [null,
            "Pour revenir au niveau de 2021, les prix auraient dû baisser fortement. Or ils ont continué de monter en 2023.",
            "Les taux d’inflation de 2023 restent positifs. Une inflation positive veut dire que les prix montent. Il faudrait une inflation négative, une déflation, pour qu’ils baissent.",
            "Les prix ont continué de monter. Une inflation plus faible ralentit la hausse, mais ne l’arrête pas."],
          explication: P("Une baisse de l’inflation est une <b>désinflation</b>. Les prix montent toujours, mais à un rythme plus lent. Ne pas la confondre avec la <b>déflation</b>, qui est une baisse des prix.") },
        { id: "d2-c2", type: "calcul", notion: "theorie-quantitative", methode: "multiplicateur",
          enonce: P("En enchaînant les taux annuels de 2022 et de 2023, de combien les prix ont-ils augmenté au total sur ces deux années, dans la zone euro et en Suisse (à 0,1 % près) ?"),
          champs: [
            { label: "Hausse des prix sur deux ans, zone euro", rep: infEA, unite: "%", tol: 0.15, pts: 2 },
            { label: "Hausse des prix sur deux ans, Suisse", rep: infCH, unite: "%", tol: 0.15, pts: 1 }
          ],
          correction: P(`Zone euro : 1,084 × 1,054 = ${fmt((1 + INF.EA[1] / 100) * (1 + INF.EA[2] / 100), 4)}, soit une hausse de <b>${fmt(infEA)} %</b>.`,
            `Suisse : 1,028 × 1,021 = ${fmt((1 + INF.CH[1] / 100) * (1 + INF.CH[2] / 100), 4)}, soit une hausse de <b>${fmt(infCH)} %</b>.`,
            "On multiplie les coefficients, on n’additionne pas les taux. En deux ans, les prix ont monté presque trois fois plus dans la zone euro qu’en Suisse, où le franc fort, une électricité aux prix plus stables et d’autres facteurs ont freiné la hausse.") },
        { id: "d2-c3", type: "qcm", pts: 2, notion: "politique-monetaire", ex: "monnaie-2",
          enonce: P("D’après le tableau 2, comment les banques centrales ont-elles réagi à la poussée d’inflation ?"),
          options: ["Elles ont baissé leurs taux pour soutenir les ménages touchés.",
            "Elles ont gardé leurs taux stables pour ne pas freiner la reprise.",
            "Elles ont relevé leurs taux pour freiner la hausse des prix.",
            "Elles ont relevé leurs taux pour soutenir le prix des logements."],
          c: 2,
          pourquoi: ["Les taux de 2022 et 2023 sont nettement plus élevés que ceux de 2021. Ils ont donc monté, pas baissé.",
            "Les taux ont fortement varié, de −0,75 % à 1,75 % en Suisse et de 0,13 % à 5,38 % aux États-Unis.",
            null,
            "Des taux plus élevés rendent les crédits immobiliers plus chers. Ils pèsent plutôt sur le prix des logements."],
          explication: P("Entre fin 2021 et fin 2023, les quatre banques centrales ont fortement <b>relevé</b> leurs taux directeurs. Elles voulaient rendre le crédit plus cher et freiner la demande, pour ramener l’inflation vers leur objectif d’environ 2 %. En 2024, l’inflation ayant reculé, elles ont commencé à les baisser.") },
        { id: "d2-c4", type: "court", pts: 3, notion: "politique-monetaire", ex: "monnaie-2", lignes: 7,
          enonce: P("En 4 à 6 lignes, expliquez comment une hausse du taux directeur peut freiner l’inflation, et ce qu’elle risque de coûter."),
          criteres: [
            ["Les crédits deviennent plus chers et l’épargne plus attractive. Ménages et entreprises empruntent, consomment et investissent moins.", 1],
            ["La demande ralentit, ce qui réduit la pression sur les prix. Le change peut aussi s’apprécier et rendre les importations moins chères.", 1],
            ["Le coût, c’est une activité plus faible, avec un risque de hausse du chômage, et ces effets prennent du temps.", 1]
          ],
          corrige: P("Quand la banque centrale relève son taux directeur, les banques prêtent plus cher. Emprunter pour acheter un logement, une voiture ou une machine coûte davantage, et épargner rapporte plus. Les ménages et les entreprises dépensent donc moins, la demande ralentit et les vendeurs peuvent moins augmenter leurs prix. Le prix à payer est une activité plus faible, parfois une hausse du chômage, et l’effet sur les prix n’apparaît qu’après plusieurs trimestres.") }
      ] },
      { titre: "Argumentation", consigne: "Rédigez un texte suivi, avec une introduction, des arguments et une conclusion.", questions: [
        { id: "d2-d1", type: "redaction", pts: 10, normatif: true, notion: ["offre-demande", "concurrence-imparfaite"], ex: "emploi-1", methode: "argumenter", dossier: "chomage", lignes: 22,
          enonce: P("<b>Faut-il instaurer ou augmenter un salaire minimum ?</b>", "Répondez en 15 à 20 lignes. Utilisez au moins deux notions du cours (par exemple offre et demande, prix plancher, pouvoir d’achat), présentez les arguments des deux camps, puis donnez votre conclusion."),
          criteres: [
            ["Pose l’enjeu. Le salaire minimum fixe un plancher légal au salaire horaire, pour protéger les travailleurs les moins payés.", 2],
            ["Présente l’analyse classique. Un prix plancher au-dessus du salaire d’équilibre réduit la demande de travail et peut créer du chômage chez les moins qualifiés.", 2],
            ["Présente les arguments favorables (pouvoir d’achat, travailleurs pauvres, employeurs en position de force qui fixent des salaires trop bas).", 2],
            ["S’appuie sur au moins un fait ou une étude (par exemple Card et Krueger en 1994, le salaire minimum de Genève ou celui du Royaume-Uni).", 2],
            ["Conclut de façon nuancée, en tenant compte du niveau du salaire minimum et en séparant les faits des choix de valeurs.", 2]
          ],
          corrige: P("Le salaire minimum est un plancher légal sous lequel aucun employeur ne peut payer une heure de travail. Il vise à protéger les salariés les moins bien payés. Mais protège-t-il vraiment l’emploi de ceux qu’il veut aider ?",
            "Selon l’analyse classique de l’offre et de la demande, le salaire est le prix du travail. Un plancher fixé au-dessus du salaire d’équilibre rend l’embauche plus coûteuse. Les entreprises demandent moins de travail, et les moins qualifiés risquent de rester sans emploi.",
            "Les partisans répondent que beaucoup d’employeurs ont un pouvoir de marché, par exemple dans une petite ville où ils sont peu nombreux. Ils peuvent alors payer moins que la valeur du travail, et un salaire minimum modéré peut augmenter à la fois les salaires et l’emploi. En 1994, David Card et Alan Krueger n’ont pas trouvé de baisse de l’emploi dans les fast-foods du New Jersey après une hausse du salaire minimum. Le Royaume-Uni en applique un depuis 1999, et le canton de Genève depuis 2020, sans hausse du chômage, même si une évaluation de 2025 observe un frein à la création d’emplois dans certains secteurs comme le nettoyage. Les résultats de Card et Krueger ont aussi été contestés, par exemple par David Neumark et William Wascher.",
            "Les faits suggèrent qu’un salaire minimum modéré coûte peu d’emplois. Un salaire minimum très élevé, en revanche, comporte un risque réel, surtout pour les jeunes peu qualifiés. Le choix du niveau dépend aussi de valeurs, entre la protection des bas salaires et l’accès au premier emploi."),
          sources: "Card et Krueger, <i>American Economic Review</i>, 1994 ; Neumark et Wascher, <i>American Economic Review</i>, 2000 ; Low Pay Commission (Royaume-Uni) ; République et canton de Genève, salaire minimum cantonal, 2020." }
      ] }
    ] };

  /* ===================== Épreuve 3 : échanges, inégalités et débats ===================== */
  const ric = { aM: 4, aF: 2, bM: 12, bF: 3 }; ric.coA = ric.aM / ric.aF; ric.coB = ric.bM / ric.bF;
  const rev = [2000, 3000, 4000, 5000, 16000]; const revMoy = rev.reduce((a, b) => a + b, 0) / rev.length, revMed = rev[2], revPart = r1(rev[4] / rev.reduce((a, b) => a + b, 0) * 100), revRap = rev[4] / rev[0];
  const dd = { pm: 20, droit: 5 }; const qd = (p) => 100 - 2 * p, qo = (p) => p - 5;
  dd.imp0 = qd(dd.pm) - qo(dd.pm); dd.imp1 = qd(dd.pm + dd.droit) - qo(dd.pm + dd.droit); dd.recette = dd.imp1 * 1000 * dd.droit * 100 / 1e6;
  const PH = { CN: [8014, 25067], IN: [4254, 10039], US: [61314, 76931], CH: [76162, 85732] };
  const kCN = r2(PH.CN[1] / PH.CN[0]), vUS = r1((PH.US[1] / PH.US[0] - 1) * 100), gap07 = r1(PH.US[0] / PH.CN[0]), gap25 = r1(PH.US[1] / PH.CN[1]);

  D.d3 = { id: "d3", niveau: 1, num: 3, titre: "Échanges, inégalités et débats", duree: 60, total: 40,
    themes: "Commerce international, inégalités et répartition, autres visions de l’économie",
    consignes: CONSIGNES_1,
    parties: [
      { titre: "Questions de cours", consigne: "Une seule réponse juste par question à choix.", questions: [
        { id: "d3-a1", type: "qcm", pts: 2, notion: "avantage-comparatif", ex: "commerce-1", dossier: "commerce",
          enonce: P("Le pays A produit tous les biens avec moins d’heures de travail que le pays B. Selon David Ricardo, ont-ils intérêt à commercer ?"),
          options: ["Non, car le pays B n’a rien à offrir que A ne produise mieux.",
            "Oui, si chacun se spécialise là où son désavantage est le moindre.",
            "Oui, mais seulement si le pays B protège ses industries naissantes.",
            "Non, car le pays A perdrait des emplois dans toutes ses industries."],
          c: 1,
          pourquoi: ["C’est l’erreur que Ricardo corrige. Ce qui compte n’est pas l’avantage absolu, mais le coût d’opportunité de chaque production.",
            null,
            "La protection des industries naissantes est l’argument de Friedrich List. Le résultat de Ricardo ne dépend pas d’une telle protection.",
            "En se spécialisant, A déplace ses travailleurs vers les productions où il est le plus efficace. Le modèle de Ricardo prévoit un gain total, même si certains secteurs reculent."],
          explication: P("C’est la loi de l’<b>avantage comparatif</b>. Chaque pays a intérêt à se spécialiser dans la production où son coût d’opportunité est le plus faible. Même le pays moins efficace en tout trouve une production où son retard est moindre, et l’échange profite aux deux.") },
        { id: "d3-a2", type: "qcm", pts: 2, notion: "courbe-kuznets", ex: "inegalites-1", methode: "proportions", dossier: "inegalites",
          enonce: P("Le coefficient de Gini mesure l’inégalité des revenus, de 0 à 1. Dans quel cas vaut-il 0 ?"),
          options: ["Quand une seule personne touche tous les revenus",
            "Quand tout le monde touche le même revenu",
            "Quand la moitié de la population est pauvre",
            "Quand le revenu moyen dépasse le revenu médian"],
          c: 1,
          pourquoi: ["C’est le cas extrême inverse, celui de l’inégalité maximale, où le Gini vaut 1.",
            null,
            "Le Gini ne compte pas les pauvres. Il mesure l’écart entre la répartition réelle des revenus et une répartition parfaitement égale.",
            "Une moyenne au-dessus de la médiane s’observe dans presque tous les pays. C’est plutôt le signe d’une répartition inégale, avec un Gini nettement supérieur à 0."],
          explication: P("Le Gini vaut <b>0</b> quand tous les revenus sont <b>égaux</b> et <b>1</b> quand une seule personne touche tout. Les pays riches se situent le plus souvent entre 0,25 et 0,40 pour les revenus après impôts et transferts.") },
        { id: "d3-a3", type: "vf", pts: 4, notion: ["avantage-comparatif", "plus-value", "travail-non-remunere"], ex: ["commerce-1", "inegalites-1", "visions-1"],
          affirmations: [
            ["Un droit de douane sur l’acier importé aide les producteurs nationaux, mais renchérit l’acier pour ceux qui l’utilisent.", true, "Le droit de douane protège un secteur, mais ses clients, comme les constructeurs automobiles, paient leur acier plus cher."],
            ["Dans une population, le revenu médian est toujours égal au revenu moyen, quelle que soit la répartition.", false, "Quelques très hauts revenus tirent la <b>moyenne</b> vers le haut. La <b>médiane</b>, qui partage la population en deux moitiés, est en général plus basse."],
            ["Pour Karl Marx, le profit vient d’une plus-value tirée du travail des salariés.", true, "Selon Marx, le salarié produit plus de valeur qu’il n’en reçoit en salaire. La différence, la plus-value, revient au capitaliste."],
            ["L’économie féministe juge que le travail domestique non payé n’a aucune valeur économique.", false, "C’est l’inverse. Marilyn Waring et d’autres reprochent aux comptes nationaux d’<b>ignorer</b> ce travail, qui a une grande valeur."]
          ] }
      ] },
      { titre: "Calculs", consigne: "Calculatrice autorisée. Arrondissez comme indiqué dans chaque question.", questions: [
        { id: "d3-b1", type: "calcul", notion: ["avantage-comparatif", "cout-opportunite"], ex: "commerce-1",
          enonce: P("Deux pays produisent des montres et du fromage. Le tableau donne le nombre d’heures de travail nécessaires pour une unité de chaque bien.") +
            `<table><thead><tr><th scope="col"></th><th scope="col">Une montre</th><th scope="col">Un fromage</th></tr></thead><tbody><tr><th scope="row">Pays A</th><td>${ric.aM} heures</td><td>${ric.aF} heures</td></tr><tr><th scope="row">Pays B</th><td>${ric.bM} heures</td><td>${ric.bF} heures</td></tr></tbody></table>`,
          champs: [
            { label: "Coût d’opportunité d’une montre dans le pays A", rep: ric.coA, unite: "fromages", pts: 1 },
            { label: "Coût d’opportunité d’une montre dans le pays B", rep: ric.coB, unite: "fromages", pts: 1 },
            { label: "Le pays qui a l’avantage comparatif pour les montres", choix: ["le pays A", "le pays B"], rep: 0, pts: 1 },
            { label: "Le pays qui a l’avantage comparatif pour le fromage", choix: ["le pays A", "le pays B"], rep: 1, pts: 1 }
          ],
          correction: P(`Dans le pays A, une montre demande ${ric.aM} heures, le temps de produire ${ric.aM} / ${ric.aF} = <b>${fmt(ric.coA)}</b> fromages. Dans le pays B, elle coûte ${ric.bM} / ${ric.bF} = <b>${fmt(ric.coB)}</b> fromages.`,
            "Le pays A renonce à moins de fromage pour faire une montre. Il a l’<b>avantage comparatif pour les montres</b>. Le pays B, plus lent en tout, a pourtant l’<b>avantage comparatif pour le fromage</b>, car un fromage ne lui coûte qu’un quart de montre, contre une demi-montre dans le pays A.",
            "Si chacun se spécialise et que les deux échangent, par exemple, une montre contre trois fromages, les deux y gagnent.") },
        { id: "d3-b2", type: "calcul", ex: "inegalites-1", methode: "proportions", dossier: "inegalites",
          enonce: P(`Cinq ménages d’un immeuble gagnent chaque mois ${rev.map((x) => fmt(x)).join(", ")} francs.`, "Calculez le revenu moyen, le revenu médian, la part du ménage le plus aisé dans le total (à 0,1 % près) et le rapport entre le revenu le plus élevé et le plus faible."),
          champs: [
            { label: "Revenu moyen", rep: revMoy, unite: "francs", pts: 1 },
            { label: "Revenu médian", rep: revMed, unite: "francs", pts: 1 },
            { label: "Part du ménage le plus aisé", rep: revPart, unite: "%", tol: 0.05, pts: 1 },
            { label: "Revenu le plus élevé / revenu le plus faible", rep: revRap, pts: 1 }
          ],
          correction: P(`Total = ${fmt(rev.reduce((a, b) => a + b, 0))} francs. Moyenne = ${fmt(rev.reduce((a, b) => a + b, 0))} / 5 = <b>${fmt(revMoy)}</b> francs.`,
            `Classés dans l’ordre, les revenus ont pour valeur du milieu, la troisième, <b>${fmt(revMed)}</b> francs. C’est la médiane.`,
            `Part du ménage le plus aisé = ${fmt(rev[4])} / ${fmt(rev.reduce((a, b) => a + b, 0))} × 100 = <b>${fmt(revPart)} %</b>. Rapport = ${fmt(rev[4])} / ${fmt(rev[0])} = <b>${fmt(revRap)}</b>.`,
            "Un seul revenu très élevé tire la moyenne bien au-dessus de la médiane. Quatre ménages sur cinq gagnent moins que la moyenne.") },
        { id: "d3-b3", type: "calcul", notion: "offre-demande", ex: "commerce-2", methode: "equations", dossier: "commerce",
          enonce: P(`Dans un petit pays, la demande et l’offre nationales de vélos s’écrivent <b>Qd = 100 − 2P</b> et <b>Qo = P − 5</b> (P en centaines de francs, Q en milliers de vélos). Le pays peut importer autant de vélos qu’il veut au prix mondial de ${dd.pm} (soit ${dd.pm * 100} francs).`,
            `Le gouvernement instaure un droit de douane de ${dd.droit} (soit ${dd.droit * 100} francs) par vélo importé, si bien que le prix intérieur passe à ${dd.pm + dd.droit}. Calculez les importations avant et après, et la recette douanière.`),
          champs: [
            { label: "Importations avant le droit de douane", rep: dd.imp0, unite: "milliers de vélos", pts: 1 },
            { label: "Importations après le droit de douane", rep: dd.imp1, unite: "milliers de vélos", pts: 1 },
            { label: "Recette douanière", rep: dd.recette, unite: "millions de francs", pts: 2 }
          ],
          correction: P(`Au prix mondial de ${dd.pm}, Qd = 100 − 2 × ${dd.pm} = ${qd(dd.pm)} et Qo = ${dd.pm} − 5 = ${qo(dd.pm)}. Les importations comblent l’écart, soit <b>${dd.imp0}</b> milliers de vélos.`,
            `Au prix de ${dd.pm + dd.droit}, Qd = ${qd(dd.pm + dd.droit)} et Qo = ${qo(dd.pm + dd.droit)}. Les importations tombent à <b>${dd.imp1}</b> milliers.`,
            `Recette douanière = ${dd.imp1} 000 vélos × ${dd.droit * 100} francs = <b>${dd.recette}</b> millions de francs. Les producteurs nationaux vendent davantage, mais les acheteurs paient plus cher et achètent moins.`) }
      ] },
      { titre: "Document sur le rattrapage des pays émergents", consigne: "Lisez le document, puis répondez aux questions.",
        support: P("<b>PIB par habitant</b>, en dollars internationaux de 2021, en parité de pouvoir d’achat (ce qui corrige les différences de prix entre pays)") +
          `<table><thead><tr><th scope="col"></th><th scope="col">2007</th><th scope="col">2025</th></tr></thead><tbody>${[["CN", "Chine"], ["IN", "Inde"], ["US", "États-Unis"], ["CH", "Suisse"]].map(([k, n]) => `<tr><th scope="row">${n}</th><td>${fmt(PH[k][0])}</td><td>${fmt(PH[k][1])}</td></tr>`).join("")}</tbody></table>` +
          `<p class="ex-source">Source : Banque mondiale, World Development Indicators (NY.GDP.PCAP.PP.KD), extraction du 7 décembre 2026 ; chiffres de 2025 provisoires. Voir <a href="#chiffres">Les chiffres</a>.</p>`,
        questions: [
        { id: "d3-c1", type: "calcul", notion: "pib", methode: "multiplicateur",
          enonce: P("Par combien le PIB par habitant de la Chine a-t-il été multiplié entre 2007 et 2025 (à 0,01 près) ? De combien de pour cent celui des États-Unis a-t-il augmenté (à 0,1 % près) ?"),
          champs: [
            { label: "Coefficient multiplicateur, Chine", rep: kCN, tol: 0.01, pts: 1 },
            { label: "Variation, États-Unis", rep: vUS, unite: "%", tol: 0.15, pts: 1 }
          ],
          correction: P(`Chine : ${fmt(PH.CN[1])} / ${fmt(PH.CN[0])} = <b>${fmt(kCN)}</b>. Le niveau de vie moyen a plus que triplé.`,
            `États-Unis : (${fmt(PH.US[1])} / ${fmt(PH.US[0])} − 1) × 100 = <b>+${fmt(vUS)} %</b>.`) },
        { id: "d3-c2", type: "calcul", notion: "pib", methode: "proportions",
          enonce: P("Combien de fois le PIB par habitant des États-Unis dépassait-il celui de la Chine en 2007, puis en 2025 (à 0,1 près) ?"),
          champs: [
            { label: "Rapport États-Unis / Chine en 2007", rep: gap07, tol: 0.05, pts: 1 },
            { label: "Rapport États-Unis / Chine en 2025", rep: gap25, tol: 0.05, pts: 1 }
          ],
          correction: P(`2007 : ${fmt(PH.US[0])} / ${fmt(PH.CN[0])} = <b>${fmt(gap07)}</b>. 2025 : ${fmt(PH.US[1])} / ${fmt(PH.CN[1])} = <b>${fmt(gap25)}</b>.`,
            "Un Américain produisait en moyenne près de huit fois plus qu’un Chinois en 2007, et trois fois plus en 2025.") },
        { id: "d3-c3", type: "qcm", pts: 2, notion: ["pib", "modele-solow"], ex: "croissance-2", dossier: "croissance",
          enonce: P("Quelle conclusion le document permet-il de tirer ?"),
          options: ["L’écart relatif s’est réduit, mais l’écart en dollars a peu changé.",
            "Le niveau de vie moyen d’un Chinois a désormais rattrapé celui d’un Américain.",
            "Les inégalités à l’intérieur de la Chine ont forcément baissé depuis 2007.",
            "La croissance américaine a été plus rapide que la croissance chinoise."],
          c: 0,
          pourquoi: [null,
            "Le rapport vaut encore environ 3 en 2025. Le rattrapage est rapide, mais loin d’être achevé.",
            "Le document ne donne qu’une moyenne par habitant. Il ne dit rien de la répartition des revenus à l’intérieur du pays.",
            "C’est l’inverse. Le PIB par habitant a été multiplié par plus de 3 en Chine, contre une hausse d’environ 25 % aux États-Unis."],
          explication: P(`Le rapport est passé d’environ 7,7 à 3,1. En dollars, l’écart a pourtant à peine bougé, de ${fmt(PH.US[0] - PH.CN[0])} à ${fmt(PH.US[1] - PH.CN[1])} dollars. Un pays pauvre qui croît vite rattrape d’abord en <b>pourcentage</b> avant de rattraper en <b>dollars</b>.`) },
        { id: "d3-c4", type: "court", pts: 4, notion: ["pib", "capabilites", "travail-non-remunere"], ex: "croissance-1", lignes: 8,
          enonce: P("Le PIB par habitant mesure-t-il bien le niveau de vie ? En 5 à 7 lignes, donnez <b>deux limites</b> de cet indicateur et citez un indicateur qui le complète."),
          criteres: [
            ["Une première limite expliquée, par exemple que c’est une moyenne qui cache la répartition des revenus.", 1.5],
            ["Une deuxième limite expliquée, par exemple qu’il ignore le travail non payé, les loisirs, la santé ou les dégâts sur l’environnement.", 1.5],
            ["Cite un indicateur complémentaire et dit ce qu’il ajoute (indice de développement humain, revenu médian, espérance de vie, émissions par habitant).", 1]
          ],
          corrige: P("Le PIB par habitant est une moyenne. Un pays peut avoir un PIB par habitant élevé alors qu’une grande partie de sa population reste pauvre, si les revenus sont très concentrés. Il ignore aussi tout ce qui n’est pas vendu, comme le travail domestique ou le bénévolat, et il ne tient pas compte des dégâts causés à l’environnement ni du temps libre.",
            "L’indice de développement humain du PNUD complète cette mesure. Il combine le revenu avec l’espérance de vie et la durée de scolarisation, dans l’esprit des « capabilités » d’Amartya Sen.") }
      ] },
      { titre: "Argumentation", consigne: "Rédigez un texte suivi, avec une introduction, des arguments et une conclusion.", questions: [
        { id: "d3-d1", type: "redaction", pts: 10, normatif: true, notion: ["avantage-comparatif"], ex: "commerce-1", methode: "argumenter", dossier: "commerce", lignes: 22,
          enonce: P("<b>Le libre-échange profite-t-il à tout le monde ?</b>", "Répondez en 15 à 20 lignes. Utilisez au moins deux notions du cours (par exemple avantage comparatif, spécialisation, protectionnisme), présentez les arguments des deux camps, puis donnez votre conclusion."),
          criteres: [
            ["Explique le gain global de l’échange avec l’avantage comparatif et la spécialisation.", 2],
            ["Cite d’autres avantages (prix plus bas, choix plus large, concurrence, croissance des pays qui exportent).", 2],
            ["Montre qu’il y a des perdants à l’intérieur des pays (emplois industriels, régions touchées), avec un exemple ou une étude.", 2],
            ["Présente au moins une autre critique ou une réponse possible (industrie naissante, dépendance, normes sociales ou environnementales, aides à la reconversion).", 2],
            ["Conclut de façon nuancée, en distinguant le gain total et sa répartition.", 2]
          ],
          corrige: P("Depuis Ricardo, la plupart des économistes défendent le libre-échange. Mais un gain pour un pays dans son ensemble est-il un gain pour chacun de ses habitants ?",
            "En se spécialisant selon leur avantage comparatif, les pays produisent davantage avec les mêmes ressources. Les consommateurs profitent de prix plus bas et d’un plus grand choix, et la concurrence pousse les entreprises à innover. Des pays comme la Chine ou la Corée du Sud ont aussi fortement réduit leur pauvreté en exportant.",
            "Pourtant, l’ouverture fait des perdants. Aux États-Unis, l’économiste David Autor et ses coauteurs ont montré en 2013 que les régions les plus exposées à la concurrence des importations chinoises ont perdu de nombreux emplois industriels, sans reconversion rapide. D’autres rappellent, avec Friedrich List, qu’une industrie naissante peut avoir besoin d’être protégée, ou que dépendre d’un seul fournisseur devient risqué en cas de crise.",
            "Le libre-échange augmente en général la richesse totale, mais il ne profite pas automatiquement à tous. Tout dépend de ce que l’on fait pour les perdants, par la formation, les aides régionales ou la protection sociale. Le degré d’ouverture souhaitable reste un choix politique."),
          sources: "Ricardo, <i>Des principes de l’économie politique et de l’impôt</i>, 1817 ; Autor, Dorn et Hanson, <i>American Economic Review</i>, 2013 ; List, <i>Système national d’économie politique</i>, 1841." }
      ] }
    ] };
})();
