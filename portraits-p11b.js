/* Œconomia — portraits longs, lot 11 (b) : Kenneth Arrow, Robert Solow */
(function () {
  const { T, S, M, fig, arrow, lifeline } = OEC.pfx;
  const LABELS = { cas: "Épisodes marquants", objections: "Critiques et adversaires", ecoles: "Héritiers et postérité" };
  const node = (x, y, w, h, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + h / 2 - 3}" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">${t}</text><text x="${x + w / 2}" y="${y + h / 2 + 15}" text-anchor="middle" ${S}>${sub}</text>`;

  /* =====================================================================
     KENNETH ARROW
     ===================================================================== */
  const vieArrow = lifeline(1921, 2017, [
    [1921, "naissance à New York", true], [1942, "météorologue de guerre", false], [1951, "théorème d’impossibilité", true], [1954, "équilibre général avec Debreu", false],
    [1963, "l’économie de la santé", true], [1972, "prix Nobel", false], [2017, "mort à Palo Alto", true]
  ], "Kenneth Arrow, 1921-2017", "Mathématicien de formation, Arrow a démontré des résultats qui fixent les limites du vote, du marché et de l’information.");

  const condorcet = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>Trois amis, trois restaurants, aucun gagnant</text>`;
    s += node(20, 46, 190, 70, "Anna", "italien > japonais > indien", "var(--note)");
    s += node(225, 46, 190, 70, "Ben", "japonais > indien > italien", "var(--gold)");
    s += node(430, 46, 190, 70, "Chloé", "indien > italien > japonais", "var(--serial)");
    s += `<text x="320" y="150" text-anchor="middle" ${S}>Votes à la majorité, deux options à la fois</text>`;
    s += `<text x="320" y="178" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">italien bat japonais (Anna, Chloé)</text>`;
    s += `<text x="320" y="200" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">japonais bat indien (Anna, Ben)</text>`;
    s += `<text x="320" y="222" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">indien bat italien (Ben, Chloé)</text>`;
    s += `<text x="320" y="262" text-anchor="middle" ${S}>Le groupe tourne en rond, alors que chacun a des goûts cohérents.</text>`;
    return s;
  })(), "D’après le paradoxe de Condorcet (1785), schéma. Chaque personne classe les options de façon cohérente, mais la majorité préfère l’italien au japonais, le japonais à l’indien, et l’indien à l’italien. Arrow montre en 1951 que ce n’est pas un accident de la règle de la majorité.", "Schéma du paradoxe de Condorcet avec trois personnes et trois options");

  OEC.portraits["arrow"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Kenneth Arrow (1921-2017), économiste américain, prix Nobel en 1972, démontre en 1951 qu’aucune règle de vote ne peut transformer à coup sûr les préférences de chacun en un classement collectif cohérent, si l’on respecte quelques exigences démocratiques simples. C’est le théorème d’impossibilité.",
      "Avec Gérard Debreu, il prouve en 1954 qu’un équilibre de tous les marchés à la fois peut exister. Il précise aussi à quelles conditions cet équilibre est efficace, et ces conditions sont si exigeantes qu’elles montrent, en creux, où le marché échoue.",
      "En 1963, il explique les particularités du marché de la santé par l’incertitude et par l’inégalité d’information entre médecins et patients. Il ouvre ainsi la voie à l’économie de l’information."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Kenneth Arrow naît le 23 août 1921 à New York, dans une famille d’origine roumaine que la crise de 1929 appauvrit. Il étudie les mathématiques au City College de New York, puis à l’université Columbia. Là, l’économiste et statisticien Harold Hotelling l’oriente vers l’économie. Pendant la Seconde Guerre mondiale, il sert comme météorologue dans l’armée de l’air américaine.</p>
<p>Après la guerre, il rejoint à Chicago la Commission Cowles, le laboratoire qui fait alors entrer les mathématiques en économie. Il passe ensuite l’été 1948 à la RAND Corporation, un institut de recherche lié à l’armée. Sa thèse, publiée en 1951 sous le titre Social Choice and Individual Values, contient le théorème d’impossibilité.</p>
${vieArrow}
<p>Il enseigne à Stanford, puis à Harvard de 1968 à 1979, avant de revenir à Stanford. En 1972, il partage le prix Nobel avec le Britannique John Hicks. À 51 ans, il devient le plus jeune lauréat du prix d’économie, un record que seule Esther <a href="#eco-duflo">Duflo</a> battra en 2019. Côté famille, il est l’oncle de Lawrence <a href="#eco-summers">Summers</a>, fils de sa sœur Anita. Il meurt à Palo Alto, en Californie, le 21 février 2017.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Au sortir de la guerre, les économistes veulent donner des bases solides à l’économie du bien-être, la branche qui cherche à dire si une situation est meilleure qu’une autre pour la société. Paul <a href="#eco-samuelson">Samuelson</a> et Abram Bergson ont proposé de résumer les intérêts de tous dans une « fonction de bien-être social ». Mais d’où viendrait-elle, sinon des préférences des citoyens ? Et comment les combiner ?</p>
<p>Au même moment, l’équilibre général imaginé par Léon <a href="#eco-walras">Walras</a> en 1874 reste une intuition, car personne n’a démontré qu’il existe des prix capables d’équilibrer tous les marchés à la fois. De nouveaux outils mathématiques permettent enfin de s’attaquer à ces questions. Ils viennent de la topologie, la branche des mathématiques qui étudie les formes et la continuité, et de la théorie des jeux de John von Neumann et de John Nash. En toile de fond, la guerre froide oppose deux systèmes, le marché et la planification, dont on veut comprendre les forces et les faiblesses.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. Le paradoxe de Condorcet</h4>
<p><b>La question.</b> Un groupe de personnes aux goûts cohérents forme-t-il un groupe aux choix cohérents ?</p>
<p><b>Son raisonnement.</b> En 1785, le marquis de Condorcet avait remarqué que le vote à la majorité peut tourner en rond. Chacun classe les options de façon cohérente, mais la majorité préfère A à B, B à C, et C à A. Le résultat dépend alors de l’ordre dans lequel on vote, ce qui donne un grand pouvoir à celui qui fixe l’ordre du jour. Arrow part de ce paradoxe ancien pour poser une question plus générale.</p>
<p><b>Un exemple.</b> Trois amis veulent choisir un restaurant entre un italien, un japonais et un indien. Leurs goûts sont différents mais cohérents. Pourtant, quand on vote deux options à la fois, chaque restaurant est battu par un autre à la majorité, et aucun ne s’impose.</p>
${condorcet}
<p><a href="#c-choix-public">Pour aller plus loin, la notice « Choix public » →</a></p>
<h4>2. Le théorème d’impossibilité</h4>
<p><b>La question.</b> Existe-t-il une règle de vote parfaite ?</p>
<p><b>Son raisonnement.</b> Arrow énonce quatre exigences qui paraissent minimales. La règle doit fonctionner quelles que soient les préférences des votants, c’est le domaine universel. Si tout le monde préfère A à B, le groupe doit préférer A à B, c’est l’unanimité, ou principe de Pareto. Le classement entre A et B ne doit pas dépendre de ce que les votants pensent d’une troisième option C, c’est l’indépendance des options non pertinentes. Et personne ne doit pouvoir imposer ses choix à tous, c’est l’absence de dictateur. Puis il démontre que, dès qu’il y a au moins trois options, aucune règle ne peut respecter toutes ces exigences à la fois. Toute règle de vote a donc des défauts, et choisir une règle revient à choisir ses défauts.</p>
<p><b>Un exemple.</b> Lors de l’élection présidentielle française de 2002, la multiplication des candidats de gauche au premier tour contribue à éliminer Lionel Jospin. Pourtant, selon certains sondages, il aurait pu l’emporter dans un duel au second tour. L’arrivée de candidats secondaires a changé le classement entre les principaux, ce qu’on rapproche souvent de la troisième exigence d’Arrow.</p>
<p><a href="#c-optimum-pareto">Pour aller plus loin, la notice « Optimum de Pareto », d’où vient l’exigence d’unanimité →</a></p>
<h4>3. L’équilibre général existe</h4>
<p><b>La question.</b> Peut-il exister des prix qui équilibrent tous les marchés en même temps ?</p>
<p><b>Son raisonnement.</b> Le prix du pain dépend de celui de la farine, qui dépend de celui du travail, qui dépend de tous les autres. Walras avait compté les équations et les inconnues, mais ce décompte ne prouve pas qu’une solution existe. En 1954, Arrow et Gérard Debreu démontrent, avec un théorème mathématique dit du point fixe, qu’un tel ensemble de prix existe. Lionel McKenzie y parvient la même année de son côté. Ce résultat ne vaut que sous des conditions précises. Il faut des marchés pour tous les biens, y compris les biens futurs. Il faut aussi exclure les rendements croissants, ces situations où le coût de chaque unité baisse sans limite à mesure qu’on produit plus.</p>
<p><b>Un exemple.</b> Une hausse du prix du pétrole renchérit les transports, donc les fruits importés. Certains ménages se tournent vers les légumes locaux, ce qui change le revenu des maraîchers, et ainsi de suite. L’équilibre général cherche le point où toutes ces réactions s’accordent.</p>
<p><a href="#c-equilibre-general">Pour aller plus loin, la notice « Équilibre général » →</a></p>
<h4>4. Le marché efficace, à quelles conditions</h4>
<p><b>La question.</b> Un équilibre de marché est-il le meilleur possible ?</p>
<p><b>Son raisonnement.</b> En 1951, Arrow démontre rigoureusement, en même temps que Gérard Debreu, les deux théorèmes de l’économie du bien-être. Le premier dit qu’un équilibre de concurrence parfaite est efficace au sens de Pareto. Autrement dit, on ne peut plus améliorer le sort de personne sans dégrader celui d’un autre. Le second dit que toute situation efficace peut être atteinte par le marché, à condition de redistribuer d’abord les ressources de départ. Mais Arrow insiste surtout sur les conditions de ces résultats. Deux ans plus tard, il ajoute qu’il faudrait des marchés pour toutes les situations futures possibles, ce qu’il appelle des biens contingents. Il faut encore une information parfaite, et aucune externalité, ces effets d’une activité sur d’autres personnes que les prix ne reflètent pas.</p>
<p><b>Un exemple.</b> Personne ne peut s’assurer contre le risque que son métier disparaisse dans vingt ans, ou que son diplôme perde sa valeur. Ces marchés n’existent pas, et c’est l’une des raisons pour lesquelles les États interviennent, par l’assurance chômage ou la formation continue.</p>
<p><a href="#c-externalite">Pour aller plus loin, la notice « Externalité » →</a></p>
<h4>5. L’incertitude et la santé</h4>
<p><b>La question.</b> Pourquoi la santé n’est-elle pas un marché comme les autres ?</p>
<p><b>Son raisonnement.</b> Dans un article de 1963, Arrow note que la maladie arrive sans prévenir et que le patient en sait beaucoup moins que son médecin sur son état et sur les traitements. Il ne peut pas juger la qualité de ce qu’il achète, et doit donc faire confiance. Selon Arrow, les institutions propres à la santé, comme l’éthique médicale, les diplômes obligatoires ou les hôpitaux sans but lucratif, sont des réponses à ce manque de marchés et d’information. Le même article décrit l’aléa moral, ce qui se passe quand une personne, parce qu’elle est assurée, prend moins de précautions ou consomme davantage de soins.</p>
<p><b>Un exemple.</b> Si l’assurance maladie était facultative, les personnes en bonne santé auraient intérêt à ne pas s’assurer. Les primes monteraient alors pour les autres, et le marché pourrait se défaire. C’est l’une des raisons pour lesquelles de nombreux pays, dont la Suisse depuis 1996, rendent l’assurance de base obligatoire (<a href="#vq-assurance">voir la situation de l’assurance</a>).</p>
<p><a href="#c-asymetrie-information">Pour aller plus loin, la notice « Asymétrie d’information » →</a></p>
<h4>6. Apprendre en produisant</h4>
<p><b>La question.</b> D’où viennent les gains de productivité ?</p>
<p><b>Son raisonnement.</b> En 1962, Arrow propose deux idées qui nourriront les théories de la croissance. D’abord, on apprend en produisant. Plus une industrie a produit, plus elle sait produire efficacement. Ensuite, la connaissance est un bien particulier. Une fois produite, elle peut servir à tous sans s’user, et il est difficile d’en réserver les bénéfices à celui qui l’a découverte. Le marché tend donc à investir trop peu dans la recherche.</p>
<p><b>Un exemple.</b> Le coût de l’électricité solaire a baissé de plus de 80 % entre 2010 et 2020, à mesure que la production mondiale de panneaux augmentait. À chaque doublement de la production, les fabricants ont appris à produire moins cher.</p>
<p><a href="#c-bien-public">Pour aller plus loin, la notice « Bien public » →</a></p>` },
      { id: "livres", titre: "Les livres et articles qui comptent", html: `
<p><b>Social Choice and Individual Values (1951).</b> Sa thèse, qui démontre le théorème d’impossibilité.</p>
<p><b>« An Extension of the Basic Theorems of Classical Welfare Economics » (1951).</b> La démonstration rigoureuse des deux théorèmes du bien-être.</p>
<p><b>Avec Gérard Debreu, « Existence of an Equilibrium for a Competitive Economy » (1954).</b> L’article de la revue Econometrica qui prouve l’existence de l’équilibre général.</p>
<p><b>« Uncertainty and the Welfare Economics of Medical Care » (1963).</b> L’article fondateur de l’économie de la santé.</p>
<p><b>The Limits of Organization (1974).</b> Un petit livre accessible sur l’information, la confiance et les organisations.</p>` }
    ],
    cas: [
      { titre: "Les prévisions de l’armée", html: `
<p>Pendant la guerre, le jeune météorologue Arrow et ses collègues découvrent que leurs prévisions à un mois ne valent pas mieux que le hasard. Ils demandent à être déchargés de cette tâche. Arrow aimait raconter la réponse reçue. Le général sait parfaitement que les prévisions sont mauvaises, mais il en a besoin pour planifier. L’anecdote résume un thème qui traverse son œuvre, celui des décisions qu’il faut prendre dans l’incertitude.</p>` },
      { titre: "Une question posée à la RAND", html: `
<p>En 1948, à la RAND Corporation, le logicien Olaf Helmer demande à Arrow comment définir les préférences d’un pays entier, pour appliquer la théorie des jeux aux relations entre nations. Arrow pense d’abord que la réponse est connue. Il découvre peu à peu qu’elle ne l’est pas, et même que la question n’a pas de bonne réponse. Le théorème d’impossibilité est né, et il en fait sa thèse, publiée en 1951. Arrow lui-même situait l’épisode en 1949, mais les archives de la RAND le placent un an plus tôt.</p>` },
      { titre: "Une école de Nobel", html: `
<p>Arrow a formé ou dirigé plusieurs futurs lauréats du prix Nobel, parmi lesquels Michael Spence, Eric Maskin et Roger Myerson, qui ont prolongé ses travaux sur l’information et sur la conception des règles collectives. Esprit encyclopédique, il s’intéressait aussi au changement climatique, à la santé publique et aux inégalités, et a signé de nombreux appels publics jusqu’à la fin de sa vie.</p>` }
    ],
    objections: `
<h4>1. Un monde trop parfait</h4>
<p>Pour Friedrich <a href="#eco-hayek">Hayek</a>, l’équilibre général décrit un monde où toute l’information est déjà donnée. Or le rôle de la concurrence est justement de découvrir ce que personne ne sait encore. De leur côté, Joan <a href="#eco-robinson">Robinson</a> et les post-keynésiens reprochent à ce monde d’ignorer le temps historique et l’incertitude radicale, ce qui l’éloigne beaucoup des économies réelles.</p>
<h4>2. L’impossibilité n’est pas une fatalité</h4>
<p>Amartya <a href="#eco-sen">Sen</a> montre que l’impossibilité vient en partie du peu d’information que la règle d’Arrow s’autorise à utiliser. Si l’on accepte de comparer l’intensité des préférences ou le bien-être des personnes, des choix collectifs cohérents redeviennent possibles. Duncan Black avait d’ailleurs montré, dès 1948, que ces cycles de vote disparaissent quand les préférences s’ordonnent sur un seul axe, par exemple de la gauche à la droite.</p>
<h4>3. Un argument détourné pour le laisser-faire</h4>
<p>Le premier théorème du bien-être a souvent servi à défendre le marché sans réserve. Arrow lui-même, pourtant, insistait sur ses conditions. Joseph <a href="#eco-stiglitz">Stiglitz</a> et Bruce Greenwald montrent en 1986 que, dès que l’information est imparfaite, les marchés ne sont en général pas efficaces, et qu’une intervention bien conçue peut améliorer le sort de tous.</p>
<h4>4. Un équilibre qui existe, mais lequel ?</h4>
<p>Au début des années 1970, Hugo Sonnenschein, Rolf Mantel et Gérard Debreu lui-même montrent que rien ne garantit, en général, que l’équilibre soit unique ou stable, ni que l’économie le trouve. Il peut exister plusieurs ensembles de prix d’équilibre, et des marchés qui s’ajustent pas à pas ne sont pas assurés d’en atteindre un. Pour beaucoup, ce résultat a limité les ambitions de la théorie de l’équilibre général.</p>`,
    ecoles: `
<p><b>Le marquis de Condorcet</b> et son paradoxe de 1785 sont le point de départ de sa théorie du choix social.</p>
<p><b>Léon <a href="#eco-walras">Walras</a></b> et <b>Paul <a href="#eco-samuelson">Samuelson</a></b> lui transmettent l’équilibre général et l’économie du bien-être.</p>
<p><b>Gérard Debreu</b>, prix Nobel 1983, est son coauteur pour la démonstration de 1954.</p>
<p><b>Amartya <a href="#eco-sen">Sen</a></b> prolonge et dépasse le théorème d’impossibilité.</p>
<p><b>George Akerlof</b>, <b>Michael Spence</b> et <b>Joseph <a href="#eco-stiglitz">Stiglitz</a></b> bâtissent l’économie de l’information, dont il a posé les premières pierres.</p>
<p><b>Paul Romer</b> fait de la connaissance le moteur de la croissance, dans la lignée de son article de 1962.</p>`,
    source: {
      titre: "Kenneth Arrow, « Gifts and Exchanges », Philosophy & Public Affairs, 1972",
      texte: "Pratiquement toute transaction commerciale comporte en elle-même un élément de confiance.",
      notes: `
<p><b>Ce que le marché suppose.</b> Un échange s’étale souvent dans le temps. L’un paie avant d’être livré, l’autre livre avant d’être payé. Sans confiance, chaque échange demanderait des contrats et des contrôles coûteux.</p>
<p><b>Ce qu’il en tire.</b> Le marché repose sur des valeurs qu’il ne produit pas lui-même, comme l’honnêteté et la confiance. Un pays où l’on se fait peu confiance commerce moins et se développe plus lentement.</p>
<p><b>Ce qu’on lui répond.</b> D’autres économistes jugent que la confiance naît aussi des échanges répétés, de la réputation et des tribunaux, et qu’elle n’est donc pas extérieure au marché.</p>`
    },
    quiz: [
      { q: "Que montre le théorème d’impossibilité d’Arrow ?",
        o: ["Que le vote à la majorité désigne en général un vainqueur clair", "Qu’aucune règle de vote ne respecte à la fois les exigences d’Arrow", "Que les élections comptent peu dans une économie de marché", "Qu’un dirigeant unique décide mieux qu’une assemblée élue"], c: 1,
        e: "Dès trois options, toute règle viole au moins une exigence." },
      { q: "Qu’ont démontré Arrow et Debreu en 1954 ?",
        o: ["Que les marchés tendent à rester en déséquilibre", "Qu’un équilibre de tous les marchés peut exister", "Que la planification est plus efficace que le marché", "Que les prix ne dépendent que des coûts de production"], c: 1,
        e: "Mais seulement sous des conditions très exigeantes." },
      { q: "Selon l’article de 1963, pourquoi la santé n’est-elle pas un marché comme les autres ?",
        o: ["Parce que les médicaments coûtent trop cher à fabriquer", "Parce que le patient en sait beaucoup moins que son médecin", "Parce que la plupart des médecins sont payés par l’État", "Parce que la demande de soins varie peu avec le prix"], c: 1,
        e: "L’incertitude et l’asymétrie d’information expliquent les institutions de la santé." },
      { q: "Que désigne l’idée d’« apprendre en produisant » ?",
        o: ["La formation des apprentis dans les écoles professionnelles", "La baisse des coûts à mesure que la production s’accumule", "L’obligation de produire avant de vendre", "La hausse des salaires avec l’ancienneté"], c: 1,
        e: "Plus une industrie a produit, plus elle sait produire efficacement." }
    ],
    ouverte: {
      q: "En Suisse, l’assurance maladie de base est obligatoire depuis 1996 et les caisses doivent accepter tout le monde, au même tarif dans une région et une classe d’âge donnée. En vous appuyant sur l’article d’Arrow de 1963, expliquez pourquoi un tel système peut se justifier, puis présentez ce que lui objectent ses critiques.",
      r: "Arrow montre que la santé est marquée par l’incertitude et par l’inégalité d’information. Personne ne sait s’il tombera malade, et l’assureur ne connaît pas l’état de santé de chacun aussi bien que l’assuré lui-même. Si l’assurance était facultative, les personnes en bonne santé auraient intérêt à ne pas s’assurer, les primes monteraient pour ceux qui restent, ce qui pousserait d’autres à partir. C’est ce qu’on appelle la sélection adverse. L’obligation de s’assurer et l’obligation d’accepter tout le monde empêchent cette spirale et garantissent l’accès aux soins des malades chroniques. Les critiques soulignent d’autres effets. L’aléa moral, décrit lui aussi par Arrow, peut pousser à consommer davantage de soins quand on est bien assuré, ce qui fait monter les coûts. Les primes identiques pour tous pèsent lourd sur les ménages modestes, d’où des subsides. D’autres jugent que la concurrence entre caisses produit des frais administratifs et une chasse aux bons risques, et défendent une caisse unique. Le débat porte moins sur le principe de l’obligation que sur la manière d’en partager les coûts."
    },
    lectures: [
      ["Accessible", "Kenneth Arrow, The Limits of Organization, 1974."],
      ["Intermédiaire", "Kenneth Arrow, « Uncertainty and the Welfare Economics of Medical Care », American Economic Review, 1963."],
      ["Intermédiaire", "Amartya Sen, « The Possibility of Social Choice », conférence Nobel, 1998."],
      ["Recherche", "Kenneth Arrow, Social Choice and Individual Values, 1951."]
    ],
    decouvrir: {
      questions: [
        { q: "Qu’apprend-on du paradoxe de Condorcet, repris par Arrow ?",
          o: ["Un groupe choisit toujours mieux qu’une personne qui décide seule", "La majorité finit toujours par choisir l’option préférée par le plus grand nombre", "Des goûts individuels cohérents peuvent donner des choix collectifs incohérents", "Les votes à la majorité ne sont possibles qu’entre deux personnes"], c: 2,
          e: "La majorité peut préférer A à B, B à C et C à A." },
        { q: "Quel domaine Arrow a-t-il fondé avec son article de 1963 ?",
          o: ["L’économie du développement", "L’économie du travail", "L’économie de l’environnement", "L’économie de la santé"], c: 3,
          e: "Il y montre le rôle de l’incertitude et de l’information." }
      ],
      duree: 5,
      html: `
<h3>Un mathématicien de l’économie</h3>
<p>Kenneth Arrow, né à New York en 1921, reçoit le prix Nobel en 1972, à 51 ans. Ses travaux posent des limites précises au vote, au marché et à l’information.</p>
${vieArrow}
<h3>Pas de règle de vote parfaite</h3>
<p>Trois amis aux goûts cohérents peuvent ne jamais s’accorder sur un restaurant, parce que chaque option est battue par une autre à la majorité. Arrow démontre en 1951 qu’aucune règle de vote ne peut éviter tous les défauts de ce genre.</p>
${condorcet}
<h3>Le marché, à quelles conditions</h3>
<p>Il prouve aussi qu’un équilibre de tous les marchés peut exister et être efficace, mais à des conditions très exigeantes. Il montre enfin que la santé échappe en partie au marché, parce que le patient en sait moins que son médecin.</p>
<h3>À retenir</h3>
<p>Arrow a montré ce que le vote et le marché peuvent faire, et ce qu’ils ne peuvent pas faire. Le portrait complet présente ses résultats et les débats qu’ils ont suscités.</p>`,
      quiz: [0, 2]
    },
    resumes: {
      vie: "De New York à la RAND, Stanford et Harvard, jusqu’au Nobel de 1972.",
      epoque: "L’économie du bien-être, l’équilibre de Walras et la guerre froide.",
      pensee: "Six étapes, du paradoxe de Condorcet à l’apprentissage par la production.",
      livres: "De la thèse de 1951 à The Limits of Organization.",
      cas: "Les prévisions de l’armée, une question à la RAND, une école de Nobel.",
      objections: "Un monde trop parfait, une impossibilité surmontable, le laisser-faire, l’équilibre instable.",
      ecoles: "Condorcet, Walras et Samuelson, Debreu, Sen, Akerlof et Stiglitz, Romer.",
      source: "Toute transaction comporte un élément de confiance.",
      quiz: "Quatre questions corrigées et une question sur l’assurance maladie obligatoire.",
      lectures: "Quatre lectures classées par niveau."
    }
  };

  /* =====================================================================
     ROBERT SOLOW
     ===================================================================== */
  const vieSolow = lifeline(1924, 2023, [
    [1924, "naissance à Brooklyn", true], [1942, "engagé dans l’armée", false], [1949, "arrive au MIT", true], [1956, "le modèle de croissance", false],
    [1961, "conseiller de Kennedy", true], [1987, "prix Nobel", false], [2023, "mort à 99 ans", true]
  ], "Robert Solow, 1924-2023", "Professeur au MIT pendant plus de soixante ans, Solow a donné à la théorie de la croissance son modèle de référence.");

  const courbe = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>Des rendements décroissants</text>`;
    s += `<line x1="70" y1="250" x2="600" y2="250" style="stroke:var(--ink-soft); stroke-width:2"/><line x1="70" y1="250" x2="70" y2="50" style="stroke:var(--ink-soft); stroke-width:2"/>`;
    s += `<path d="M70 250 C 140 120, 260 95, 590 80" style="fill:none; stroke:var(--note); stroke-width:3"/>`;
    s += `<path d="M70 250 C 140 185, 260 172.5, 590 165" style="fill:none; stroke:var(--gold); stroke-width:3"/>`;
    s += `<path d="M70 250 L 590 110" style="fill:none; stroke:var(--serial); stroke-width:2; stroke-dasharray:6 5"/>`;
    s += `<text x="590" y="72" text-anchor="end" ${S}>production par travailleur</text>`;
    s += `<text x="590" y="104" text-anchor="end" ${S}>investissement nécessaire</text>`;
    s += `<text x="590" y="186" text-anchor="end" ${S}>investissement réalisé</text>`;
    s += `<circle cx="353" cy="174" r="6" style="fill:var(--plum)"/><text x="353" y="206" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">état stationnaire</text>`;
    s += `<text x="335" y="274" text-anchor="middle" ${S}>capital par travailleur</text>`;
    s += `<text x="40" y="150" text-anchor="middle" transform="rotate(-90 40 150)" ${S}>production</text>`;
    return s;
  })(), "D’après « A Contribution to the Theory of Economic Growth » (1956), schéma simplifié. La courbe de production s’aplatit, car chaque machine supplémentaire rapporte moins que la précédente. L’investissement réalisé est une part fixe de la production. L’investissement nécessaire sert à remplacer les machines usées et à équiper les nouveaux travailleurs. Au croisement des deux courbes d’investissement, appelé état stationnaire, le capital par travailleur ne bouge plus et, sans progrès technique, la production par travailleur cesse de croître. L’économie s’en rapproche peu à peu.", "Courbe de production par travailleur et état stationnaire du modèle de Solow");

  OEC.portraits["solow"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Robert Solow (1924-2023), économiste américain du MIT, prix Nobel en 1987, construit en 1956 le modèle de croissance qui sert encore de point de départ à tous les cours de macroéconomie.",
      "Il montre qu’accumuler des machines ne suffit pas pour croître durablement, parce que chaque machine supplémentaire rapporte moins que la précédente. À long terme, seul le progrès technique continue d’élever le niveau de vie.",
      "En 1957, il mesure que l’essentiel de la hausse de la production par heure de travail aux États-Unis ne s’explique ni par le capital ni par le travail. Ce « résidu de Solow » mesure le progrès technique au sens large, et aussi tout ce qu’on ignore."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Robert Solow naît le 23 août 1924 à Brooklyn, à New York, dans une famille modeste. Boursier, il entre à Harvard à seize ans, en 1940. En 1942, il interrompt ses études pour s’engager dans l’armée et sert en Afrique du Nord, en Sicile et en Italie, dans une unité de transmissions. De retour à Harvard après la guerre, il suit les cours de Wassily Leontief, qui l’initie aux statistiques et aux modèles. Leontief est l’inventeur des tableaux entrées-sorties, qui décrivent ce que chaque branche de l’économie achète aux autres et leur vend.</p>
<p>En 1949, il rejoint le Massachusetts Institute of Technology, le MIT, où il passera toute sa carrière. Pendant des décennies, son bureau jouxte celui de Paul <a href="#eco-samuelson">Samuelson</a>, avec qui il écrit plusieurs articles. En 1956 et 1957, il publie les deux articles qui fondent la théorie moderne de la croissance.</p>
${vieSolow}
<p>En 1961 et 1962, il est économiste au Conseil des conseillers économiques du président Kennedy. Il reçoit le prix Nobel en 1987. Pédagogue réputé, connu pour son humour, il a dirigé les thèses de nombreux économistes devenus célèbres. Plusieurs recevront à leur tour le Nobel, comme George Akerlof, Joseph <a href="#eco-stiglitz">Stiglitz</a>, Peter Diamond et William Nordhaus. Il meurt le 21 décembre 2023 à Lexington, dans le Massachusetts, à 99 ans.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Après la guerre, les pays occidentaux connaissent une croissance rapide (<a href="#t-trente-glorieuses">voir le grand tournant des Trente Glorieuses</a>). Les pays nouvellement indépendants veulent rattraper les pays riches (<a href="#t-decolonisation">voir le grand tournant de la décolonisation</a>), et l’Union soviétique affiche des taux d’investissement très élevés. Une question s’impose alors. Comment un pays s’enrichit-il durablement ? Faut-il surtout épargner et investir ?</p>
<p>Le modèle de référence de l’époque, celui de Roy Harrod et d’Evsey Domar, prolonge les idées de John Maynard <a href="#eco-keynes">Keynes</a>. Il suppose qu’il faut toujours la même quantité de machines pour produire une unité. Dans ce cadre, la croissance reste en équilibre instable, comme sur le fil d’un rasoir. La moindre erreur d’investissement mène au chômage ou à la pénurie de main-d’œuvre. Solow trouve cette instabilité peu crédible, et cherche ce qui la supprime.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. Sortir du fil du rasoir</h4>
<p><b>La question.</b> Une économie qui croît est-elle condamnée à l’instabilité ?</p>
<p><b>Son raisonnement.</b> Solow abandonne l’hypothèse d’une proportion fixe entre machines et travailleurs. Les entreprises peuvent produire avec plus de machines et moins de travail, ou l’inverse, selon ce qui coûte le moins. Grâce à cette souplesse, l’économie revient d’elle-même vers un sentier de croissance régulier, au lieu de basculer dans le chômage ou la pénurie.</p>
<p><b>Un exemple.</b> Quand la main-d’œuvre se fait rare et chère, les entreprises automatisent, comme les usines japonaises face au vieillissement de la population. Quand elle est abondante, elles utilisent davantage de travail.</p>
<p><a href="#c-modele-solow">Pour aller plus loin, la notice « Croissance et modèle de Solow » →</a></p>
<h4>2. Chaque machine rapporte moins que la précédente</h4>
<p><b>La question.</b> Peut-on s’enrichir indéfiniment en accumulant des machines ?</p>
<p><b>Son raisonnement.</b> Le capital a des rendements décroissants. Un ouvrier qui reçoit une première machine produit beaucoup plus. La deuxième l’aide encore, la dixième beaucoup moins. L’investissement, qui représente une part fixe de la production, progresse donc de moins en moins vite. Or les machines s’usent et il faut équiper les nouveaux travailleurs, si bien que les besoins de remplacement grandissent avec le stock de machines. Arrive un moment où tout l’investissement sert seulement à maintenir le capital par travailleur. Le pays se rapproche alors d’un état stationnaire où, sans progrès technique, la production par habitant cesse de croître.</p>
<p><b>Un exemple.</b> L’Union soviétique a connu une croissance rapide en investissant massivement, puis un net ralentissement à partir des années 1970. Pour beaucoup d’économistes, elle avait accumulé du capital sans progrès d’efficacité suffisant.</p>
${courbe}
<h4>3. Épargner davantage élève le niveau, pas le rythme</h4>
<p><b>La question.</b> Un pays qui épargne plus croît-il plus vite ?</p>
<p><b>Son raisonnement.</b> Un pays qui épargne et investit une plus grande part de sa production atteint un niveau de vie plus élevé. Mais une fois ce niveau atteint, il ne croît pas plus vite qu’un autre. Une hausse de l’épargne accélère la croissance pendant un temps, puis son effet s’épuise. À long terme, le rythme de la croissance par habitant dépend du seul progrès technique, que le modèle de 1956 traite comme une donnée venue de l’extérieur.</p>
<p><b>Un exemple.</b> Deux pays identiques, dont l’un épargne 30 % de sa production et l’autre 15 %, finiront avec des niveaux de vie différents, mais avec le même taux de croissance si leur progrès technique est le même.</p>
<p><a href="#c-paradoxe-epargne">Pour aller plus loin, la notice « Paradoxe de l’épargne », qui regarde l’épargne à court terme →</a></p>
<h4>4. Les pays pauvres peuvent rattraper</h4>
<p><b>La question.</b> Les pays pauvres sont-ils condamnés à le rester ?</p>
<p><b>Son raisonnement.</b> Dans le modèle, un pays qui a peu de capital tire beaucoup de chaque machine nouvelle. Il devrait donc croître plus vite que les pays riches, à épargne et technique égales, et s’en rapprocher. Les économistes parlent de convergence conditionnelle, car chaque pays se rapproche de son propre état stationnaire, qui dépend de leur épargne, de leur démographie et de leurs institutions.</p>
<p><b>Un exemple.</b> La Corée du Sud, puis la Chine, ont rattrapé une grande partie de leur retard en investissant massivement (<a href="#t-chine">voir le grand tournant de la Chine</a>). Beaucoup de pays d’Afrique subsaharienne, en revanche, n’ont pas convergé, ce qui conduit à chercher d’autres explications, comme les institutions.</p>
<p><a href="#c-institutions-inclusives">Pour aller plus loin, la notice « Institutions inclusives » →</a></p>
<h4>5. Le résidu, mesure de notre ignorance</h4>
<p><b>La question.</b> D’où vient vraiment la croissance ?</p>
<p><b>Son raisonnement.</b> En 1957, Solow décompose la hausse de la production américaine en deux parts, ce qui vient de l’augmentation du capital par travailleur et ce qui reste. Entre 1909 et 1949, la production par heure de travail a doublé. Solow attribue environ sept huitièmes de cette hausse au progrès technique, c’est-à-dire à ce reste que le capital n’explique pas. Ce « résidu de Solow » englobe les inventions, l’éducation, l’organisation, et tout ce qu’on ne sait pas mesurer. Moses Abramovitz, qui avait trouvé en 1956 un résidu semblable, y voyait une « mesure de notre ignorance ».</p>
<p><b>Un exemple.</b> Les instituts statistiques calculent aujourd’hui la « productivité globale des facteurs » à partir de cette méthode. Dans la plupart des pays riches, elle montre un net ralentissement du progrès technique mesuré depuis le milieu des années 2000.</p>
<p><a href="#c-destruction-creatrice">Pour aller plus loin, la notice « Destruction créatrice », sur l’origine du progrès technique →</a></p>
<h4>6. Les ordinateurs partout, sauf dans les statistiques</h4>
<p><b>La question.</b> Pourquoi les nouvelles technologies n’accélèrent-elles pas toujours la croissance ?</p>
<p><b>Son raisonnement.</b> En 1987, Solow note avec ironie que l’informatique se voit partout, sauf dans les statistiques de productivité. Plusieurs explications sont possibles. Les entreprises mettent du temps à se réorganiser autour d’une nouvelle technique, les gains sont mal mesurés, ou ils sont plus modestes qu’on ne le croit. La productivité américaine a d’ailleurs accéléré à la fin des années 1990, avec un retard d’une dizaine d’années.</p>
<p><b>Un exemple.</b> La même question se pose aujourd’hui pour l’intelligence artificielle. Les annonces se multiplient, mais les gains de productivité restent difficiles à mesurer à l’échelle d’un pays (<a href="#q-ia-emploi">voir le dossier sur l’IA et l’emploi</a>).</p>
<p><a href="#c-pib">Pour aller plus loin, la notice « PIB », sur ce que mesurent les statistiques →</a></p>` },
      { id: "livres", titre: "Les livres et articles qui comptent", html: `
<p><b>« A Contribution to the Theory of Economic Growth » (1956).</b> Le modèle de croissance, publié dans le Quarterly Journal of Economics.</p>
<p><b>« Technical Change and the Aggregate Production Function » (1957).</b> L’article qui mesure le résidu.</p>
<p><b>Avec Paul Samuelson, « Analytical Aspects of Anti-Inflation Policy » (1960).</b> La courbe de Phillips appliquée aux États-Unis.</p>
<p><b>Growth Theory, An Exposition (1970).</b> Un exposé court et clair de la théorie de la croissance.</p>` }
    ],
    cas: [
      { titre: "La courbe de Phillips à l’américaine", html: `
<p>En 1960, Solow et Samuelson transposent aux États-Unis la relation entre chômage et hausse des salaires que l’économiste néo-zélandais Bill Phillips avait observée au Royaume-Uni. Ils la présentent comme un choix possible pour les gouvernants, un peu moins de chômage contre un peu plus d’inflation, tout en précisant que cette relation pourrait changer avec le temps. Milton <a href="#eco-friedman">Friedman</a> et Edmund Phelps montreront à la fin des années 1960 qu’elle ne tient pas à long terme, ce que la stagflation des années 1970 confirmera (<a href="#c-courbe-phillips">voir la notice « Courbe de Phillips »</a>).</p>` },
      { titre: "Cambridge contre Cambridge", html: `
<p>Dans les années 1950 et 1960, Joan <a href="#eco-robinson">Robinson</a> et ses collègues de Cambridge, en Angleterre, attaquent la notion de capital agrégé utilisée par Solow et Samuelson à Cambridge, dans le Massachusetts. Comment additionner des machines différentes sans connaître leur prix, qui dépend lui-même du taux de profit ? Solow défend l’usage du capital agrégé comme une simplification utile pour mesurer la croissance, tout en reconnaissant les difficultés théoriques soulevées (<a href="#controverse-robinson-samuelson" data-debat="robinson-samuelson">voir la controverse</a>).</p>` },
      { titre: "Devant le Congrès, en 2010", html: `
<p>En juillet 2010, après la crise financière, Solow témoigne devant une commission de la Chambre des représentants des États-Unis. Il y critique durement les modèles macroéconomiques alors dominants. Construits autour d’un consommateur unique, rationnel et prévoyant, ils sont selon lui incapables d’expliquer une crise comme celle de 2008. La critique vise l’héritage de Robert <a href="#eco-lucas">Lucas</a> et de la nouvelle macroéconomie classique. À la même audition, l’économiste V. V. Chari défend ces modèles, qu’il juge mal compris et sans alternative sérieuse.</p>` }
    ],
    objections: `
<h4>1. Un progrès technique tombé du ciel</h4>
<p>Le modèle explique la croissance de long terme par un progrès technique qu’il n’explique pas. À partir du milieu des années 1980, Paul Romer et Robert <a href="#eco-lucas">Lucas</a> construisent des modèles de croissance dite endogène, c’est-à-dire engendrée de l’intérieur. La recherche, l’éducation et les idées y sont produites par l’économie elle-même, et les politiques publiques peuvent les encourager.</p>
<h4>2. Le capital agrégé n’existe pas</h4>
<p>Pour Joan <a href="#eco-robinson">Robinson</a> et Piero Sraffa, additionner des machines différentes en une seule grandeur, le capital, est logiquement impossible sans connaître déjà le taux de profit. La controverse des deux Cambridge a montré que, dans certains cas, la relation simple entre capital et taux d’intérêt peut se renverser.</p>
<h4>3. L’histoire et les institutions absentes</h4>
<p>Pourquoi le progrès technique se diffuse-t-il dans certains pays et pas dans d’autres ? Le modèle ne le dit pas. Daron <a href="#eco-acemoglu">Acemoglu</a> et Douglass North cherchent la réponse dans les institutions politiques et économiques, qui encouragent ou découragent l’investissement et l’innovation.</p>
<h4>4. Les limites de la planète</h4>
<p>Solow s’est intéressé aux ressources épuisables dès les années 1970. Il a soutenu qu’on peut maintenir le niveau de vie si l’on réinvestit dans du capital les revenus tirés des ressources naturelles, une règle formulée par John Hartwick en 1977. Les économistes écologiques, comme Herman Daly, contestent cette idée. Pour eux, le capital fabriqué ne peut pas remplacer indéfiniment la nature.</p>`,
    ecoles: `
<p><b>Wassily Leontief</b>, son professeur à Harvard, lui apprend à confronter les modèles aux chiffres.</p>
<p><b>John Maynard <a href="#eco-keynes">Keynes</a></b>, <b>Roy Harrod</b> et <b>Evsey Domar</b> fournissent le cadre qu’il transforme.</p>
<p><b>Trevor Swan</b>, économiste australien, publie la même année 1956 un modèle très proche, d’où le nom de modèle de Solow-Swan.</p>
<p><b>Paul <a href="#eco-samuelson">Samuelson</a></b>, son collègue et voisin de bureau au MIT, est son complice de toujours.</p>
<p><b>Joseph <a href="#eco-stiglitz">Stiglitz</a></b>, <b>George Akerlof</b>, <b>Peter Diamond</b> et <b>William Nordhaus</b>, ses anciens doctorants, recevront le prix Nobel.</p>
<p><b>Paul Romer</b> et <b>Robert <a href="#eco-lucas">Lucas</a></b> dépassent son modèle avec la croissance endogène.</p>`,
    source: {
      titre: "Robert Solow, « We’d Better Watch Out », The New York Times Book Review, 12 juillet 1987",
      texte: "On voit l’ère de l’informatique partout, sauf dans les statistiques de productivité.",
      notes: `
<p><b>Un paradoxe.</b> Les entreprises américaines s’équipent massivement d’ordinateurs dans les années 1980, mais la productivité progresse lentement. La phrase, glissée dans un compte rendu de livre, devient le « paradoxe de Solow ».</p>
<p><b>Ce qu’on en a tiré.</b> Une technique nouvelle ne produit ses effets qu’après une réorganisation des entreprises et des métiers. La productivité américaine accélère à la fin des années 1990.</p>
<p><b>Ce qu’on lui répond.</b> Certains jugent que les statistiques mesurent mal les gains de qualité et les services gratuits. D’autres pensent que les grandes inventions du passé, comme l’électricité, comptaient davantage.</p>`
    },
    quiz: [
      { q: "Selon le modèle de Solow, pourquoi accumuler des machines ne suffit-il pas à croître durablement ?",
        o: ["Parce que les machines coûtent toujours plus cher à fabriquer", "Parce que chaque machine supplémentaire rapporte moins que la précédente", "Parce que les travailleurs refusent d’utiliser les nouvelles machines", "Parce que l’État taxe davantage les entreprises qui investissent"], c: 1,
        e: "Ce sont les rendements décroissants du capital." },
      { q: "Selon Solow, qu’est-ce qui détermine le rythme de la croissance par habitant à long terme ?",
        o: ["Le taux d’épargne", "Le progrès technique", "La taille de la population", "Le niveau des impôts"], c: 1,
        e: "L’épargne élève le niveau de vie, pas son rythme de croissance." },
      { q: "Que mesure le « résidu de Solow » ?",
        o: ["La part de la production que l’État prélève chaque année", "La croissance qui ne s’explique ni par le capital ni par le travail", "La quantité de machines usées qu’il faut remplacer chaque année", "L’écart entre les salaires et la productivité du travail"], c: 1,
        e: "Abramovitz voyait dans un résidu semblable une « mesure de notre ignorance »." },
      { q: "Que dit le « paradoxe de Solow » de 1987 ?",
        o: ["L’informatique se voit partout, sauf dans les statistiques de productivité", "Les ordinateurs détruisent plus d’emplois qu’ils n’en créent", "Les pays pauvres adoptent les ordinateurs plus vite que les riches", "La productivité baisse quand les salaires augmentent trop vite"], c: 0,
        e: "Les gains ne sont apparus qu’à la fin des années 1990." }
    ],
    ouverte: {
      q: "Les entreprises investissent massivement dans l’intelligence artificielle. En vous appuyant sur les idées de Solow, expliquez ce que cette vague d’investissement peut apporter à la croissance d’un pays, et pourquoi ses effets pourraient tarder à apparaître dans les statistiques.",
      r: "Dans le modèle de Solow, l’investissement dans des machines, y compris des ordinateurs et des centres de données, augmente la production pendant un temps, mais ses rendements décroissent. Ce qui peut élever durablement le niveau de vie, c’est le progrès technique, c’est-à-dire la capacité à produire davantage avec les mêmes ressources. Si l’intelligence artificielle permet vraiment aux travailleurs d’être plus efficaces, elle apparaîtra dans le résidu, la productivité globale des facteurs. Le paradoxe de Solow invite pourtant à la prudence. Dans les années 1980, l’informatique se voyait partout sauf dans les statistiques, et il a fallu une dizaine d’années pour que les entreprises se réorganisent et que la productivité accélère. Il faut former les salariés, repenser les métiers et les processus, et les gains peuvent être mal mesurés, notamment pour les services gratuits ou la qualité. On peut aussi objecter que les gains pourraient rester concentrés dans quelques entreprises, ou que l’IA remplace des tâches sans créer beaucoup de valeur nouvelle, comme le soulignent des économistes comme Daron Acemoglu. La réponse dépendra moins de la technique elle-même que de la manière dont l’économie s’organisera autour d’elle."
    },
    lectures: [
      ["Accessible", "Robert Solow, discours de réception du prix Nobel, « Growth Theory and After », 1987."],
      ["Intermédiaire", "Robert Solow, Growth Theory, An Exposition, 1970."],
      ["Intermédiaire", "Charles Jones et Dietrich Vollrath, Introduction to Economic Growth, chapitre 2."],
      ["Recherche", "Robert Solow, « Technical Change and the Aggregate Production Function », Review of Economics and Statistics, 1957."]
    ],
    decouvrir: {
      questions: [
        { q: "Selon Solow, que se passe-t-il si un pays accumule toujours plus de machines sans progrès technique ?",
          o: ["Sa croissance s’accélère d’année en année", "Son chômage disparaît durablement", "Sa croissance par habitant finit par s’arrêter", "Sa monnaie gagne de la valeur chaque année"], c: 2,
          e: "Chaque machine supplémentaire rapporte moins que la précédente." },
        { q: "Pour quel travail Solow a-t-il reçu le prix Nobel en 1987 ?",
          o: ["La théorie de la croissance", "L’économie de la santé", "La théorie des jeux de stratégie", "La théorie de la monnaie"], c: 0,
          e: "Son modèle de 1956 et sa mesure du progrès technique de 1957." }
      ],
      duree: 5,
      html: `
<h3>Le professeur du MIT</h3>
<p>Robert Solow, né à New York en 1924, a enseigné au MIT pendant plus de soixante ans. Il reçoit le prix Nobel en 1987 pour ses travaux sur la croissance.</p>
${vieSolow}
<h3>Les machines ne suffisent pas</h3>
<p>Un ouvrier qui reçoit une première machine produit beaucoup plus. La dixième machine l’aide beaucoup moins. Pour Solow, un pays qui ne fait qu’accumuler des machines finit donc par cesser de croître par habitant. Arrive un moment où tout ce qu’il investit sert seulement à remplacer les machines usées et à équiper les nouveaux travailleurs. C’est l’état stationnaire.</p>
${courbe}
<h3>Le progrès technique, moteur du long terme</h3>
<p>Ce qui permet de s’enrichir durablement, c’est le progrès technique, autrement dit la capacité de produire davantage avec les mêmes ressources. En 1957, Solow mesure que l’essentiel de la hausse de la production par heure de travail aux États-Unis vient de ce progrès, et non de l’accumulation de capital.</p>
<h3>À retenir</h3>
<p>Le modèle de Solow reste le point de départ de toute réflexion sur la croissance. Le portrait complet présente ses idées et ce que ses critiques lui reprochent.</p>`,
      quiz: [0, 2]
    },
    resumes: {
      vie: "De Brooklyn à la guerre en Italie, puis au MIT pendant plus de soixante ans.",
      epoque: "La croissance d’après-guerre et le fil du rasoir de Harrod et Domar.",
      pensee: "Six étapes, du fil du rasoir au paradoxe de la productivité.",
      livres: "Des articles de 1956 et 1957 à Growth Theory.",
      cas: "La courbe de Phillips, Cambridge contre Cambridge, le Congrès en 2010.",
      objections: "Un progrès tombé du ciel, le capital agrégé, les institutions, les limites de la planète.",
      ecoles: "Leontief, Keynes et Harrod, Swan, Samuelson, ses doctorants, Romer et Lucas.",
      source: "L’informatique partout, sauf dans les statistiques.",
      quiz: "Quatre questions corrigées et une question sur l’intelligence artificielle.",
      lectures: "Quatre lectures classées par niveau."
    }
  };
})();
