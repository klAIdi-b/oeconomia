/* Œconomia — portraits longs, lot 6 (b) : Robert Lucas, Daniel Kahneman */
(function () {
  const { T, S, M, fig, arrow, lifeline } = OEC.pfx;
  const LABELS = { cas: "Épisodes marquants", objections: "Critiques et adversaires", ecoles: "Héritiers et postérité" };
  const node = (x, y, w, h, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + h / 2 - 3}" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">${t}</text><text x="${x + w / 2}" y="${y + h / 2 + 15}" text-anchor="middle" ${S}>${sub}</text>`;
  const cards = (items, w, h, y0) => items.map(([n, d, c], i) => {
    const x = 20 + i * (w + 10);
    let s = `<rect x="${x}" y="${y0}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y0 + 28}" text-anchor="middle" style="fill:${c}; font:700 13px Geist, sans-serif">${n}</text>`;
    const words = d.split(" "); let line = "", ly = y0 + 56; const max = Math.floor(w / 6.6);
    words.forEach((wd) => { if ((line + wd).length > max) { s += `<text x="${x + w / 2}" y="${ly}" text-anchor="middle" ${S}>${line.trim()}</text>`; ly += 17; line = ""; } line += wd + " "; });
    return s + `<text x="${x + w / 2}" y="${ly}" text-anchor="middle" ${S}>${line.trim()}</text>`;
  }).join("");

  /* =====================================================================
     ROBERT LUCAS
     ===================================================================== */
  const vieLucas = lifeline(1937, 2023, [
    [1937, "naissance à Yakima", true], [1964, "doctorat à Chicago", false], [1972, "anticipations et monnaie", true], [1975, "professeur à Chicago", false],
    [1976, "la « critique de Lucas »", true], [1988, "la croissance", false], [1995, "prix Nobel", true], [2023, "mort à Chicago", false]
  ], "Robert Lucas, 1937-2023", "D’abord étudiant en histoire, Lucas devient le chef de file de la « nouvelle macroéconomie classique ». Il enseigne à Carnegie Mellon, puis à Chicago pendant près d’un demi-siècle.");

  const iles = fig(290, (() => {
    let s = `<text x="20" y="24" ${T}>Le modèle des « îles » de Lucas (1972) : pourquoi la monnaie surprend (schéma)</text>`;
    s += node(230, 44, 180, 56, "Le prix du blé monte", "sur l’île du producteur", "var(--gold)");
    s += node(20, 140, 280, 84, "Le producteur se demande :", "hausse de la demande pour mon blé,", "var(--note)") + `<text x="160" y="214" text-anchor="middle" ${S}>ou hausse générale des prix ?</text>`;
    s += node(340, 140, 280, 84, "Il ne voit que son île :", "il attribue une partie de la hausse", "var(--plum)") + `<text x="480" y="214" text-anchor="middle" ${S}>à la demande, et produit plus</text>`;
    s += arrow(290, 102, 180, 138) + arrow(350, 102, 460, 138);
    s += `<text x="20" y="246" ${S}>Une création monétaire imprévue augmente donc la production. Mais si elle est systématique et anticipée,</text>`;
    s += `<text x="20" y="264" ${S}>les producteurs ne se trompent plus : seuls les prix montent. La politique monétaire perd son effet réel.</text>`;
    return s;
  })(), "Dans « Expectations and the Neutrality of Money » (1972), Lucas montre comment des agents aux anticipations rationnelles, mais mal informés de l’état général de l’économie, peuvent réagir à une surprise monétaire. Le modèle explique la courbe de Phillips de court terme sans supposer d’erreurs systématiques.", "Schéma du producteur qui interprète une hausse de prix");

  const paradoxe = fig(260, (() => {
    let s = `<text x="20" y="24" ${T}>Le « paradoxe de Lucas » (1990) : pourquoi le capital ne va-t-il pas vers les pays pauvres ?</text>`;
    s += node(20, 60, 230, 70, "Pays riche", "beaucoup de capital : rendement faible", "var(--note)");
    s += node(390, 60, 230, 70, "Pays pauvre", "peu de capital : rendement élevé ?", "var(--gold)");
    s += `<line x1="252" y1="82" x2="388" y2="82" style="stroke:var(--line); stroke-width:2; stroke-dasharray:5 4"/><text x="320" y="74" text-anchor="middle" ${S}>ce que prévoit la théorie</text>`;
    s += arrow(388, 112, 252, 112, "var(--serial)") + `<text x="320" y="132" text-anchor="middle" style="fill:var(--serial); font:600 11.5px Geist, sans-serif">ce que l’on observe souvent</text>`;
    s += `<text x="20" y="180" ${S}>Explications : capital humain plus élevé dans les pays riches, institutions et risque d’expropriation</text>`;
    s += `<text x="20" y="198" ${S}>dans les pays pauvres, imperfections des marchés financiers internationaux.</text>`;
    s += `<text x="20" y="222" ${S}>Lucas en tire l’importance du capital humain et des externalités de connaissance pour la croissance.</text>`;
    return s;
  })(), "Si le capital était rare dans les pays pauvres, son rendement devrait y être beaucoup plus élevé, et l’épargne mondiale devrait s’y diriger. Or c’est souvent l’inverse. Ce paradoxe a stimulé la recherche sur le capital humain et les institutions (voir institutions inclusives).", "Flux de capitaux théoriques et observés entre pays riche et pauvre");

  OEC.portraits["lucas"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Robert Lucas (1937-2023), professeur à l’université de Chicago et prix Nobel 1995, est le chef de file de la « nouvelle macroéconomie classique ». Il a introduit les anticipations rationnelles en macroéconomie et transformé la manière de construire les modèles économiques.",
      "Sa « critique » de 1976 soutient que les relations statistiques observées dans le passé ne permettent pas de prévoir les effets d’une nouvelle politique, car les agents adaptent leurs comportements. Les modèles doivent reposer sur les choix des individus.",
      "Il a aussi relancé l’étude de la croissance de long terme, en insistant sur le capital humain. Son influence a été considérable, mais la crise de 2008 a ravivé les critiques contre la macroéconomie qu’il a contribué à fonder."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Robert Emerson Lucas Jr. naît le 15 septembre 1937 à Yakima, dans l’État de Washington. Ses parents, démocrates du New Deal, ouvrent un restaurant qui fait faillite pendant la crise de 1937. La famille s’installe à Seattle. Le jeune Lucas étudie l’histoire à l’université de Chicago, puis commence des études doctorales d’histoire à Berkeley, où il découvre l’économie. Le virage est pris. De retour à Chicago, il y obtient en 1964 un doctorat d’économie, sous l’influence de Milton <a href="#eco-friedman">Friedman</a> et de la lecture des Fondements de Paul <a href="#eco-samuelson">Samuelson</a>.</p>
<p>De 1963 à 1974, il enseigne à au Carnegie Institute of Technology de Pittsburgh, devenu Carnegie Mellon en 1967, où il travaille avec Edward Prescott et Leonard Rapping. C’est là qu’il écrit ses articles les plus importants sur les anticipations rationnelles, la neutralité de la monnaie et l’évaluation des politiques. En 1975, il rejoint l’université de Chicago, où il enseigne jusqu’à sa retraite.</p>
${vieLucas}
<p>Il reçoit en 1995 le prix Nobel pour avoir « développé et appliqué l’hypothèse des anticipations rationnelles, et ainsi transformé l’analyse macroéconomique et approfondi notre compréhension de la politique économique ». Président de l’American Economic Association en 2002, il affirme dans son discours présidentiel, prononcé en janvier 2003, que le problème central de la prévention des dépressions est résolu, en pratique, depuis des décennies. Il meurt à Chicago le 15 mai 2023.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Lucas commence sa carrière dans les années 1960, quand la synthèse keynésienne est à son apogée. Les gouvernements s’appuient alors sur de grands modèles macroéconométriques, forts de centaines d’équations, pour prévoir la conjoncture et choisir leurs politiques. La courbe de Phillips semble offrir un arbitrage stable entre inflation et chômage.</p>
<p>Dans les années 1970, l’édifice vacille. L’inflation et le chômage montent ensemble, et les modèles se trompent dans leurs prévisions (<a href="#c-stagflation">voir stagflation</a>). Friedman et Phelps ont souligné le rôle des anticipations, mais ils les supposent adaptatives, c’est-à-dire tirées des observations passées, ce qui laisse les gens se tromper longtemps.</p>
<p>Lucas, lui, veut asseoir la macroéconomie sur les mêmes principes que la microéconomie, à savoir des individus qui optimisent, des marchés qui s’équilibrent et des anticipations cohérentes avec le fonctionnement réel de l’économie. Pour cela, il reprend l’idée formulée par John Muth en 1961 (<a href="#c-anticipations-rationnelles">voir anticipations rationnelles</a>).</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. Les anticipations rationnelles en macroéconomie</h4>
<p><b>La question.</b> Peut-on tromper durablement les gens avec une politique prévisible ?</p>
<p><b>Son raisonnement.</b> Lucas transpose à la macroéconomie l’hypothèse proposée par John Muth en 1961. Les individus utilisent toute l’information disponible et, s’ils se trompent, ne se trompent pas systématiquement. Ils ne peuvent donc pas être durablement abusés par une politique prévisible.</p>
<p><b>Un exemple.</b> Si une banque centrale relance l’économie avant chaque élection, les syndicats et les entreprises finissent par le prévoir. Ils relèvent alors salaires et prix par avance, si bien que la relance ne produit plus que de l’inflation.</p>
<p><a href="#c-anticipations-rationnelles">Pour aller plus loin, la notice « Anticipations rationnelles » →</a></p>
<h4>2. La surprise monétaire</h4>
<p><b>La question.</b> Pourquoi une hausse surprise de la monnaie fait-elle produire davantage, pour un temps ?</p>
<p><b>Son raisonnement.</b> Dans son article de 1972, reprenant une image d’Edmund Phelps, Lucas imagine des producteurs dispersés sur des « îles », qui ne voient que le prix de leur propre produit. Quand ce prix monte, ils ignorent si leur produit est plus demandé ou si tous les prix grimpent, et attribuent donc une partie de la hausse à la demande. Une création monétaire imprévue les pousse ainsi à produire davantage, alors qu’une création monétaire anticipée n’a pas d’effet réel.</p>
<p><b>Un exemple.</b> Un vigneron voit le prix de son vin monter. S’il croit que son vin est plus apprécié, il en produit davantage. Mais s’il découvre ensuite que tous les prix ont monté d’autant, il comprend son erreur et revient à sa production habituelle.</p>
<p><a href="#c-theorie-quantitative">Pour aller plus loin, la notice « Théorie quantitative de la monnaie » →</a></p>
${iles}
<h4>3. La critique de Lucas</h4>
<p><b>La question.</b> Peut-on prévoir l’effet d’une nouvelle politique à partir des données du passé ?</p>
<p><b>Son raisonnement.</b> En 1976, Lucas s’attaque aux grands modèles de l’époque. Ceux-ci estiment des relations observées dans le passé, puis s’en servent pour prévoir l’effet de nouvelles politiques. Or, objecte-t-il, ces relations dépendent elles-mêmes des politiques suivies. Si la politique change, les comportements changent aussi, et les prévisions deviennent fausses. Il faut donc, selon lui, des modèles fondés sur ce qui ne change pas avec la politique, à savoir les goûts des ménages et les techniques de production.</p>
<p><b>Un exemple.</b> Dans les années 1960, on croyait pouvoir « acheter » moins de chômage avec un peu plus d’inflation, en s’appuyant sur la courbe de Phillips observée. Selon Friedman, Phelps et Lucas, la relation s’est déplacée dès que les gouvernements ont tenté de l’exploiter. Les chocs pétroliers ont aussi joué, et les années 1970 ont connu à la fois plus d’inflation et plus de chômage.</p>
<p><a href="#c-courbe-phillips">Pour aller plus loin, la notice « Courbe de Phillips » →</a></p>
<h4>4. Les fondements microéconomiques</h4>
<p><b>La question.</b> La macroéconomie doit-elle partir des choix individuels ?</p>
<p><b>Son raisonnement.</b> Lucas en tire tout un programme de recherche. La macroéconomie doit partir des choix de ménages et d’entreprises qui font au mieux avec ce qu’ils savent. Finn Kydland et Edward Prescott l’appliquent aux cycles, puis les modèles qu’utilisent les banques centrales le généralisent.</p>
<p><b>Un exemple.</b> Pour juger l’effet d’une hausse de taux, un tel modèle ne prolonge pas les courbes du passé. Il calcule comment des ménages qui anticipent la hausse vont modifier leur épargne et leurs achats. La Banque centrale européenne, la Réserve fédérale américaine et la Banque nationale suisse utilisent aujourd’hui des modèles de ce type, à côté d’autres outils.</p>
<p><a href="#c-cycles">Pour aller plus loin, la notice « Cycles économiques » →</a></p>
<h4>5. Les règles plutôt que la discrétion</h4>
<p><b>La question.</b> L’État doit-il intervenir à chaque ralentissement ?</p>
<p><b>Son raisonnement.</b> Si la politique n’a d’effet réel que lorsqu’elle surprend, une politique de stabilisation active devient inefficace, voire nuisible. D’où la préférence de Lucas pour des règles stables et prévisibles plutôt que pour des interventions au cas par cas. Cette idée a contribué à l’indépendance des banques centrales et aux objectifs d’inflation.</p>
<p><b>Un exemple.</b> En 1997, le gouvernement britannique rend la Banque d’Angleterre indépendante pour fixer les taux d’intérêt, avec un objectif d’inflation annoncé. Beaucoup de pays ont fait de même, pour rendre la politique monétaire crédible.</p>
<p><a href="#c-politique-monetaire">Pour aller plus loin, la notice « Politique monétaire » →</a></p>
<h4>6. Le coût des cycles</h4>
<p><b>La question.</b> Les récessions coûtent-elles cher ?</p>
<p><b>Son raisonnement.</b> En 1987, Lucas calcule que les fluctuations de la consommation américaine d’après-guerre coûtent l’équivalent d’une fraction minime de la consommation. Il en conclut que les gains à attendre d’une meilleure politique de stabilisation sont faibles comparés à ceux d’une croissance plus rapide.</p>
<p><b>Un exemple.</b> Selon son calcul, supprimer toutes les fluctuations vaudrait à peine un vingtième de pour cent de la consommation. La crise de 2008 a relancé le débat. Les critiques de ce calcul font valoir que des récessions profondes peuvent laisser des traces durables, avec du chômage de longue durée et des investissements perdus.</p>
<p><a href="#c-hysterese">Pour aller plus loin, la notice « Hystérèse du chômage » →</a></p>
<h4>7. La croissance et le capital humain</h4>
<p><b>La question.</b> Pourquoi certains pays croissent-ils plus vite que d’autres ?</p>
<p><b>Son raisonnement.</b> Dans « Sur la mécanique du développement économique » (1988), Lucas met l’accent sur le capital humain, l’éducation et les compétences, et sur ses effets externes, car chacun est plus productif entouré de personnes qualifiées. En 1990, il formule le « paradoxe de Lucas », selon lequel le capital ne va pas des pays riches vers les pays pauvres autant que la théorie le prévoit.</p>
<p><b>Un exemple.</b> Un ingénieur formé en Inde gagne souvent bien plus aux États-Unis, à compétences égales, parce qu’il y travaille entouré d’autres personnes qualifiées. Selon la théorie simple, le capital devrait rapporter des dizaines de fois plus en Inde qu’aux États-Unis, et pourtant il n’y afflue pas.</p>
<p><a href="#c-modele-solow">Pour aller plus loin, la notice « Croissance et modèle de Solow » →</a></p>
${paradoxe}` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>« Expectations and the Neutrality of Money » (1972).</b> L’un des articles fondateurs de la nouvelle macroéconomie classique, avec le modèle des îles.</p>
<p><b>« Econometric Policy Evaluation: A Critique » (1976).</b> La « critique de Lucas », l’un des articles les plus cités de la macroéconomie.</p>
<p><b>« Understanding Business Cycles » (1977).</b> Une définition des cycles comme des mouvements conjoints de nombreuses variables, à expliquer par un modèle d’équilibre.</p>
<p><b>Models of Business Cycles (1987).</b> Un petit livre de conférences qui présente son programme et son calcul du coût des cycles.</p>
<p><b>« On the Mechanics of Economic Development » (1988).</b> L’article qui relance l’étude de la croissance avec le capital humain.</p>
<p><b>« Macroeconomic Priorities » (2003).</b> Son discours présidentiel à l’American Economic Association.</p>` }
    ],
    cas: [
      { titre: "La clause du divorce", html: `
<p>En 1989, au moment de leur divorce, l’épouse de Lucas, Rita Cohen, fait inscrire dans l’accord une clause lui attribuant la moitié de tout prix Nobel qu’il recevrait avant le 31 octobre 1995. Le prix tombe en octobre 1995, quelques semaines avant l’échéance, et Lucas partage la somme comme convenu. L’anecdote a fait le tour du monde, accompagnée d’un commentaire souvent repris, selon lequel l’ex-épouse avait fait preuve d’anticipations parfaitement rationnelles.</p>` },
      { titre: "« Le problème est résolu »", html: `
<p>En janvier 2003, dans son discours présidentiel à l’American Economic Association, Lucas déclare que la macroéconomie a réussi dans sa mission initiale. Le problème central de la prévention des dépressions a été résolu, dit-il, pour toutes les questions pratiques, et ce depuis des décennies. Cinq ans plus tard, la crise financière de 2008 provoque la plus grave récession depuis les années 1930. La phrase est souvent citée pour illustrer l’excès de confiance de la macroéconomie d’avant la crise.</p>` },
      { titre: "« Il est difficile de penser à autre chose »", html: `
<p>Dans son article de 1988 sur le développement, Lucas part d’un constat. Les écarts de revenu par habitant entre pays sont énormes, et de petites différences de taux de croissance, cumulées sur des décennies, finissent par creuser des différences considérables de niveau de vie. Il y ajoute une phrase devenue célèbre. Les conséquences pour le bien-être humain de ces questions sont, écrit-il, si grandes qu’une fois qu’on commence à y penser, il est difficile de penser à autre chose.</p>` },
      { titre: "Le débat avec les keynésiens", html: `
<p>En 1979, avec Thomas Sargent, Lucas publie un article provocateur, « Après la macroéconomie keynésienne », qui déclare l’échec des modèles keynésiens face à la stagflation comme un « échec économétrique de grande ampleur ». Les keynésiens, comme Robert Solow, jugent ce programme irréaliste, notamment l’idée que le chômage des années 1930 aurait pu être volontaire. La querelle va structurer la macroéconomie pendant vingt ans, jusqu’à la synthèse néokeynésienne.</p>` }
    ],
    objections: `
<h4>1. Le chômage involontaire</h4>
<p>Les keynésiens reprochent aux modèles d’équilibre de Lucas de traiter le chômage comme un choix, alors que la Grande Dépression ou la crise de 2008 ont vu des millions de personnes chercher en vain un emploi. Robert Solow a raillé l’idée d’un chômage de masse volontaire.</p>
<h4>2. L’agent représentatif</h4>
<p>Les modèles fondés sur un individu représentatif ignorent les inégalités, les contraintes de crédit et les différences entre agents, qui jouent un rôle important dans les crises. Les modèles récents, à agents hétérogènes, cherchent à corriger ce défaut.</p>
<h4>3. La crise de 2008</h4>
<p>Paul <a href="#eco-krugman">Krugman</a> et d’autres reprochent à la macroéconomie issue de Lucas d’avoir négligé la finance et l’instabilité, et de n’avoir pas vu venir la crise. Les défenseurs de cette approche répondent qu’aucun modèle ne peut prévoir la date d’une crise, et que les modèles ont depuis intégré le secteur financier.</p>
<h4>4. Les anticipations réelles</h4>
<p>Les enquêtes et l’économie comportementale montrent que les anticipations des ménages et des entreprises s’écartent souvent de la rationalité supposée (<a href="#eco-kahneman">voir Kahneman</a>). Le principe de la critique de Lucas reste largement admis, mais l’hypothèse des anticipations rationnelles est discutée comme description des comportements.</p>`,
    ecoles: `
<p><b>John Muth</b> lui fournit l’hypothèse des anticipations rationnelles, <b><a href="#eco-friedman">Friedman</a></b> son monétarisme.</p>
<p><b>Thomas Sargent</b> et <b>Neil Wallace</b> développent avec lui la nouvelle macroéconomie classique.</p>
<p><b>Finn Kydland</b> et <b>Edward Prescott</b> en tirent la théorie des cycles réels.</p>
<p><b>Les néokeynésiens</b> adoptent ses méthodes en y ajoutant des rigidités de prix.</p>
<p><b>Paul Romer</b>, son ancien étudiant, développe la croissance endogène.</p>
<p><b>Les banques centrales</b> utilisent des modèles d’équilibre général issus de son programme.</p>`,
    source: {
      titre: "Robert Lucas, « On the Mechanics of Economic Development », Journal of Monetary Economics, 1988",
      texte: "Les conséquences pour le bien-être humain de questions comme celles-ci sont tout simplement stupéfiantes : une fois qu’on commence à y penser, il est difficile de penser à autre chose.",
      notes: `
<p><b>Les questions en jeu.</b> Juste avant, Lucas se demande si le gouvernement de l’Inde pourrait prendre une mesure qui ferait croître son économie comme celle de l’Indonésie ou de l’Égypte, et ce qui, dans la nature de l’Inde, la fait croître lentement.</p>
<p><b>Un changement de priorité.</b> La phrase marque le passage de Lucas de l’étude des cycles à celle de la croissance de long terme, qu’il juge bien plus importante pour le bien-être humain.</p>
<p><b>Une postérité féconde.</b> L’article contribue à lancer la théorie de la croissance endogène et l’intérêt pour le capital humain, les institutions et la géographie du développement.</p>`
    },
    quiz: [
      { q: "Que dit la « critique de Lucas » (1976) ?",
        o: ["Que les modèles doivent reposer sur des données historiques abondantes et fiables", "Que les relations estimées dans le passé changent quand la politique change", "Que la politique budgétaire n’a pas d’effet sur l’emploi à court terme", "Que les impôts sont trop élevés pour encourager l’investissement"], c: 1,
        e: "Les agents adaptent leurs comportements à la politique ; les modèles doivent reposer sur des paramètres qui n’en dépendent pas." },
      { q: "Dans le modèle des îles, pourquoi une surprise monétaire augmente-t-elle la production ?",
        o: ["Parce que les producteurs savent que tous les prix montent en même temps partout", "Parce que les producteurs prennent la hausse de leur prix pour un signe de demande", "Parce que les salaires baissent pendant que les prix restent stables", "Parce que les importations augmentent et font baisser les coûts"], c: 1,
        e: "Les producteurs confondent en partie hausse générale des prix et hausse de la demande pour leur produit ; une création monétaire anticipée, en revanche, n’a pas d’effet réel." },
      { q: "Pour quelle contribution Lucas reçoit-il le prix Nobel en 1995 ?",
        o: ["La théorie des jeux appliquée aux marchés oligopolistiques", "L’hypothèse des anticipations rationnelles en macroéconomie", "Une théorie du commerce international fondée sur les économies d’échelle", "La finance comportementale et l’étude des biais des investisseurs"], c: 1,
        e: "Elle a transformé l’analyse macroéconomique." },
      { q: "Qu’est-ce que le « paradoxe de Lucas » ?",
        o: ["La monnaie est à la fois neutre à long terme et non neutre à court terme", "Le capital ne se dirige pas vers les pays pauvres, pourtant rentables", "Les riches épargnent une part plus faible de leur revenu que les pauvres", "Les prix baissent quand la demande monte, contre toute attente"], c: 1,
        e: "Les rendements attendus y sont plus élevés ; le capital humain et les institutions l’expliquent en partie." },
      { q: "Que déclare Lucas en 2003 à l’American Economic Association ?",
        o: ["Que la prochaine grande crise financière approche à grands pas", "Que le problème central de la prévention des dépressions est résolu", "Que Keynes avait raison sur le rôle de l’État dans les crises", "Que les crises financières resteront inévitables malgré la régulation"], c: 1,
        e: "Il juge ce problème résolu en pratique ; la crise de 2008 a rendu la phrase célèbre." }
    ],
    ouverte: {
      q: "La Suisse, pays riche, exporte chaque année une grande quantité de capitaux vers le reste du monde. Le paradoxe de Lucas éclaire-t-il ce phénomène ?",
      r: "En partie. Selon la théorie simple, le capital devrait aller là où il est rare et donc mieux rémunéré, c’est-à-dire vers les pays pauvres. Or l’épargne suisse, abondante notamment grâce au deuxième pilier, du vieillissement et des revenus élevés, se place surtout dans d’autres pays riches, aux États-Unis et en Europe, plutôt que dans les pays en développement. C’est une illustration du paradoxe de Lucas. Les investisseurs suisses recherchent la sécurité juridique, la stabilité des institutions et des marchés financiers profonds, que les pays pauvres offrent moins, et le capital humain y rend aussi le capital physique plus productif. Les caisses de pension suisses, tenues de gérer prudemment l’épargne des assurés, placent elles aussi l’essentiel de leurs avoirs étrangers dans des pays riches. Le phénomène rappelle que les institutions, autant que la rareté du capital, déterminent où va l’épargne mondiale."
    },
    lectures: [
      ["Accessible", "Robert Lucas, conférence Nobel « Monetary Neutrality », 1995."],
      ["Intermédiaire", "Michel De Vroey, A History of Macroeconomics from Keynes to Lucas and Beyond, 2016."],
      ["Intermédiaire", "Robert Lucas, Models of Business Cycles, 1987."],
      ["Intermédiaire", "Robert Lucas et Thomas Sargent, « After Keynesian Macroeconomics », 1979."],
      ["Recherche", "Robert Lucas, « Expectations and the Neutrality of Money », Journal of Economic Theory, 1972 ; « Econometric Policy Evaluation: A Critique », 1976."]
    ],
    decouvrir: {
      questions: [
        { q: "Selon Lucas, pourquoi une création de monnaie prévisible ne relance-t-elle pas l’économie ?",
          o: ["Parce que tout le monde s’y attend, et que seuls les prix montent", "Parce que la monnaie créée est détruite aussitôt par les banques commerciales", "Parce que les banques refusent de prêter davantage aux entreprises", "Parce que les salaires sont fixés par la loi à un niveau rigide"], c: 0,
          e: "Seules les surprises ont un effet, et on ne peut pas surprendre les gens tout le temps." },
        { q: "À quoi Lucas s’intéresse-t-il plus tard, qu’il juge bien plus important pour le bien-être que les cycles ?",
          o: ["La croissance et l’éducation", "Les taux de change", "La Bourse", "Les impôts sur les successions"], c: 0,
          e: "Dès 1988, il place le capital humain au cœur de la croissance, dont l’enjeu dépasse de loin celui des cycles." }
      ],
      duree: 6,
      html: `
<h3>L’homme qui a changé la macroéconomie</h3>
<p>Robert Lucas (1937-2023), d’abord étudiant en histoire, devient économiste à Chicago et reçoit le prix Nobel en 1995. Dans les années 1970, il remet en cause la manière dont les gouvernements utilisaient les modèles économiques pour décider de leurs politiques.</p>
${vieLucas}
<h3>On ne trompe pas les gens longtemps</h3>
<p>Pour Lucas, les gens anticipent intelligemment l’avenir, en utilisant toute l’information dont ils disposent. Les économistes parlent d’« anticipations rationnelles ». Si la banque centrale crée de la monnaie de façon prévisible pour relancer l’économie, tout le monde s’y attend et seuls les prix montent. Seules les surprises ont un effet, et on ne peut pas surprendre les gens tout le temps. D’où l’intérêt de règles claires et de banques centrales indépendantes.</p>
${iles}
<h3>La critique et la croissance</h3>
<p>Lucas montre aussi que les modèles fondés sur le passé ne peuvent pas prévoir l’effet de politiques nouvelles, car les gens changent de comportement. Plus tard, il s’intéresse à la croissance et à l’éducation, qu’il juge bien plus importantes pour le bien-être que les cycles.</p>
<h3>À retenir</h3>
<p>Lucas a refondé la macroéconomie sur les anticipations et les choix individuels.</p>`,
      quiz: [0, 2]
    },
    resumes: {
      vie: "De Yakima à Chicago, Carnegie Mellon et le prix Nobel.",
      epoque: "L’apogée des modèles keynésiens et la stagflation.",
      pensee: "Sept étapes, des anticipations rationnelles au capital humain.",
      livres: "Des îles de 1972 à « Macroeconomic Priorities » (2003).",
      cas: "La clause du divorce, « le problème est résolu », la croissance, le débat keynésien.",
      objections: "Le chômage involontaire, l’agent représentatif, 2008, les anticipations réelles.",
      ecoles: "Muth et Friedman, Sargent et Wallace, Kydland et Prescott, les néokeynésiens, Romer.",
      source: "Il est difficile de penser à autre chose.",
      quiz: "Cinq questions corrigées et une question sur les capitaux suisses.",
      lectures: "Cinq lectures classées par niveau."
    }
  };

  /* =====================================================================
     DANIEL KAHNEMAN
     ===================================================================== */
  const vieKahneman = lifeline(1934, 2024, [
    [1934, "naissance à Tel-Aviv", true], [1940, "enfance dans la France occupée", false], [1961, "doctorat à Berkeley", true], [1969, "rencontre Amos Tversky", false],
    [1979, "la théorie des perspectives", true], [1993, "Princeton", false], [2002, "prix Nobel", true], [2011, "Système 1, Système 2", false]
  ], "Daniel Kahneman, 1934-2024", "Psychologue et non économiste, Kahneman a pourtant reçu le prix Nobel d’économie. Son œuvre, menée en grande partie avec Amos Tversky, a contribué de façon décisive à fonder l’économie comportementale.");

  const systemes = fig(260, (() => {
    let s = `<text x="20" y="24" ${T}>Les deux systèmes de la pensée (Système 1, Système 2, 2011)</text>`;
    s += cards([["Système 1", "Rapide, automatique, intuitif, sans effort. Reconnaît un visage, conduit sur une route vide, répond 2 + 2.", "var(--gold)"], ["Système 2", "Lent, délibéré, logique, coûteux en effort. Calcule 17 × 24, remplit une déclaration d’impôts.", "var(--note)"], ["Les biais", "Le Système 1 propose des réponses rapides que le Système 2, paresseux, accepte souvent sans les vérifier.", "var(--serial)"]], 190, 196, 44);
    return s;
  })(), "La distinction, empruntée aux psychologues Keith Stanovich et Richard West, est popularisée par Kahneman dans son livre de 2011. Elle résume des décennies de recherches : nos jugements reposent largement sur des raccourcis intuitifs, efficaces en général mais sources d’erreurs systématiques.", "Trois cartes : Système 1, Système 2 et les biais");

  const cadrage = fig(280, (() => {
    const L = 230, W = 330;
    let s = `<text x="20" y="24" ${T}>L’effet de cadrage : le problème de la « maladie asiatique » (1981)</text>`;
    s += `<text x="20" y="52" ${S}>600 personnes menacées. Programme A : sûr. Programme B : risqué. Mêmes résultats, présentés autrement.</text>`;
    const rows = [["« 200 personnes seront sauvées »", 72, "var(--note)"], ["« 400 personnes mourront »", 22, "var(--serial)"]];
    rows.forEach(([n, v, c], i) => {
      const y = 76 + i * 70, w = v / 100 * W;
      s += `<text x="${L - 12}" y="${y + 18}" text-anchor="end" ${T}>${n}</text>`;
      s += `<rect x="${L}" y="${y}" width="${w}" height="30" rx="4" style="fill:${c}"/>`;
      s += `<text x="${L + w + 8}" y="${y + 20}" style="fill:var(--ink); font:700 13px 'Geist Mono', monospace">${v} %</text>`;
      s += `<text x="${L - 12}" y="${y + 36}" text-anchor="end" ${M}>part choisissant le programme sûr</text>`;
    });
    s += `<text x="20" y="236" ${S}>Présentée en vies sauvées, l’option sûre séduit ; présentée en morts, les gens préfèrent prendre le risque.</text>`;
    s += `<text x="20" y="254" ${S}>Les choix dépendent de la formulation, ce qui contredit l’hypothèse de préférences stables.</text>`;
    return s;
  })(), "Résultats de l’expérience d’Amos Tversky et Daniel Kahneman, publiée dans Science en 1981, auprès d’étudiants. Les deux formulations décrivent exactement la même situation. L’effet de cadrage est l’une des démonstrations les plus frappantes de l’écart entre les choix réels et la rationalité supposée.", "Barres comparant les choix selon la formulation");

  OEC.portraits["kahneman"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Daniel Kahneman (1934-2024), psychologue israélo-américain, a reçu en 2002 le prix Nobel d’économie pour avoir intégré les apports de la psychologie à l’analyse économique, en particulier sur le jugement et la décision en situation d’incertitude.",
      "Avec Amos Tversky, il a montré que nos jugements reposent sur des raccourcis, les heuristiques, qui produisent des erreurs systématiques, et proposé la théorie des perspectives : nous évaluons les gains et les pertes par rapport à un point de référence, et les pertes pèsent plus que les gains.",
      "Ses travaux ont été à l’origine de l’économie comportementale, avec ceux de Richard Thaler, inspiré les « nudges » des politiques publiques et transformé la finance, le droit et la médecine. Son livre Système 1, Système 2 (2011) a été un succès mondial."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Daniel Kahneman naît le 5 mars 1934 à Tel-Aviv, alors en Palestine mandataire, où sa mère rendait visite à sa famille. Il grandit à Paris, où son père travaille pour une entreprise chimique. Pendant l’Occupation, la famille, juive, se cache dans le sud de la France. Son père meurt peu avant la Libération. Kahneman racontera souvent un souvenir d’enfance, celui d’un soldat SS qui, ignorant qu’il était juif, le serra dans ses bras et lui montra la photo de son propre fils. L’enfant en revint plus convaincu que jamais que sa mère avait raison, et que les gens sont infiniment compliqués et intéressants.</p>
<p>En 1948, la famille émigre en Palestine, peu avant la création de l’État d’Israël. Kahneman étudie la psychologie et les mathématiques à l’Université hébraïque de Jérusalem. Pendant son service militaire, il conçoit pour l’armée israélienne un système d’évaluation des recrues, fondé sur des critères simples notés séparément, qui restera en usage pendant des décennies. Après un doctorat obtenu à Berkeley en 1961, il revient enseigner à Jérusalem.</p>
${vieKahneman}
<p>En 1969, il invite un jeune collègue, Amos Tversky, à intervenir dans son séminaire. Commence alors l’une des collaborations les plus fécondes de l’histoire des sciences sociales. De ce tandem naissent leurs articles sur les heuristiques (1974) et la théorie des perspectives (1979). Kahneman part ensuite au Canada, à Berkeley, puis à Princeton en 1993. Tversky meurt en 1996. En 2002, Kahneman reçoit le prix Nobel, partagé avec Vernon Smith, et regrette que son ami n’ait pu le recevoir avec lui. Il publie Système 1, Système 2 en 2011 et Noise en 2021. Il meurt le 27 mars 2024, à 90 ans.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Dans les années 1950 et 1960, la théorie économique repose sur la figure d’un individu rationnel, qui maximise son utilité espérée de manière cohérente, selon les axiomes de von Neumann et Morgenstern. Les psychologues, eux, étudient la perception, l’attention et la mémoire, loin des préoccupations des économistes.</p>
<p>Herbert Simon avait déjà proposé la notion de rationalité limitée, et Maurice Allais montré en 1953 un paradoxe dans les choix risqués. Mais la plupart des économistes tiennent ces anomalies pour marginales, compensées par le marché ou par l’apprentissage.</p>
<p>Kahneman et Tversky abordent les décisions en psychologues. Ils partent d’intuitions sur leurs propres erreurs, conçoivent des questions simples et les posent à des étudiants comme à des experts. Leurs résultats font apparaître des erreurs qui ne sont pas aléatoires, mais systématiques et prévisibles. Publié dans Econometrica, la grande revue d’économie mathématique, leur article de 1979 trouve ainsi un écho considérable chez les économistes.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. Les heuristiques</h4>
<p><b>La question.</b> Comment jugeons-nous quand nous ne savons pas ?</p>
<p><b>Son raisonnement.</b> Face à l’incertitude, nous prenons des raccourcis, que Kahneman et Tversky appellent des heuristiques. L’heuristique de disponibilité nous fait juger un événement plus probable quand des exemples nous viennent facilement à l’esprit. L’heuristique de représentativité nous fait juger d’après la ressemblance à un stéréotype, en négligeant la fréquence réelle des cas. L’ancrage nous fait rester trop près d’un chiffre initial, même arbitraire.</p>
<p><b>Un exemple.</b> Dans une expérience de 1974, Kahneman et Tversky font tourner une roue truquée qui s’arrête sur 10 ou sur 65, puis demandent quelle part des pays de l’ONU est africaine. Ceux qui ont vu 10 répondent typiquement 25 %, ceux qui ont vu 65 répondent 45 %. Un chiffre qu’ils croyaient tiré au hasard a pesé sur leur estimation.</p>
<h4>2. Le problème de Linda</h4>
<p><b>La question.</b> Nos intuitions respectent-elles les règles des probabilités ?</p>
<p><b>Son raisonnement.</b> Linda, 31 ans, célibataire, brillante, a milité contre la discrimination. Est-il plus probable qu’elle soit employée de banque, ou employée de banque et militante féministe ? Logiquement, la seconde réponse ne peut pas être plus probable que la première, puisqu’elle ajoute une condition. La ressemblance avec le portrait l’emporte pourtant sur la logique.</p>
<p><b>Un exemple.</b> Dans les premières expériences, environ 85 % des étudiants interrogés choisissent la seconde réponse, y compris des étudiants qui connaissent la théorie des probabilités.</p>
<h4>3. La théorie des perspectives</h4>
<p><b>La question.</b> Pourquoi refusons-nous des paris pourtant favorables ?</p>
<p><b>Son raisonnement.</b> En 1979, Kahneman et Amos Tversky proposent une alternative à la théorie de l’utilité espérée, selon laquelle chacun pèse froidement chaque gain par sa probabilité. Selon leur théorie, nous évaluons les résultats comme des gains ou des pertes par rapport à un point de référence, nous sommes plus sensibles aux pertes qu’aux gains de même montant, et nous surestimons le poids des faibles probabilités.</p>
<p><b>Un exemple.</b> La plupart des gens refusent de jouer à pile ou face s’ils peuvent perdre 100 francs et gagner 150. Pour qu’ils acceptent, il faut en général leur promettre un gain d’environ 200 francs, ce que Kahneman et Tversky interprètent comme le signe qu’une perte pèse à peu près deux fois plus qu’un gain.</p>
<p><a href="#c-aversion-pertes">Pour aller plus loin, la notice « Aversion aux pertes » →</a></p>
<h4>4. L’effet de cadrage</h4>
<p><b>La question.</b> La façon de présenter un choix change-t-elle la décision ?</p>
<p><b>Son raisonnement.</b> La même situation, présentée en termes de gains ou de pertes, conduit à des choix différents. Cela contredit l’hypothèse selon laquelle les préférences ne dépendent pas de la manière dont les options sont décrites.</p>
<p><b>Un exemple.</b> Face à une épidémie qui menace 600 personnes, la plupart préfèrent un programme qui « sauve 200 personnes à coup sûr » à un pari risqué. Mais si l’on dit que le même programme « laisse mourir 400 personnes », la majorité choisit le pari. Les chiffres sont identiques, seul le cadrage a changé.</p>
${cadrage}
<h4>5. Les deux systèmes</h4>
<p><b>La question.</b> Pourquoi faisons-nous confiance à des réponses fausses ?</p>
<p><b>Son raisonnement.</b> Dans Système 1, Système 2 (2011), Kahneman distingue deux modes de pensée. Le Système 1, rapide et intuitif, produit l’essentiel de nos jugements. Le Système 2, lent et délibéré, ne les vérifie que rarement. Les biais naissent, selon lui, de la confiance que nous accordons aux réponses du premier.</p>
<p><b>Un exemple.</b> Ce problème imaginé par le psychologue Shane Frederick est devenu célèbre. Une batte et une balle coûtent ensemble 1,10 franc, et la batte coûte 1 franc de plus que la balle. Combien coûte la balle ? La réponse qui vient spontanément est 10 centimes, la bonne est 5 centimes. Beaucoup d’étudiants de grandes universités tombent dans le piège, souvent faute d’avoir vérifié.</p>
${systemes}
<h4>6. Le bien-être vécu et le bien-être remémoré</h4>
<p><b>La question.</b> Nous souvenons-nous fidèlement de ce que nous avons vécu ?</p>
<p><b>Son raisonnement.</b> Kahneman distingue l’expérience vécue, moment par moment, et le souvenir qu’on en garde. Le souvenir retient surtout le moment le plus intense et la fin de l’épisode, et néglige la durée. C’est la « règle du pic et de la fin ».</p>
<p><b>Un exemple.</b> Des patients qui subissent un examen médical douloureux gardent un meilleur souvenir d’un examen plus long, si les dernières minutes sont moins pénibles.</p>
<p><a href="#c-pib">Pour aller plus loin, la notice « PIB et ses limites » →</a></p>
<h4>7. Le bruit</h4>
<p><b>La question.</b> Deux experts face au même dossier rendent-ils le même jugement ?</p>
<p><b>Son raisonnement.</b> Dans Noise (2021), avec Olivier Sibony et Cass Sunstein, Kahneman étudie la variabilité injustifiée des jugements de professionnels face à des cas identiques, juges, médecins, assureurs. Ce « bruit », soutiennent les auteurs, est souvent aussi coûteux que les biais, et des procédures structurées permettent de le réduire.</p>
<p><b>Un exemple.</b> Dans une compagnie d’assurance, les dirigeants s’attendaient à des écarts d’environ 10 % entre les primes fixées par deux souscripteurs pour le même dossier. L’écart médian mesuré était en réalité d’environ 55 %, plus de cinq fois plus.</p>` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>« Judgment under Uncertainty: Heuristics and Biases » (1974), avec Tversky.</b> L’article de Science qui présente la disponibilité, la représentativité et l’ancrage.</p>
<p><b>« Prospect Theory: An Analysis of Decision under Risk » (1979), avec Tversky.</b> L’un des articles les plus cités de l’histoire de l’économie, qui propose une théorie descriptive des choix risqués.</p>
<p><b>Attention and Effort (1973).</b> Son livre de psychologie de l’attention, qui annonce la distinction entre pensée automatique et pensée coûteuse.</p>
<p><b>Système 1, Système 2 : les deux vitesses de la pensée (2011, traduction française 2012).</b> Une synthèse grand public de ses recherches, vendue à des millions d’exemplaires.</p>
<p><b>Noise (2021), avec Olivier Sibony et Cass Sunstein.</b> Une étude des variations injustifiées des jugements professionnels.</p>` }
    ],
    cas: [
      { titre: "Le psychologue de l’armée israélienne", html: `
<p>À vingt et un ans, lieutenant dans l’armée israélienne, Kahneman est chargé d’améliorer la sélection des recrues. Les entretiens existants, fondés sur l’impression générale des examinateurs, prédisent mal la réussite. Il conçoit un entretien structuré, où six traits sont notés séparément, à partir de questions factuelles, avant tout jugement global. Le nouveau système prédit nettement mieux la réussite des soldats. Retouché au fil du temps, il restera en usage pendant des décennies, et préfigure les recommandations de Noise.</p>` },
      { titre: "Amos Tversky, l’ami", html: `
<p>La collaboration entre Kahneman et Tversky est restée légendaire. Les deux hommes passent des heures à parler, à rire et à écrire ensemble, au point de ne plus savoir lequel a eu quelle idée, et tirent leur ordre de signature à pile ou face. L’écrivain Michael Lewis leur a consacré un livre, The Undoing Project (2016), qui raconte aussi les tensions qui ont fini par les éloigner. Tversky meurt d’un cancer en 1996, six ans avant le prix Nobel, qui n’est pas attribué à titre posthume.</p>` },
      { titre: "La crise de la réplication", html: `
<p>Dans Système 1, Système 2, Kahneman consacre un chapitre aux effets d’« amorçage », selon lesquels des stimuli subtils influenceraient fortement le comportement. À partir de 2012, de nombreuses tentatives de reproduire ces expériences échouent. La même année, Kahneman écrit aux chercheurs du domaine pour les appeler à vérifier leurs résultats. En 2017, il reconnaît publiquement qu’il a accordé trop de confiance à des études fragiles. Ses propres travaux avec Tversky, sur les heuristiques et la théorie des perspectives, ont en revanche bien mieux résisté aux tentatives de reproduction.</p>` },
      { titre: "Les nudges et les politiques publiques", html: `
<p>Les travaux de Kahneman et Tversky ont inspiré Richard Thaler et Cass Sunstein, auteurs de Nudge (2008), qui proposent d’orienter les comportements en modifiant la présentation des choix, sans les contraindre. Les options par défaut, en particulier, ont un effet considérable. Quand l’épargne retraite est automatique sauf refus, la participation augmente fortement. Plusieurs gouvernements, dont celui du Royaume-Uni, ont créé des équipes d’économistes comportementaux.</p>` }
    ],
    objections: `
<h4>1. Les erreurs de laboratoire</h4>
<p>Des économistes, comme Vernon Smith ou John List, soulignent que les biais observés en laboratoire avec des étudiants s’atténuent souvent sur les marchés réels, où les gens ont de l’expérience, des incitations et la possibilité d’apprendre.</p>
<h4>2. Des heuristiques rationnelles</h4>
<p>Le psychologue Gerd Gigerenzer soutient que les heuristiques ne sont pas des erreurs, mais des outils efficaces dans un monde incertain, souvent plus performants que des calculs complexes. Les « biais » viendraient, selon lui, de problèmes artificiels posés en laboratoire.</p>
<h4>3. La réplication</h4>
<p>Une partie des résultats de la psychologie sociale cités par Kahneman n’a pas résisté aux tentatives de reproduction. Il faut distinguer les résultats robustes, comme l’aversion aux pertes ou l’ancrage, des effets plus fragiles.</p>
<h4>4. Le paternalisme</h4>
<p>Les nudges inspirés de ses travaux sont critiqués comme une forme de manipulation par l’État, qui décide à la place des individus de ce qui est bon pour eux. Leurs défenseurs répondent qu’un choix doit toujours être présenté d’une manière ou d’une autre, et qu’il vaut mieux le faire dans l’intérêt des personnes.</p>`,
    ecoles: `
<p><b>Herbert Simon</b> et la rationalité limitée, <b>Maurice Allais</b> et son paradoxe, sont ses précurseurs.</p>
<p><b>Amos Tversky</b> est son partenaire de recherche pendant près de trente ans.</p>
<p><b>Richard Thaler</b>, prix Nobel 2017, contribue à fonder l’économie comportementale à partir de leurs travaux.</p>
<p><b>Robert Shiller</b> et la finance comportementale appliquent ces idées aux marchés.</p>
<p><b>Cass Sunstein</b> et les politiques de nudge en tirent des applications publiques.</p>
<p><b>Les économistes du bonheur</b>, comme Richard Layard, et Angus Deaton, son coauteur en 2010 sur le revenu et le bien-être, prolongent ses travaux sur le bien-être.</p>`,
    source: {
      titre: "Daniel Kahneman, Système 1, Système 2 : les deux vitesses de la pensée, 2011, chapitre 38",
      texte: "Rien dans la vie n’est aussi important que vous le pensez au moment où vous y pensez.",
      notes: `
<p><b>L’illusion de focalisation.</b> La phrase résume une erreur fréquente. Quand nous pensons à un aspect de notre vie, comme le climat de notre ville, notre revenu ou notre voiture, nous en surestimons l’importance pour notre bonheur, parce qu’il occupe toute notre attention à ce moment-là.</p>
<p><b>Un exemple.</b> Kahneman et David Schkade ont montré que les étudiants pensent que les Californiens sont plus heureux que les habitants du Midwest à cause du climat, alors que les deux groupes déclarent une satisfaction semblable. Le climat compte peu au quotidien.</p>
<p><b>Les conséquences.</b> L’illusion de focalisation explique certaines décisions coûteuses, comme un déménagement ou un achat important, dont on surestime l’effet durable sur la satisfaction.</p>`
    },
    quiz: [
      { q: "Pourquoi Kahneman, psychologue, a-t-il reçu le prix Nobel d’économie ?",
        o: ["Pour une nouvelle théorie de la monnaie et de la politique monétaire des banques", "Pour avoir intégré la psychologie de la décision à l’analyse économique", "Pour ses travaux sur la croissance et le progrès technique", "Pour un modèle du commerce fondé sur les économies d’échelle"], c: 1,
        e: "Il a intégré la psychologie du jugement et de la décision ; le prix de 2002 est partagé avec Vernon Smith." },
      { q: "Que montre le problème de Linda ?",
        o: ["Que les gens calculent bien les probabilités quand l’enjeu est élevé pour eux", "Qu’une conjonction d’événements peut sembler plus probable qu’un seul", "Que les gens se fient trop à leurs souvenirs d’événements récents", "Que l’ancrage sur un premier chiffre n’influence pas le jugement"], c: 1,
        e: "Être employée de banque et féministe ne peut pas être plus probable qu’être employée de banque." },
      { q: "Selon la théorie des perspectives, comment pèsent les pertes par rapport aux gains ?",
        o: ["Autant que les gains, puisque le calcul reste rationnel", "Plus lourdement que des gains de même montant", "Moins que les gains, car on s’habitue vite à perdre", "Elles sont ignorées tant que le montant reste modeste"], c: 1,
        e: "C’est l’aversion aux pertes." },
      { q: "Dans l’expérience de la « maladie asiatique », que change le cadrage ?",
        o: ["Le nombre réel de victimes que le programme permet d’éviter", "Les choix, selon qu’on parle de vies sauvées ou de morts", "Le coût des programmes de santé proposés aux participants", "La gravité de la maladie telle que l’annoncent les médecins"], c: 1,
        e: "La part qui choisit l’option sûre passe de 72 % à 22 %, pour des situations identiques." },
      { q: "Avec qui Kahneman a-t-il mené l’essentiel de ses recherches ?",
        o: ["Richard Thaler", "Amos Tversky", "Herbert Simon", "Milton Friedman"], c: 1,
        e: "Leur collaboration commence en 1969." }
    ],
    ouverte: {
      q: "En 2022, les Suisses ont accepté le passage au consentement présumé pour le don d’organes. Chacun est considéré comme donneur, sauf refus exprimé. Que dirait l’économie comportementale de Kahneman de ce changement ?",
      r: "L’économie comportementale prédit qu’un tel changement d’option par défaut peut avoir un effet important. Les recherches d’Eric Johnson et Daniel Goldstein ont observé que les pays où le don d’organes est présumé ont des taux de donneurs potentiels bien plus élevés que ceux où il faut s’inscrire, parce que beaucoup de gens suivent l’option par défaut, par inertie, par manque d’attention ou parce qu’ils y voient une recommandation implicite. Kahneman y verrait l’exemple d’une décision où le Système 1, peu enclin à l’effort, accepte le cadre proposé. Mais l’effet réel sur le nombre de transplantations dépend aussi d’autres facteurs, comme l’organisation des hôpitaux, la consultation des proches, qui gardent en Suisse un rôle important, et la confiance dans le système. Le débat a aussi porté sur la liberté individuelle. Faut-il présumer le consentement pour une décision aussi intime ? C’est la question classique du paternalisme des nudges."
    },
    lectures: [
      ["Accessible", "Daniel Kahneman, Système 1, Système 2 : les deux vitesses de la pensée, 2011."],
      ["Accessible", "Michael Lewis, The Undoing Project: A Friendship That Changed Our Minds, 2016."],
      ["Intermédiaire", "Richard Thaler, Misbehaving. Les découvertes de l’économie comportementale, 2015, traduction française 2018."],
      ["Intermédiaire", "Daniel Kahneman, Olivier Sibony et Cass Sunstein, Noise, 2021."],
      ["Recherche", "Daniel Kahneman et Amos Tversky, « Prospect Theory: An Analysis of Decision under Risk », Econometrica, 1979 ; Amos Tversky et Daniel Kahneman, « Judgment under Uncertainty: Heuristics and Biases », Science, 1974."]
    ],
    decouvrir: {
      questions: [
        { q: "Lequel de ces raccourcis mentaux Kahneman a-t-il décrits ?",
          o: ["Juger un risque plus probable si un exemple vient facilement à l’esprit", "Choisir l’option la moins chère dès que les prix sont affichés", "Calculer parfaitement les probabilités avant de prendre une décision", "Ignorer les chiffres entendus juste avant de faire une estimation"], c: 0,
          e: "Nous nous trompons souvent, et de façon prévisible." },
        { q: "Que sont les « nudges » inspirés par ses travaux ?",
          o: ["De petites incitations, comme les options par défaut", "Des impôts sur les comportements risqués, comme le tabac et l’alcool", "Des interdictions légales visant les achats impulsifs", "Des subventions massives versées aux ménages modestes"], c: 0,
          e: "Utilisés notamment par les gouvernements, ils s’appuient sur nos biais au lieu de les ignorer." }
      ],
      duree: 6,
      html: `
<h3>Un psychologue chez les économistes</h3>
<p>Daniel Kahneman (1934-2024) aimait raconter un souvenir d’enfance. Dans la France occupée, un soldat SS l’avait un jour pris dans ses bras et lui avait montré la photo de son propre fils, sans se douter que le petit garçon était juif. L’enfant en était revenu persuadé que les gens sont infiniment compliqués, et infiniment intéressants. Il allait passer sa vie à les étudier.</p>
<p>Né à Tel-Aviv et élevé à Paris, il survit à l’Occupation caché dans le sud de la France, puis devient psychologue à Jérusalem. En 1969, il invite un jeune collègue, Amos Tversky, à parler dans son séminaire. C’est le début d’une collaboration exceptionnelle. Ils découvrent ensemble que nous nous trompons souvent, et surtout de façon prévisible. En 2002, Kahneman reçoit le prix Nobel d’économie, avec un regret : son ami, mort en 1996, n’est plus là pour le partager.</p>
${vieKahneman}
<h3>Le cerveau prend des raccourcis</h3>
<p>Nous n’avons pas le temps de tout calculer, et notre cerveau va donc au plus vite. Après avoir vu un accident d’avion au journal télévisé, on trouve soudain l’avion bien dangereux, parce que l’exemple nous vient facilement à l’esprit. Un chiffre entendu juste avant une estimation suffit de même à l’influencer, alors qu’il n’a parfois aucun rapport.</p>
<p>La manière de présenter les choses compte aussi. Imaginons une maladie qui menace 600 personnes. Si on nous propose d’en sauver 200, nous sommes plutôt d’accord ; si on nous propose d’en laisser mourir 400, beaucoup moins. C’est pourtant exactement la même chose.</p>
${cadrage}
<h3>Perdre fait plus mal que gagner</h3>
<p>Trouver un billet de 100 francs fait plaisir. En perdre un gâche la journée. Kahneman et Tversky ont montré que la perte nous touche nettement plus que le gain, et ils ont appelé cela l’<a href="#c-aversion-pertes">aversion aux pertes</a>. Leurs travaux ont contribué à fonder une nouvelle branche, l’économie comportementale. Ils ont aussi inspiré les « nudges », ces petits coups de pouce utilisés notamment par les gouvernements : comme nous changeons rarement l’option choisie d’avance, autant qu’elle soit bonne pour nous.</p>
<h3>À retenir</h3>
<p>Nous ne sommes pas les calculateurs parfaits que décrivaient les manuels d’économie.</p>`,
      quiz: [0, 3]
    },
    resumes: {
      vie: "De Tel-Aviv à Paris, Jérusalem, Berkeley et Princeton.",
      epoque: "L’homme rationnel des économistes et les premières anomalies.",
      pensee: "Sept étapes, des heuristiques au bruit.",
      livres: "Des articles avec Tversky à Système 1, Système 2 et Noise.",
      cas: "L’armée israélienne, Amos Tversky, la crise de la réplication, les nudges.",
      objections: "Le laboratoire, des heuristiques rationnelles, la réplication, le paternalisme.",
      ecoles: "Simon et Allais, Tversky, Thaler, Shiller, Sunstein, les économistes du bonheur.",
      source: "Rien dans la vie n’est aussi important que vous le pensez.",
      quiz: "Cinq questions corrigées et une question sur le don d’organes en Suisse.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
})();
