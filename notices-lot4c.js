/* Œconomia — notices longues, lot 4 (c) : stagnation séculaire, asymétrie d'information */
(function () {
  const T = 'style="fill:var(--ink); font:600 13px Geist, sans-serif"';
  const S = 'style="fill:var(--ink-soft); font:500 11.5px Geist, sans-serif"';
  const M = 'style="fill:var(--ink-soft); font:500 11px \'Geist Mono\', monospace"';
  const fig = (h, body, caption, label) => `<figure class="schema"><svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;

  /* =====================================================================
     21. STAGNATION SÉCULAIRE
     ===================================================================== */
  const epargneInv = fig(340, (() => {
    const L = 90, R = 600, Top = 50, B = 270, X = (q) => L + q * (R - L) / 10, Y = (r) => 160 - r * 22;
    let s = `<text x="20" y="24" ${T}>Épargne et investissement désirés au plein emploi (schéma)</text>`;
    s += `<line x1="${L}" y1="${Top}" x2="${L}" y2="${B}" style="stroke:var(--ink-soft)"/>`;
    s += `<line x1="${L}" y1="${Y(0)}" x2="${R}" y2="${Y(0)}" style="stroke:var(--ink-soft); stroke-dasharray:4 4"/>`;
    s += `<text x="${L - 8}" y="${Y(0) + 4}" text-anchor="end" ${M}>0 %</text>`;
    s += `<text x="${L - 8}" y="${Top + 6}" text-anchor="end" ${M}>taux</text><text x="${L - 8}" y="${Top + 20}" text-anchor="end" ${M}>réel</text>`;
    s += `<text x="${R}" y="${B + 30}" text-anchor="end" ${M}>montants épargnés et investis</text>`;
    s += `<line x1="${X(1)}" y1="${Y(-2)}" x2="${X(8)}" y2="${Y(4.5)}" style="stroke:var(--note); stroke-width:2.5; opacity:.35"/>`;
    s += `<line x1="${X(1)}" y1="${Y(4.5)}" x2="${X(8)}" y2="${Y(-2)}" style="stroke:var(--serial); stroke-width:2.5; opacity:.35"/>`;
    s += `<line x1="${X(3)}" y1="${Y(-2)}" x2="${X(10)}" y2="${Y(4.5)}" style="stroke:var(--note); stroke-width:2.5"/>`;
    s += `<line x1="${X(0.2)}" y1="${Y(3)}" x2="${X(7)}" y2="${Y(-3.4)}" style="stroke:var(--serial); stroke-width:2.5"/>`;
    s += `<line x1="${X(4.5)}" y1="${Y(1.25)}" x2="${X(4.5)}" y2="${Y(4.3)}" style="stroke:var(--ink-soft); stroke-dasharray:2 3"/>`;
    s += `<circle cx="${X(4.5)}" cy="${Y(1.25)}" r="5" style="fill:var(--ink-soft)"/>`;
    s += `<text x="${X(4.5)}" y="${Y(4.3) - 6}" text-anchor="middle" ${S}>avant : taux d’équilibre positif</text>`;
    s += `<line x1="${X(4.27)}" y1="${Y(-0.83)}" x2="${X(4.27)}" y2="${Y(-4.1)}" style="stroke:var(--gold); stroke-dasharray:2 3"/>`;
    s += `<circle cx="${X(4.27)}" cy="${Y(-0.83)}" r="6" style="fill:var(--gold)"/>`;
    s += `<text x="${X(4.27)}" y="${Y(-4.1) + 14}" text-anchor="middle" style="fill:var(--ink); font:600 12px Geist, sans-serif">aujourd’hui : taux d’équilibre négatif</text>`;
    s += `<text x="${X(8.6)}" y="${Y(4.5) - 6}" style="fill:var(--note); font:700 12px Geist, sans-serif">Épargne →</text>`;
    s += `<text x="${X(0.3)}" y="${Y(3) - 8}" style="fill:var(--serial); font:700 12px Geist, sans-serif">Investissement ←</text>`;
    s += `<text x="20" y="326" ${S}>Plus d’épargne (vieillissement, inégalités) et moins d’investissement font baisser le taux naturel.</text>`;
    return s;
  })(), "Le cœur de l’hypothèse de Summers. Si le taux d’intérêt qui égalise épargne et investissement au plein emploi devient négatif, et que la banque centrale ne peut pas descendre assez bas, l’économie reste en dessous du plein emploi, ou n’y arrive qu’au prix de bulles financières.", "Courbes d’épargne et d’investissement se croisant sous zéro");

  const rstar = fig(260, (() => {
    const L = 70, R = 610, B = 210, X = (y) => L + (y - 1990) * (R - L) / 33, Y = (v) => B - (v + 1) * 32;
    const pts = [[1990, 3.6], [1995, 3.2], [2000, 3], [2005, 2.3], [2008, 1.6], [2010, 0.7], [2013, 0.3], [2016, 0.2], [2019, 0.3], [2021, 0.1], [2023, 0.8]];
    let s = `<text x="20" y="24" ${T}>Ordre de grandeur du taux naturel réel estimé, États-Unis (en %)</text>`;
    [-1, 0, 1, 2, 3, 4].forEach((v) => (s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v}</text>`));
    [1990, 2000, 2010, 2020].forEach((y) => (s += `<text x="${X(y)}" y="${B + 22}" text-anchor="middle" ${M}>${y}</text>`));
    s += `<polyline points="${pts.map(([y, v]) => `${X(y)},${Y(v)}`).join(" ")}" style="fill:none; stroke:var(--plum); stroke-width:2.5"/>`;
    s += `<text x="${X(2011)}" y="${Y(2.4)}" ${S}>Estimations du type Laubach-Williams :</text><text x="${X(2011)}" y="${Y(2.4) + 15}" ${S}>forte baisse, puis légère remontée</text>`;
    return s;
  })(), "Tracé schématique, arrondi, d’après les estimations du modèle Laubach-Williams publiées par la Réserve fédérale de New York. Ces estimations sont très incertaines et révisées régulièrement ; c’est la tendance, non le niveau exact, qui compte.", "Courbe descendante du taux naturel de 1990 à 2023");

  OEC.notices["stagnation-seculaire"] = {
    essentiel: [
      "La stagnation séculaire désigne une situation durable où l’épargne désirée dépasse l’investissement désiré au plein emploi, de sorte que le taux d’intérêt d’équilibre, le « taux naturel », devient très bas, voire négatif.",
      "La banque centrale ne pouvant guère descendre sous zéro, l’économie reste alors durablement en dessous de son potentiel, ou n’atteint le plein emploi qu’au prix de bulles financières et d’un endettement croissant.",
      "Formulée par Alvin Hansen en 1938 et relancée par Larry Summers en 2013, l’hypothèse a structuré le débat macroéconomique des années 2010. Le retour de l’inflation et des taux en 2022 a relancé la discussion sur sa portée."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : pourquoi la reprise ne vient-elle pas ?", html: `
<p>En décembre 1938, l’économiste de Harvard Alvin Hansen prononce son discours de président de l’American Economic Association. Les États-Unis sortent à peine d’une nouvelle récession, celle de 1937-1938, survenue avant même que l’économie ait retrouvé le plein emploi. Hansen avance une explication inquiétante. La croissance de la population ralentit, la frontière de l’Ouest est fermée (il n’y a plus de terres nouvelles à peupler et à équiper), et les grandes innovations gourmandes en capital, comme le chemin de fer, appartiennent au passé. Les occasions d’investir se raréfient, et l’économie risque de connaître ce qu’il appelle des « reprises maladives qui meurent dans l’œuf ».</p>
<p>Soixante-quinze ans plus tard, en novembre 2013, Larry <a href="#eco-summers">Summers</a>, ancien secrétaire au Trésor, reprend l’expression lors d’une conférence du FMI. Cinq ans après la crise de 2008, malgré des taux d’intérêt nuls et des achats massifs de titres par les banques centrales, la reprise reste molle dans tous les pays riches. Summers relève un détail troublant. Même avant la crise, en pleine bulle immobilière, la croissance n’avait rien eu de spectaculaire et l’inflation était restée sage. Et si le problème était plus profond qu’une crise financière ?</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Le taux naturel</h4>
<p>Dès 1898, le Suédois Knut Wicksell appelait « taux naturel » le taux d’intérêt qui égalise l’épargne et l’investissement au plein emploi, sans inflation ni déflation (<a href="#c-taux-naturel">voir taux naturel</a>). Si la banque centrale maintient son taux au-dessus, elle freine l’investissement, la demande manque et le chômage augmente. Si elle le maintient en dessous, l’économie surchauffe.</p>
<h4>2. Un taux naturel en baisse</h4>
<p>Depuis les années 1980, les taux d’intérêt réels à long terme ont baissé de plusieurs points de pourcentage dans tous les pays riches. Un taux réel, c’est le taux d’intérêt diminué de l’inflation. Un prêt à 5 % quand les prix montent de 2 % par an rapporte ainsi environ 3 % en termes réels. Les estimations du taux naturel, comme celles de Thomas Laubach et John Williams pour la Réserve fédérale, ou de Łukasz Rachel et Thomas Smith (2015) pour la Banque d’Angleterre, suggèrent qu’il est passé d’environ 3 % à moins de 1 % en termes réels, voire en dessous de zéro dans certaines régions.</p>
${rstar}
<h4>3. Pourquoi plus d’épargne ?</h4>
<p>Plusieurs forces ont poussé l’épargne désirée vers le haut. La première est le vieillissement de la population. Les 40-65 ans, qui mettent de l’argent de côté pour leur retraite, sont plus nombreux, et comme cette retraite dure plus longtemps, il faut épargner davantage pour la financer. La deuxième est la hausse des inégalités, car les ménages aisés épargnent une plus grande part de leur revenu. En 2005, Ben Bernanke a ajouté une autre source, la « surabondance mondiale d’épargne » venue d’Asie et des pays pétroliers, qui accumulaient des réserves après les crises de la fin des années 1990.</p>
<h4>4. Pourquoi moins d’investissement ?</h4>
<p>De l’autre côté de la balance, la demande d’investissement a faibli. Le ralentissement de la croissance de la population active réduit les besoins en bâtiments et en équipements. Les biens d’équipement, surtout informatiques, sont devenus beaucoup moins chers. Et les entreprises les plus valorisées, comme Google ou Facebook, ont besoin de bien moins de capital physique que les grandes entreprises industrielles d’autrefois.</p>
${epargneInv}
<h4>5. Le plancher des taux</h4>
<p>Si le taux naturel devient négatif, la banque centrale devrait fixer des taux réels encore plus bas. Avec une inflation faible, cela suppose des taux nominaux négatifs. Le taux affiché passe sous zéro, et c’est le prêteur qui paie pour placer son argent. Or il existe un plancher. Si les taux deviennent trop négatifs, les épargnants ont intérêt à retirer leur argent en billets, qui rapportent zéro. C’est la <a href="#c-trappe-liquidite">trappe à liquidité</a> de Keynes et Hicks, sous une forme moderne.</p>
<h4>6. Deux issues insatisfaisantes</h4>
<p>Summers en déduit que l’économie est prise dans un dilemme. Soit la demande reste insuffisante, et la croissance comme l’emploi restent sous leur potentiel. Soit le plein emploi est atteint grâce à des taux très bas qui alimentent des bulles d’actifs et l’endettement, comme la bulle immobilière américaine des années 2000. Dans les deux cas, la politique monétaire seule ne suffit pas.</p>
<h4>7. Le rôle de la politique budgétaire</h4>
<p>Pour sortir de ce dilemme, Summers privilégie l’investissement public, financé par l’emprunt. Olivier Blanchard le souligne dans son discours de président de l’American Economic Association en 2019. Si l’État emprunte à un taux inférieur à la croissance de l’économie, les intérêts à payer augmentent moins vite que le PIB, et le poids de la dette tend à diminuer de lui-même, pour peu que les autres dépenses soient couvertes par les impôts. Le coût budgétaire de la dette est alors faible, et l’investissement public peut absorber l’excès d’épargne sans créer de bulle (<a href="#c-r-g">voir r et g</a>).</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Le précédent japonais</h4>
<p>Le Japon a connu, depuis les années 1990, presque tous les symptômes décrits par Summers : population vieillissante et déclinante, taux d’intérêt nuls puis négatifs, inflation proche de zéro, croissance faible, dette publique très élevée. Le pays a longtemps servi d’avertissement pour le reste du monde. Une partie des économistes y voient pourtant moins un échec qu’une adaptation à une démographie déclinante, puisque le PIB par personne en âge de travailler y a progressé à peu près comme ailleurs.</p>
<h4>Les taux négatifs</h4>
<p>Entre 2012 et 2024, plusieurs banques centrales ont franchi la barre du zéro. Celle du Danemark a ouvert la voie en 2012, puis la Banque centrale européenne, la Banque nationale suisse, la banque centrale de Suède et la Banque du Japon ont à leur tour fixé des taux directeurs négatifs. Le taux directeur est le taux auquel la banque centrale prête aux banques ou rémunère leurs dépôts. Jamais encore il n’était descendu sous zéro dans les grands pays. La BNS a maintenu un taux de −0,75 % de janvier 2015 à juin 2022. Des États, dont l’Allemagne et la Suisse, ont même pu emprunter à dix ans à des taux négatifs, ce qui revient à dire que les investisseurs payaient pour leur prêter.</p>
<h4>Le retournement de 2022</h4>
<p>Avec le retour de l’inflation en 2021-2022, les banques centrales ont relevé leurs taux à un rythme inédit depuis les années 1980. Les taux à long terme ont fortement remonté. Ce retournement a reçu deux lectures. Pour certains, il réfute la stagnation séculaire. Pour d’autres, dont Summers lui-même, il montre surtout que de forts déficits publics, qui absorbent une partie de l’épargne, et les besoins d’investissement de la transition énergétique ont pu faire remonter le taux naturel. La question reste ouverte.</p>` }
    ],
    cas: [
      { titre: "Hansen démenti par l’après-guerre", html: `
<p>Les faits ont balayé les craintes d’Alvin Hansen. Après 1945, les États-Unis et l’Europe connaissent la plus forte croissance de leur histoire. La guerre a créé une demande massive, le baby-boom a relancé la croissance démographique, la reconstruction et les nouvelles industries (automobile, électroménager, aviation) ont absorbé une épargne considérable. Les critiques de Summers aiment rappeler ce précédent. Prédire l’épuisement des occasions d’investir, soulignent-ils, s’est déjà révélé faux une fois.</p>` },
      { titre: "La Suisse et ses taux négatifs", html: `
<p>La Suisse a vécu de manière particulièrement aiguë les symptômes de la stagnation séculaire, combinés à l’attrait du franc comme valeur refuge. En janvier 2015, la BNS abandonne le cours plancher de 1,20 franc pour un euro, un seuil qu’elle défendait depuis 2011 en achetant des euros, et fixe son taux directeur à −0,75 %, l’un des plus bas du monde. Les caisses de pension, qui doivent servir des rentes garanties, voient fondre leurs rendements obligataires. Elles réduisent peu à peu leurs taux de conversion, c’est-à-dire la part du capital de retraite versée chaque année sous forme de rente. Les prix immobiliers montent fortement. Dès 2013, la BNS avait obtenu l’activation du volant anticyclique de fonds propres, une réserve de capital supplémentaire exigée des banques sur les prêts hypothécaires, pour freiner le crédit. L’épisode illustre les effets secondaires des taux très bas sur l’épargne retraite et l’immobilier.</p>` },
      { titre: "L’offre contre la demande : Gordon", html: `
<p>Robert Gordon, de l’université Northwestern, propose une autre version de la stagnation séculaire, centrée sur l’offre. Dans The Rise and Fall of American Growth (2016), il soutient que les grandes inventions de 1870-1970, électricité, moteur à combustion, eau courante, téléphone, ont transformé la vie quotidienne bien plus profondément que l’informatique. Selon lui, la croissance de la productivité ralentit parce que les innovations les plus transformatrices sont derrière nous. À cela s’ajoutent des « vents contraires » : démographie, plafonnement de l’éducation, inégalités, dette. Pour Gordon, aucune politique de demande ne peut corriger ce ralentissement.</p>` }
    ],
    objections: `
<h4>1. Un cycle de dette, pas une stagnation</h4>
<p>Kenneth Rogoff a soutenu que la faiblesse des années 2010 s’explique par le « supercycle de la dette » qui suit toutes les grandes crises financières, et non par des forces durables. Une fois les bilans assainis, la croissance revient. Pour ses partisans, la remontée de l’inflation et des taux en 2021-2022 va dans ce sens.</p>
<h4>2. Les taux bas sont une cause, pas une conséquence</h4>
<p>La Banque des règlements internationales, avec Claudio Borio, conteste l’idée que le taux naturel soit fixé par l’épargne et l’investissement indépendamment de la politique monétaire. Selon elle, des taux maintenus trop bas trop longtemps favoriseraient les cycles financiers, les bulles et la survie d’entreprises peu productives, qui à leur tour ralentissent la croissance.</p>
<h4>3. Le taux naturel est inobservable</h4>
<p>Les estimations du taux naturel sont très imprécises, avec des intervalles de confiance de plusieurs points de pourcentage. Fonder la politique économique sur une variable aussi mal mesurée revient un peu à naviguer dans le brouillard.</p>
<h4>4. L’innovation n’a pas dit son dernier mot</h4>
<p>Les optimistes technologiques, comme Erik Brynjolfsson et Andrew McAfee, jugent que les gains de productivité de l’informatique et de l’intelligence artificielle sont mal mesurés ou encore à venir. À leurs yeux, le pessimisme de Gordon répéterait celui de Hansen, que l’après-guerre avait démenti.</p>`,
    ecoles: `
<p><b>Wicksell</b> définit le taux naturel en 1898.</p>
<p><b><a href="#eco-keynes">Keynes</a></b> montre que l’économie peut rester durablement en sous-emploi.</p>
<p><b>Alvin Hansen</b>, principal diffuseur de Keynes aux États-Unis, formule la stagnation séculaire en 1938.</p>
<p><b><a href="#eco-summers">Summers</a></b> la relance en 2013 ; <a href="#eco-krugman">Krugman</a> la soutient.</p>
<p><b>Robert Gordon</b> en propose une version fondée sur l’offre et la productivité.</p>
<p><b>Rogoff</b> et la BRI la contestent, au nom du cycle de la dette ou des effets pervers des taux bas.</p>`,
    source: {
      titre: "Alvin Hansen, « Economic Progress and Declining Population Growth », American Economic Review, 1939",
      texte: "C’est là l’essence de la stagnation séculaire : des reprises maladives qui meurent dans l’œuf, et des dépressions qui se nourrissent d’elles-mêmes et laissent un noyau dur et apparemment inamovible de chômage.",
      notes: `
<p><b>Le contexte.</b> Le discours de Hansen est prononcé en décembre 1938, après la rechute de 1937-1938, et publié en mars 1939. Le chômage américain dépasse encore 15 %. Hansen, d’abord sceptique envers Keynes, est devenu son principal interprète aux États-Unis.</p>
<p><b>L’argument démographique.</b> Hansen attribue une part importante de l’investissement du XIXe siècle à la croissance de la population et à l’expansion territoriale. Leur ralentissement réduirait durablement les occasions d’investir.</p>
<p><b>Ce que Summers a repris.</b> Summers cite cette phrase pour décrire la reprise lente après 2008. Il y ajoute ce que Hansen ne pouvait pas voir : la contrainte du plancher des taux et le risque de bulles financières comme substitut à la demande manquante.</p>`
    },
    quiz: [
      { q: "Qu’est-ce que la stagnation séculaire au sens de Summers ?",
        o: ["Une baisse durable de la population, qui réduit la demande de biens", "Un taux d’intérêt de plein emploi très bas, voire négatif", "Une inflation durable qui érode peu à peu le pouvoir d’achat des ménages", "Un ralentissement des exportations qui freine l’industrie du pays"], c: 1,
        e: "L’excès d’épargne désirée sur l’investissement désiré pousse le taux naturel vers zéro ou en dessous." },
      { q: "Lequel de ces facteurs pousse l’épargne désirée à la hausse ?",
        o: ["La baisse de l’espérance de vie, qui raccourcit la période de retraite", "Le vieillissement de la population et la hausse des inégalités", "La baisse des revenus des plus riches, qui sont les plus gros épargnants", "La hausse des naissances, qui augmente la part des jeunes ménages qui empruntent"], c: 1,
        e: "Les ménages proches de la retraite et les plus aisés épargnent davantage, ce qui augmente l’épargne totale." },
      { q: "Pourquoi la banque centrale ne peut-elle pas simplement fixer des taux très négatifs ?",
        o: ["Parce que cela provoquerait aussitôt une hyperinflation incontrôlable", "Parce que l’on pourrait garder ses billets, qui rapportent zéro", "Parce que les banques refuseraient de prêter à des taux aussi bas", "Parce que l’inflation trop faible l’empêche de modifier ses taux"], c: 1,
        e: "L’existence des billets crée un plancher aux taux nominaux, un peu en dessous de zéro." },
      { q: "Quelle est la version « par l’offre » de la stagnation séculaire défendue par Robert Gordon ?",
        o: ["Le manque de demande des ménages et des entreprises", "L’épuisement des grandes innovations transformatrices", "La hausse des impôts sur les entreprises et les ménages", "Le protectionnisme qui ferme les marchés étrangers"], c: 1,
        e: "Pour Gordon, les inventions de 1870-1970 ont transformé la vie bien plus que l’informatique ; la productivité ralentit donc durablement." },
      { q: "Quel taux négatif la BNS a-t-elle appliqué de janvier 2015 à juin 2022 ?",
        o: ["0 %", "−0,25 %", "−0,75 %", "−2 %"], c: 2,
        e: "Le taux de −0,75 %, l’un des plus bas du monde, a été maintenu de janvier 2015 à juin 2022." }
    ],
    transfert: { q: "Dans un pays où la population vieillit vite, les taux d’intérêt restent proches de zéro pendant vingt ans malgré une banque centrale très active. Quelle politique Summers recommanderait-il ?",
      o: ["Davantage d’investissement public, par exemple dans les infrastructures", "Une hausse rapide des taux d’intérêt pour sortir de la zone zéro", "Une réduction de la dépense publique afin de rassurer les épargnants et les marchés", "Une hausse des droits de douane pour protéger l’industrie locale"], c: 0,
      e: "Quand la politique monétaire bute sur le plancher des taux, l’investissement public peut absorber l’excès d’épargne." },
    ouverte: {
      q: "Un pays riche dont la population vieillit, dont l’épargne est élevée et la dette publique faible, comme l’Allemagne ou la Suisse, devrait-il emprunter davantage pour investir, comme le recommande Summers ?",
      r: "Les arguments en faveur sont réels : ces États empruntent à des taux bas, les besoins d’investissement sont importants (transition énergétique, transports, logement, défense), et leur dette publique est parmi les plus faibles des pays riches. Mais tous deux se sont donné un « frein à l’endettement » inscrit dans la Constitution, en 2001 pour la Suisse et en 2009 pour l’Allemagne, qui limite les déficits structurels. Ses défenseurs soulignent qu’il protège des dérives budgétaires et que la remontée des taux depuis 2022 a réduit l’argument de la dette gratuite. Ses critiques jugent qu’il a conduit à négliger les infrastructures. En 2025, l’Allemagne a d’ailleurs assoupli sa règle pour financer la défense et un grand fonds d’investissement. Beaucoup d’économistes proposent une « règle d’or », qui exclurait l’investissement public du calcul du déficit, plutôt que l’abandon de toute règle. Le débat illustre la tension entre prudence budgétaire et théorie de la stagnation séculaire."
    },
    lectures: [
      ["Accessible", "Lawrence Summers, « The Age of Secular Stagnation », Foreign Affairs, mars-avril 2016."],
      ["Accessible", "Coen Teulings et Richard Baldwin (dir.), Secular Stagnation: Facts, Causes and Cures, livre électronique du CEPR, 2014, en accès libre."],
      ["Intermédiaire", "Robert Gordon, The Rise and Fall of American Growth, 2016, introduction et conclusion."],
      ["Intermédiaire", "Olivier Blanchard, « Public Debt and Low Interest Rates », American Economic Review, 2019."],
      ["Recherche", "Alvin Hansen, « Economic Progress and Declining Population Growth », American Economic Review, 1939 ; Łukasz Rachel et Thomas Smith, « Secular Drivers of the Global Real Interest Rate », Banque d’Angleterre, 2015."]
    ],
    decouvrir: {
      questions: [
        { q: "Selon Summers, pourquoi les ménages veulent-ils épargner davantage ?",
          o: ["Parce qu’ils vivent plus longtemps et que les riches épargnent davantage", "Parce que les taux d’intérêt sont très élevés et rémunèrent bien l’épargne", "Parce que les impôts sur l’épargne ont fortement augmenté depuis vingt ans", "Parce que les prix baissent partout et que les salaires augmentent vite"], c: 0,
          e: "Vieillissement et inégalités poussent l’épargne désirée à la hausse." },
        { q: "Pourquoi les entreprises investissent-elles moins, selon cette thèse ?",
          o: ["Parce que les machines coûtent moins cher et que la population active croît moins", "Parce que les taux d’intérêt sont trop élevés et renchérissent les emprunts", "Parce que la loi limite l’investissement des entreprises privées depuis la crise", "Parce que les consommateurs achètent trop et épuisent les stocks des magasins avant que les usines ne produisent"], c: 0,
          e: "Trop d’épargne et pas assez d’investissement poussent le taux d’intérêt vers zéro." }
      ],
      duree: 5,
      html: `
<h3>Un malade qui ne se remet pas</h3>
<p>En 2013, cinq ans ont passé depuis la grande crise financière. Les banques sont sauvées, les taux d’intérêt sont à zéro, et les banques centrales ont acheté des montagnes de dettes. Avec un tel traitement, le malade devrait courir partout. Or, dans la plupart des pays riches, il se traîne encore entre le lit et le fauteuil.</p>
<p>Cette année-là, l’économiste américain Larry <a href="#eco-summers">Summers</a> pose une question dérangeante. Et si ce n’étaient pas les séquelles de la crise, mais une fatigue plus ancienne ? Il reprend pour cela une expression de 1938, la <b>stagnation séculaire</b>. « Séculaire » ne veut pas dire ici que cela dure cent ans, mais que le problème s’installe sur le long terme.</p>
<h3>Trop d’épargne, pas assez de projets</h3>
<p>Pour comprendre, prenons deux personnes. Monique a 55 ans et sait qu’elle vivra sans doute jusqu’à 90 ans. Elle met donc de côté tout ce qu’elle peut pour sa retraite. Hugo, lui, crée une entreprise. Son grand-père aurait dû emprunter pour bâtir une usine et la remplir de machines, alors qu’il lui suffit de trois ordinateurs et d’une connexion à internet. Monique a beaucoup d’argent à prêter ; Hugo n’en a presque pas besoin.</p>
<p>Multiplions cette scène par des millions. Du côté de l’épargne, on vit plus longtemps, et les plus riches, qui mettent beaucoup de côté, sont devenus plus riches encore. Du côté des projets, les machines coûtent moins cher, et comme la population active augmente moins vite, il y a moins de bureaux et de logements à construire. Pour que l’argent de Monique trouve quand même preneur, il faudrait que le taux d’intérêt baisse beaucoup, parfois en dessous de zéro. Or une banque centrale ne peut pas aller très loin dans cette direction (voir <a href="#c-trappe-liquidite">trappe à liquidité</a>).</p>
${epargneInv}
<p>Une partie de l’argent reste donc inutilisée, et l’économie tourne au ralenti. Ou alors il se précipite sur l’immobilier et sur la bourse, et l’on fabrique une bulle. Pour Summers, le meilleur remède serait que l’État emprunte cette épargne et construise des écoles, des trains ou des réseaux électriques.</p>
<h3>Une peur déjà démentie une fois</h3>
<p>Il faut toutefois se méfier des prophéties. Celui qui avait inventé l’expression en 1938, Alvin Hansen, pensait lui aussi que les grandes occasions d’investir appartenaient au passé. Quelques années plus tard commençaient le baby-boom et la plus forte croissance que les pays riches aient connue.</p>
<p>Depuis 2022, la question est de nouveau ouverte. Les prix ont flambé, les taux sont remontés, et certains y voient la preuve que Summers s’était trompé. D’autres répondent que ce sont justement les grosses dépenses des États et les besoins de la transition énergétique qui ont absorbé l’épargne en trop.</p>
<h3>À retenir</h3>
<p>Selon cette thèse, une économie peut rester longtemps au ralenti parce que l’on veut y épargner plus que l’on ne veut y investir. Elle éclaire bien les années qui ont suivi 2008, mais rien ne dit qu’elle décrive l’avenir.</p>`,
      quiz: [0, 2]
    },
    resumes: {
      depart: "Hansen en 1938, Summers en 2013 : pourquoi la reprise ne vient pas.",
      raisonnement: "Sept étapes, du taux naturel de Wicksell au rôle de l’investissement public.",
      preuves: "Le précédent japonais, les taux négatifs, le retournement de 2022.",
      cas: "Hansen démenti par l’après-guerre, la Suisse et ses taux négatifs, la version de Gordon.",
      objections: "Le cycle de la dette, la critique de la BRI, un taux inobservable, l’innovation à venir.",
      ecoles: "Wicksell, Keynes, Hansen, Summers et Krugman, Gordon, Rogoff et la BRI.",
      source: "Hansen, 1939 : des reprises maladives qui meurent dans l’œuf.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Cinq lectures classées par niveau."
    }
  };

  /* =====================================================================
     22. ASYMÉTRIE D'INFORMATION
     ===================================================================== */
  const spirale = fig(316, (() => {
    const L = 80, B = 240, w = 70;
    const rounds = [[0, 6000, "toutes les voitures"], [1, 4500, "les bonnes partent"], [2, 3375, ""], [3, 2531, ""], [4, 1898, "il ne reste que des citrons"]];
    let s = `<text x="20" y="24" ${T}>La spirale du marché des « citrons » (exemple chiffré simplifié)</text>`;
    rounds.forEach(([i, p, lab]) => {
      const x = L + i * 110, h = p / 6000 * 170;
      s += `<rect x="${x}" y="${B - h}" width="${w}" height="${h}" rx="4" style="fill:${i === 4 ? "var(--serial)" : "var(--note)"}; opacity:${1 - i * 0.12}"/>`;
      s += `<text x="${x + w / 2}" y="${B - h - 8}" text-anchor="middle" style="fill:var(--ink); font:600 12px 'Geist Mono', monospace">${p.toLocaleString("fr-CH")}</text>`;
      s += `<text x="${x + w / 2}" y="${B + 18}" text-anchor="middle" ${M}>tour ${i + 1}</text>`;
      if (lab) s += `<text x="${x + w / 2}" y="${B + 34}" text-anchor="middle" ${S}>${lab}</text>`;
    });
    s += `<text x="20" y="306" ${S}>Prix offert par l’acheteur (en francs) : à chaque tour, il ne paie que la valeur moyenne des voitures encore en vente.</text>`;
    return s;
  })(), "Exemple illustratif : l’acheteur offre la valeur moyenne des voitures en vente. Les vendeurs dont la voiture vaut plus se retirent ; la moyenne baisse ; l’acheteur baisse son prix (ici d’un quart à chaque tour), et ainsi de suite. Dans le cas extrême du modèle d’Akerlof, le marché disparaît entièrement.", "Barres décroissantes montrant le prix offert à chaque tour");

  const solutions = fig(250, (() => {
    const items = [["Signal", "Le mieux informé prouve sa qualité par un geste coûteux", "diplôme, garantie", "var(--note)"], ["Filtrage", "Le moins informé propose des choix qui font se révéler l’autre", "franchises", "var(--plum)"], ["Réputation", "Les échanges répétés rendent la tricherie coûteuse", "avis en ligne", "var(--gold)"], ["Obligation", "La loi impose l’information ou la participation", "LAMal", "var(--serial)"]];
    let s = `<text x="20" y="24" ${T}>Quatre manières de surmonter l’asymétrie d’information</text>`;
    items.forEach(([n, d, ex, col], i) => {
      const x = 20 + i * 155;
      s += `<rect x="${x}" y="44" width="145" height="180" rx="10" style="fill:var(--card); stroke:${col}; stroke-width:2"/>`;
      s += `<text x="${x + 72}" y="72" text-anchor="middle" style="fill:${col}; font:700 15px Geist, sans-serif">${n}</text>`;
      const words = d.split(" "); let line = "", ly = 100;
      words.forEach((wd) => { if ((line + wd).length > 22) { s += `<text x="${x + 72}" y="${ly}" text-anchor="middle" ${S}>${line.trim()}</text>`; ly += 16; line = ""; } line += wd + " "; });
      s += `<text x="${x + 72}" y="${ly}" text-anchor="middle" ${S}>${line.trim()}</text>`;
      s += `<text x="${x + 72}" y="206" text-anchor="middle" ${M}>${ex}</text>`;
    });
    return s;
  })(), "Spence (1973) a étudié le signal ; Rothschild et Stiglitz (1976) le filtrage ; la théorie des jeux répétés explique le rôle de la réputation ; l’obligation d’assurance répond à la sélection adverse quand les autres solutions échouent.", "Quatre cartes : signal, filtrage, réputation, obligation");

  OEC.notices["asymetrie-information"] = {
    essentiel: [
      "Il y a asymétrie d’information quand une partie à un échange en sait plus que l’autre : le vendeur d’une voiture d’occasion sur son état, l’assuré sur sa santé, l’emprunteur sur son projet, le salarié sur ses efforts.",
      "Elle provoque deux problèmes. La sélection adverse, avant le contrat : les « mauvais » risques ou produits chassent les bons, et le marché peut disparaître. L’aléa moral, après le contrat : la partie protégée change de comportement à l’insu de l’autre.",
      "George Akerlof, Michael Spence et Joseph Stiglitz ont reçu le prix Nobel en 2001 pour ces travaux. Ils expliquent l’existence des garanties, des diplômes, des franchises, des notes en ligne, et justifient certaines obligations légales comme l’assurance maladie obligatoire."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : pourquoi une voiture presque neuve perd-elle tant de valeur ?", html: `
<p>Une voiture achetée neuve et revendue quelques semaines plus tard perd une part importante de son prix, alors qu’elle n’a presque pas roulé. Pourquoi ? À la fin des années 1960, un jeune économiste de Berkeley, George Akerlof, propose une réponse. L’acheteur d’une voiture d’occasion ne peut pas savoir si elle est bonne ou si c’est un « citron », l’expression américaine pour une voiture défectueuse. Et il se demande pourquoi le propriétaire s’en sépare si vite.</p>
<p>Son article, « The Market for “Lemons” », est refusé par trois revues. L’American Economic Review et la Review of Economic Studies le jugent trivial. Le Journal of Political Economy, lui, le rejette parce que, si l’argument était juste, l’économie ne serait plus la même. Il paraît finalement en 1970 dans le Quarterly Journal of Economics et vaudra à son auteur le prix Nobel, trente et un ans plus tard.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Une information inégale</h4>
<p>Le modèle de concurrence parfaite, celui des manuels, met en scène de nombreux acheteurs et vendeurs qui échangent un même bien, et dont chacun connaît parfaitement la qualité de ce qui est échangé. Akerlof relâche cette hypothèse sur un seul point. Le vendeur d’une voiture d’occasion connaît son état, l’acheteur non. Ce petit changement suffit à bouleverser le résultat.</p>
<h4>2. Le prix moyen</h4>
<p>Faute de pouvoir distinguer les bonnes voitures des mauvaises, l’acheteur est prêt à payer la valeur moyenne de celles qui sont en vente. Mais à ce prix, les propriétaires de bonnes voitures sont perdants, puisque leur véhicule vaut plus que la moyenne, et ils préfèrent le garder. Seules restent en vente les voitures de qualité inférieure à la moyenne.</p>
<h4>3. La spirale</h4>
<p>Les acheteurs, qui anticipent ce comportement, baissent leur prix. De nouveaux vendeurs se retirent, et la qualité moyenne baisse encore. Dans le cas extrême du modèle, le marché disparaît entièrement, alors que des échanges mutuellement avantageux étaient possibles. C’est la <b>sélection adverse</b>. Parce que l’acheteur est mal informé, ce sont les mauvais produits qui restent sur le marché et les bons qui en sortent. Akerlof rapproche ce mécanisme de la loi de Gresham, selon laquelle la mauvaise monnaie chasse la bonne (quand deux pièces de même valeur officielle circulent, chacun garde la plus riche en métal précieux et dépense l’autre).</p>
${spirale}
<h4>4. L’assurance</h4>
<p>Le même mécanisme s’applique à l’assurance. Si un assureur fixe une prime (le prix de l’assurance) égale au coût moyen des assurés, son offre attire surtout les personnes qui se savent à risque élevé. Il doit alors relever ses primes, ce qui fait fuir les personnes à faible risque, et ainsi de suite. Akerlof en donne un exemple. Aux États-Unis, avant la création en 1965 de Medicare, l’assurance maladie publique des personnes âgées, les plus de 65 ans avaient beaucoup de mal à s’assurer contre la maladie.</p>
<h4>5. Le signal</h4>
<p>Michael Spence (1973) étudie une parade. La partie bien informée peut envoyer un signal coûteux qui prouve sa qualité. Son exemple est le diplôme. Même si les études n’augmentaient pas la productivité, elles serviraient à la signaler, à condition qu’elles soient plus faciles, donc moins coûteuses, pour les candidats les plus capables. Les garanties offertes par un vendeur jouent le même rôle, car seul celui qui est sûr de son produit peut se permettre de le garantir.</p>
<h4>6. Le filtrage</h4>
<p>Michael Rothschild et Joseph <a href="#eco-stiglitz">Stiglitz</a> (1976) étudient la réponse de la partie mal informée. Celle-ci peut proposer plusieurs contrats, conçus pour que chacun choisisse celui qui lui correspond et révèle ainsi son type. Un assureur propose par exemple un contrat avec une franchise élevée (la part des frais que l’assuré paie lui-même chaque année) et une prime basse, qui attire les personnes qui se savent en bonne santé, et un contrat sans franchise et plus cher, choisi par celles qui prévoient des dépenses.</p>
<h4>7. L’aléa moral</h4>
<p>Le second problème surgit après la signature du contrat. La partie protégée peut alors changer de comportement sans que l’autre puisse le vérifier (<a href="#c-alea-moral">voir aléa moral</a>). L’assuré contre le vol ferme moins bien sa porte ; le salarié payé à l’heure ralentit son effort ; la banque qui sait qu’elle sera sauvée prend plus de risques. Carl Shapiro et Joseph Stiglitz (1984) en tirent une explication du chômage. Dans leur modèle, les entreprises paient des salaires supérieurs à celui qui égaliserait l’offre et la demande de travail. Perdre son emploi coûte alors cher au salarié, et la menace de licenciement le dissuade de relâcher son effort. Le revers de la médaille, c’est qu’à ce salaire, des personnes prêtes à travailler ne trouvent pas d’emploi.</p>
<h4>8. Le rationnement du crédit</h4>
<p>Joseph Stiglitz et Andrew Weiss (1981) montrent qu’une banque n’a pas intérêt à augmenter ses taux pour équilibrer l’offre et la demande de crédit. Un emprunteur prudent renonce à un crédit trop cher, alors que celui dont le projet est risqué accepte plus volontiers un taux élevé, puisqu’en cas d’échec il ne pourra de toute façon pas tout rembourser. Des taux plus élevés attirent donc les projets les plus risqués et poussent les autres emprunteurs à prendre plus de risques. Plutôt que de monter ses taux, la banque préfère donc refuser certains crédits, et le marché du crédit peut rester durablement en déséquilibre.</p>
${solutions}` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Les camionnettes d’occasion</h4>
<p>Tester la théorie n’est pas simple, car il faut mesurer justement la qualité que les acheteurs ignorent. En 1982, Eric Bond étudie le marché des camionnettes d’occasion aux États-Unis et ne trouve pas que les véhicules revendus soient plus souvent réparés que les autres. Les mécanismes de garantie, de réputation des vendeurs et d’inspection semblent limiter le problème sur ce marché. Le modèle d’Akerlof décrit un risque, pas une fatalité.</p>
<h4>Les rentes viagères</h4>
<p>Amy Finkelstein et James Poterba (2004) étudient les rentes viagères vendues au Royaume-Uni. Une rente viagère verse un revenu tant que l’on vit. Or les personnes qui en achètent vivent effectivement plus longtemps que la moyenne, et celles qui choisissent des contrats plus protecteurs vivent plus longtemps encore. Les auteurs y voient la sélection adverse prévue par la théorie, chacun utilisant ce qu’il sait de sa propre santé.</p>
<h4>La spirale de Harvard</h4>
<p>David Cutler et Sarah Reber (1998) documentent une spirale de sélection adverse dans l’assurance santé des employés de l’université Harvard. En 1995, l’université décide que les salariés paieront eux-mêmes la différence de prix entre les contrats. Les plus jeunes et les plus sains quittent alors le contrat le plus généreux, dont le prix augmente. En trois ans, ce contrat disparaît. Le cas est devenu un exemple d’école.</p>` }
    ],
    cas: [
      { titre: "L’assurance maladie obligatoire en Suisse", html: `
<p>Jusqu’en 1995, l’assurance maladie était facultative en Suisse, même si la grande majorité de la population était assurée. Les caisses pouvaient refuser des personnes ou imposer des réserves pour les maladies existantes, et les primes augmentaient avec l’âge d’entrée. La loi sur l’assurance maladie (LAMal), acceptée en votation en 1994 et entrée en vigueur en 1996, change la donne. Elle rend l’assurance de base obligatoire, oblige les caisses à accepter tout le monde et impose des primes identiques pour tous les adultes d’une même caisse et d’une même région (avec un rabais possible pour les 19 à 25 ans). L’obligation empêche la spirale de sélection adverse, puisque les personnes en bonne santé ne peuvent plus quitter l’assurance. Reste la chasse aux bons risques, que limite la compensation des risques, renforcée depuis. Les caisses qui assurent beaucoup de personnes jeunes et en bonne santé versent de l’argent à celles qui assurent des personnes âgées ou malades. Les franchises à option, de 300 à 2 500 francs, sont un mécanisme de filtrage à la Rothschild-Stiglitz.</p>` },
      { titre: "Les notes en ligne", html: `
<p>Comment acheter en confiance à un inconnu sur internet ? Dès ses débuts, eBay met en place un système d’évaluations publiques des vendeurs. Les recherches de Paul Resnick et Richard Zeckhauser montrent que les vendeurs bien notés vendent plus et, selon plusieurs études, à des prix un peu plus élevés. La réputation, accumulée au fil des échanges, remplace l’information qui manque. Airbnb, Uber ou les plateformes de livraison ont ensuite généralisé le système, qui a toutefois ses limites : notes gonflées, faux avis, difficultés pour les nouveaux vendeurs à se faire une réputation.</p>` },
      { titre: "La crise des subprimes", html: `
<p>La titrisation, qui consiste à regrouper des crédits et à les revendre sous forme de titres, a créé des asymétries d’information en cascade. En amont, le courtier qui accordait un crédit immobilier ne gardait pas le risque, et avait donc peu d’intérêt à vérifier la solvabilité de l’emprunteur. En aval, les acheteurs des titres ne pouvaient pas examiner les milliers de crédits qu’ils contenaient et se fiaient aux agences de notation, elles-mêmes payées par les émetteurs. Quand les défauts se sont multipliés, plus personne ne savait quels titres étaient sains, et le marché s’est figé, comme celui des citrons d’Akerlof.</p>` }
    ],
    objections: `
<h4>1. Le marché trouve souvent des solutions</h4>
<p>Les économistes de l’école de Chicago soulignent que garanties, marques, réputations, intermédiaires spécialisés et inspections indépendantes répondent largement au problème. Après tout, font-ils valoir, les marchés des voitures d’occasion n’ont pas disparu. À leurs yeux, l’asymétrie d’information n’est pas en soi une raison d’intervention publique.</p>
<h4>2. L’intervention publique a aussi ses asymétries</h4>
<p>L’État qui réglemente est lui-même moins bien informé que les entreprises réglementées. Il peut aussi être capturé par elles, c’est-à-dire finir par servir leurs intérêts plutôt que l’intérêt général, comme l’a soutenu George Stigler en 1971. Corriger une asymétrie d’information par une réglementation peut en créer une autre.</p>
<h4>3. Le signal est-il un gaspillage ?</h4>
<p>Si les diplômes ne servent qu’à signaler les capacités, comme dans le modèle de Spence, une partie importante des dépenses d’éducation est socialement inutile. C’est la thèse défendue par Bryan Caplan en 2018. La plupart des études empiriques trouvent pourtant que l’éducation augmente vraiment la productivité ; la part du signal reste discutée.</p>
<h4>4. L’information n’est pas toujours le vrai problème</h4>
<p>L’économie comportementale montre que, même bien informés, les individus font des erreurs : ils sous-estiment les risques ou surestiment leur propre santé. Certaines sélections observées en assurance s’expliquent autant par l’aversion au risque que par l’information privée.</p>`,
    ecoles: `
<p><b>Kenneth Arrow</b> (1963) ouvre la voie en étudiant les problèmes d’information dans l’assurance santé.</p>
<p><b>George Akerlof</b> (1970) formalise la sélection adverse avec les « citrons ».</p>
<p><b>Michael Spence</b> (1973) étudie le signal.</p>
<p><b>Joseph Stiglitz</b>, avec Rothschild, Weiss et Shapiro, applique ces idées à l’assurance, au crédit et au chômage.</p>
<p><b><a href="#eco-hayek">Hayek</a></b> voyait au contraire dans le marché le meilleur moyen de mobiliser l’information dispersée.</p>
<p><b>Jean Tirole</b> et la théorie des contrats et de la réglementation prolongent ces travaux.</p>`,
    source: {
      titre: "George Akerlof, « The Market for “Lemons”: Quality Uncertainty and the Market Mechanism », Quarterly Journal of Economics, 1970",
      texte: "La présence de personnes désireuses de faire passer de mauvaises marchandises pour de bonnes tend à évincer le commerce légitime.",
      notes: `
<p><b>Le contexte.</b> Akerlof présente son modèle comme une explication de nombreuses institutions : garanties, marques, chaînes, licences professionnelles. Il les interprète comme des réponses du marché ou de la société à l’incertitude sur la qualité.</p>
<p><b>Le coût de la malhonnêteté.</b> La phrase souligne un point souvent oublié : le coût de la tromperie ne se limite pas à ce que perd l’acheteur trompé. Il inclut les échanges honnêtes qui n’ont pas lieu, parce que la méfiance chasse les vendeurs de qualité.</p>
<p><b>Les pays en développement.</b> Akerlof applique son modèle aux pays en développement, où le crédit et le commerce reposent souvent sur des liens de confiance familiaux ou communautaires faute d’institutions qui garantissent la qualité et l’honnêteté. Il rejoint là les travaux sur le rôle des <a href="#c-institutions-inclusives">institutions</a>.</p>`
    },
    quiz: [
      { q: "Qu’est-ce que la sélection adverse ?",
        o: ["Le choix délibéré des pires produits par des acheteurs mal intentionnés pour payer moins", "Le mécanisme par lequel l’information cachée avant le contrat fait fuir les bons risques", "Un changement de comportement de l’assuré après la signature du contrat d’assurance", "Une sélection des candidats par diplôme, que les employeurs utilisent pour recruter"], c: 1,
        e: "Elle intervient avant le contrat : au prix moyen, les meilleurs se retirent et la qualité moyenne baisse." },
      { q: "Quelle est la différence entre sélection adverse et aléa moral ?",
        o: ["La sélection adverse concerne les assurés, alors que l’aléa moral concerne les assureurs", "La première vient d’une information cachée avant le contrat, le second d’un comportement caché après", "L’aléa moral concerne les banques, alors que la sélection adverse concerne les assureurs", "L’aléa moral survient avant la signature du contrat, la sélection adverse survient après"], c: 1,
        e: "Le type caché précède le contrat ; l’action cachée le suit." },
      { q: "Selon Spence, pourquoi un diplôme peut-il servir de signal ?",
        o: ["Parce qu’il prouve que le candidat a appris un métier précis", "Parce qu’il coûte moins cher à obtenir aux candidats les plus capables", "Parce que l’État l’exige de tous les candidats avant de les engager", "Parce qu’il est aussi coûteux à obtenir pour tous les candidats, quelle que soit leur capacité"], c: 1,
        e: "Un signal n’est crédible que s’il coûte davantage à ceux qui voudraient imiter les meilleurs." },
      { q: "Pourquoi la LAMal rend-elle l’assurance de base obligatoire ?",
        o: ["Pour augmenter les recettes fiscales de la Confédération et des cantons", "Pour éviter la spirale de sélection adverse qui chasse les bons risques", "Pour réduire le nombre de caisses et simplifier le marché de l’assurance", "Pour permettre aux caisses de choisir leurs assurés selon leur état de santé"], c: 1,
        e: "Si les personnes en bonne santé pouvaient renoncer à s’assurer, les primes augmenteraient pour les autres, en spirale." },
      { q: "Les franchises à option de la LAMal relèvent de quel mécanisme ?",
        o: ["Le signal", "Le filtrage", "La réputation", "La recherche de rente"], c: 1,
        e: "L’assureur propose des contrats différents ; chacun choisit selon ce qu’il sait de sa santé, ce qui révèle une partie de son information." }
    ],
    transfert: { q: "Sur une plateforme de location de logements, les voyageurs ne peuvent pas vérifier l’état d’un appartement avant d’arriver. Quel mécanisme aide le marché à fonctionner malgré l’asymétrie d’information ?",
      o: ["Les avis et notes des voyageurs précédents, qui créent une réputation", "Des prix identiques pour tous les logements, quelle que soit leur qualité", "L’interdiction des photos, pour que tous les logements paraissent égaux", "Le paiement en liquide à l’arrivée, une fois le logement visité"], c: 0,
      e: "La réputation remplace l’information que l’acheteur ne peut pas vérifier lui-même." },
    ouverte: {
      q: "Faut-il autoriser les assureurs maladie à utiliser des données de santé, par exemple celles des montres connectées, pour moduler les primes ?",
      r: "Du point de vue de la théorie de l’information, ces données réduiraient l’asymétrie entre assuré et assureur, et pourraient encourager des comportements plus sains, réduisant l’aléa moral. Mais beaucoup de pays ont fait un choix de solidarité pour l’assurance de base : la prime ne dépend pas de l’état de santé. C’est le cas en Allemagne, aux Pays-Bas ou en Suisse, et aux États-Unis, la réforme de 2010 a interdit de faire payer davantage les personnes déjà malades. Moduler les primes selon les données reviendrait à faire payer davantage les malades et les personnes à risque, souvent pour des raisons génétiques ou sociales qu’elles ne contrôlent pas, et pourrait relancer la sélection adverse que l’assurance obligatoire cherche à éviter. Les assurances complémentaires, elles, peuvent souvent sélectionner leurs clients. Le débat porte sur la frontière entre ces deux mondes, et sur la protection des données de santé."
    },
    lectures: [
      ["Accessible", "Tim Harford, The Undercover Economist, 2005, chapitre sur les voitures d’occasion et l’assurance."],
      ["Accessible", "George Akerlof et Robert Shiller, Marchés de dupes : l’économie de la tromperie et de la manipulation, 2015."],
      ["Intermédiaire", "Joseph Stiglitz, conférence Nobel « Information and the Change in the Paradigm in Economics », 2001."],
      ["Intermédiaire", "Amy Finkelstein, Moral Hazard in Health Insurance, 2015."],
      ["Recherche", "George Akerlof, « The Market for “Lemons” », Quarterly Journal of Economics, 1970 ; Michael Spence, « Job Market Signaling », Quarterly Journal of Economics, 1973 ; Michael Rothschild et Joseph Stiglitz, « Equilibrium in Competitive Insurance Markets », 1976."]
    ],
    decouvrir: {
      questions: [
        { q: "Sur le marché des voitures d’occasion, pourquoi les propriétaires de bonnes voitures refusent-ils de vendre ?",
          o: ["Parce que les acheteurs, incapables de distinguer, ne proposent que le prix moyen", "Parce que les bonnes voitures sont interdites à la revente par la loi", "Parce que les acheteurs paient trop cher les voitures, ce qui fait baisser leur valeur", "Parce que les garages les rachètent toutes à un prix supérieur à celui du marché"], c: 0,
          e: "Il ne reste en vente que les mauvaises voitures : c’est la sélection adverse." },
        { q: "Lequel de ces dispositifs sert de signal pour réduire l’asymétrie d’information ?",
          o: ["Une garantie offerte par le vendeur", "Une baisse générale des prix du marché", "Une taxe sur les voitures d’occasion", "Une interdiction de vendre sans permis"], c: 0,
          e: "Un vendeur sûr de sa voiture peut se permettre de la garantir." }
      ],
      duree: 5,
      html: `
<h3>Le vendeur en sait plus que vous</h3>
<p>Quand vous achetez une voiture d’occasion, le vendeur sait si elle est en bon état ; vous, non. Les économistes parlent d’<b>asymétrie d’information</b>. En 1970, George Akerlof montre que cette situation banale peut faire disparaître un marché entier. Son article, d’abord refusé par trois revues, lui a valu le prix Nobel.</p>
<h3>Les mauvais chassent les bons</h3>
<p>Comme vous ne savez pas distinguer une bonne voiture d’un « citron », vous ne proposez que le prix moyen. Les propriétaires de bonnes voitures refusent de vendre à ce prix. Il ne reste en vente que les mauvaises, vous baissez votre prix, et la spirale continue. C’est la <b>sélection adverse</b>.</p>
${spirale}
<h3>Les solutions</h3>
<p>Le marché et la société ont inventé des réponses : les garanties et les diplômes, qui servent de signaux, les notes en ligne, qui créent une réputation, les franchises au choix, qui font révéler son profil. Parfois, la loi impose une obligation : en Suisse, l’assurance maladie de base est obligatoire depuis 1996, pour que les personnes en bonne santé ne la quittent pas en laissant les malades payer seuls.</p>
<h3>À retenir</h3>
<p>Quand l’un en sait plus que l’autre, la méfiance s’installe, et même les bons vendeurs ont de la peine à vendre. Les garanties, la réputation et certaines lois servent à rétablir la confiance.</p>`,
      quiz: [0, 3]
    },
    resumes: {
      depart: "Akerlof et les voitures d’occasion, un article refusé trois fois.",
      raisonnement: "Huit étapes : sélection adverse, signal, filtrage, aléa moral, rationnement du crédit.",
      preuves: "Les camionnettes d’occasion, les rentes viagères, la spirale de Harvard.",
      cas: "La LAMal, les notes en ligne, la crise des subprimes.",
      objections: "Les solutions du marché, les asymétries de l’État, le signal comme gaspillage, les biais.",
      ecoles: "Arrow, Akerlof, Spence, Stiglitz, Hayek, Tirole.",
      source: "Akerlof, 1970 : la malhonnêteté évince le commerce légitime.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
})();
