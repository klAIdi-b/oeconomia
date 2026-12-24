/* Œconomia, notices longues, lot 11 (a) : dilemme du prisonnier, jeux répétés et coopération, coordination et point focal */
(function () {
  const T = 'style="fill:var(--ink); font:600 13px Geist, sans-serif"';
  const S = 'style="fill:var(--ink-soft); font:500 11.5px Geist, sans-serif"';
  const B = (c) => `style="fill:${c}; font:700 12px Geist, sans-serif"`;
  const fig = (h, body, caption, label) => `<figure class="schema"><svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;

  /* matrice de gains 2 × 2 ; eq = cases [ligne, colonne] à encadrer */
  const matrice = (titre, lignes, colonnes, gains, eq, note, label, caption) => fig(300, (() => {
    let s = `<text x="20" y="22" ${T}>${titre}</text>`;
    const x0 = 210, y0 = 80, w = 180, h = 74;
    s += `<text x="${x0 + w}" y="50" text-anchor="middle" ${B("var(--plum)")}>${colonnes[2]}</text>`;
    s += `<text x="${x0 - 14}" y="${y0 - 10}" text-anchor="end" ${B("var(--note)")}>${lignes[2]}</text>`;
    [0, 1].forEach((j) => { s += `<text x="${x0 + w * j + w / 2}" y="${y0 - 10}" text-anchor="middle" ${S}>${colonnes[j]}</text>`; });
    [0, 1].forEach((i) => { s += `<text x="${x0 - 14}" y="${y0 + h * i + h / 2 + 4}" text-anchor="end" ${S}>${lignes[i]}</text>`; });
    [0, 1].forEach((i) => [0, 1].forEach((j) => {
      const x = x0 + w * j, y = y0 + h * i, on = eq.some((c) => c[0] === i && c[1] === j), g = gains[i][j];
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${on ? "var(--gold)" : "var(--card)"}; fill-opacity:${on ? 0.22 : 1}; stroke:${on ? "var(--gold)" : "var(--line)"}; stroke-width:${on ? 3 : 1.5}"/>`;
      s += `<text x="${x + w / 2 - 34}" y="${y + h / 2 + 5}" text-anchor="middle" style="fill:var(--note); font:700 14px Geist, sans-serif">${g[0]}</text>`;
      s += `<text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" ${S}>|</text>`;
      s += `<text x="${x + w / 2 + 34}" y="${y + h / 2 + 5}" text-anchor="middle" style="fill:var(--plum); font:700 14px Geist, sans-serif">${g[1]}</text>`;
    }));
    s += `<text x="320" y="270" text-anchor="middle" ${S}>${note}</text>`;
    return s;
  })(), caption, label);


  const cases = (titre, items, note, label, caption) => fig(200, (() => {
    let s = `<text x="20" y="24" ${T}>${titre}</text>`;
    const w = Math.floor(600 / items.length) - 10;
    items.forEach(([t, sub, c], k) => { const x = 20 + k * (w + 10); s += `<rect x="${x}" y="50" width="${w}" height="90" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="88" text-anchor="middle" ${B(c)}>${t}</text><text x="${x + w / 2}" y="110" text-anchor="middle" ${S}>${sub}</text>`; });
    s += `<text x="320" y="176" text-anchor="middle" ${S}>${note}</text>`;
    return s;
  })(), caption, label);

  /* =====================================================================
     DILEMME DU PRISONNIER
     ===================================================================== */
  const prisonniers = matrice("Deux suspects interrogés séparément",
    ["Se taire", "Dénoncer", "Suspect A"], ["Se taire", "Dénoncer", "Suspect B"],
    [[["−1", "−1"], ["−10", "0"]], [["0", "−10"], ["−6", "−6"]]], [[1, 1]],
    "Années de prison, A à gauche, B à droite. La case encadrée est l’équilibre.",
    "Matrice de gains du dilemme du prisonnier",
    "Schéma (chiffres fictifs). Si B se tait, A fait 0 an en dénonçant au lieu de 1. Si B dénonce, A fait 6 ans en dénonçant au lieu de 10. Dénoncer est donc toujours le meilleur choix pour A, et pour la même raison pour B. Les deux dénoncent et font 6 ans chacun, alors qu’en se taisant ils n’en auraient fait qu’un.");

  const publicite = matrice("Deux marques de soda et leur budget publicitaire",
    ["Peu de pub", "Beaucoup de pub", "Marque A"], ["Peu de pub", "Beaucoup de pub", "Marque B"],
    [[[50, 50], [20, 60]], [[60, 20], [30, 30]]], [[1, 1]],
    "Bénéfices en millions, A à gauche, B à droite.",
    "Matrice d’une course à la publicité entre deux marques",
    "Schéma (chiffres fictifs). Chaque marque gagne à faire beaucoup de publicité, quoi que fasse l’autre. Mais les deux campagnes s’annulent largement, et chacune finit avec 30 millions au lieu de 50. La publicité de l’une sert surtout à neutraliser celle de l’autre.");

  OEC.notices["dilemme-prisonnier"] = {
    essentiel: [
      "L’intérêt de chacun conduit ici à un résultat mauvais pour tous.",
      "Le jeu a été imaginé en 1950 par deux chercheurs de la RAND Corporation, Merrill Flood et Melvin Dresher. Le mathématicien Albert Tucker lui donne la même année l’histoire des deux prisonniers qui lui vaut son nom.",
      "On le retrouve dans les guerres de prix, la course aux armements, le dopage, la surpêche ou le climat. Il explique pourquoi la coopération ne va pas de soi, et pourquoi la confiance, la répétition, les contrats ou les règles comptent tant."
    ],
    sections: [
      { id: "depart", titre: "La question de départ. Pourquoi des gens raisonnables ne coopèrent-ils pas ?", html: `
<p>On imagine volontiers qu’une solution bonne pour tous finira par s’imposer d’elle-même. Le dilemme du prisonnier montre que rien n’est moins sûr. Il suffit que chacun gagne un peu à tricher, quel que soit le choix des autres, pour que tous trichent et y perdent ensemble.</p>
<p>En janvier 1950, à la RAND Corporation, un centre de recherche lié à l’armée américaine, Merrill Flood et Melvin Dresher font jouer ce jeu cent fois de suite à deux collègues. Quelques mois plus tard, Albert Tucker, professeur à Princeton, doit le présenter à un public de psychologues. Pour rendre ce jeu abstrait plus parlant, il l’habille d’une histoire de deux suspects interrogés séparément. Le nom est resté.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. L’histoire</h4>
<p>La police arrête deux complices et les interroge dans deux pièces séparées. Faute de preuves suffisantes pour le délit principal, elle propose à chacun le même marché. S’il dénonce l’autre et que l’autre se tait, il est libéré et l’autre prend dix ans. Si les deux se dénoncent, chacun prend six ans. Si les deux se taisent, la police ne peut retenir qu’un délit mineur, et chacun prend un an.</p>
${prisonniers}
<h4>2. La stratégie dominante</h4>
<p>Mettons-nous à la place du suspect A. Si B se tait, A a intérêt à dénoncer, car il sort libre au lieu de faire un an. Si B dénonce, A a encore intérêt à dénoncer, car il fait six ans au lieu de dix. Dénoncer est donc meilleur pour A dans tous les cas. Les économistes parlent de stratégie dominante, une stratégie qui l’emporte sur les autres quel que soit le choix de l’adversaire.</p>
<h4>3. Un équilibre décevant</h4>
<p>Comme B raisonne de la même manière, les deux dénoncent. Aucun des deux ne regrette son choix une fois celui de l’autre connu. C’est un <a href="#c-equilibre-nash">équilibre de Nash</a>. Pourtant, une issue meilleure pour les deux existe bel et bien, se taire ensemble. Mais elle ne tient pas, car chacun y gagnerait à trahir l’autre.</p>
<h4>4. La structure générale</h4>
<p>Peu importe qu’il s’agisse de prison, d’argent ou de points. Un jeu est un dilemme du prisonnier quand les issues se classent dans un ordre précis. Trahir seul rapporte le plus (0 an de prison dans l’exemple). Coopérer ensemble vient ensuite (1 an). Trahir ensemble vient après (6 ans). Coopérer seul face à un traître est le pire (10 ans). C’est cet ordre qui fait le dilemme, et non l’histoire de prisonniers qui l’habille.</p>
<h4>5. Se parler ne suffit pas</h4>
<p>Supposons que les deux suspects puissent se concerter avant l’interrogatoire et se jurer de se taire. Une fois seul face aux policiers, chacun aurait encore intérêt à rompre sa promesse. Une promesse qui ne coûte rien à rompre ne change pas le jeu. Pour sortir du dilemme, il faut changer les gains eux-mêmes.</p>
<h4>6. Les façons d’en sortir</h4>
<p>Plusieurs mécanismes y parviennent. Un contrat que la justice fait respecter rend la trahison coûteuse. Une autorité extérieure peut sanctionner les tricheurs. La répétition du jeu permet de punir demain celui qui trahit aujourd’hui (<a href="#c-jeux-repetes">voir jeux répétés et coopération</a>). Enfin, la confiance, la réputation et les normes sociales poussent beaucoup de gens à coopérer, même quand le calcul étroit leur conseille le contraire.</p>
${publicite}
<h4>7. À plusieurs joueurs</h4>
<p>Le dilemme ne se limite pas à deux joueurs, il peut en réunir des milliers. Chaque pêcheur gagne à pêcher un peu plus, chaque pays à émettre un peu plus de gaz à effet de serre, chaque automobiliste à prendre sa voiture aux heures de pointe. C’est la logique de la tragédie des communs et du passager clandestin (<a href="#c-biens-communs">voir biens communs</a> et <a href="#c-bien-public">bien public</a>).</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>La première expérience</h4>
<p>Lors de l’expérience de Flood et Dresher en 1950, les deux joueurs, l’économiste Armen Alchian et le mathématicien John Williams, jouent cent tours. Ils coopèrent bien plus souvent que ne le prévoit la théorie, sans toutefois y parvenir à chaque tour. Les notes qu’ils prennent en cours de partie montrent qu’ils cherchent à se signaler mutuellement leur bonne volonté.</p>
<h4>Les expériences en laboratoire</h4>
<p>Quand des volontaires jouent une seule fois, de façon anonyme et pour de l’argent, une part importante d’entre eux coopère, souvent entre un tiers et la moitié selon les études. La coopération augmente quand les joueurs peuvent se parler avant, même sans engagement, et quand ils se sentent proches. À l’inverse, elle recule quand la trahison rapporte davantage.</p>
<h4>Un jeu télévisé</h4>
<p>Dans l’émission britannique Golden Balls, diffusée de 2007 à 2009, deux finalistes choisissent en secret de « partager » ou de « voler » la cagnotte. Si les deux partagent, chacun en reçoit la moitié. Si un seul vole, il prend tout. Si les deux volent, personne ne gagne rien. Des économistes qui ont analysé les épisodes observent qu’environ la moitié des candidats choisissent de partager, alors que les sommes en jeu atteignent parfois des dizaines de milliers de livres. Le jeu n’est d’ailleurs qu’un proche cousin du dilemme. Face à un voleur, on repart les mains vides quoi qu’on fasse, si bien que voler n’est que faiblement dominant.</p>` }
    ],
    cas: [
      { titre: "La course aux armements", html: `
<p>Pendant la guerre froide, chacune des deux superpuissances préfère être plus armée que l’autre, et craint par-dessus tout d’être moins armée. Les deux s’arment donc, engloutissent des sommes énormes et ne sont pas plus en sécurité qu’au départ. Les traités de limitation des armements, accompagnés d’inspections, cherchent à rendre la coopération vérifiable. C’est précisément ce type de situation que les chercheurs de la RAND étudiaient en 1950.</p>` },
      { titre: "Le dopage dans le sport", html: `
<p>Un coureur cycliste qui se dope gagne un avantage si les autres sont propres, et évite d’être distancé si les autres se dopent. Chacun a donc intérêt à se doper. Au bout du compte, tous mettent leur santé en jeu sans que le classement change beaucoup. Les contrôles et les sanctions de l’Agence mondiale antidopage, créée en 1999, visent à modifier les gains du jeu, en rendant la triche coûteuse.</p>` },
      { titre: "La publicité pour les cigarettes", html: `
<p>Aux États-Unis, la publicité pour les cigarettes est interdite à la télévision et à la radio à partir de janvier 1971. Les fabricants eux-mêmes avaient proposé d’y renoncer en 1969. L’interdiction mettait aussi fin aux messages contre le tabac que les chaînes devaient diffuser. Plusieurs économistes ont observé que les bénéfices n’en ont pas souffert. Selon eux, l’interdiction a joué le rôle d’un accord que les fabricants n’arrivaient pas à conclure seuls, puisque chacun dépensait en publicité surtout pour ne pas perdre de clients au profit des autres.</p>` }
    ],
    objections: `
<h4>1. Les gens coopèrent plus que prévu</h4>
<p>La théorie prédit la trahison. Pourtant beaucoup de gens coopèrent, même lorsqu’ils ne jouent qu’une fois et sans être identifiés. L’économie comportementale y voit le rôle de l’équité, de la réciprocité et de l’image de soi. Pour certains économistes, le dilemme décrit bien les incitations, mais pas les comportements réels (<a href="#c-ultimatum">voir jeux de l’ultimatum et du dictateur</a>).</p>
<h4>2. Tout n’est pas un dilemme du prisonnier</h4>
<p>La tentation est grande de voir des dilemmes partout. Beaucoup de situations sont en réalité des jeux de coordination, où chacun veut faire comme les autres, et où la confiance suffit à atteindre la bonne issue (<a href="#c-coordination">voir coordination et point focal</a>). Bien qualifier le jeu n’a rien d’académique, puisque la politique à mener en dépend.</p>
<h4>3. Une solution par l’État, ou par la communauté ?</h4>
<p>Pour les uns, sortir du dilemme demande une autorité qui impose et sanctionne. Elinor <a href="#eco-ostrom">Ostrom</a> montre que des communautés y parviennent souvent seules, grâce à des règles qu’elles se donnent et à une surveillance mutuelle. Les deux voies coexistent, et leur efficacité dépend notamment du nombre de joueurs et de la facilité à surveiller.</p>`,
    ecoles: `
<p><b>Merrill Flood</b> et <b>Melvin Dresher</b> conçoivent le jeu à la RAND en 1950.</p>
<p><b>Albert Tucker</b> lui donne la même année l’histoire des deux prisonniers, d’où vient son nom.</p>
<p><b>John Nash</b> fournit l’outil, l’équilibre, qui permet de voir pourquoi l’issue est décevante (<a href="#c-equilibre-nash">voir équilibre de Nash</a>).</p>
<p><b>Robert Axelrod</b> étudie à partir de la fin des années 1970 comment la coopération naît quand le jeu se répète.</p>
<p><b>Elinor <a href="#eco-ostrom">Ostrom</a></b> montre comment des communautés sortent du dilemme sans contrainte extérieure.</p>
<p><b>Daniel <a href="#eco-kahneman">Kahneman</a></b>, <b>Ernst Fehr</b> et l’économie comportementale étudient le rôle de l’équité et de la réciprocité, qui expliquent pourquoi les gens coopèrent plus que ne le prévoit le calcul.</p>`,
    source: {
      titre: "Robert Axelrod, The Evolution of Cooperation, 1984",
      texte: "Sous quelles conditions la coopération peut-elle émerger dans un monde d’égoïstes sans autorité centrale ?",
      notes: `
<p><b>La question qui ouvre le livre.</b> Axelrod la pose dès la première page. Le dilemme du prisonnier en est l’outil, car il isole la tension entre l’intérêt de chacun et celui de tous.</p>
<p><b>Une réponse optimiste.</b> Le livre montre que la coopération peut apparaître et se maintenir quand les mêmes joueurs se retrouvent souvent, sans contrat ni police.</p>
<p><b>Une limite.</b> La réponse vaut pour des jeux répétés entre peu de joueurs. Quand les joueurs sont très nombreux ou ne se rencontrent qu’une fois, le dilemme reste entier.</p>`
    },
    quiz: [
      { q: "Qu’est-ce qu’une stratégie dominante ?",
        o: ["Une stratégie choisie par la majorité des joueurs", "La stratégie qui donne le plus grand gain total", "La meilleure stratégie quel que soit le choix des autres", "Une stratégie imposée par une autorité extérieure"], c: 2,
        e: "Dans le dilemme du prisonnier, trahir est la meilleure réponse à tout ce que l’autre peut faire." },
      { q: "Pourquoi se taire ensemble n’est-il pas un équilibre ?",
        o: ["Parce que la police libère celui qui parle en premier", "Parce que chacun gagnerait alors à trahir l’autre", "Parce que les deux suspects ne se connaissent pas", "Parce que l’un des deux suspects est plus coupable"], c: 1,
        e: "Une issue est stable seulement si personne ne gagne à en sortir seul." },
      { q: "Pourquoi une simple promesse ne suffit-elle pas à sortir du dilemme ?",
        o: ["Parce que la rompre ne coûte rien et rapporte davantage", "Parce que la loi interdit ce genre de promesse entre eux", "Parce que les joueurs ne peuvent pas se parler du tout", "Parce que les deux joueurs n’ont pas les mêmes gains"], c: 0,
        e: "Pour changer l’issue, il faut changer les gains, par un contrat, une sanction ou la répétition du jeu." },
      { q: "Quel exemple a la structure d’un dilemme du prisonnier ?",
        o: ["Deux pays qui choisissent le même côté de la route", "Deux marques qui se livrent une course à la publicité", "Un acheteur et un vendeur qui négocient un prix unique", "Un joueur seul qui choisit entre deux placements"], c: 1,
        e: "Chaque marque gagne à faire de la publicité quoi que fasse l’autre, et les deux y perdent." },
      { q: "Que montrent les expériences en laboratoire sur ce jeu ?",
        o: ["Presque personne ne coopère quand l’argent est réel", "Une part importante des joueurs coopère malgré tout", "Les joueurs coopèrent dès qu’ils comprennent le jeu", "Les joueurs trahissent plus souvent que la théorie ne le prévoit"], c: 1,
        e: "L’équité, la réciprocité et l’image de soi pèsent à côté du calcul." }
    ],
    transfert: { q: "Dans un immeuble, chaque locataire gagnerait à ce que l’escalier soit propre, mais chacun préfère que ce soit un autre qui nettoie. Que prédit le dilemme du prisonnier sans règle commune ?",
      o: ["Que l’escalier sera nettoyé à tour de rôle sans discussion", "Que chacun nettoiera un peu plus que sa part par prudence", "Que le locataire le plus riche paiera pour les autres", "Que personne ne nettoiera, et que tous le regretteront"], c: 3,
      e: "Chacun attend que les autres fassent l’effort. Un tableau de tâches, une règle de la gérance ou la pression des voisins changent les gains." },
    ouverte: {
      q: "Faut-il compter sur la bonne volonté de chacun ou sur des règles contraignantes pour lutter contre le gaspillage d’eau en période de sécheresse ?",
      r: "Le gaspillage d’eau a la structure d’un dilemme à plusieurs joueurs. Chaque ménage profite d’un arrosage de plus, mais supporte à peine la baisse des réserves que tous partagent. Compter sur la bonne volonté a des atouts. Les appels au civisme coûtent peu, respectent la liberté de chacun, et les expériences montrent que beaucoup de gens coopèrent, surtout quand ils voient que leurs voisins le font aussi. Mais la coopération spontanée s’érode quand certains profitent sans contribuer. Les règles contraignantes, comme l’interdiction d’arroser à certaines heures ou un prix de l’eau qui augmente avec la consommation, rendent la triche coûteuse. Elles demandent toutefois des contrôles, et peuvent être jugées injustes si elles pèsent davantage sur certains. Beaucoup de communes combinent les deux, une information claire et des règles simples, avec des sanctions graduées. La réponse dépend de la gravité de la pénurie, de la confiance entre habitants et de la facilité à mesurer la consommation."
    },
    lectures: [
      ["Accessible", "Robert Axelrod, Comment réussir dans un monde d’égoïstes, Odile Jacob, 1992."],
      ["Accessible", "William Poundstone, Prisoner’s Dilemma, Doubleday, 1992."],
      ["Intermédiaire", "Avinash Dixit et Barry Nalebuff, The Art of Strategy, Norton, 2008."],
      ["Intermédiaire", "Elinor Ostrom, Gouvernance des biens communs, De Boeck, 2010."],
      ["Recherche", "Anatol Rapoport et Albert Chammah, Prisoner’s Dilemma, University of Michigan Press, 1965."],
      ["Recherche", "Robert Axelrod, The Evolution of Cooperation, Basic Books, 1984."]
    ],
    decouvrir: {
      questions: [
        { q: "Deux suspects gagneraient tous les deux à se taire. Pourquoi finissent-ils par se dénoncer ?",
          o: ["Parce que la loi les oblige à dire tout ce qu’ils savent", "Parce que la police leur ment sur ce que l’autre a dit", "Parce qu’ils ne comprennent pas les règles qu’on leur propose", "Parce que chacun gagne à dénoncer quoi que fasse l’autre"], c: 3,
          e: "Dénoncer est une stratégie dominante, et l’équilibre est mauvais pour les deux." },
        { q: "Qu’est-ce qui peut aider à sortir d’un tel dilemme ?",
          o: ["Une simple promesse faite avant de jouer la partie", "Le fait que les joueurs ne se reverront plus", "Le hasard, qui pousse parfois à faire le même choix", "Des sanctions, un contrat ou le fait de rejouer souvent"], c: 3,
          e: "Il faut changer les gains, par une règle, une sanction ou la perspective de l’avenir." }
      ],
      duree: 5,
      html: `
<h3>Deux complices, deux pièces séparées</h3>
<p>La police arrête Alice et Bruno après un cambriolage. Elle les sait coupables, mais les preuves manquent. Elle les installe donc dans deux pièces séparées et propose à chacun le même marché. Celui qui dénonce l’autre sort libre, pendant que son complice, s’il s’est tu, passe dix ans en prison. Si les deux se dénoncent, ils prennent six ans chacun. Et si aucun ne parle, la police devra se contenter d’un délit mineur, et chacun ne fera qu’un an.</p>
<p>Vu de l’extérieur, la solution saute aux yeux : il suffit que tous les deux se taisent. Mettons-nous pourtant à la place d’Alice, seule face aux policiers. Si Bruno se tait, elle fait un an en se taisant, et sort libre en le dénonçant. Si Bruno parle, elle fait dix ans en se taisant, et six en le dénonçant. Quoi que fasse Bruno, elle a donc intérêt à parler. On dit que dénoncer est une <b>stratégie dominante</b>.</p>
<p>Dans la pièce d’à côté, Bruno fait exactement le même calcul. Tous les deux parlent, et ils passent six ans en prison alors qu’ils auraient pu n’en faire qu’un.</p>
${prisonniers}
<h3>Et s’ils s’étaient mis d’accord avant ?</h3>
<p>On pourrait croire que tout vient des deux pièces séparées. Or, même si Alice et Bruno s’étaient juré de se taire la veille, chacun aurait encore intérêt à rompre sa promesse une fois seul. C’est ce qui rend ce <b>dilemme du prisonnier</b> si troublant : personne n’a été bête, chacun a bien raisonné, et le résultat est mauvais pour les deux.</p>
<h3>Bien loin des commissariats</h3>
<p>Pensons à un concert où tout le monde est assis. Un spectateur se lève pour mieux voir, ceux de derrière sont obligés de l’imiter, et bientôt toute la salle est debout. Personne ne voit mieux qu’au début, mais tout le monde a mal aux jambes.</p>
<p>La même histoire se répète dans des situations plus graves. Un coureur cycliste qui se dope prend l’avantage si les autres sont propres, et il évite d’être distancé s’ils ne le sont pas. Si tous raisonnent ainsi, ils abîment leur santé sans que le classement change beaucoup. Il en va de même pour deux pays qui s’arment l’un contre l’autre, ou pour deux marques qui se ruinent en publicité.</p>
<h3>Comment en sortir ?</h3>
<p>Puisque les promesses ne suffisent pas, il faut que tricher rapporte moins. Un contrat peut s’en charger, tout comme une sanction, et c’est le but des contrôles antidopage. Le fait de se revoir aide aussi beaucoup, car on hésite à trahir quelqu’un que l’on retrouvera demain (voir <a href="#c-jeux-repetes">jeux répétés</a>).</p>
<p>Il faut dire enfin que nous valons souvent mieux que ce calcul. Quand on fait jouer ce jeu une seule fois à des inconnus, pour de l’argent, une part importante d’entre eux, souvent entre un tiers et la moitié, choisit malgré tout de coopérer.</p>
<h3>À retenir</h3>
<p>Dans un dilemme du prisonnier, chacun gagne à tricher quoi que fassent les autres, et tous finissent par y perdre. Pour que la coopération tienne, il faut des règles, des sanctions, de la confiance ou la certitude de se revoir.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "Pourquoi des gens raisonnables ne coopèrent pas. La RAND et Albert Tucker, 1950.",
      raisonnement: "Sept étapes, de l’histoire des suspects au dilemme à plusieurs joueurs.",
      preuves: "La première expérience, les laboratoires, un jeu télévisé.",
      cas: "La course aux armements, le dopage, la publicité pour les cigarettes.",
      objections: "Des gens plus coopératifs que prévu, tout n’est pas un dilemme, l’État ou la communauté.",
      ecoles: "Flood et Dresher, Tucker, Nash, Axelrod, Ostrom et Kahneman.",
      source: "La question qui ouvre le livre d’Axelrod.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Six lectures classées par niveau."
    }
  };

  /* =====================================================================
     JEUX RÉPÉTÉS ET COOPÉRATION
     ===================================================================== */
  const partie = fig(250, (() => {
    const tours = [["C", "C"], ["C", "T"], ["T", "C"], ["C", "C"], ["C", "C"], ["C", "C"]];
    let s = `<text x="20" y="24" ${T}>Donnant-donnant face à un joueur qui trahit une fois</text>`;
    s += `<text x="150" y="86" text-anchor="end" ${B("var(--note)")}>Donnant-donnant</text><text x="150" y="146" text-anchor="end" ${B("var(--plum)")}>L’autre joueur</text>`;
    tours.forEach(([a, b], k) => {
      const x = 180 + k * 72;
      s += `<text x="${x + 25}" y="52" text-anchor="middle" ${S}>Tour ${k + 1}</text>`;
      [[a, 64], [b, 124]].forEach(([v, y]) => {
        const c = v === "C" ? "var(--serial)" : "var(--gold)";
        s += `<rect x="${x}" y="${y}" width="50" height="34" rx="8" style="fill:${c}; fill-opacity:.25; stroke:${c}; stroke-width:2"/><text x="${x + 25}" y="${y + 22}" text-anchor="middle" ${B("var(--ink)")}>${v}</text>`;
      });
    });
    s += `<path d="M 299 158 L 349 64" style="stroke:var(--ink-soft); stroke-width:1.5; fill:none; stroke-dasharray:4 3"/>`;
    s += `<text x="320" y="196" text-anchor="middle" ${S}>C = coopérer, T = trahir. Au tour 3, donnant-donnant rend la trahison du tour 2,</text>`;
    s += `<text x="320" y="214" text-anchor="middle" ${S}>puis revient à la coopération dès que l’autre coopère de nouveau.</text>`;
    return s;
  })(), "Schéma. Donnant-donnant coopère au premier tour, puis copie le dernier coup de l’autre. Il est bienveillant (il ne trahit pas le premier), il riposte (il rend la trahison) et il pardonne (il revient à la coopération dès que l’autre le fait).", "Déroulement d’une partie entre donnant-donnant et un joueur qui trahit une fois");

  const tournoi = cases("Ce qui fait réussir une stratégie dans les tournois d’Axelrod",
    [["Bienveillant", "jamais en premier", "var(--serial)"], ["Riposte", "rend la trahison", "var(--note)"], ["Pardonne", "oublie vite", "var(--plum)"], ["Clair", "facile à lire", "var(--gold)"]],
    "Les quatre qualités relevées par Axelrod chez donnant-donnant.",
    "Les quatre qualités de donnant-donnant selon Axelrod",
    "Schéma. Axelrod relève chez donnant-donnant quatre qualités. Il est bienveillant, car il ne trahit pas le premier. Il riposte aussitôt à une trahison. Il pardonne dès que l’autre revient à la coopération. Il est clair, pour que l’autre comprenne vite à qui il a affaire.");

  OEC.notices["jeux-repetes"] = {
    essentiel: [
      "Quand les mêmes joueurs se retrouvent souvent, la coopération peut devenir stable sans contrat ni police. Celui qui trahit aujourd’hui sait qu’il pourra être puni demain. L’avenir discipline le présent.",
      "Robert Axelrod organise en 1979 et 1980 deux tournois où des programmes informatiques s’affrontent au dilemme du prisonnier répété. La stratégie la plus simple, « donnant-donnant », proposée par Anatol Rapoport, les remporte tous les deux.",
      "La coopération demande que l’avenir compte assez et que la fin du jeu ne soit pas connue. Elle éclaire la confiance entre commerçants, la solidité des cartels, les trêves spontanées dans les tranchées ou l’utilité des réputations en ligne."
    ],
    sections: [
      { id: "depart", titre: "La question de départ. Comment coopérer sans gendarme ?", html: `
<p>Dans un <a href="#c-dilemme-prisonnier">dilemme du prisonnier</a> joué une seule fois, chacun a intérêt à trahir. Pourtant, dans la vie, des voisins se rendent service, des commerçants se font crédit et des concurrents évitent les guerres de prix, souvent sans contrat écrit. La différence tient à une chose simple. Ils savent qu’ils se reverront.</p>
<p>Dès les années 1950, les théoriciens des jeux ont montré que la répétition change profondément la donne. C’est toutefois le politologue Robert Axelrod qui a rendu l’idée célèbre, avec ses tournois de 1979 et 1980 et son livre The Evolution of Cooperation (1984), traduit en français sous le titre Comment réussir dans un monde d’égoïstes.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Un jeu qui se répète</h4>
<p>Un jeu répété est un même jeu joué plusieurs fois par les mêmes joueurs, qui se souviennent des coups précédents. Chaque décision pèse alors double, par le gain qu’elle rapporte tout de suite et par ce qu’elle annonce pour la suite de la relation.</p>
<h4>2. L’ombre de l’avenir</h4>
<p>Trahir rapporte un gain aujourd’hui, mais risque de briser la coopération pour tous les tours suivants. Si l’avenir compte assez, la perte future dépasse le gain immédiat, et coopérer devient le meilleur calcul. Axelrod parle de « l’ombre de l’avenir ». Elle s’allonge à mesure que les joueurs sont patients et que leurs chances de se revoir augmentent.</p>
<h4>3. Des stratégies qui répondent</h4>
<p>Dans un jeu répété, une stratégie n’est plus un simple coup, mais un plan qui dit quoi faire selon ce que l’autre a fait. « Toujours trahir » en est une. « Coopérer jusqu’à la première trahison, puis trahir pour toujours » en est une autre, très sévère. « Donnant-donnant » consiste à coopérer au premier tour, puis à copier le dernier coup de l’adversaire.</p>
${partie}
<h4>4. Les tournois d’Axelrod</h4>
<p>En 1979, Axelrod invite des spécialistes à envoyer des programmes qui s’affrontent deux à deux au dilemme du prisonnier répété. Les quatorze programmes reçus affrontent chacun tous les autres, ainsi qu’un double d’eux-mêmes et un programme qui joue au hasard. Surprise, le vainqueur, donnant-donnant, est aussi le plus court. Axelrod publie les résultats et lance un second tournoi, qui réunit soixante-deux programmes dont les auteurs connaissent tous le résultat du premier. Donnant-donnant gagne encore.</p>
${tournoi}
<h4>5. Pourquoi la fin connue détruit la coopération</h4>
<p>Si l’on sait que le jeu s’arrête au dixième tour, personne n’a de raison de coopérer au dernier, puisqu’il n’y a plus d’avenir à protéger. Mais alors, le neuvième tour devient le dernier qui compte, et ainsi de suite. De proche en proche, ce raisonnement à rebours fait s’effondrer la coopération jusqu’au premier tour (<a href="#c-menace-credible">voir menace crédible et induction à rebours</a>). En théorie, la coopération ne tient que si la fin reste incertaine. En laboratoire, une fin connue mais lointaine laisse pourtant place à une longue coopération, qui s’effondre dans les derniers tours.</p>
<h4>6. Beaucoup d’équilibres possibles</h4>
<p>Les théoriciens ont montré que, dans un jeu répété sans fin connue et avec des joueurs patients, toute issue qui assure à chacun au moins ce qu’il pourrait se garantir seul peut devenir un équilibre, de la coopération à la trahison générale. On parle du « théorème folk », parce que le résultat circulait de bouche à oreille parmi les chercheurs avant que quiconque le publie. La répétition rend donc la coopération possible, sans la garantir.</p>
<h4>7. Erreurs et pardon</h4>
<p>Dans la réalité, on se trompe parfois, ou l’on interprète mal le geste de l’autre. Deux joueurs qui appliquent donnant-donnant peuvent alors s’enfermer dans une spirale de représailles. Des chercheurs ont montré qu’une version plus généreuse, qui pardonne de temps en temps une trahison, résiste mieux aux erreurs. Le succès de donnant-donnant dépend donc du milieu où il joue.</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>La trêve des tranchées</h4>
<p>Pendant la Première Guerre mondiale, sur certains secteurs du front, des unités allemandes, britanniques et françaises se font face pendant des mois. Les historiens ont documenté des trêves tacites, où chacun évite de tirer pour tuer tant que l’autre fait de même. Axelrod y consacre un chapitre. Les états-majors finissent par y mettre fin, notamment en faisant tourner les troupes plus souvent et en imposant des raids.</p>
<h4>Les expériences en laboratoire</h4>
<p>Quand des volontaires jouent un dilemme du prisonnier répété dont ils connaissent la durée, ils coopèrent souvent au début, puis la coopération chute dans les derniers tours. Quand la fin est laissée au hasard, la coopération résiste bien mieux. Les comportements suivent donc, en gros, la logique de l’ombre de l’avenir.</p>
<h4>La réputation en ligne</h4>
<p>Sur les plateformes de vente entre particuliers, acheteurs et vendeurs ne se reverront souvent jamais. Les systèmes de notes recréent une forme de répétition, puisque chaque transaction laisse une trace que verront les futurs partenaires. Des études montrent que les vendeurs bien notés vendent un peu plus cher et plus facilement. Dans une expérience menée sur eBay par Paul Resnick et ses collègues (2006), l’écart de prix est d’environ 8 %.</p>` }
    ],
    cas: [
      { titre: "Les cartels et les prix élevés", html: `
<p>Deux entreprises qui se font face depuis des années sur un marché peuvent maintenir des prix élevés sans jamais se parler. Chacune sait que si elle baisse ses prix, l’autre suivra, et que la guerre des prix coûtera cher aux deux. C’est pourquoi les autorités de la concurrence surveillent de près les marchés où peu d’entreprises se retrouvent souvent (<a href="#c-concurrence-imparfaite">voir monopole et oligopole</a>). La répétition, si précieuse entre voisins, peut ici se retourner contre les consommateurs.</p>` },
      { titre: "Le crédit entre commerçants", html: `
<p>Les historiens ont étudié les marchands du Maghreb médiéval, qui confiaient des marchandises à des agents dans des ports lointains, où les tribunaux étaient lents et peu efficaces pour punir un agent malhonnête. Selon l’historien Avner Greif, ils s’appuyaient sur une coalition où chacun s’engageait à ne plus jamais employer un agent qui avait triché avec l’un d’eux. Selon lui, la menace de perdre d’un coup tous ses clients suffisait à rendre l’honnêteté rentable. D’autres historiens jugent que ces marchands recouraient aussi aux tribunaux, et le débat reste ouvert.</p>` },
      { titre: "La fin d’un mandat", html: `
<p>Un élu qui ne peut pas se représenter, un employé qui quitte l’entreprise ou un fournisseur qui ferme bientôt n’ont plus d’avenir à protéger dans la relation. La théorie prédit que leur incitation à coopérer baisse. C’est l’une des raisons pour lesquelles des entreprises diffèrent le versement d’une partie des rémunérations, et pour lesquelles on se méfie des engagements pris en fin de mandat.</p>` }
    ],
    objections: `
<h4>1. La répétition ne suffit pas</h4>
<p>Le théorème folk le rappelle, la coopération n’est qu’un équilibre parmi beaucoup d’autres. Pourquoi les joueurs choisiraient-ils celui-là ? Il faut souvent des normes, de la communication ou une histoire commune pour qu’il s’impose.</p>
<h4>2. Donnant-donnant n’est pas imbattable</h4>
<p>Paradoxe, donnant-donnant ne bat jamais son adversaire dans une partie, il fait au mieux jeu égal. S’il gagne les tournois, c’est parce qu’il obtient de bons scores contre tout le monde. Dans d’autres environnements, avec des erreurs fréquentes ou d’autres populations de stratégies, d’autres stratégies font mieux.</p>
<h4>3. Une coopération entre peu de joueurs</h4>
<p>La logique marche bien entre deux joueurs qui se voient souvent. Elle s’affaiblit quand les joueurs sont nombreux et anonymes, car il devient difficile de savoir qui a trahi et de le punir seul. D’où le rôle des institutions et des règles face aux grands problèmes collectifs (<a href="#c-biens-communs">voir biens communs</a>).</p>`,
    ecoles: `
<p><b>Merrill Flood</b> remarque dès 1950 que des joueurs qui jouent cent fois coopèrent souvent.</p>
<p><b>Anatol Rapoport</b> propose la stratégie donnant-donnant aux tournois d’Axelrod.</p>
<p><b>Robert Axelrod</b> organise les tournois et publie The Evolution of Cooperation en 1984.</p>
<p><b>Robert Aumann</b> étudie les jeux répétés et reçoit le prix Nobel en 2005, avec Thomas Schelling.</p>
<p><b>Avner Greif</b> applique ces outils à l’histoire des institutions marchandes.</p>
<p><b>Elinor <a href="#eco-ostrom">Ostrom</a></b> montre le rôle des règles locales et de la surveillance mutuelle.</p>`,
    source: {
      titre: "Robert Axelrod, The Evolution of Cooperation, 1984",
      texte: "L’avenir peut donc projeter son ombre sur le présent, et par là influencer la situation stratégique actuelle.",
      notes: `
<p><b>L’ombre de l’avenir.</b> L’image résume le livre. Ce qui rend la coopération possible, ce n’est pas la bonté des joueurs, mais l’importance qu’ils accordent aux rencontres futures.</p>
<p><b>Un conseil pratique.</b> Axelrod en tire des recommandations, comme rendre les relations plus durables ou plus fréquentes, pour allonger cette ombre.</p>
<p><b>Une portée large.</b> Le livre a été lu en économie, en science politique et en biologie, où il éclaire la coopération entre animaux.</p>`
    },
    quiz: [
      { q: "Qu’est-ce qui rend la coopération possible dans un jeu répété ?",
        o: ["Le fait que trahir ne rapporte plus rien du tout", "La crainte d’être puni lors des tours suivants", "Un contrat écrit signé avant le premier tour", "La présence d’un arbitre qui surveille les joueurs"], c: 1,
        e: "C’est l’ombre de l’avenir. La perte future peut dépasser le gain immédiat de la trahison." },
      { q: "Que fait la stratégie donnant-donnant ?",
        o: ["Elle coopère, puis copie le dernier coup de l’autre", "Elle trahit au premier tour pour tester l’autre", "Elle coopère tant que l’autre n’a pas trahi deux fois", "Elle cesse de coopérer après la première trahison"], c: 0,
        e: "Elle est bienveillante, riposte aussitôt et pardonne vite." },
      { q: "Pourquoi une fin connue à l’avance fragilise-t-elle la coopération ?",
        o: ["Parce que les joueurs se fatiguent vers la fin", "Parce que les gains changent au dernier tour", "Parce que l’arbitre arrête le jeu sans prévenir", "Parce qu’au dernier tour il n’y a plus d’avenir à protéger"], c: 3,
        e: "Le dernier tour se joue comme un jeu unique, et le raisonnement remonte de proche en proche." },
      { q: "Que dit le théorème folk ?",
        o: ["Que la coopération est l’issue certaine du jeu répété", "Que beaucoup d’issues différentes peuvent être des équilibres", "Que donnant-donnant est la meilleure stratégie possible", "Que les jeux répétés n’ont pas d’équilibre stable"], c: 1,
        e: "La répétition rend la coopération possible, sans la garantir." },
      { q: "Pourquoi une version généreuse de donnant-donnant est-elle utile ?",
        o: ["Parce qu’elle bat chacun de ses adversaires dans chaque partie", "Parce qu’elle oblige l’autre joueur à coopérer à chaque tour", "Parce qu’elle évite les représailles sans fin après une erreur", "Parce qu’elle ne riposte jamais aux trahisons de l’autre"], c: 2,
        e: "Pardonner de temps en temps casse les spirales de vengeance déclenchées par un malentendu." }
    ],
    transfert: { q: "Un restaurant situé près d’une gare sert surtout des voyageurs de passage, un autre surtout des habitués du quartier. Lequel a le plus intérêt à soigner la qualité, selon la théorie des jeux répétés ?",
      o: ["Celui de la gare, car ses clients sont plus nombreux", "Celui du quartier, car ses clients reviendront ou non", "Ni l’un ni l’autre, car la qualité pèse peu sur les ventes", "Les deux également, car leurs clients paient le même prix"], c: 1,
      e: "Les habitués punissent une mauvaise expérience en ne revenant pas. Les notes en ligne rapprochent toutefois la gare de la situation du quartier." },
    ouverte: {
      q: "Les notes et commentaires en ligne suffisent-ils à créer la confiance entre inconnus ?",
      r: "Les notes en ligne transforment des rencontres uniques en une forme de jeu répété. Le vendeur qui triche aujourd’hui perd des clients demain, car ceux-ci verront son évaluation. Ce mécanisme a permis à des millions d’inconnus d’échanger sans se connaître, et les études montrent que la réputation a une vraie valeur. Il a pourtant des limites. Les notes peuvent être achetées ou falsifiées. Beaucoup d’utilisateurs n’osent pas mettre une mauvaise note, par peur de représailles ou par politesse, si bien que presque tout le monde a d’excellentes notes. Un vendeur peut aussi changer de nom et repartir de zéro. Les plateformes ajoutent donc d’autres garanties, comme le paiement retenu jusqu’à la livraison, l’assurance ou la vérification d’identité. La confiance en ligne repose ainsi sur un mélange de réputation, de règles et d’intermédiaires. Le débat porte sur la part de chacun, et sur le pouvoir que ce rôle de juge donne aux grandes plateformes."
    },
    lectures: [
      ["Accessible", "Robert Axelrod, Comment réussir dans un monde d’égoïstes, Odile Jacob, 1992."],
      ["Accessible", "Martin Nowak et Roger Highfield, SuperCooperators, Free Press, 2011."],
      ["Intermédiaire", "Avinash Dixit et Barry Nalebuff, The Art of Strategy, Norton, 2008."],
      ["Intermédiaire", "Avner Greif, Institutions and the Path to the Modern Economy, Cambridge University Press, 2006."],
      ["Recherche", "Robert Axelrod et William Hamilton, « The Evolution of Cooperation », Science, 1981."],
      ["Recherche", "George Mailath et Larry Samuelson, Repeated Games and Reputations, Oxford University Press, 2006."]
    ],
    decouvrir: {
      questions: [
        { q: "Pourquoi des concurrents qui se retrouvent chaque jour évitent-ils souvent la guerre des prix ?",
          o: ["Parce que leurs clients refusent les baisses de prix trop fortes", "Parce que la loi limite leurs baisses de prix dans l’année", "Parce que celui qui baisse aujourd’hui sait que l’autre suivra demain", "Parce qu’ils ont signé un contrat qui fixe leurs prix communs"], c: 2,
          e: "La répétition rend la trahison coûteuse, sans contrat ni accord écrit." },
        { q: "Quelle stratégie a gagné les tournois d’Axelrod ?",
          o: ["Trahir à chaque tour, pour ne pas être exploité par l’autre", "Jouer au hasard, pour rester imprévisible face aux autres", "Coopérer à chaque tour, pour donner l’exemple aux autres joueurs", "Donnant-donnant, coopérer puis copier le dernier coup de l’autre"], c: 3,
          e: "Donnant-donnant est bienveillant, riposte, pardonne et reste clair." }
      ],
      duree: 5,
      html: `
<h3>Quand on sait qu’on se reverra</h3>
<p>Dans une rue très touristique, un restaurant peut servir des pâtes trop cuites à un prix exagéré. Le client râle, mais demain il sera reparti, et un autre prendra sa place. Dans un village, le même cuisinier ferait faillite en un mois, car ses clients sont aussi ses voisins, et ils ne reviendraient plus.</p>
<p>C’est toute la différence entre un jeu que l’on joue une fois et un jeu que l’on recommence. Joué une seule fois, le <a href="#c-dilemme-prisonnier">dilemme du prisonnier</a> pousse à trahir. Mais quand les mêmes joueurs se retrouvent souvent, celui qui trahit aujourd’hui risque d’être puni demain. La coopération peut alors tenir sans contrat ni gendarme.</p>
${partie}
<h3>Le tournoi des programmes</h3>
<p>En 1979 et 1980, le politologue Robert Axelrod organise un curieux championnat. Il demande à des spécialistes de lui envoyer des programmes informatiques, et il les fait s’affronter au dilemme du prisonnier, partie après partie. Certains sont très rusés. Le gagnant est pourtant l’un des plus simples, et il s’appelle donnant-donnant. Il commence par coopérer, puis il copie ce que l’autre vient de faire. Il rend donc chaque trahison, mais il pardonne dès que l’autre se montre de nouveau loyal.</p>
<h3>Une entente qui peut coûter cher aux autres</h3>
<p>Coopérer n’est pas toujours une bonne nouvelle pour tout le monde. Deux stations-service qui se font face depuis des années savent que si l’une baisse ses prix, l’autre suivra, et qu’elles y perdront toutes les deux. Elles peuvent ainsi garder des prix élevés sans jamais se parler, et c’est l’automobiliste qui paie.</p>
<h3>À retenir</h3>
<p>On coopère plus facilement avec quelqu’un que l’on reverra. Cette coopération devient fragile quand les joueurs sont nombreux ou anonymes, ou quand ils savent que la partie touche à sa fin.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "Comment coopérer sans gendarme. De la vie courante aux travaux d’Axelrod.",
      raisonnement: "Sept étapes, de l’ombre de l’avenir au pardon des erreurs.",
      preuves: "La trêve des tranchées, les expériences, la réputation en ligne.",
      cas: "Les cartels, le crédit entre commerçants, la fin d’un mandat.",
      objections: "Une coopération possible mais pas garantie, les limites de donnant-donnant, le nombre de joueurs.",
      ecoles: "Flood, Rapoport, Axelrod, Aumann, Greif et Ostrom.",
      source: "L’ombre de l’avenir, selon Axelrod.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Six lectures classées par niveau."
    }
  };

  /* =====================================================================
     COORDINATION ET POINT FOCAL
     ===================================================================== */
  const cerf = matrice("La chasse au cerf, d’après Rousseau",
    ["Chasser le cerf", "Chasser le lièvre", "Chasseur A"], ["Chasser le cerf", "Chasser le lièvre", "Chasseur B"],
    [[[5, 5], [0, 2]], [[2, 0], [2, 2]]], [[0, 0], [1, 1]],
    "Repas obtenus, A à gauche, B à droite. Deux équilibres encadrés.",
    "Matrice de la chasse au cerf, un jeu de coordination à deux équilibres",
    "Schéma (chiffres fictifs). Chasser le cerf ensemble rapporte le plus, mais seulement si l’autre reste à son poste. Chasser le lièvre rapporte moins, mais sûrement. Les deux issues sont des équilibres. Le choix dépend de la confiance que chacun a en l’autre.");

  const rendezvous = cases("Se retrouver à New York sans pouvoir se parler",
    [["Où ?", "la gare de Grand Central", "var(--note)"], ["Où dans la gare ?", "le guichet d’information", "var(--plum)"], ["Quand ?", "à midi", "var(--gold)"]],
    "Les réponses les plus fréquentes obtenues par Schelling.",
    "Réponses les plus fréquentes à la question de Schelling sur un rendez-vous à New York",
    "Schéma. Schelling demande à des étudiants où et quand ils iraient pour retrouver quelqu’un à New York, sans pouvoir le contacter. La majorité choisit le guichet d’information de la gare de Grand Central, et presque tous choisissent midi. C’est un point focal.");

  OEC.notices["coordination"] = {
    essentiel: [
      "Dans un jeu de coordination, chacun veut surtout faire comme les autres. Rouler à droite ou à gauche, choisir une prise électrique ou un format de fichier, se retrouver au même endroit. Il existe alors plusieurs équilibres, et le problème est de s’accorder sur l’un d’eux.",
      "Thomas Schelling montre en 1960 que les gens y parviennent souvent sans se parler, grâce à un « point focal », une solution qui paraît évidente à tous, comme se retrouver à midi au guichet de la gare principale.",
      "Les conventions, les lois, les normes techniques et la confiance servent à choisir le bon équilibre. Mais une société peut aussi rester bloquée sur un mauvais, comme une banque saine emportée par une panique de ses clients."
    ],
    sections: [
      { id: "depart", titre: "La question de départ. Comment s’accorder sans se parler ?", html: `
<p>Des chasseurs se postent pour prendre un cerf. Chacun doit tenir sa place, sans quoi l’animal s’échappe. Soudain, un lièvre passe. Faut-il rester, ou courir après lui ? Tout dépend de ce que feront les autres. Le philosophe Jean-Jacques Rousseau imagine cette chasse au cerf en 1755, et elle illustre une difficulté que l’on retrouve partout.</p>
<p>Le <a href="#c-dilemme-prisonnier">dilemme du prisonnier</a> oppose l’intérêt de chacun à celui de tous. Beaucoup de situations obéissent pourtant à une autre logique : personne n’a intérêt à tricher, chacun veut simplement agir comme les autres. Toute la difficulté est de deviner ce qu’ils vont faire.</p>
<p>Deux siècles après Rousseau, l’économiste américain Thomas Schelling en fait un objet d’étude à part entière dans La Stratégie du conflit (1960), suivi par le philosophe américain David Lewis dans Convention (1969). Schelling reçoit le prix Nobel en 2005.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Plusieurs équilibres</h4>
<p>Si tout le monde roule à droite, personne n’a intérêt à rouler à gauche, et inversement. Les deux situations sont des <a href="#c-equilibre-nash">équilibres de Nash</a>. La théorie dit qu’elles sont stables toutes les deux, mais reste muette sur celle qui s’imposera.</p>
<h4>2. Le problème de la coordination</h4>
<p>Le risque n’est pas la trahison, mais le malentendu. Deux amis qui veulent se retrouver sans avoir fixé de lieu peuvent très bien se manquer, alors qu’ils voulaient la même chose. Il faut un moyen de savoir ce que l’autre va choisir, et de savoir qu’il sait ce que je vais choisir.</p>
<h4>3. Le point focal</h4>
<p>Schelling observe que, sans pouvoir communiquer, les gens convergent souvent vers la même réponse. Cette réponse s’impose comme naturelle, par la culture, l’habitude ou un détail qui la distingue des autres. Schelling parle de point focal. Si l’on demande de choisir un nombre positif en espérant donner le même qu’un inconnu, beaucoup répondent 1.</p>
${rendezvous}
<h4>4. Les conventions</h4>
<p>Une convention est un point focal devenu habitude. Le côté de la route, le sens de lecture, la langue d’un pays, l’heure d’ouverture des commerces ou l’usage de la monnaie nationale sont des conventions. Nul besoin de les imposer à chaque instant, puisque chacun a intérêt à les suivre tant que les autres les suivent.</p>
<h4>5. La chasse au cerf</h4>
<p>Certains jeux de coordination offrent un équilibre meilleur et un autre plus sûr. Chasser le cerf ensemble rapporte davantage, mais si l’autre part chasser le lièvre, on rentre bredouille. Chasser le lièvre rapporte moins, mais ne dépend de personne. Quand la confiance manque, les joueurs ont tendance à choisir la sécurité.</p>
${cerf}
<h4>6. Changer de convention</h4>
<p>Quand une convention est installée, en changer est difficile, même si une autre serait meilleure, car personne n’a intérêt à bouger seul. Il faut un signal commun qui fasse basculer tout le monde au même moment. C’est ce qu’a fait la Suède. Le 3 septembre 1967 au petit matin, tout le pays passe de la conduite à gauche à la conduite à droite.</p>
<h4>7. Des prophéties qui se réalisent</h4>
<p>Dans un jeu de coordination, les anticipations peuvent créer la réalité. Si chacun pense que les autres vont retirer leur argent d’une banque, il a intérêt à le retirer aussi, et la banque peut faire faillite même si elle était saine. Les économistes Douglas Diamond et Philip Dybvig ont décrit ce mécanisme en 1983. Ils ont reçu le prix Nobel en 2022, avec Ben Bernanke.</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Les questionnaires de Schelling</h4>
<p>Schelling pose à ses étudiants des questions sans bonne réponse objective. Choisir un nombre, un lieu, une heure, un partage d’une somme. Les réponses se concentrent de façon remarquable, bien au-delà de ce que donnerait le hasard. Des expériences menées depuis, avec de l’argent à la clé, confirment que les gens savent souvent se coordonner sans se parler.</p>
<h4>Le jeu de l’effort minimal</h4>
<p>En 1990, John Van Huyck, Raymond Battalio et Richard Beil font jouer des groupes où le gain de chacun dépend de l’effort le plus faible du groupe, comme sur une chaîne de montage. Si tous fournissaient un effort élevé, chacun y gagnerait. Mais dans les grands groupes, les participants finissent presque toujours par se caler sur l’effort le plus bas. Les auteurs y voient l’effet de l’incertitude stratégique. Il suffit de craindre qu’un seul ne suive pas pour être tenté de réduire son propre effort, et tout le groupe glisse vers le bas.</p>
<h4>Les guerres de formats</h4>
<p>Dans les années 1970 et 1980, les magnétoscopes VHS et Betamax se disputent le marché. Chaque acheteur veut le format que les autres choisiront, puisque c’est pour celui-là qu’on trouvera des films. Le VHS l’emporte. Les historiens discutent encore de ce qui a fait basculer le marché, la durée d’enregistrement plus longue du VHS ou les nombreux fabricants qui l’ont adopté. La meilleure image, souvent prêtée au Betamax, n’a pas suffi.</p>` }
    ],
    cas: [
      { titre: "La panique bancaire", html: `
<p>Une banque prête à long terme l’argent que ses clients peuvent retirer à tout moment. Tant que chacun fait confiance, tout va bien. Si une rumeur fait craindre que les autres retirent leur argent, chacun a intérêt à se précipiter au guichet. En septembre 2007, les clients de la banque britannique Northern Rock font la queue devant les agences, la première panique de ce type au Royaume-Uni depuis plus d’un siècle. La banque avait déjà perdu son financement sur les marchés, et la panique est venue aggraver une crise déjà en cours. La garantie des dépôts et le <a href="#c-preteur-dernier-ressort">prêteur en dernier ressort</a> servent à garder l’économie sur le bon équilibre.</p>` },
      { titre: "Les normes techniques", html: `
<p>Les prises électriques, les écartements des rails, les formats de papier ou les chargeurs de téléphone posent un problème de coordination. Chaque fabricant gagne à adopter la norme la plus répandue. L’Union européenne impose la prise USB-C depuis fin 2024 pour de nombreux appareils, et depuis 2026 pour les ordinateurs portables. C’est une manière de trancher par la loi un jeu où le marché laissait coexister plusieurs formats.</p>` },
      { titre: "Une langue commune", html: `
<p>Dans une réunion internationale, chacun veut parler la langue que les autres comprennent. L’anglais s’est imposé dans les sciences et les affaires, d’abord par le poids du Royaume-Uni puis des États-Unis. Il s’y maintient comme point focal, non parce qu’il serait meilleur, mais parce que chacun s’attend à ce que les autres le parlent. La Suisse et les autres pays plurilingues montrent qu’on peut aussi organiser la cohabitation de plusieurs conventions.</p>` }
    ],
    objections: `
<h4>1. La théorie ne prédit pas assez</h4>
<p>Dire qu’il y a plusieurs équilibres revient à reconnaître qu’on ne sait pas lequel se produira. L’idée de point focal aide, mais ce qui est « évident » dépend de la culture et du contexte, et se prête mal à une théorie générale. Des économistes comme John Harsanyi et Reinhard Selten ont proposé des critères pour départager les équilibres, sans qu’aucun fasse consensus.</p>
<h4>2. Un mauvais équilibre peut durer</h4>
<p>On cite souvent le clavier QWERTY, conçu pour les machines à écrire, comme une convention inefficace restée en place. D’autres économistes, comme Stan Liebowitz et Stephen Margolis, contestent que les claviers concurrents aient été vraiment meilleurs. Derrière cette querelle se pose une question plus large. Les marchés corrigent-ils d’eux-mêmes les mauvaises conventions ?</p>
<h4>3. Coordination ou conflit ?</h4>
<p>Beaucoup de jeux réels mêlent les deux. Deux entreprises veulent une norme commune, mais chacune préfère que ce soit la sienne. Schelling insistait sur ces jeux mixtes, où l’on coopère et l’on s’affronte à la fois (<a href="#c-menace-credible">voir menace crédible et induction à rebours</a>).</p>`,
    ecoles: `
<p><b>Jean-Jacques Rousseau</b> décrit en 1755 la chasse au cerf, devenue un modèle de coordination.</p>
<p><b>David Hume</b> voit au XVIIIe siècle les conventions comme des accords tacites, comme deux rameurs qui accordent leurs coups de rame.</p>
<p><b>Thomas Schelling</b> propose l’idée de point focal à partir de 1957 et la développe dans La Stratégie du conflit (1960), prix Nobel 2005.</p>
<p><b>David Lewis</b> fonde en 1969 la théorie philosophique des conventions.</p>
<p><b>Douglas Diamond</b> et <b>Philip Dybvig</b> décrivent la panique bancaire comme un problème de coordination en 1983.</p>
<p><b>Brian Arthur</b> et <b>Paul David</b> étudient les effets de réseau et la difficulté de sortir d’une convention.</p>`,
    source: {
      titre: "Thomas Schelling, The Strategy of Conflict, 1960",
      texte: "Les gens peuvent souvent accorder leurs intentions ou leurs attentes avec les autres si chacun sait que l’autre essaie de faire de même.",
      notes: `
<p><b>Le cœur de l’idée.</b> Il ne suffit pas de savoir ce qu’on veut. Il faut deviner ce que l’autre pense que je vais faire, et ainsi de suite. Le point focal coupe court à cette régression.</p>
<p><b>Une méthode originale.</b> Schelling teste ses idées par de simples questionnaires posés à des étudiants, à une époque où l’économie expérimentale n’en était qu’à ses débuts.</p>
<p><b>Un usage politique.</b> Le livre porte surtout sur la dissuasion nucléaire et la négociation, où les points focaux servent à fixer des limites que chacun comprend, comme une frontière naturelle.</p>`
    },
    quiz: [
      { q: "Qu’est-ce qui caractérise un jeu de coordination ?",
        o: ["Chacun gagne à trahir quoi que fassent les autres", "Un joueur décide pour le reste du groupe", "Chacun veut surtout agir comme les autres", "Ce que l’un gagne, l’autre le perd exactement"], c: 2,
        e: "Il y a alors plusieurs équilibres, et le problème est de s’accorder sur l’un d’eux." },
      { q: "Qu’est-ce qu’un point focal ?",
        o: ["Une solution qui paraît évidente à tous", "La meilleure issue possible pour le groupe", "L’issue imposée par la loi en cas de conflit", "Le point où les gains des joueurs sont égaux"], c: 0,
        e: "Comme se retrouver à midi au guichet de la gare principale." },
      { q: "Dans la chasse au cerf, pourquoi un chasseur peut-il choisir le lièvre ?",
        o: ["Parce qu’il doute que l’autre reste à son poste", "Parce que le lièvre rapporte plus que le cerf", "Parce que la loi interdit la chasse au cerf", "Parce que le cerf ne peut pas se partager"], c: 0,
        e: "Le lièvre rapporte moins, mais sûrement. La confiance décide de l’équilibre." },
      { q: "Pourquoi une panique bancaire est-elle un problème de coordination ?",
        o: ["Parce que la banque cache ses comptes à ses clients", "Parce que chacun retire s’il pense que les autres retirent", "Parce que les clients veulent un taux plus élevé", "Parce que la banque refuse de rembourser ses clients"], c: 1,
        e: "Les anticipations se réalisent d’elles-mêmes, même si la banque était saine au départ." },
      { q: "Pourquoi est-il difficile de changer de convention ?",
        o: ["Parce que personne n’a intérêt à changer seul", "Parce que les conventions en place sont les plus efficaces", "Parce que la loi interdit de modifier les conventions", "Parce que les conventions ne coûtent rien à suivre"], c: 0,
        e: "Il faut un signal commun qui fasse basculer tout le monde ensemble, comme la Suède en 1967." }
    ],
    transfert: { q: "Deux amis ont perdu leur téléphone dans un festival et veulent se retrouver. Que leur conseille l’idée de point focal ?",
      o: ["Aller vers le lieu le plus remarquable, comme l’entrée", "Rester chacun là où il est en attendant la fin", "Tirer au sort un lieu et espérer que l’autre fasse pareil", "Marcher au hasard pour couvrir le plus de terrain"], c: 0,
      e: "Chacun cherche le lieu que l’autre choisira aussi. Un endroit qui se distingue, comme l’entrée principale ou la grande scène, a toutes les chances de les réunir." },
    ouverte: {
      q: "Les normes techniques, comme le chargeur de téléphone, doivent-elles être fixées par la loi ou laissées au marché ?",
      r: "Le choix d’une norme est un jeu de coordination. Chacun gagne à utiliser la même que les autres. Laisser faire le marché a des avantages. Les normes concurrentes s’affrontent, la meilleure peut l’emporter, et l’innovation n’est pas bloquée par un choix figé trop tôt. Mais le marché peut aussi rester longtemps divisé, ce qui coûte aux consommateurs, multiplie les déchets électroniques et peut laisser un format s’imposer par sa diffusion plutôt que par sa qualité. Une norme fixée par la loi met fin au gaspillage et simplifie la vie, comme le chargeur universel décidé par l’Union européenne. Ses critiques craignent qu’elle fige une technologie et freine l’arrivée d’une meilleure. Entre les deux, beaucoup de normes sont fixées par des organismes où industriels et autorités négocient, et révisées régulièrement. La réponse dépend de la vitesse du progrès technique dans le domaine et du coût de la coexistence de plusieurs formats."
    },
    lectures: [
      ["Accessible", "Thomas Schelling, La Tyrannie des petites décisions, PUF, 1980."],
      ["Accessible", "Avinash Dixit et Barry Nalebuff, The Art of Strategy, Norton, 2008."],
      ["Intermédiaire", "Thomas Schelling, La Stratégie du conflit, PUF, 1986."],
      ["Intermédiaire", "Brian Skyrms, The Stag Hunt and the Evolution of Social Structure, Cambridge University Press, 2004."],
      ["Recherche", "David Lewis, Convention, Harvard University Press, 1969."],
      ["Recherche", "Douglas Diamond et Philip Dybvig, « Bank Runs, Deposit Insurance, and Liquidity », Journal of Political Economy, 1983."]
    ],
    decouvrir: {
      questions: [
        { q: "Pourquoi tout le monde roule-t-il du même côté de la route ?",
          o: ["Parce que les conducteurs aiment respecter les règles", "Parce que le côté droit est le plus sûr pour conduire", "Parce que les voitures ne peuvent rouler que d’un côté", "Parce que chacun a intérêt à faire comme les autres"], c: 3,
          e: "C’est une convention. Rouler à gauche marche aussi bien, pourvu que tout le monde le fasse." },
        { q: "Comment des inconnus peuvent-ils se retrouver sans se parler ?",
          o: ["En tirant au sort un lieu de rendez-vous commun", "En choisissant un lieu qui paraît évident à tous", "En restant chacun chez soi en attendant un signe", "En choisissant le lieu le plus proche de chez soi"], c: 1,
          e: "C’est le point focal de Schelling, comme la gare principale à midi." }
      ],
      duree: 5,
      html: `
<h3>Faire comme les autres</h3>
<p>Rouler à droite ou à gauche n’a pas d’importance, pourvu que tout le monde fasse pareil. Dans un jeu de coordination, chacun veut surtout agir comme les autres. Il existe plusieurs bonnes solutions, et toute la difficulté est de tomber sur la même.</p>
${rendezvous}
<h3>Le point focal</h3>
<p>Thomas Schelling observe que les gens s’accordent souvent sans se parler, sur une solution qui paraît évidente à tous. Les conventions, les lois et les normes techniques jouent ce rôle dans la vie courante. Mais la peur que les autres ne suivent pas peut aussi tirer tout le monde vers une mauvaise issue, comme lors d’une panique bancaire.</p>
<h3>À retenir</h3>
<p>Quand chacun veut faire comme les autres, la confiance et les conventions décident du résultat.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "Comment s’accorder sans se parler. De Rousseau à Schelling.",
      raisonnement: "Sept étapes, des équilibres multiples aux prophéties qui se réalisent.",
      preuves: "Les questionnaires de Schelling, le jeu de l’effort minimal, les guerres de formats.",
      cas: "La panique bancaire, les normes techniques, une langue commune.",
      objections: "Une théorie qui prédit peu, les mauvais équilibres qui durent, coordination et conflit.",
      ecoles: "Rousseau, Hume, Schelling, Lewis, Diamond et Dybvig, Arthur et David.",
      source: "Accorder ses attentes, selon Schelling.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Six lectures classées par niveau."
    }
  };
})();
