/* Œconomia — portraits longs, lot 11 (a) : Carl Menger, Irving Fisher, Ronald Coase */
(function () {
  const { T, S, M, fig, arrow, lifeline } = OEC.pfx;
  const LABELS = { cas: "Épisodes marquants", objections: "Critiques et adversaires", ecoles: "Héritiers et postérité" };
  const node = (x, y, w, h, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + h / 2 - 3}" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">${t}</text><text x="${x + w / 2}" y="${y + h / 2 + 15}" text-anchor="middle" ${S}>${sub}</text>`;

  /* =====================================================================
     CARL MENGER
     ===================================================================== */
  const vieMenger = lifeline(1840, 1921, [
    [1840, "naissance en Galicie", true], [1867, "doctorat en droit", false], [1871, "Principes d’économie", true], [1873, "professeur à Vienne", false],
    [1876, "précepteur du prince héritier", true], [1883, "querelle des méthodes", false], [1892, "l’origine de la monnaie", true], [1903, "retraite", false]
  ], "Carl Menger, 1840-1921", "Journaliste, fonctionnaire, puis professeur à Vienne, Menger a fondé l’école autrichienne avec un seul grand livre.");

  const ordres = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>D’où vient la valeur des moyens de production ?</text>`;
    s += node(30, 50, 170, 58, "Blé, four, travail", "biens d’ordre plus élevé", "var(--serial)");
    s += node(235, 50, 170, 58, "Farine", "bien de deuxième ordre", "var(--gold)");
    s += node(440, 50, 170, 58, "Pain", "bien de premier ordre", "var(--note)");
    s += arrow(200, 79, 235, 79) + arrow(405, 79, 440, 79);
    s += `<text x="320" y="138" text-anchor="middle" ${S}>la production va de gauche à droite</text>`;
    s += node(440, 170, 170, 58, "Le besoin de manger", "source de la valeur", "var(--note)");
    s += node(30, 170, 300, 58, "Valeur du blé et du four", "tirée de la valeur du pain", "var(--serial)");
    s += arrow(440, 199, 330, 199, "var(--serial)");
    s += `<text x="320" y="262" text-anchor="middle" style="fill:var(--ink); font:700 13px Geist, sans-serif">La valeur, elle, va de droite à gauche.</text>`;
    return s;
  })(), "D’après les Principes d’économie (1871), schéma. Pour Menger, les moyens de production n’ont pas de valeur par eux-mêmes. Ils tirent leur valeur de celle des biens de consommation qu’ils permettent de produire, et ceux-ci de l’importance des besoins qu’ils satisfont.", "Schéma des biens de premier ordre et d’ordre supérieur");

  OEC.portraits["menger"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Carl Menger (1840-1921), économiste autrichien, publie en 1871 des Principes d’économie qui font de lui, avec l’Anglais William Stanley Jevons et le Français Léon Walras, l’un des trois pionniers de la révolution marginaliste.",
      "Pour lui, la valeur d’un bien ne vient pas du travail qu’il a coûté. Elle vient de l’importance que chacun accorde aux besoins que ce bien permet de satisfaire. C’est la théorie de la valeur subjective.",
      "Fondateur de l’école autrichienne, il défend aussi une économie théorique contre l’école historique allemande, dans une longue querelle des méthodes, et explique la monnaie comme une institution née des échanges, sans plan d’ensemble."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Carl Menger naît le 28 février 1840 à Neu-Sandez, en Galicie, une province de l’empire d’Autriche. La ville est aujourd’hui polonaise et s’appelle Nowy Sącz. Il étudie le droit à Vienne et à Prague, puis obtient son doctorat à Cracovie en 1867. Il gagne d’abord sa vie comme journaliste économique, notamment en rédigeant des comptes rendus des marchés pour la Wiener Zeitung, le journal officiel.</p>
<p>Ce travail compte dans sa formation. Selon le récit traditionnel, en observant les marchés, il est frappé par l’écart entre la théorie des prix enseignée et ce qui décide réellement les acheteurs et les vendeurs. Entré ensuite au service de presse du gouvernement, il travaille en parallèle à son livre, qui paraît en 1871 sous le titre Grundsätze der Volkswirthschaftslehre, Principes d’économie.</p>
${vieMenger}
<p>Le livre lui ouvre les portes de l’université de Vienne. Il y devient professeur extraordinaire en 1873, un poste sans chaire, puis titulaire de la chaire d’économie politique en 1879. De 1876 à 1878, il est le précepteur en économie du prince héritier Rodolphe, qu’il accompagne en voyage. En 1883, son livre sur la méthode déclenche une querelle violente avec l’économiste allemand Gustav Schmoller. Il prend sa retraite en 1903 pour reprendre ses Principes, mais ne parvient jamais à achever la nouvelle édition. Il meurt à Vienne le 26 février 1921. Son fils Karl Menger deviendra un mathématicien de renom.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Au milieu du XIXe siècle, la pensée économique est dominée par les économistes classiques anglais, d’Adam <a href="#eco-smith">Smith</a> à John Stuart <a href="#eco-mill">Mill</a>. Pour eux, la valeur d’un bien dépend surtout de son coût de production, et en particulier du travail qu’il a demandé (<a href="#c-valeur-travail">voir valeur travail</a>). Une difficulté reste pourtant sans réponse satisfaisante. Pourquoi l’eau, indispensable, ne vaut-elle presque rien, alors que le diamant, inutile, vaut si cher ?</p>
<p>Dans les universités allemandes et autrichiennes domine l’école historique, avec Wilhelm Roscher puis Gustav Schmoller. Elle se méfie des lois générales et préfère étudier patiemment l’histoire des institutions, des métiers et des lois de chaque pays. Menger veut au contraire bâtir une théorie générale de la valeur et des prix, même s’il dédie ses Principes à Roscher. Au même moment, sans se connaître, Jevons en Angleterre et <a href="#eco-walras">Walras</a> à Lausanne arrivent à des conclusions voisines.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. La valeur est dans le regard de celui qui juge</h4>
<p><b>La question.</b> D’où vient la valeur d’un bien ?</p>
<p><b>Son raisonnement.</b> Pour Menger, la valeur n’est pas une propriété des choses, comme leur poids ou leur couleur. Elle naît du jugement que portent les personnes sur l’importance d’un bien pour leurs besoins. Pour avoir une valeur économique, un bien doit remplir deux conditions. Il doit servir à satisfaire un besoin, et il doit être trop peu abondant pour tous les usages qu’on voudrait en faire. Le travail passé n’y change rien. Un objet qui a coûté des mois d’efforts mais dont personne ne veut ne vaut rien.</p>
<p><b>Un exemple.</b> Près d’une source abondante, l’eau n’a pas de valeur économique, puisque chacun peut en prendre autant qu’il veut. Pour une caravane perdue dans le désert, la même eau devient le bien le plus précieux. L’eau n’a pas changé, ce sont les besoins et la rareté qui ont changé.</p>
<p><a href="#c-valeur-usage">Pour aller plus loin, la notice « Valeur d’usage et valeur d’échange » →</a></p>
<h4>2. Ce qui compte, c’est la dernière unité</h4>
<p><b>La question.</b> Pourquoi l’eau, si utile, vaut-elle moins que le diamant ?</p>
<p><b>Son raisonnement.</b> Chacun classe les usages possibles d’un bien, du plus important au moins important. Quand on dispose de plusieurs unités, on les affecte d’abord aux besoins les plus pressants. La valeur d’une unité se mesure alors par l’usage le moins important qu’elle permet de satisfaire, celui auquel on renoncerait si on la perdait. L’eau est abondante, sa dernière unité sert à des usages secondaires. Le diamant est si rare que chaque pierre possédée compte. C’est l’idée que les économistes appelleront ensuite l’utilité marginale.</p>
<p><b>Un exemple.</b> Son disciple Eugen von Böhm-Bawerk en donnera une image restée célèbre, celle d’un colon isolé qui possède cinq sacs de blé. Le premier le nourrit, le deuxième le rend plus robuste, le troisième nourrit sa volaille, le quatrième sert à distiller de l’eau-de-vie, le cinquième à nourrir des perroquets. S’il perd un sac, quel qu’il soit, il ne renonce qu’aux perroquets. Chaque sac vaut donc, à ses yeux, ce que valent les perroquets.</p>
<p><a href="#c-utilite-marginale">Pour aller plus loin, la notice « Utilité marginale » →</a></p>
<h4>3. Les biens d’ordre supérieur</h4>
<p><b>La question.</b> D’où vient la valeur des terres, des machines et du travail ?</p>
<p><b>Son raisonnement.</b> Menger distingue les biens de premier ordre, qui satisfont directement un besoin, comme le pain, et les biens d’ordre supérieur, qui servent à les produire, comme la farine, le blé, le four ou le travail du boulanger. Les seconds tirent leur valeur des premiers, et non l’inverse. Ce n’est pas parce que le blé a coûté cher que le pain vaut cher. C’est parce que le pain est apprécié que le blé, le four et le travail ont de la valeur.</p>
<p><b>Un exemple.</b> Un terrain planté de vignes dans une région de grands vins vaut très cher parce que les amateurs sont prêts à payer cher pour ces vins. Si la mode passe, le terrain perd une grande partie de sa valeur, quels que soient les efforts qu’on y a consacrés.</p>
${ordres}
<p><a href="#c-cout-opportunite">Pour aller plus loin, la notice « Coût d’opportunité », une idée développée par son disciple Friedrich von Wieser →</a></p>
<h4>4. Dans un échange, chacun gagne</h4>
<p><b>La question.</b> Pourquoi les gens échangent-ils ?</p>
<p><b>Son raisonnement.</b> Depuis Aristote, on cherchait dans l’échange une égalité, comme si les deux biens échangés devaient avoir la même valeur. Menger renverse le problème. On échange précisément parce que les deux parties n’accordent pas la même valeur aux deux biens. Chacun cède ce qu’il apprécie moins pour obtenir ce qu’il apprécie davantage, et les deux sortent gagnants. Le prix se fixe quelque part entre ce que l’acheteur est prêt à payer au plus et ce que le vendeur accepte au moins.</p>
<p><b>Un exemple.</b> Un amateur de jazz qui ne peut plus aller à un concert revend son billet à un fan prêt à le payer plus cher. Le vendeur préfère l’argent, l’acheteur préfère la soirée. Rien n’a été produit, et pourtant chacun est plus satisfait qu’avant (<a href="#vq-concert">voir la situation du billet de concert</a>).</p>
<p><a href="#c-surplus">Pour aller plus loin, la notice « Surplus » →</a></p>
<h4>5. La monnaie, une institution que personne n’a inventée</h4>
<p><b>La question.</b> Qui a inventé la monnaie ?</p>
<p><b>Son raisonnement.</b> Dans un article de 1892, Menger refuse l’idée que la monnaie viendrait d’une décision de l’État ou d’un accord entre les hommes. Dans le troc, chacun a intérêt à accepter les biens les plus faciles à revendre, même s’il n’en a pas besoin lui-même. Ces biens sont donc de plus en plus acceptés, ce qui les rend encore plus faciles à revendre. Peu à peu, l’un d’eux, souvent un métal précieux, s’impose comme moyen d’échange. La monnaie naît ainsi des actions de chacun, sans que personne l’ait conçue.</p>
<p><b>Un exemple.</b> Dans les camps de prisonniers de la Seconde Guerre mondiale, les cigarettes des colis de la Croix-Rouge sont devenues une monnaie, y compris pour les non-fumeurs. Personne ne l’avait décidé. L’économiste R. A. Radford, lui-même prisonnier, l’a décrit dans un article de 1945. L’explication de Menger ne fait pas l’unanimité pour autant. D’autres économistes soutiennent au contraire que la monnaie est d’abord une création de l’État (<a href="#eco-kelton">voir le portrait de Kelton</a>).</p>
<p><a href="#c-fonctions-monnaie">Pour aller plus loin, la notice « Fonctions de la monnaie » →</a></p>
<h4>6. Une science qui cherche des lois</h4>
<p><b>La question.</b> L’économie peut-elle énoncer des lois générales, ou seulement raconter l’histoire de chaque pays ?</p>
<p><b>Son raisonnement.</b> Menger défend une théorie « exacte ». Elle part des éléments les plus simples, les besoins, la rareté et les choix des individus, pour expliquer des phénomènes complexes comme les prix, la monnaie ou les marchés. L’histoire et la statistique restent utiles, mais elles ne remplacent pas la théorie. Les institutions sociales, comme le droit, le langage ou les marchés, s’expliquent souvent comme le résultat non voulu d’actions individuelles. Cette démarche sera plus tard appelée l’individualisme méthodologique.</p>
<p><b>Un exemple.</b> Pour comprendre une hausse des prix, l’école historique rassemble des séries de prix et des récits d’époque. Menger demande d’abord pourquoi chaque acheteur et chaque vendeur agit comme il le fait, puis comment leurs actions se combinent. Les deux méthodes coexistent aujourd’hui dans toutes les universités.</p>
<p><a href="#c-encastrement">Pour aller plus loin, la notice « Encastrement », qui défend une tout autre vision de l’économie →</a></p>` },
      { id: "livres", titre: "Les livres et articles qui comptent", html: `
<p><b>Principes d’économie (1871).</b> Son grand livre, sur la valeur, les biens, l’échange, les prix et la monnaie.</p>
<p><b>Recherches sur la méthode des sciences sociales (1883).</b> La défense d’une théorie économique générale, qui déclenche la querelle des méthodes.</p>
<p><b>Les Erreurs de l’historisme dans l’économie allemande (1884).</b> Sa réponse cinglante à Gustav Schmoller.</p>
<p><b>« On the Origin of Money » (1892).</b> L’article où il explique la naissance spontanée de la monnaie, publié en anglais dans The Economic Journal.</p>` }
    ],
    cas: [
      { titre: "1871, une révolution à trois", html: `
<p>En 1871 paraissent à quelques mois d’écart la Théorie de l’économie politique de Jevons, à Londres, et les Principes de Menger, à Vienne. Walras publie ses Éléments d’économie politique pure à Lausanne en 1874. Les trois hommes, qui ne se connaissent pas, placent l’utilité de la dernière unité au cœur de la valeur. Les historiens parlent de « révolution marginaliste ». Menger se distingue pourtant des deux autres. Il refuse les mathématiques, qui décrivent selon lui des relations entre des grandeurs sans en saisir les causes. Et il s’intéresse aux processus, au temps et à l’incertitude plus qu’à l’équilibre (<a href="#eco-walras">voir le portrait de Walras</a>).</p>` },
      { titre: "La querelle des méthodes", html: `
<p>En 1883, Menger publie ses Recherches sur la méthode, où il reproche à l’école historique allemande de confondre l’histoire économique avec la théorie. Gustav Schmoller, la figure dominante des universités allemandes, en fait une critique sévère dans sa revue. Menger réplique l’année suivante par un pamphlet, Les Erreurs de l’historisme. Selon un épisode souvent rapporté, Schmoller annonce alors dans sa revue qu’il lui a renvoyé l’ouvrage sans le lire. La querelle durera des années. Elle ferme longtemps les universités allemandes aux disciples de Menger. Leurs adversaires les désignent, sans bienveillance, comme l’« école autrichienne ». Le nom leur restera.</p>` },
      { titre: "Le précepteur du prince héritier", html: `
<p>De 1876 à 1878, Menger enseigne l’économie au prince héritier Rodolphe, fils de l’empereur François-Joseph. Il l’accompagne dans ses voyages en Europe et lui fait rédiger des exercices où l’on reconnaît les idées libérales d’Adam Smith, notamment sur les limites de l’action de l’État. Rodolphe, qui passait pour libéral, meurt en 1889 dans le drame de Mayerling. Les notes de ces leçons, retrouvées et publiées bien plus tard, montrent comment Menger présentait l’économie à un futur souverain.</p>` }
    ],
    objections: `
<h4>1. Une théorie sans mathématiques</h4>
<p>Pour <a href="#eco-walras">Walras</a> et pour beaucoup d’économistes néoclassiques, refuser les mathématiques condamne la théorie à l’imprécision. Sans équations, impossible de montrer qu’un équilibre existe ni de calculer ce que devient un prix quand une donnée change. L’économie dominante a suivi la voie de Walras plutôt que celle de Menger.</p>
<h4>2. Les coûts comptent aussi</h4>
<p>Alfred <a href="#eco-marshall">Marshall</a> juge en 1890 qu’il est vain de se demander si c’est l’utilité ou le coût de production qui fixe le prix. C’est comme demander laquelle des deux lames d’une paire de ciseaux coupe le papier. La demande, qui dépend de l’utilité, et l’offre, qui dépend des coûts, décident ensemble.</p>
<h4>3. L’économie du rentier</h4>
<p>Les marxistes reprochent à la valeur subjective de faire disparaître les rapports de production, c’est-à-dire les relations entre ceux qui possèdent les moyens de produire et ceux qui travaillent. Le bolchevik Nikolaï Boukharine, dans un livre rédigé en 1914 et dirigé surtout contre Böhm-Bawerk, y voit l’économie d’une classe de rentiers. Ces rentiers consomment sans produire et ne voient l’économie qu’à travers leurs choix d’achat. Pour Karl <a href="#eco-marx">Marx</a> et ses héritiers, la question de qui produit la richesse et de qui se l’approprie passe ainsi au second plan.</p>
<h4>4. Un homme sans histoire ni société</h4>
<p>L’école historique, puis les institutionnalistes comme Thorstein <a href="#eco-veblen">Veblen</a>, jugent irréaliste un individu qui calcule seul ses besoins. Les préférences, disent-ils, sont façonnées par les habitudes, la classe sociale et les institutions. Karl <a href="#eco-polanyi">Polanyi</a> ajoutera que, dans la plupart des sociétés, l’économie est encastrée dans des liens sociaux qui ne relèvent pas du marché.</p>`,
    ecoles: `
<p><b>Eugen von Böhm-Bawerk</b>, son disciple, développe la théorie du capital et de l’intérêt et attaque la théorie de la valeur de Marx.</p>
<p><b>Friedrich von Wieser</b>, l’autre grand disciple, forge l’expression « utilité marginale » et l’idée de coût d’opportunité.</p>
<p><b>Ludwig von <a href="#eco-mises">Mises</a></b> fait de la valeur subjective le fondement d’une théorie de la monnaie et de la critique du socialisme.</p>
<p><b>Friedrich <a href="#eco-hayek">Hayek</a></b> prolonge ses idées sur les institutions spontanées et publie en 1934 une édition de ses œuvres.</p>
<p><b>Joseph <a href="#eco-schumpeter">Schumpeter</a></b>, élève de Böhm-Bawerk et de Wieser, est formé dans son école avant de suivre sa propre voie.</p>
<p><b>Gustav Schmoller</b> et l’école historique allemande restent ses grands adversaires.</p>`,
    source: {
      titre: "Carl Menger, Principes d’économie, 1871, chapitre 3",
      texte: "La valeur n’est donc pas inhérente aux biens, elle n’en est pas une propriété.",
      notes: `
<p><b>Une rupture.</b> Pour les classiques, la valeur d’un bien se trouve d’une certaine façon en lui, sous la forme du travail qu’il a coûté. Menger la déplace dans le jugement des personnes.</p>
<p><b>Ce qu’il en tire.</b> La même chose peut avoir une grande valeur pour l’un et aucune pour l’autre, ou changer de valeur sans changer elle-même. Les prix ne font que traduire ces jugements quand les gens échangent.</p>
<p><b>Ce qu’on lui répond.</b> Les marxistes y voient une manière d’ignorer le travail et les rapports sociaux. Marshall rappelle que les coûts de production pèsent aussi sur les prix.</p>`
    },
    quiz: [
      { q: "Selon Menger, d’où vient la valeur d’un bien ?",
        o: ["Du travail qu’il a fallu dépenser pour le produire", "De l’importance accordée aux besoins qu’il satisfait", "Du prix fixé par les autorités du marché", "De la quantité de métal précieux qu’il contient"], c: 1,
        e: "La valeur n’est pas dans les choses, elle est dans le jugement des personnes." },
      { q: "Comment Menger explique-t-il que l’eau vaille moins que le diamant ?",
        o: ["L’eau demande moins de travail pour être produite", "La dernière unité d’eau ne sert qu’à des usages secondaires", "L’État fixe le prix de l’eau à un niveau très bas", "La valeur du diamant vient de ce qu’il ne s’use pas"], c: 1,
        e: "C’est l’idée qu’on appellera l’utilité marginale." },
      { q: "D’où les « biens d’ordre supérieur » tirent-ils leur valeur, selon Menger ?",
        o: ["Du coût des matières premières utilisées", "Des biens de consommation qu’ils permettent de produire", "Du nombre d’heures de travail qu’ils contiennent", "De la décision des producteurs qui les fabriquent"], c: 1,
        e: "Le blé vaut parce que le pain est apprécié, et non l’inverse." },
      { q: "Selon Menger, comment la monnaie est-elle née ?",
        o: ["D’une loi imposée par les premiers États de l’Antiquité", "Des biens les plus faciles à revendre, adoptés peu à peu", "D’un accord passé entre les grands marchands d’une ville", "De l’invention des premières banques au Moyen Âge"], c: 1,
        e: "C’est une institution née des échanges, sans plan d’ensemble." }
    ],
    ouverte: {
      q: "Un billet pour un concert très attendu, vendu 80 euros, se revend 400 euros sur un site d’échange la veille du spectacle. Comment Menger expliquerait-il ce prix, et que pourrait lui objecter un économiste classique ou un défenseur de la régulation des prix ?",
      r: "Pour Menger, le prix de 400 euros ne dit rien du coût du concert. Il traduit l’importance que certains fans accordent à cette soirée, au moment où les billets sont devenus très rares. Le vendeur, qui préfère l’argent, et l’acheteur, qui préfère le concert, sortent tous les deux gagnants de l’échange. Le prix se fixe entre ce que l’acheteur est prêt à payer au plus et ce que le vendeur accepte au moins. Un économiste classique rappellerait qu’à long terme, les prix tendent vers les coûts de production, et que ce prix exceptionnel tient à une offre fixe, qui ne peut pas augmenter. Un défenseur de la régulation ajouterait que la revente favorise les plus riches et les revendeurs professionnels, et qu’un concert est aussi une affaire de culture et d’équité, pas seulement d’échange. Plusieurs pays encadrent d’ailleurs la revente des billets. Le débat oppose l’efficacité de l’échange libre à d’autres valeurs, comme l’égalité d’accès."
    },
    lectures: [
      ["Accessible", "Carl Menger, Principles of Economics, traduction anglaise de 1950, chapitre 3, sur la valeur, en ligne sur le site du Mises Institute."],
      ["Intermédiaire", "Gilles Campagnolo, Carl Menger, entre Aristote et Hayek, 2008."],
      ["Intermédiaire", "Friedrich Hayek, introduction aux œuvres de Carl Menger, 1934."],
      ["Recherche", "Carl Menger, « On the Origin of Money », The Economic Journal, 1892."]
    ],
    decouvrir: {
      questions: [
        { q: "Pour Menger, pourquoi un objet qui a coûté beaucoup de travail peut-il ne rien valoir ?",
          o: ["Parce que personne n’en a besoin, et la valeur dépend des besoins", "Parce que l’État n’a pas fixé son prix à un niveau suffisant", "Parce que le travail n’est payé qu’une fois que l’objet est vendu", "Parce que les marchands refusent de vendre les objets anciens"], c: 0,
          e: "La valeur vient du jugement des personnes, pas du travail passé." },
        { q: "Quelle école Menger a-t-il fondée ?",
          o: ["L’école de Lausanne", "L’école historique allemande", "L’école de Chicago", "L’école autrichienne"], c: 3,
          e: "Le nom lui a été donné par ses adversaires allemands." }
      ],
      duree: 5,
      html: `
<h3>Un journaliste devenu professeur</h3>
<p>Carl Menger, né en 1840 dans l’empire d’Autriche, commence comme journaliste économique. En 1871, il publie un livre, Principes d’économie, qui lui ouvre l’université de Vienne et fonde ce qu’on appellera l’école autrichienne.</p>
${vieMenger}
<h3>La valeur dépend de nos besoins</h3>
<p>Pour Menger, un bien n’a pas de valeur par lui-même. Il en a parce qu’il satisfait un besoin et qu’il est rare. C’est ce qui explique que l’eau, abondante, vaille moins que le diamant, rare, même si elle est bien plus utile.</p>
<h3>La monnaie, née des échanges</h3>
<p>Menger explique aussi que la monnaie n’a pas été inventée par un roi. Les marchands ont pris l’habitude d’accepter les biens les plus faciles à revendre, jusqu’à ce que l’un d’eux, souvent un métal précieux, devienne la monnaie.</p>
<h3>À retenir</h3>
<p>Avec Jevons et Walras, Menger a changé la manière de penser la valeur. Le portrait complet présente ses idées, sa querelle avec l’école historique et les critiques qui lui ont été adressées.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      vie: "De la Galicie aux comptes rendus de marché, puis à l’université de Vienne.",
      epoque: "Les classiques, l’école historique et l’énigme de l’eau et du diamant.",
      pensee: "Six étapes, de la valeur subjective à la querelle des méthodes.",
      livres: "Des Principes de 1871 à l’article sur l’origine de la monnaie.",
      cas: "La révolution de 1871, la querelle des méthodes, le prince Rodolphe.",
      objections: "Les mathématiques, les coûts, l’économie du rentier, l’individu isolé.",
      ecoles: "Böhm-Bawerk, Wieser, Mises, Hayek, Schumpeter, Schmoller.",
      source: "La valeur n’est pas inhérente aux biens.",
      quiz: "Quatre questions corrigées et une question sur la revente d’un billet de concert.",
      lectures: "Quatre lectures classées par niveau."
    }
  };

  /* =====================================================================
     IRVING FISHER
     ===================================================================== */
  const vieFisher = lifeline(1867, 1947, [
    [1867, "naissance", true], [1891, "thèse à Yale", false], [1898, "tuberculose", true], [1907, "Le Taux d’intérêt", false],
    [1911, "Le Pouvoir d’achat de la monnaie", true], [1929, "krach et ruine", false], [1933, "déflation par la dette", true], [1947, "mort à New York", false]
  ], "Irving Fisher, 1867-1947", "Professeur à Yale toute sa vie, inventeur et militant, Fisher a fait fortune puis tout perdu dans le krach de 1929.");

  const spirale = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>La déflation par la dette</text>`;
    s += node(230, 44, 180, 58, "Dettes trop lourdes", "on vend pour rembourser", "var(--serial)");
    s += node(450, 140, 170, 58, "Ventes forcées", "les prix baissent", "var(--gold)");
    s += node(230, 232, 180, 58, "Valeur réelle des dettes", "elle augmente", "var(--serial)");
    s += node(20, 140, 170, 58, "Faillites", "chômage, méfiance", "var(--note)");
    s += arrow(410, 84, 500, 136) + arrow(500, 202, 410, 248) + arrow(230, 258, 160, 202) + arrow(140, 136, 230, 84);
    s += `<text x="320" y="176" text-anchor="middle" ${S}>plus on rembourse, plus on doit</text>`;
    return s;
  })(), "D’après « The Debt-Deflation Theory of Great Depressions » (1933), schéma. Quand des emprunteurs trop endettés vendent en même temps pour rembourser, les prix baissent. Chaque dollar de dette pèse alors plus lourd, ce qui pousse à vendre encore.", "Schéma de la spirale de la déflation par la dette");

  OEC.portraits["fisher"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Irving Fisher (1867-1947), économiste américain de l’université Yale, a donné sa forme moderne à la théorie quantitative de la monnaie et a distingué clairement le taux d’intérêt nominal du taux d’intérêt réel, corrigé de l’inflation.",
      "Ruiné par le krach de 1929, qu’il n’avait pas vu venir, il en tire en 1933 la théorie de la déflation par la dette. Quand les prix baissent, le poids réel des dettes augmente, et la crise s’aggrave d’elle-même.",
      "Longtemps moqué pour ses prévisions de 1929, il est aujourd’hui tenu pour l’un des plus grands économistes américains, et ses idées ont inspiré aussi bien Milton Friedman que Hyman Minsky ou Ben Bernanke."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Irving Fisher naît le 27 février 1867 à Saugerties, dans l’État de New York, fils d’un pasteur. Brillant en mathématiques, il étudie à l’université Yale. Il y soutient en 1891 une thèse qui applique les mathématiques à la théorie de la valeur et des prix, sous la direction du physicien Josiah Willard Gibbs et du sociologue William Graham Sumner. C’est l’un des premiers doctorats en économie de Yale, où il fera toute sa carrière.</p>
<p>En 1898, il contracte la tuberculose et doit se reposer plusieurs années. L’épreuve fait de lui un militant de l’hygiène, de la diététique et de la santé publique. Inventif, il dépose plusieurs brevets, dont un classeur où les fiches se chevauchent et restent lisibles d’un coup d’œil, ancêtre des fichiers de bureau. L’entreprise qui l’exploite fusionne au milieu des années 1920 avec un concurrent, et Fisher devient millionnaire.</p>
${vieFisher}
<p>Il place sa fortune en bourse, en grande partie à crédit. Le krach de 1929 le ruine. Il doit vendre sa maison à l’université Yale, qui la lui loue pour qu’il puisse continuer à y vivre. Ruiné, il ne renonce pas pour autant. En 1930, il participe à la fondation de la Société d’économétrie, dont il devient le premier président, et il ne cesse de publier jusqu’à sa mort, à New York, le 29 avril 1947.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>À la fin du XIXe siècle, les États-Unis vivent une longue baisse des prix. Les agriculteurs endettés en souffrent, puisque leurs récoltes rapportent de moins en moins alors que leurs dettes restent les mêmes. La monnaie devient une question politique brûlante. Faut-il garder l’or comme seul étalon, ou frapper aussi des pièces dans un second métal, l’argent, pour augmenter la quantité de monnaie ? L’élection présidentielle de 1896 se joue en partie sur cette question (<a href="#t-etalon-or">voir le grand tournant de l’étalon-or</a>).</p>
<p>Les États-Unis n’ont pas encore de banque centrale, puisque la Réserve fédérale ne naît qu’en 1913, et les crises bancaires se succèdent. Les indices de prix sont rares et peu fiables. Fisher veut comprendre ce qui fait varier le pouvoir d’achat de la monnaie, le mesurer, et le rendre stable.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. L’équation des échanges</h4>
<p><b>La question.</b> Pourquoi le niveau général des prix monte-t-il ou baisse-t-il ?</p>
<p><b>Son raisonnement.</b> Fisher part d’une égalité simple, MV = PT. La quantité de monnaie M, multipliée par sa vitesse de circulation V, est égale au niveau des prix P multiplié par le volume des transactions T. La vitesse indique combien de fois, en moyenne, un billet change de mains. Cette égalité est toujours vraie, puisqu’elle décrit la même dépense de deux manières. Elle devient une théorie quand on suppose que la vitesse dépend d’habitudes qui changent lentement, et que le volume des transactions dépend de la production. Les prix suivent alors la quantité de monnaie.</p>
<p><b>Un exemple.</b> Fisher explique ainsi la hausse des prix des années 1897 à 1910 par les découvertes d’or en Afrique du Sud et au Klondike, et par de nouveaux procédés d’extraction, qui ont fortement augmenté la quantité de métal monétaire en circulation.</p>
<p><a href="#c-theorie-quantitative">Pour aller plus loin, la notice « Théorie quantitative de la monnaie » →</a></p>
<h4>2. Taux nominal et taux réel</h4>
<p><b>La question.</b> Un prêt à 5 % rapporte-t-il vraiment 5 % ?</p>
<p><b>Son raisonnement.</b> Si les prix montent de 3 % pendant l’année, l’argent remboursé achète moins qu’au départ. Le prêteur ne gagne réellement qu’environ 2 %. Fisher distingue donc le taux d’intérêt nominal, celui du contrat, et le taux d’intérêt réel, qui est à peu près égal au taux nominal moins l’inflation attendue. Il en tire une prévision, appelée depuis l’effet Fisher. Quand l’inflation attendue augmente, les prêteurs exigent des taux nominaux plus élevés.</p>
<p><b>Un exemple.</b> En octobre 2022, l’inflation dépasse 10 % dans la zone euro, alors que de nombreux comptes d’épargne rapportent moins de 1 %. Le taux réel de ces placements est fortement négatif, et l’épargne perd une partie de son pouvoir d’achat.</p>
<p><a href="#methode-reel">Pour aller plus loin, la fiche de méthode sur les valeurs nominales et réelles →</a></p>
<h4>3. L’intérêt, prix de l’impatience</h4>
<p><b>La question.</b> Pourquoi faut-il payer pour emprunter ?</p>
<p><b>Son raisonnement.</b> Dans sa Théorie de l’intérêt de 1930, Fisher explique le taux d’intérêt par deux forces. D’un côté, l’impatience, c’est-à-dire la préférence pour un plaisir aujourd’hui plutôt que demain. De l’autre, les occasions d’investir, qui permettent de transformer un sacrifice présent en un revenu futur plus élevé. Le taux d’intérêt est le prix qui équilibre ces deux forces, entre ceux qui veulent consommer tout de suite et ceux qui veulent placer leur argent.</p>
<p><b>Un exemple.</b> Une jeune étudiante qui emprunte pour financer ses études avance dans le temps un revenu qu’elle gagnera plus tard. Un couple qui prépare sa retraite fait l’inverse. Le taux d’intérêt rémunère la patience du couple, qui permet à l’étudiante d’avancer son revenu.</p>
<p><a href="#c-preference-liquidite">Pour aller plus loin, la notice « Préférence pour la liquidité », où Keynes propose une autre explication de l’intérêt →</a></p>
<h4>4. L’illusion monétaire</h4>
<p><b>La question.</b> Les gens voient-ils l’inflation ?</p>
<p><b>Son raisonnement.</b> Dans un livre de 1928, L’Illusion monétaire, Fisher montre que la plupart des gens tiennent la valeur de leur monnaie pour fixe. Ils voient les prix des choses monter ou baisser, mais pas la valeur de la monnaie elle-même changer. Ils jugent alors leurs revenus, leurs dettes et leurs placements en chiffres nominaux, et se trompent sur leur situation réelle.</p>
<p><b>Un exemple.</b> Un salarié dont le salaire augmente de 2 % se sent souvent mieux payé, même si les prix ont augmenté de 4 % et que son pouvoir d’achat a baissé. Fisher raconte qu’en 1922, à Berlin, une commerçante lui a vendu une chemise en croyant faire un bénéfice. Or, pour remplacer cette chemise dans son stock, elle devrait payer davantage que le prix qu’elle en recevait (<a href="#t-hyperinflation-1923">voir le grand tournant de l’hyperinflation allemande</a>).</p>
<p><a href="#vq-mon-inflation">Pour aller plus loin, la situation « Mon inflation à moi » →</a></p>
<h4>5. Un dollar stable</h4>
<p><b>La question.</b> Peut-on rendre stable le pouvoir d’achat de la monnaie ?</p>
<p><b>Son raisonnement.</b> Pour Fisher, une monnaie dont la valeur varie est une injustice, puisqu’elle enrichit les débiteurs quand les prix montent et les créanciers quand ils baissent. Encore faut-il mesurer correctement les prix. Il consacre en 1922 un livre entier à la construction des indices. Il propose ensuite un « dollar compensé », dont la quantité d’or serait ajustée selon l’indice des prix, pour stabiliser le pouvoir d’achat.</p>
<p><b>Un exemple.</b> Son dollar compensé n’a jamais été adopté. Mais l’idée de viser la stabilité des prix plutôt qu’un poids d’or est devenue la règle. La plupart des grandes banques centrales visent aujourd’hui une inflation proche de 2 % par an.</p>
<p><a href="#methode-indices">Pour aller plus loin, la fiche de méthode sur les indices →</a></p>
<h4>6. La déflation par la dette</h4>
<p><b>La question.</b> Pourquoi la crise de 1929 a-t-elle été si profonde et si longue ?</p>
<p><b>Son raisonnement.</b> En 1933, Fisher explique les grandes dépressions par la combinaison de deux maux, le surendettement et la baisse des prix. Quand des emprunteurs trop endettés vendent tous en même temps pour rembourser, les prix chutent. Chaque dollar de dette représente alors plus de biens et plus de travail. Les dettes s’alourdissent au moment même où l’on s’efforce de les réduire, et les faillites se multiplient. Le remède, selon lui, est de faire remonter les prix par la politique monétaire.</p>
<p><b>Un exemple.</b> Aux États-Unis, les prix à la consommation baissent d’environ un quart entre 1929 et 1933, alors que les dettes, elles, restent fixées en dollars. Agriculteurs et entreprises ne peuvent plus rembourser, et les banques qui leur ont prêté font faillite à leur tour (<a href="#dc-krach-1929">voir le dossier du krach de 1929</a>).</p>
${spirale}
<p><a href="#c-instabilite-financiere">Pour aller plus loin, la notice « Instabilité financière », où Minsky prolonge cette idée →</a></p>` },
      { id: "livres", titre: "Les livres et articles qui comptent", html: `
<p><b>Le Taux d’intérêt (1907), repris et développé dans La Théorie de l’intérêt (1930).</b> L’intérêt expliqué par l’impatience et les occasions d’investir.</p>
<p><b>Le Pouvoir d’achat de la monnaie (1911).</b> L’équation des échanges et la théorie quantitative de la monnaie.</p>
<p><b>L’Illusion monétaire (1928).</b> Un petit livre grand public sur notre aveuglement face à l’inflation.</p>
<p><b>« The Debt-Deflation Theory of Great Depressions » (1933).</b> L’article publié dans la revue Econometrica, qui tire les leçons de la crise.</p>
<p><b>100% Money (1935).</b> Son plan pour obliger les banques à garder en réserve la totalité des dépôts.</p>` }
    ],
    cas: [
      { titre: "« Un plateau durablement élevé »", html: `
<p>À la mi-octobre 1929, Fisher déclare devant un public d’acheteurs professionnels à New York que les cours de la bourse ont atteint « ce qui ressemble à un plateau durablement élevé ». Quelques jours plus tard, le 24 et le 29 octobre, Wall Street s’effondre. Fisher continue d’annoncer une reprise prochaine pendant des mois. La phrase le poursuivra toute sa vie et pèsera longtemps sur sa réputation, au point de faire oublier une partie de son œuvre (<a href="#crise-krach29">voir la fiche du krach de 1929</a>).</p>` },
      { titre: "La monnaie à 100 %", html: `
<p>Après la crise, Fisher s’allie à des économistes de Chicago pour défendre un plan radical. Les banques devraient garder en réserve la totalité des dépôts de leurs clients, et ne prêter que l’argent de leurs propres fonds ou celui confié pour une durée fixée. Il n’y aurait plus de faillites bancaires en chaîne, et la création de monnaie reviendrait à l’État. Le plan n’est pas retenu dans les années 1930. Il revient dans le débat après la crise de 2008, notamment dans un document de travail du FMI de 2012. En Suisse, une initiative populaire inspirée de cette idée, l’initiative « Monnaie pleine », est rejetée en 2018 par environ trois quarts des votants.</p>` },
      { titre: "Un militant aux combats contrastés", html: `
<p>Fisher n’est pas seulement un savant. Il milite pour la santé publique et défend la prohibition de l’alcool. En 1915, il publie avec le médecin Eugene Lyman Fisk un guide d’hygiène, How to Live, qui devient un succès de librairie. Il s’engage aussi pour l’eugénisme, un mouvement qui prétendait améliorer l’espèce humaine en décourageant certaines naissances, et figure parmi les fondateurs de la Société américaine d’eugénisme. Cet engagement, partagé alors par une partie des élites, est aujourd’hui condamné et pèse sur sa mémoire.</p>` }
    ],
    objections: `
<h4>1. Une vitesse qui n’est pas stable</h4>
<p>John Maynard <a href="#eco-keynes">Keynes</a> objecte que la vitesse de circulation de la monnaie n’a rien de stable. En période de crise, ménages et entreprises gardent leur argent au lieu de le dépenser. Augmenter la quantité de monnaie peut alors rester sans effet sur les prix comme sur la production (<a href="#c-trappe-liquidite">voir trappe à liquidité</a>).</p>
<h4>2. La causalité à l’envers</h4>
<p>Pour les post-keynésiens, comme Joan <a href="#eco-robinson">Robinson</a> ou Nicholas Kaldor, ce n’est pas la monnaie qui fait monter les prix, mais l’activité et les prix qui font augmenter la quantité de monnaie, à travers la demande de crédit. La quantité de monnaie suit l’économie plus qu’elle ne la mène (<a href="#c-monnaie-endogene">voir monnaie endogène</a>).</p>
<h4>3. Stabiliser les prix peut cacher des déséquilibres</h4>
<p>Friedrich <a href="#eco-hayek">Hayek</a> et l’école autrichienne reprochent à la stabilisation des prix de masquer les excès du crédit. Dans les années 1920, disent-ils, la productivité progressait vite, et des prix stables signifiaient déjà un crédit trop abondant, qui a nourri la spéculation et préparé la crise.</p>
<h4>4. Une redistribution sans effet d’ensemble</h4>
<p>Pendant des décennies, la plupart des économistes ont jugé la déflation par la dette secondaire. Ce que les débiteurs perdent, disaient-ils, les créanciers le gagnent, et l’effet d’ensemble devrait être faible. Il a fallu Hyman <a href="#eco-minsky">Minsky</a>, puis Ben Bernanke dans les années 1980, pour montrer le contraire. L’appauvrissement des emprunteurs et les faillites bancaires rendent le crédit plus cher et plus rare, ce qui pèse sur l’activité bien plus que les gains des créanciers ne la soutiennent.</p>`,
    ecoles: `
<p><b>Josiah Willard Gibbs</b>, physicien, lui apprend à penser par les mathématiques et par l’équilibre.</p>
<p><b>William Stanley Jevons</b>, le seul économiste mathématicien qu’il a lu en commençant sa thèse, lui fournit son point de départ. Il ne découvre <b>Léon <a href="#eco-walras">Walras</a></b> qu’en l’achevant, et reconnaît alors l’antériorité de ses équations.</p>
<p><b>Milton <a href="#eco-friedman">Friedman</a></b> reprend la théorie quantitative et le rôle central de la monnaie, et tient Fisher en très haute estime.</p>
<p><b>Hyman <a href="#eco-minsky">Minsky</a></b> fait de la déflation par la dette une pièce de son hypothèse d’instabilité financière.</p>
<p><b>Ben Bernanke</b>, futur président de la Réserve fédérale et prix Nobel 2022, montre le rôle des faillites bancaires et du crédit dans la crise de 1929.</p>
<p><b>John Maynard <a href="#eco-keynes">Keynes</a></b>, qui partage son souci de stabiliser les prix, conteste sa théorie de la monnaie.</p>`,
    source: {
      titre: "Irving Fisher, « The Debt-Deflation Theory of Great Depressions », Econometrica, 1933",
      texte: "Plus les débiteurs remboursent, plus ils doivent.",
      notes: `
<p><b>Un paradoxe.</b> Fisher y voit le grand secret de la plupart des dépressions. Chacun, en remboursant ses dettes, fait baisser les prix pour tous, et alourdit donc les dettes de tous.</p>
<p><b>Ce qu’il en tire.</b> Il ne faut pas attendre que l’économie se purge d’elle-même. La politique monétaire doit faire remonter les prix pour arrêter la spirale.</p>
<p><b>Ce qu’on lui répond.</b> Les critiques de l’époque jugeaient que les pertes des débiteurs étaient compensées par les gains des créanciers. L’expérience des grandes crises, de 1929 au Japon des années 1990, a plutôt donné raison à Fisher.</p>`
    },
    quiz: [
      { q: "Dans l’équation des échanges MV = PT, que représente V ?",
        o: ["La valeur totale des biens produits", "La vitesse de circulation de la monnaie", "Le volume des crédits bancaires", "La variation annuelle des prix"], c: 1,
        e: "C’est le nombre de fois qu’une unité de monnaie sert dans l’année." },
      { q: "Un prêt rapporte 5 % et les prix montent de 3 %. Quel est à peu près le taux réel ?",
        o: ["8 %", "2 %", "5 %", "15 %"], c: 1,
        e: "Le taux réel est à peu près le taux nominal moins l’inflation." },
      { q: "Selon la théorie de la déflation par la dette, que se passe-t-il quand les prix baissent ?",
        o: ["Les dettes s’allègent et l’économie repart aussitôt", "Le poids réel des dettes augmente et la crise s’aggrave", "Les banques prêtent davantage et les taux remontent", "Les salaires montent et la consommation reprend vite"], c: 1,
        e: "Chaque dollar de dette représente plus de biens et de travail." },
      { q: "Un salaire augmente de 2 % et les prix de 4 %. Que montre Fisher avec l’illusion monétaire ?",
        o: ["Le salarié gagne 2 % de pouvoir d’achat en plus", "Le salarié se croit mieux payé, mais son pouvoir d’achat baisse", "Le salarié perd 6 % de son pouvoir d’achat en un an", "Le salarié ne remarque même pas la hausse de son salaire"], c: 1,
        e: "On juge son revenu en chiffres nominaux, sans voir la baisse de la valeur de la monnaie." }
    ],
    ouverte: {
      q: "La plupart des banques centrales visent une inflation d’environ 2 % par an, et non une inflation nulle. En vous appuyant sur les idées de Fisher, expliquez pourquoi une légère inflation peut être préférée à des prix parfaitement stables, puis présentez les objections possibles.",
      r: "La théorie de la déflation par la dette montre qu’une baisse des prix est dangereuse pour une économie endettée. Elle alourdit le poids réel des dettes et peut déclencher une spirale de ventes forcées et de faillites. Viser une inflation légèrement positive donne une marge de sécurité contre ce risque. L’illusion monétaire joue aussi un rôle. Les salariés acceptent plus facilement une hausse de salaire inférieure à l’inflation qu’une baisse de leur salaire nominal, ce qui facilite les ajustements. Enfin, la distinction entre taux nominal et taux réel rappelle qu’avec une inflation de 2 %, la banque centrale peut rendre le taux réel négatif en cas de crise, même si les taux nominaux ne peuvent guère descendre sous zéro. Les objections sont de plusieurs ordres. Fisher lui-même défendait un pouvoir d’achat stable, au nom de la justice entre créanciers et débiteurs, et une inflation régulière érode l’épargne des plus modestes. L’école autrichienne ajoute que viser un chiffre d’inflation peut masquer des excès de crédit. Le choix de 2 % repose enfin sur des habitudes plus que sur une démonstration, et certains économistes proposent une cible plus élevée, d’autres une cible plus basse."
    },
    lectures: [
      ["Accessible", "Irving Fisher, L’Illusion monétaire, 1928."],
      ["Intermédiaire", "Irving Fisher, « The Debt-Deflation Theory of Great Depressions », Econometrica, 1933."],
      ["Intermédiaire", "Robert Loring Allen, Irving Fisher, A Biography, 1993."],
      ["Recherche", "Ben Bernanke, « Nonmonetary Effects of the Financial Crisis in the Propagation of the Great Depression », American Economic Review, 1983."]
    ],
    decouvrir: {
      questions: [
        { q: "Selon Fisher, que mesure le taux d’intérêt réel ?",
          o: ["Ce que rapporte vraiment un prêt, une fois l’inflation retirée", "Le taux fixé chaque année par la banque centrale du pays", "Le taux inscrit dans le contrat, sans aucune correction", "Le taux moyen pratiqué par l’ensemble des banques du pays"], c: 0,
          e: "Le taux réel est à peu près le taux nominal moins l’inflation." },
        { q: "Quelle théorie Fisher propose-t-il après le krach de 1929 ?",
          o: ["La destruction créatrice", "La déflation par la dette", "La trappe à liquidité", "L’équilibre général"], c: 1,
          e: "Quand les prix baissent, les dettes pèsent plus lourd." }
      ],
      duree: 5,
      html: `
<h3>Un professeur millionnaire, puis ruiné</h3>
<p>Irving Fisher, né en 1867, enseigne l’économie à l’université Yale toute sa vie. Inventeur, il fait fortune, puis perd tout dans le krach de 1929, qu’il n’avait pas vu venir.</p>
${vieFisher}
<h3>Monnaie, prix et taux réel</h3>
<p>Fisher relie la quantité de monnaie au niveau des prix. Si la monnaie en circulation augmente plus vite que la production, les prix montent. Il montre aussi qu’un prêt à 5 % ne rapporte vraiment que 2 % si les prix montent de 3 %. C’est la différence entre taux nominal et taux réel.</p>
<h3>Plus on rembourse, plus on doit</h3>
<p>Après le krach, il explique pourquoi la crise s’aggrave. Les emprunteurs vendent pour rembourser, les prix baissent, et chaque dollar de dette pèse plus lourd.</p>
${spirale}
<h3>À retenir</h3>
<p>Fisher a laissé des outils qu’utilisent encore les banques centrales. Le portrait complet présente sa pensée, ses erreurs et ses combats.</p>`,
      quiz: [1, 2]
    },
    resumes: {
      vie: "De Saugerties à Yale, de la fortune à la ruine de 1929.",
      epoque: "Baisse des prix, bataille de l’or et absence de banque centrale.",
      pensee: "Six étapes, de l’équation des échanges à la déflation par la dette.",
      livres: "Du Taux d’intérêt de 1907 à la monnaie à 100 %.",
      cas: "Le plateau de 1929, la monnaie à 100 %, des combats contrastés.",
      objections: "La vitesse instable, la causalité inversée, les déséquilibres cachés, la redistribution.",
      ecoles: "Gibbs, Walras et Jevons, Friedman, Minsky, Bernanke, Keynes.",
      source: "Plus les débiteurs remboursent, plus ils doivent.",
      quiz: "Quatre questions corrigées et une question sur la cible d’inflation de 2 %.",
      lectures: "Quatre lectures classées par niveau."
    }
  };

  /* =====================================================================
     RONALD COASE
     ===================================================================== */
  const vieCoase = lifeline(1910, 2013, [
    [1910, "naissance à Londres", true], [1931, "voyage aux États-Unis", false], [1937, "La Nature de l’entreprise", true], [1951, "départ pour les États-Unis", false],
    [1960, "Le Problème du coût social", true], [1964, "Chicago", false], [1991, "prix Nobel", true], [2013, "mort à 102 ans", false]
  ], "Ronald Coase, 1910-2013", "De la banlieue de Londres à l’université de Chicago, Coase a écrit peu d’articles, mais deux d’entre eux ont changé l’économie.");

  const frontiere = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>Faire soi-même ou acheter ?</text>`;
    s += node(30, 50, 270, 70, "Acheter sur le marché", "chercher, négocier, contrôler", "var(--gold)");
    s += node(340, 50, 270, 70, "Faire dans l’entreprise", "diriger, coordonner, surveiller", "var(--note)");
    s += `<text x="165" y="146" text-anchor="middle" ${S}>coûts de transaction</text>`;
    s += `<text x="475" y="146" text-anchor="middle" ${S}>coûts d’organisation</text>`;
    s += node(170, 180, 300, 58, "L’entreprise grandit", "tant que diriger coûte moins qu’acheter", "var(--serial)");
    s += arrow(165, 152, 250, 180) + arrow(475, 152, 390, 180);
    s += `<text x="320" y="270" text-anchor="middle" style="fill:var(--ink); font:700 13px Geist, sans-serif">La frontière de l’entreprise est là où les deux coûts s’égalisent.</text>`;
    return s;
  })(), "D’après « The Nature of the Firm » (1937), schéma. Utiliser le marché a un coût. Quand il revient moins cher de coordonner une activité par l’autorité d’un chef que par des contrats successifs, l’entreprise la prend en charge.", "Schéma du choix entre marché et entreprise");

  OEC.portraits["coase"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Ronald Coase (1910-2013), économiste britannique installé aux États-Unis, prix Nobel en 1991, a posé une question simple. Si le marché coordonne si bien l’économie, pourquoi existe-t-il des entreprises, où un chef donne des ordres au lieu de laisser faire les prix ?",
      "Sa réponse tient en deux mots, les coûts de transaction. Utiliser le marché coûte du temps et de l’argent, pour chercher, négocier et faire respecter les contrats. L’entreprise apparaît quand il revient moins cher d’organiser une activité en interne.",
      "En 1960, il montre que si négocier ne coûtait rien, les personnes concernées régleraient elles-mêmes les problèmes de pollution, quel que soit le partage des droits au départ. C’est le « théorème de Coase ». Comme négocier coûte, il en conclut que le droit et les institutions comptent."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Ronald Coase naît le 29 décembre 1910 à Willesden, dans la banlieue de Londres. Ses parents sont employés des postes. Une faiblesse des jambes le conduit d’abord dans une école spécialisée, puis il étudie le commerce à la London School of Economics. Dans le séminaire du professeur Arnold Plant, il découvre l’idée que le système des prix coordonne l’économie sans plan d’ensemble.</p>
<p>Une bourse lui permet de passer l’année 1931-1932 aux États-Unis. Il visite des usines et des entreprises, et pose partout la même question. Pourquoi certaines entreprises fabriquent-elles elles-mêmes leurs pièces, alors que d’autres les achètent ? Ses réponses nourrissent une conférence donnée à Dundee en 1932, à vingt et un ans. Elle deviendra en 1937 son article « The Nature of the Firm ».</p>
${vieCoase}
<p>Après avoir enseigné à la London School of Economics, il émigre en 1951 aux États-Unis. Il passe par Buffalo, puis par l’université de Virginie, avant de rejoindre en 1964 l’université de Chicago, où il dirige jusqu’en 1982 la revue Journal of Law and Economics. Il reçoit le prix Nobel en 1991. Curieux jusqu’au bout, il publie à 101 ans un livre sur la transformation économique de la Chine. Il meurt à Chicago le 2 septembre 2013, à 102 ans.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Dans les années 1930, l’Union soviétique planifie toute son économie, et des économistes se demandent si une telle planification peut fonctionner (<a href="#t-fin-communisme">voir le grand tournant de la fin du communisme</a> et la <a href="#controverse-lange-hayek" data-debat="lange-hayek">controverse entre Lange et Hayek</a>). Lénine avait rêvé d’une société qui fonctionnerait comme un seul grand bureau et une seule grande usine. Coase retourne la question. À l’intérieur même des économies de marché, les grandes entreprises sont de petites économies planifiées. Pourquoi ne pas tout planifier, ou pourquoi ne pas tout laisser au marché ?</p>
<p>Les manuels de l’époque décrivent le marché comme si les échanges ne coûtaient rien. Pour régler les nuisances, comme la fumée d’une usine, ils suivent l’économiste anglais Arthur Cecil Pigou, qui proposait en 1920 de taxer celui qui cause le dommage. Coase va contester ces deux évidences.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. Pourquoi des entreprises ?</h4>
<p><b>La question.</b> Si le marché coordonne si bien l’économie, pourquoi tant d’activités se font-elles sous l’autorité d’un chef ?</p>
<p><b>Son raisonnement.</b> Sur le marché, ce sont les prix qui décident qui produit quoi. Dans une entreprise, un salarié qui passe d’un service à l’autre ne le fait pas parce que les prix ont changé, mais parce qu’on le lui a demandé. Pour Coase, ce qui caractérise l’entreprise, c’est justement qu’elle remplace le mécanisme des prix par une autorité. Encore faut-il expliquer pourquoi ce remplacement est avantageux.</p>
<p><b>Un exemple.</b> Un constructeur automobile peut acheter ses sièges à un fournisseur ou les fabriquer lui-même. Un siège standard s’achète facilement. Un siège conçu pour un seul modèle exige de longs contrats, difficiles à faire respecter, et le constructeur préfère souvent le fabriquer lui-même.</p>
<p><a href="#c-division-travail">Pour aller plus loin, la notice « Division du travail » →</a></p>
<h4>2. Les coûts de transaction</h4>
<p><b>La question.</b> Qu’est-ce qui rend le marché coûteux ?</p>
<p><b>Son raisonnement.</b> Utiliser le marché demande de trouver un partenaire, de connaître les prix, de négocier, de rédiger un contrat, puis de vérifier qu’il est respecté. Ces coûts, qu’on appellera plus tard coûts de transaction, peuvent être élevés, surtout pour des activités répétées ou difficiles à décrire à l’avance. L’entreprise les évite en remplaçant une série de contrats par un seul contrat de travail, dans lequel le salarié accepte de suivre des instructions.</p>
<p><b>Un exemple.</b> Les plateformes numériques réduisent fortement certains coûts de transaction, comme trouver un chauffeur ou un logement. Une partie du travail sort alors des entreprises pour passer par le marché, ce qui pose de nouvelles questions sur le statut des travailleurs.</p>
<p><a href="#c-asymetrie-information">Pour aller plus loin, la notice « Asymétrie d’information » →</a></p>
${frontiere}
<h4>3. Jusqu’où l’entreprise grandit</h4>
<p><b>La question.</b> Pourquoi l’économie ne devient-elle pas une seule entreprise géante ?</p>
<p><b>Son raisonnement.</b> Diriger a aussi un coût. Plus une entreprise grandit, plus il est difficile pour ses dirigeants de tout savoir et de bien affecter les ressources. Les erreurs se multiplient. L’entreprise s’étend donc jusqu’au point où organiser une activité de plus en interne coûte autant que de l’acheter sur le marché. Au-delà, mieux vaut acheter.</p>
<p><b>Un exemple.</b> Le conglomérat américain General Electric, qui réunissait des activités aussi diverses que les moteurs d’avion, l’imagerie médicale et l’énergie, s’est séparé en trois entreprises entre 2023 et 2024. Ses dirigeants jugeaient chaque métier mieux géré seul.</p>
<p><a href="#c-concurrence-imparfaite">Pour aller plus loin, la notice « Concurrence imparfaite » →</a></p>
<h4>4. Une nuisance a deux côtés</h4>
<p><b>La question.</b> Quand une activité gêne les voisins, faut-il simplement l’interdire ou la taxer ?</p>
<p><b>Son raisonnement.</b> Dans « The Problem of Social Cost », en 1960, Coase observe que la nuisance a un caractère réciproque. Empêcher A de nuire à B, c’est aussi nuire à A. La vraie question est donc de savoir quel dommage éviter, celui que subit B ou celui que subirait A. Il prend l’exemple d’une affaire jugée à Londres en 1879. Un médecin avait installé son cabinet de consultation contre l’atelier d’un confiseur. Les machines du confiseur faisaient du bruit depuis des années, et elles gênaient le médecin. Le tribunal donne raison au médecin, mais le confiseur aurait aussi pu soutenir que c’est le médecin qui était venu à lui.</p>
<p><b>Un exemple.</b> Les riverains d’un aéroport se plaignent du bruit des avions. Mais limiter les vols a un coût pour les voyageurs et pour les emplois de la région. Et certains riverains se sont installés après l’aéroport, en payant leur logement moins cher à cause du bruit.</p>
<p><a href="#c-externalite">Pour aller plus loin, la notice « Externalité » →</a></p>
<h4>5. Le théorème de Coase</h4>
<p><b>La question.</b> Les intéressés peuvent-ils régler la nuisance entre eux ?</p>
<p><b>Son raisonnement.</b> Supposons que négocier ne coûte rien et que les droits de chacun soient clairement définis. Alors, quel que soit celui à qui la loi donne raison au départ, les parties négocieront jusqu’à la solution la plus avantageuse pour l’ensemble. Si le droit appartient au voisin, le pollueur le paiera pour pouvoir continuer, si cela en vaut la peine. Si le droit appartient au pollueur, le voisin le paiera pour qu’il réduise sa pollution. Le résultat est le même, seule change la répartition des gains. L’économiste George Stigler baptisera ce résultat « théorème de Coase » en 1966.</p>
<p><b>Un exemple.</b> Coase prend celui d’un éleveur dont le bétail abîme les cultures d’un agriculteur voisin. Avec des droits clairs, ils peuvent s’entendre sur une clôture ou sur une compensation. Les marchés de droits d’émission de CO2, comme celui de l’Union européenne depuis 2005, s’inspirent en partie de cette logique, en créant des droits à polluer que l’on peut échanger.</p>
<p><a href="#c-biens-communs">Pour aller plus loin, la notice « Biens communs » →</a></p>
<h4>6. Le monde réel, celui où négocier coûte</h4>
<p><b>La question.</b> Que faut-il retenir du théorème ?</p>
<p><b>Son raisonnement.</b> Coase répète que le monde sans coûts de transaction n’est qu’une expérience de pensée. Dans la réalité, négocier coûte, surtout quand les victimes sont nombreuses. La manière dont le droit répartit les responsabilités change alors vraiment le résultat. Il faut donc comparer, cas par cas, les coûts des différentes solutions, qu’il s’agisse du marché, de l’entreprise, de la réglementation ou du tribunal. Raisonner sur un monde idéal revient à faire ce que Coase appelait l’économie du tableau noir.</p>
<p><b>Un exemple.</b> Les dizaines de milliers de riverains d’une autoroute ne peuvent pas négocier un par un avec les automobilistes. Le résultat dépend alors des règles fixées par la loi, comme des murs antibruit ou des limites de vitesse.</p>
<p><a href="#c-bien-public">Pour aller plus loin, la notice « Bien public », et l’exemple des phares que Coase a rendu célèbre →</a></p>` },
      { id: "livres", titre: "Les livres et articles qui comptent", html: `
<p><b>« The Nature of the Firm » (1937).</b> L’article sur la raison d’être des entreprises, écrit à partir de son voyage américain.</p>
<p><b>« The Federal Communications Commission » (1959).</b> Une étude sur l’attribution des fréquences radio, qui contient déjà l’idée du théorème.</p>
<p><b>« The Problem of Social Cost » (1960).</b> L’article sur les nuisances, l’un des plus cités de toute l’économie.</p>
<p><b>« The Lighthouse in Economics » (1974).</b> L’histoire des phares britanniques, contre un exemple de manuel.</p>
<p><b>How China Became Capitalist (2012, avec Ning Wang).</b> Son dernier livre, sur les réformes chinoises.</p>` }
    ],
    cas: [
      { titre: "La soirée chez Aaron Director", html: `
<p>En 1960, Coase est invité à Chicago chez l’économiste Aaron Director. Une vingtaine d’économistes de l’université, dont Milton <a href="#eco-friedman">Friedman</a> et George Stigler, l’y attendent. Tous jugent fausse une idée de son article de 1959. Selon Coase, quand négocier ne coûte rien, l’attribution des droits ne change pas l’usage final des ressources. Selon le récit de Stigler, la soirée commence par un vote de vingt contre un. À la fin de la discussion, tous se sont rangés à l’avis de Coase. Stigler y verra l’une des soirées intellectuelles les plus marquantes de sa vie.</p>` },
      { titre: "Les phares britanniques", html: `
<p>En 1974, Coase s’attaque à un exemple vénérable. Depuis John Stuart <a href="#eco-mill">Mill</a>, les économistes citent le phare comme le cas type d’un service que le marché ne peut pas fournir. Coase plonge dans les archives. Il montre qu’en Angleterre, de nombreux phares ont été construits par des particuliers, avec l’autorisation de la Couronne, et financés par des droits que les navires payaient dans les ports. Des historiens ont ensuite nuancé son récit, en soulignant le rôle de l’État dans la perception de ces droits. Mais l’article a appris aux économistes à vérifier leurs exemples.</p>` },
      { titre: "Un centenaire curieux de la Chine", html: `
<p>Passé 90 ans, Coase se passionne pour la transformation de l’économie chinoise. Il finance et organise en 2008 à Chicago une conférence sur les trente ans des réformes chinoises, puis publie en 2012, avec Ning Wang, How China Became Capitalist. Le livre soutient que les réformes décisives sont venues surtout d’initiatives locales et marginales, que les dirigeants ont ensuite tolérées puis reprises (<a href="#t-chine">voir le grand tournant de la Chine</a>).</p>` }
    ],
    objections: `
<h4>1. Une explication qui explique tout</h4>
<p>Pour certains critiques, les coûts de transaction sont si difficiles à mesurer qu’ils peuvent justifier après coup n’importe quelle organisation. Armen Alchian et Harold Demsetz contestent en 1972 l’idée même d’autorité. Pour eux, un employeur n’a pas plus de pouvoir sur son salarié qu’un client sur son épicier, puisque chacun peut mettre fin à la relation.</p>
<h4>2. Le partage des droits n’est pas neutre</h4>
<p>Même dans un monde sans coûts de transaction, le partage initial des droits décide de qui paie et de qui reçoit. Les expériences de Daniel <a href="#eco-kahneman">Kahneman</a>, Jack Knetsch et Richard Thaler, en 1990, montrent aussi que les gens demandent plus pour céder un bien qu’ils ne paieraient pour l’acquérir. Le résultat final peut alors dépendre du point de départ, contrairement au théorème.</p>
<h4>3. Les victimes trop nombreuses</h4>
<p>Les défenseurs de l’approche de Pigou rappellent que la négociation est impossible quand les victimes se comptent par millions, comme pour la pollution de l’air ou le réchauffement climatique. Une taxe ou une réglementation reste alors la seule solution réaliste (<a href="#q-climat">voir le dossier sur le climat</a>).</p>
<h4>4. Un usage idéologique</h4>
<p>Le théorème a souvent servi à plaider contre toute réglementation, alors que Coase insistait sur le monde réel, où négocier coûte. Elinor <a href="#eco-ostrom">Ostrom</a> montre que des communautés gèrent leurs ressources par des règles collectives, ni marché ni État. Daron <a href="#eco-acemoglu">Acemoglu</a> explique, dans un article de 2003, pourquoi il n’existe pas de « théorème de Coase politique ». Ceux qui détiennent le pouvoir ne peuvent pas s’engager de façon crédible à ne pas en abuser.</p>`,
    ecoles: `
<p><b>Arnold Plant</b>, son professeur à Londres, lui apprend à voir dans les prix un mécanisme de coordination.</p>
<p><b>Arthur Cecil Pigou</b> et sa taxe sur les nuisances sont la cible principale de son article de 1960.</p>
<p><b>George Stigler</b> donne son nom au théorème et le diffuse dans les manuels.</p>
<p><b>Oliver Williamson</b>, prix Nobel 2009, et <b>Douglass North</b>, prix Nobel 1993, bâtissent la nouvelle économie institutionnelle à partir de ses idées.</p>
<p><b>Richard Posner</b> et l’analyse économique du droit lui doivent leur point de départ.</p>
<p><b>Elinor <a href="#eco-ostrom">Ostrom</a></b>, prix Nobel 2009 avec Williamson, explore d’autres manières de gérer les ressources partagées.</p>`,
    source: {
      titre: "Ronald Coase, « The Nature of the Firm », Economica, 1937",
      texte: "Le signe distinctif de l’entreprise est le remplacement du mécanisme des prix.",
      notes: `
<p><b>Une question négligée.</b> Les économistes étudiaient les prix et les marchés, mais traitaient l’entreprise comme une boîte noire qui transforme des ressources en produits.</p>
<p><b>Ce qu’il en tire.</b> Le marché et l’entreprise sont deux manières de coordonner l’activité, chacune avec ses coûts. Leur frontière n’est pas fixée une fois pour toutes, elle se déplace avec les techniques et les institutions.</p>
<p><b>Ce qu’on lui répond.</b> Alchian et Demsetz doutent que l’entreprise repose vraiment sur l’autorité. D’autres jugent les coûts de transaction trop difficiles à mesurer pour être testés.</p>`
    },
    quiz: [
      { q: "Selon Coase, pourquoi les entreprises existent-elles ?",
        o: ["Parce que l’État leur confie des missions publiques", "Parce qu’utiliser le marché a des coûts qu’elles évitent", "Parce que les salariés refusent de travailler seuls", "Parce que les prix du marché sont toujours trop élevés"], c: 1,
        e: "Chercher, négocier et contrôler des contrats coûte du temps et de l’argent." },
      { q: "Que dit le théorème de Coase, quand négocier ne coûte rien ?",
        o: ["L’État doit taxer celui qui pollue, au nom de l’intérêt général", "On aboutit au meilleur résultat, quel que soit le partage des droits", "La victime obtient réparation seulement si la loi lui donne raison", "Le pollueur doit cesser son activité dès qu’un voisin se plaint"], c: 1,
        e: "Seule change la répartition des gains entre les parties." },
      { q: "Qu’entend Coase par le caractère réciproque des nuisances ?",
        o: ["Les deux voisins polluent autant l’un que l’autre", "Empêcher A de nuire à B revient aussi à nuire à A", "La victime cause autant de dommage que le pollueur", "Le pollueur et la victime doivent payer la même taxe"], c: 1,
        e: "Il faut choisir quel dommage éviter." },
      { q: "Que montre l’article de Coase sur les phares britanniques ?",
        o: ["Que seul l’État pouvait les financer", "Que des particuliers en ont construit et exploité", "Qu’ils étaient tous gratuits pour les navires", "Qu’ils ont été abandonnés au XIXe siècle"], c: 1,
        e: "Ils étaient financés par des droits perçus dans les ports." }
    ],
    ouverte: {
      q: "Un bar ouvre au rez-de-chaussée d’un immeuble et sa musique empêche les habitants de dormir. Comment Coase analyserait-il ce conflit, et que lui objecterait un défenseur de la réglementation ?",
      r: "Coase commencerait par rappeler que la nuisance a deux côtés. Fermer le bar ou l’obliger à baisser le son protège les habitants, mais nuit au patron, à ses employés et à ses clients. La question est de savoir quel dommage éviter. Si négocier ne coûtait rien et que les droits étaient clairs, les parties pourraient s’entendre. Si le bruit est interdit, le patron pourrait payer l’insonorisation des appartements ou dédommager les voisins, si son activité le justifie. S’il est autorisé, les habitants pourraient payer pour qu’il ferme plus tôt. Dans les deux cas, on aboutirait à la solution la moins coûteuse pour tous, seule la répartition des coûts changerait. Mais réunir tous les habitants, s’accorder sur un montant et vérifier le respect de l’accord coûte cher, d’autant que certains voisins compteront sur les autres pour payer. C’est pourquoi le droit et les règles communales comptent. Un défenseur de la réglementation ajouterait que le sommeil est une question de santé, que les habitants n’ont pas tous les moyens de payer, et que des règles simples, comme des horaires d’ouverture, évitent des négociations interminables. Il rappellerait aussi que le partage des droits n’est pas neutre, puisqu’il décide de qui paie."
    },
    lectures: [
      ["Accessible", "Ronald Coase, discours de réception du prix Nobel, « The Institutional Structure of Production », 1991."],
      ["Intermédiaire", "Ronald Coase, « The Nature of the Firm », Economica, 1937."],
      ["Intermédiaire", "Ronald Coase, « The Problem of Social Cost », Journal of Law and Economics, 1960."],
      ["Recherche", "Oliver Williamson, The Economic Institutions of Capitalism, 1985."]
    ],
    decouvrir: {
      questions: [
        { q: "Quelle question Coase pose-t-il en 1937 ?",
          o: ["Pourquoi certains pays commercent-ils davantage que d’autres ?", "Pourquoi les prix montent-ils plus vite que les salaires en période d’inflation ?", "Comment l’État doit-il fixer les prix des biens les plus nécessaires ?", "Si le marché coordonne si bien, pourquoi existe-t-il des entreprises ?"], c: 3,
          e: "Sa réponse, ce sont les coûts de transaction." },
        { q: "Selon le théorème de Coase, que faudrait-il pour que voisins et pollueur s’entendent seuls ?",
          o: ["Une interdiction pure et simple de polluer", "Une taxe fixée par l’État sur la pollution", "Des droits clairs et une négociation sans coût", "Un tribunal qui décide toujours pour la victime"], c: 2,
          e: "Dans la réalité, négocier coûte, et le droit compte." }
      ],
      duree: 5,
      html: `
<h3>Un économiste qui posait des questions simples</h3>
<p>Ronald Coase, né à Londres en 1910, émigre aux États-Unis et enseigne à Chicago. Il reçoit le prix Nobel en 1991 et meurt en 2013, à 102 ans.</p>
${vieCoase}
<h3>Pourquoi des entreprises ?</h3>
<p>Sur un marché, les prix décident qui produit quoi. Dans une entreprise, c’est un chef. Pour Coase, l’entreprise existe parce qu’utiliser le marché coûte cher. Il faut chercher, négocier, contrôler. Ce sont les coûts de transaction.</p>
${frontiere}
<h3>Les nuisances, une affaire de négociation</h3>
<p>Quand une activité gêne les voisins, Coase montre que, si négocier ne coûtait rien, les intéressés trouveraient seuls la meilleure solution. Mais négocier coûte, et c’est pourquoi le droit et les institutions comptent.</p>
<h3>À retenir</h3>
<p>Coase a fait entrer les coûts de transaction, le droit et les institutions dans l’analyse économique. Le portrait complet présente ses idées et les critiques qu’elles ont suscitées.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      vie: "De Willesden à Chicago, en passant par les usines américaines.",
      epoque: "La planification soviétique, les manuels et la taxe de Pigou.",
      pensee: "Six étapes, de la raison d’être des entreprises aux phares britanniques.",
      livres: "De La Nature de l’entreprise à son livre sur la Chine.",
      cas: "La soirée chez Director, les phares, la Chine.",
      objections: "Une explication trop large, des droits non neutres, des victimes nombreuses, un usage idéologique.",
      ecoles: "Plant, Pigou, Stigler, Williamson et North, Posner, Ostrom.",
      source: "Le signe distinctif de l’entreprise.",
      quiz: "Quatre questions corrigées et une question sur un bar bruyant.",
      lectures: "Quatre lectures classées par niveau."
    }
  };
})();
