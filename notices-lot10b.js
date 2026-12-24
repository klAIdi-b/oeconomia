/* Œconomia — notices longues, lot 10 (b) : croissance et modèle de Solow */
(function () {
  const T = 'style="fill:var(--ink); font:600 13px Geist, sans-serif"';
  const S = 'style="fill:var(--ink-soft); font:500 11.5px Geist, sans-serif"';
  const fig = (h, body, caption, label) => `<figure class="schema"><svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;
  const arrow = (x1, y1, x2, y2, col = "var(--ink-soft)") => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${col}; stroke-width:1.8"/><polygon points="${x2},${y2} ${x2 - h * Math.cos(a - 0.4)},${y2 - h * Math.sin(a - 0.4)} ${x2 - h * Math.cos(a + 0.4)},${y2 - h * Math.sin(a + 0.4)}" style="fill:${col}"/>`;
  };
  const dash = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--ink-soft); stroke-width:1; stroke-dasharray:4 3"/>`;

  /* =====================================================================
     CROISSANCE ET MODÈLE DE SOLOW
     ===================================================================== */
  /* le diagramme de Solow : k en abscisse, de 0 à 10 */
  const diagramme = fig(330, (() => {
    const X = (k) => 70 + k * 52, Y = (v) => 280 - v * 24;
    const courbe = (a) => Array.from({ length: 51 }, (_, i) => { const k = i / 5; return `${X(k).toFixed(1)},${Y(a * Math.sqrt(k)).toFixed(1)}`; }).join(" ");
    let s = `<text x="20" y="22" ${T}>L’état stationnaire du modèle de Solow</text>`;
    s += `<line x1="70" y1="280" x2="70" y2="36" style="stroke:var(--ink); stroke-width:1.5"/><line x1="70" y1="280" x2="610" y2="280" style="stroke:var(--ink); stroke-width:1.5"/>`;
    s += `<text x="610" y="272" text-anchor="end" ${S}>capital par travailleur (k)</text>`;
    s += `<polyline points="${courbe(3)}" style="fill:none; stroke:var(--note); stroke-width:3"/>`;
    s += `<polyline points="${courbe(1.2)}" style="fill:none; stroke:var(--gold); stroke-width:3"/>`;
    s += `<line x1="70" y1="280" x2="${X(10)}" y2="${Y(6)}" style="stroke:var(--plum); stroke-width:3"/>`;
    s += `<text x="${X(10)}" y="${Y(9.49) - 10}" text-anchor="end" ${S}>production par travailleur</text>`;
    s += `<text x="${X(10)}" y="${Y(6) - 10}" text-anchor="end" ${S}>usure et dilution du capital</text>`;
    s += `<text x="${X(10)}" y="${Y(3.79) + 26}" text-anchor="end" ${S}>investissement (épargne)</text>`;
    s += dash(X(4), 280, X(4), Y(6)) + `<circle cx="${X(4)}" cy="${Y(2.4)}" r="5" style="fill:var(--ink)"/>`;
    s += `<text x="${X(4)}" y="296" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">k*</text>`;
    s += arrow(X(1), 314, X(3.4), 314, "var(--ink)") + arrow(X(8), 314, X(4.6), 314, "var(--ink)");
    s += `<text x="${X(1.2)}" y="306" ${S}>le capital s’accumule</text><text x="${X(7.8)}" y="306" text-anchor="end" ${S}>le capital s’use plus vite</text>`;
    return s;
  })(), "Schéma d’après Robert Solow (1956). À gauche de k*, l’investissement dépasse l’usure des machines et l’effet de la croissance de la population : le capital par travailleur augmente. À droite, c’est l’inverse. L’économie converge vers k*, où la croissance par habitant s’arrête, sauf si le progrès technique déplace la courbe de production vers le haut.", "Diagramme de Solow : courbe de production, courbe d’investissement et droite d’usure qui se croisent en k*");

  /* la décomposition de Solow (1957) */
  const residu = fig(170, (() => {
    let s = `<text x="20" y="22" ${T}>Aux États-Unis, 1909-1949 : d’où vient la hausse de la production par heure ?</text>`;
    s += `<rect x="40" y="50" width="70" height="46" rx="6" style="fill:var(--gold)"/><rect x="110" y="50" width="490" height="46" rx="6" style="fill:var(--note)"/>`;
    s += `<text x="75" y="78" text-anchor="middle" style="fill:var(--paper); font:700 12px Geist, sans-serif">1/8</text>`;
    s += `<text x="355" y="78" text-anchor="middle" style="fill:var(--paper); font:700 13px Geist, sans-serif">7/8 : le « progrès technique »</text>`;
    s += `<text x="40" y="120" ${S}>plus de capital par heure travaillée</text>`;
    s += `<text x="600" y="120" text-anchor="end" ${S}>tout le reste : techniques, organisation, savoir-faire</text>`;
    s += `<text x="320" y="150" text-anchor="middle" ${S}>La production par heure a environ doublé sur la période.</text>`;
    return s;
  })(), "D’après Robert Solow, « Technical Change and the Aggregate Production Function », Review of Economics and Statistics, 1957. La part attribuée au progrès technique est un « résidu » : ce que l’accumulation du capital n’explique pas.", "Barre montrant qu’un huitième de la hausse vient du capital et sept huitièmes du progrès technique");

  OEC.notices["modele-solow"] = {
    essentiel: [
      "Présenté par Robert Solow en 1956, ce modèle reste la référence de la théorie de la croissance.",
      "Le capital a des rendements décroissants : chaque machine de plus rapporte un peu moins que la précédente. Un pays qui ne fait qu’accumuler finit par atteindre un état stationnaire où le revenu par habitant cesse de croître. À long terme, seul le progrès technique permet une croissance durable.",
      "Le modèle prédit que les pays pauvres, qui ont peu de capital, devraient croître plus vite et rattraper les pays riches. Ce rattrapage s’observe surtout entre pays aux conditions comparables, ce qui a conduit les économistes vers les théories de la croissance endogène et le rôle des institutions."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : pourquoi certains pays deviennent-ils riches ?", html: `
<p>Un Suisse d’aujourd’hui produit en une heure bien plus qu’un Suisse de 1900. Répétée année après année, cette hausse de la production par habitant a transformé les conditions de vie dans les pays industrialisés. Mais d’où vient-elle ? De plus d’usines et de machines, d’une main-d’œuvre plus nombreuse ou mieux formée, ou de techniques plus efficaces ? Et pourquoi certains pays ont-ils connu cette croissance et d’autres non ?</p>
<p>Au sortir de la Seconde Guerre mondiale, les modèles de Roy Harrod et d’Evsey Domar, inspirés de <a href="#eco-keynes">Keynes</a>, laissent penser que la croissance est fragile et suspendue avant tout à l’investissement. En 1956, <a href="#eco-solow">Robert Solow</a>, professeur au MIT et collègue de Paul <a href="#eco-samuelson">Samuelson</a>, propose un modèle plus simple et plus stable. La même année, l’Australien Trevor Swan publie une analyse très proche. Ce travail vaudra à Solow le prix Nobel d’économie en 1987.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Une fonction de production</h4>
<p>La production d’un pays dépend de deux facteurs : le capital (machines, bâtiments, infrastructures) et le travail. Pour simplifier, on raisonne par travailleur. La production de chacun dépend alors du capital dont il dispose.</p>
<h4>2. Les rendements décroissants</h4>
<p>Donner un premier ordinateur à un employé de bureau augmente beaucoup sa production. Un deuxième l’aide encore un peu, un troisième n’ajoute presque plus rien. C’est la loi des rendements décroissants, selon laquelle chaque unité de capital supplémentaire rapporte moins que la précédente.</p>
<h4>3. Épargne et investissement</h4>
<p>Chaque année, une partie de la production n’est pas consommée. Épargnée puis investie, elle sert à construire de nouvelles machines. Plus le taux d’épargne est élevé, plus le capital s’accumule vite.</p>
<h4>4. Usure et dilution</h4>
<p>Dans le même temps, les machines s’usent et doivent être remplacées. Et si la population active augmente, le capital existant se répartit entre plus de travailleurs. Une partie de l’investissement ne sert donc qu’à maintenir le capital par travailleur, sans l’augmenter.</p>
${diagramme}
<h4>5. L’état stationnaire</h4>
<p>Tant que l’investissement dépasse ce qu’il faut pour compenser l’usure et la dilution, le capital par travailleur augmente. Mais à cause des rendements décroissants, la production, donc l’investissement, augmente de moins en moins. L’économie se rapproche ainsi d’un point où l’investissement suffit tout juste à compenser l’usure et la dilution. C’est l’état stationnaire, où le revenu par habitant cesse de croître. Un exemple chiffré aide à le voir. Supposons que la production par travailleur soit la racine carrée de son capital, qu’on épargne 20 % de la production et que l’usure et la dilution emportent 5 % du capital chaque année. Avec un capital de 4, la production vaut 2, l’investissement 0,4 et l’usure 0,2, donc le capital augmente. Avec un capital de 16, la production vaut 4, l’investissement et l’usure atteignent tous deux 0,8. Le capital ne bouge plus, c’est l’état stationnaire.</p>
<h4>6. Épargner plus élève le niveau, pas le rythme</h4>
<p>Un pays qui épargne davantage atteint un état stationnaire plus élevé, et il est donc plus riche. Mais une fois arrivé, il voit lui aussi sa croissance par habitant s’arrêter. L’épargne influence le niveau de vie, pas le rythme de croissance à long terme. En 1961, Edmund Phelps montre même qu’il existe un taux d’épargne qui maximise la consommation par habitant à long terme, la « règle d’or » de l’accumulation. Au-delà, l’épargne devient excessive, car le capital en plus ne rapporte pas assez pour couvrir son usure et sa dilution, et épargner moins permettrait de consommer davantage, aujourd’hui comme demain.</p>
<h4>7. Le progrès technique, seul moteur durable</h4>
<p>Pour que le revenu par habitant continue de croître, il faut que la même quantité de capital et de travail produise davantage : de meilleures techniques, une meilleure organisation, des connaissances nouvelles. Dans le modèle de Solow, pourtant, ce progrès technique tombe du ciel, sans explication. Les théories de la croissance endogène chercheront plus tard à combler ce vide (<a href="#c-destruction-creatrice">voir destruction créatrice</a>).</p>
<h4>8. La convergence</h4>
<p>Un pays qui a peu de capital tire beaucoup de chaque nouvelle machine. Il devrait donc croître plus vite qu’un pays riche, jusqu’à le rattraper. C’est la prédiction de convergence du modèle.</p>
<p class="ex-revoir">Fiche méthode : <a href="#methode-interets">Intérêts composés, actualisation, règle de 70</a></p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Le résidu de Solow</h4>
<p>En 1957, Solow se tourne vers les chiffres. Il mesure quelle part de la croissance américaine de 1909 à 1949 s’explique par l’accumulation du capital. La production par heure de travail a environ doublé, mais un huitième seulement de cette hausse vient d’un capital plus abondant. Le reste, sept huitièmes, est attribué au progrès technique. L’économiste Moses Abramovitz, qui avait obtenu un résultat semblable en 1956, a pour ce résidu une formule restée célèbre, « mesure de notre ignorance ».</p>
${residu}
<h4>Une convergence sous conditions</h4>
<p>Depuis 1960, la Corée du Sud, Taïwan, Singapour puis la Chine ont rattrapé une partie de leur retard, comme le prévoit le modèle. Beaucoup de pays d’Afrique ou d’Amérique latine, en revanche, sont restés à l’écart de ce mouvement. Les travaux de Robert Barro et Xavier Sala-i-Martin montrent que la convergence existe surtout entre pays aux caractéristiques comparables, à un rythme de l’ordre de 2 % de l’écart par an. On parle de convergence conditionnelle, chaque pays se rapprochant de son propre état stationnaire.</p>
<h4>Le capital humain</h4>
<p>En 1992, Gregory Mankiw, David Romer et David Weil ajoutent au modèle l’éducation, traitée comme une forme de capital à part entière. Cette version élargie explique une grande partie des écarts de revenu entre pays. Selon ses auteurs, l’épargne et la croissance de la population comptent bien, mais investir dans les personnes compte autant qu’investir dans les machines.</p>` }
    ],
    cas: [
      { titre: "L’Union soviétique, une croissance par accumulation", html: `
<p>Des années 1930 aux années 1960, l’Union soviétique croît très vite en concentrant l’investissement sur l’industrie lourde et en déplaçant des millions de paysans vers les usines. Puis le moteur s’essouffle, et la croissance ralentit nettement à partir des années 1970. Le modèle de Solow en propose une lecture. Accumuler du capital et mobiliser plus de travailleurs fonctionne un temps, mais sans progrès technique suffisant, les rendements décroissants finissent par l’emporter.</p>` },
      { titre: "Le « miracle » asiatique en débat", html: `
<p>En 1994, Paul <a href="#eco-krugman">Krugman</a> jette un pavé dans la mare avec un article au titre provocateur, « Le mythe du miracle asiatique ». S’appuyant sur les calculs d’Alwyn Young, il soutient que la croissance de Singapour ou de la Corée du Sud vient surtout d’une forte hausse de l’investissement, de la scolarisation et du travail des femmes, plus que du progrès technique, et qu’elle ralentira. D’autres économistes répondent que ces pays ont aussi beaucoup appris et innové. La Corée du Sud est aujourd’hui un pays riche, mais sa croissance a bien ralenti, comme celle de tous les pays qui ont rattrapé leur retard.</p>` },
      { titre: "La Suisse, entre population et productivité", html: `
<p>Depuis le début des années 2000, une part importante de la croissance du PIB suisse vient de l’augmentation de la population, notamment par l’immigration. Le PIB par habitant, lui, progresse plus lentement. Le modèle de Solow aide à lire cette différence : davantage de travailleurs augmente la production totale, mais seul un gain de productivité augmente durablement le revenu par habitant. C’est l’une des raisons de l’attention portée en Suisse à la formation, à la recherche et à l’innovation (<a href="#c-pib">voir PIB et ses limites</a>).</p>` }
    ],
    objections: `
<h4>1. Un progrès technique inexpliqué</h4>
<p>Dans le modèle, le principal moteur de la croissance reste une donnée extérieure, posée sans être expliquée. Dans les années 1980, Paul Romer et Robert <a href="#eco-lucas">Lucas</a> construisent des modèles de croissance endogène, où le progrès technique vient de la recherche, de l’éducation et des connaissances, qui ne s’usent pas et se diffusent. Philippe Aghion et Peter Howitt y ajoutent la <a href="#c-destruction-creatrice">destruction créatrice</a> de Schumpeter. Romer reçoit le prix Nobel en 2018, Aghion et Howitt en 2025, avec l’historien Joel Mokyr.</p>
<h4>2. Les institutions oubliées</h4>
<p>Le modèle traite tous les pays comme s’ils pouvaient investir et innover dans les mêmes conditions. Pour Daron <a href="#eco-acemoglu">Acemoglu</a> et James Robinson, les écarts de richesse s’expliquent d’abord par les institutions, qui décident si épargner, investir et innover en vaut la peine (<a href="#c-institutions-inclusives">voir institutions inclusives</a>).</p>
<h4>3. La demande et les limites de la planète</h4>
<p>Les keynésiens rappellent que le modèle suppose que toute l’épargne est investie et que l’économie reste au plein emploi, ce qui n’est pas acquis (<a href="#c-stagnation-seculaire">voir stagnation séculaire</a>). Les économistes écologiques, eux, lui reprochent de ne pas tenir compte des ressources naturelles et de la pollution, et doutent qu’une croissance indéfinie soit possible sur une planète finie.</p>`,
    ecoles: `
<p><b>Roy Harrod</b> et <b>Evsey Domar</b> proposent, dans le sillage de <a href="#eco-keynes">Keynes</a>, les premiers modèles de croissance (1939 et 1946).</p>
<p><b>Robert Solow</b> et <b>Trevor Swan</b> fondent en 1956 le modèle néoclassique de croissance ; <a href="#eco-samuelson">Samuelson</a> l’intègre à la synthèse de l’après-guerre.</p>
<p><b>Edmund Phelps</b> formule en 1961 la règle d’or de l’accumulation.</p>
<p><b>Paul Romer</b> et Robert <a href="#eco-lucas">Lucas</a> expliquent le progrès technique par les connaissances et le capital humain.</p>
<p><b>Philippe Aghion</b> et <b>Peter Howitt</b> modélisent la croissance par l’innovation et la destruction créatrice de <a href="#eco-schumpeter">Schumpeter</a>.</p>
<p><b>Daron <a href="#eco-acemoglu">Acemoglu</a></b> met les institutions au centre de l’explication.</p>`,
    source: {
      titre: "Robert Solow, « Technical Change and the Aggregate Production Function », Review of Economics and Statistics, 1957",
      texte: "La production brute par heure de travail a doublé sur la période, 87,5 % de la hausse étant attribuables au progrès technique et les 12,5 % restants à un usage accru du capital.",
      notes: `
<p><b>Un résultat inattendu.</b> Solow pensait mesurer l’effet de l’accumulation du capital, et il découvre qu’elle n’explique qu’une petite partie de la hausse de la productivité américaine.</p>
<p><b>Une définition large du progrès technique.</b> Solow précise que ce terme désigne tout ce qui déplace la fonction de production : techniques nouvelles, mais aussi meilleure éducation de la main-d’œuvre ou meilleure organisation.</p>
<p><b>Sa postérité.</b> La « comptabilité de la croissance » qu’il inaugure est toujours pratiquée par les instituts statistiques, qui publient chaque année la contribution de la productivité globale des facteurs à la croissance, c’est-à-dire la part de la croissance qui ne s’explique ni par plus de capital ni par plus de travail.</p>`
    },
    quiz: [
      { q: "Pourquoi, dans le modèle de Solow, l’accumulation de capital ne peut-elle pas assurer une croissance indéfinie ?",
        o: ["Parce que les taux d’intérêt montent sans cesse", "Parce que le capital a des rendements décroissants", "Parce que la population diminue toujours", "Parce que les machines deviennent plus chères chaque année"], c: 1,
        e: "Chaque machine de plus rapporte moins que la précédente, jusqu’à l’état stationnaire." },
      { q: "Que se passe-t-il à long terme dans un pays qui augmente son taux d’épargne ?",
        o: ["Sa croissance accélère pour toujours, tant que l’épargne reste élevée", "Il devient plus riche, mais sa croissance par habitant revient à son rythme de long terme", "Sa consommation par habitant augmente d’autant chaque année, sans limite", "Rien ne change, car l’épargne ne modifie pas le revenu à long terme"], c: 1,
        e: "L’épargne élève le niveau du revenu, pas son rythme de croissance à long terme." },
      { q: "Selon le modèle, quel est le seul moteur d’une croissance durable du revenu par habitant ?",
        o: ["La hausse de la population", "Le progrès technique", "L’épargne", "Les dépenses publiques"], c: 1,
        e: "Il permet de produire davantage avec les mêmes moyens." },
      { q: "Qu’appelle-t-on le « résidu de Solow » ?",
        o: ["La croissance qui vient uniquement de la hausse de la population", "La part de la croissance que n’expliquent ni le capital ni le travail", "La part du capital qui s’use chaque année et qu’il faut remplacer", "L’épargne des ménages qui n’est pas investie dans les entreprises"], c: 1,
        e: "On l’attribue au progrès technique ; Abramovitz l’appelait « la mesure de notre ignorance »." },
      { q: "Que signifie la « convergence conditionnelle » ?",
        o: ["Tous les pays finissent par atteindre le même niveau de revenu", "Les pays pauvres rattrapent les riches à caractéristiques comparables", "Les pays riches croissent plus vite que les pays pauvres, par effet d’échelle", "Les pays pauvres rattrapent les riches dès qu’ils empruntent assez à l’étranger"], c: 1,
        e: "Chaque pays tend vers son propre état stationnaire, fixé par son épargne, sa démographie et, dans les versions élargies, son éducation." }
    ],
    transfert: { q: "Deux pays disposent des mêmes techniques. Le premier investit 35 % de son revenu, le second 15 %. Que prévoit le modèle de Solow à long terme ?",
      o: ["Le premier sera plus riche, mais les deux croîtront au même rythme à long terme", "Le premier croîtra plus vite que le second, année après année et sans limite de durée", "Les deux auront le même revenu par habitant, car ils ont les mêmes techniques", "Le second finira par dépasser le premier, grâce à un meilleur rendement"], c: 0,
      e: "L’épargne élève le niveau du revenu, pas son rythme de croissance à long terme." },
    ouverte: {
      q: "Dans plusieurs pays riches, comme l’Australie ou le Canada, une grande partie de la croissance du PIB vient de la hausse de la population. Est-ce le signe d’une économie en bonne santé ?",
      r: "Le modèle de Solow invite à distinguer deux choses. La croissance du PIB total mesure la taille de l’économie : davantage de travailleurs produisent davantage, paient plus d’impôts et de cotisations, et répondent aux besoins des entreprises qui manquent de main-d’œuvre. La croissance du PIB par habitant mesure, elle, l’évolution du niveau de vie moyen, et dépend surtout de la productivité. Pour certains, une population en hausse est le signe d’un pays attractif, dont l’économie crée des emplois, et l’immigration aide à financer les retraites dans une population qui vieillit. Pour d’autres, une croissance qui vient surtout du nombre d’habitants exerce une pression sur le logement, les transports et l’environnement, sans enrichir beaucoup chacun. Le débat porte aussi sur les moyens d’augmenter la productivité : formation, recherche, concurrence, numérique. La réponse dépend de ce qu’on veut mesurer, et des valeurs qu’on donne à la croissance, à la qualité de vie et à l’ouverture du pays."
    },
    lectures: [
      ["Accessible", "Philippe Aghion, Céline Antonin et Simon Bunel, Le Pouvoir de la destruction créatrice, Odile Jacob, 2020."],
      ["Accessible", "Daron Acemoglu et James Robinson, Prospérité, puissance et pauvreté, Markus Haller, 2015."],
      ["Intermédiaire", "Charles I. Jones, Théorie de la croissance endogène, De Boeck, 1999."],
      ["Intermédiaire", "Philippe Aghion et Peter Howitt, L’Économie de la croissance, Economica, 2010."],
      ["Recherche", "Robert Solow, « A Contribution to the Theory of Economic Growth », Quarterly Journal of Economics, 1956."],
      ["Recherche", "Gregory Mankiw, David Romer et David Weil, « A Contribution to the Empirics of Economic Growth », Quarterly Journal of Economics, 1992."]
    ],
    decouvrir: {
      questions: [
        { q: "Pourquoi chaque machine supplémentaire rapporte-t-elle un peu moins que la précédente ?",
          o: ["Parce que les machines récentes sont de moins bonne qualité", "Parce que les premières machines vont aux tâches les plus utiles", "Parce que les machines sont de plus en plus lourdement taxées", "Parce que les travailleurs refusent de se servir des nouvelles machines"], c: 1,
          e: "C’est la loi des rendements décroissants : le premier ordinateur change tout, le troisième presque rien." },
        { q: "Selon Solow, que faut-il pour que le revenu par habitant continue de croître à long terme ?",
          o: ["Construire toujours plus d’usines pour accumuler du capital", "Augmenter la population pour disposer de plus de travailleurs", "Produire mieux avec les mêmes moyens, grâce à de meilleures techniques", "Créer davantage de monnaie pour stimuler la demande des ménages"], c: 2,
          e: "À force d’accumuler, on atteint un plafond ; seul le progrès technique permet d’aller plus loin." }
      ],
      duree: 5,
      html: `
<h3>Le troisième ordinateur</h3>
<p>Imaginons un petit bureau où une employée tient encore tous ses comptes à la main. On lui installe un ordinateur, et sa vie change : ce qui lui prenait une semaine est fait en une matinée. On lui en donne un deuxième, bien pratique quand le premier est occupé. Puis on lui en apporte un troisième. Elle remercie poliment, et il finit sous une pile de dossiers.</p>
<p>Ce qui est vrai pour ce bureau l’est aussi pour un pays. Les premières usines, les premières routes et les premières machines rapportent énormément, parce qu’elles servent aux tâches les plus utiles. Les suivantes rapportent encore, mais un peu moins à chaque fois. En 1956, l’économiste américain Robert Solow part de cette idée toute simple pour répondre à une grande question : comment un pays devient-il durablement plus riche ?</p>
<h3>Le moment où l’on n’avance plus</h3>
<p>Un pays pauvre qui épargne et qui investit s’enrichit d’abord rapidement, puisqu’il a presque tout à construire. Cependant, les machines s’usent, et plus on en possède, plus il faut en remplacer chaque année. Il arrive donc un moment où toute l’épargne du pays sert à réparer et à remplacer ce qui existe déjà. Le revenu par habitant cesse alors d’augmenter. On travaille, on épargne, et l’on reste au même endroit, un peu comme sur un tapis roulant.</p>
<p>L’Union soviétique semble avoir connu cette mésaventure. À partir des années 1930, elle a construit des usines à toute vitesse, et sa croissance a impressionné le monde entier. Puis, à partir des années 1970, elle s’est nettement essoufflée.</p>
<h3>Faire mieux avec la même chose</h3>
<p>Comment repartir ? Pour Solow, il n’y a qu’un moyen à long terme : produire mieux avec les mêmes moyens. Revenons à notre employée. Un quatrième ordinateur ne lui servirait à rien, alors qu’un meilleur logiciel lui ferait gagner deux heures par jour. Une technique nouvelle, une meilleure organisation ou un savoir-faire de plus repoussent le plafond, et c’est ce que l’on appelle le <b>progrès technique</b>.</p>
<p>Solow a voulu savoir ce qu’il pesait vraiment. Il a donc étudié les États-Unis de 1909 à 1949, une période où la production par heure de travail a environ doublé. Les machines supplémentaires n’expliquent qu’un huitième de cette hausse. Tout le reste, soit sept huitièmes, vient d’autre chose.</p>
${residu}
<p>Cet « autre chose » est un peu embarrassant, il faut l’avouer. Solow l’attribue au progrès technique, mais son calcul ne dit pas d’où ce progrès vient, ni comment en obtenir davantage. Un autre économiste, Moses Abramovitz, parlait avec humour d’une « mesure de notre ignorance ».</p>
<h3>À retenir</h3>
<p>Épargner et investir rend un pays plus riche, mais seulement jusqu’à un certain point, car chaque machine de plus rapporte un peu moins que la précédente. Pour que le niveau de vie continue d’augmenter, il faut trouver de meilleures façons de produire.</p>`,
      quiz: [0, 2]
    },
    resumes: {
      depart: "D’où vient la croissance ? De Harrod et Domar au modèle de 1956.",
      raisonnement: "Huit étapes, des rendements décroissants à la convergence.",
      preuves: "Le résidu de 1957, la convergence conditionnelle, le capital humain.",
      cas: "L’Union soviétique, le miracle asiatique, la Suisse entre population et productivité.",
      objections: "Un progrès inexpliqué, les institutions oubliées, la demande et les limites de la planète.",
      ecoles: "Harrod et Domar, Solow et Swan, Phelps, Romer et Lucas, Aghion et Howitt, Acemoglu.",
      source: "Sept huitièmes de la croissance viennent du progrès technique.",
      quiz: "Six questions corrigées et une question sur la croissance tirée par la population.",
      lectures: "Six lectures classées par niveau."
    }
  };
})();
