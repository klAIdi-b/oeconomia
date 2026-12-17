/* Œconomia — portraits longs, lot 5 (b) : Joan Robinson, John Kenneth Galbraith */
(function () {
  const { T, S, M, fig, arrow, lifeline } = OEC.pfx;
  const LABELS = { cas: "Épisodes marquants", objections: "Critiques et adversaires", ecoles: "Héritiers et postérité" };
  const node = (x, y, w, h, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + h / 2 - 3}" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">${t}</text><text x="${x + w / 2}" y="${y + h / 2 + 15}" text-anchor="middle" ${S}>${sub}</text>`;

  /* =====================================================================
     JOAN ROBINSON
     ===================================================================== */
  const vieRobinson = lifeline(1903, 1983, [
    [1903, "naissance à Camberley", true], [1922, "étudiante à Girton", false], [1930, "le « cirque » de Cambridge", true], [1933, "Concurrence imparfaite", false],
    [1942, "Essai sur Marx", true], [1956, "L’Accumulation du capital", false], [1965, "enfin professeure", true], [1983, "mort à Cambridge", false]
  ], "Joan Robinson, 1903-1983", "Figure majeure de l’école de Cambridge pendant un demi-siècle, Joan Robinson n’obtient une chaire qu’en 1965, à plus de soixante ans. Polémiste redoutable, elle n’a jamais reçu le prix Nobel, que beaucoup lui prédisaient.");

  const monopsone = fig(320, (() => {
    const L = 90, R = 560, Top = 50, B = 260, X = (l) => L + l * (R - L) / 14, Y = (w) => B - w * 17;
    let s = `<text x="20" y="24" ${T}>Le monopsone : un seul employeur fixe des salaires plus bas (schéma chiffré)</text>`;
    s += `<line x1="${L}" y1="${Top}" x2="${L}" y2="${B}" style="stroke:var(--ink-soft)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" style="stroke:var(--ink-soft)"/>`;
    s += `<text x="${L - 8}" y="${Top + 4}" text-anchor="end" ${M}>salaire</text><text x="${R}" y="${B + 20}" text-anchor="end" ${M}>emploi</text>`;
    s += `<line x1="${X(0)}" y1="${Y(2)}" x2="${X(14)}" y2="${Y(9)}" style="stroke:var(--note); stroke-width:2.4"/>`;
    s += `<line x1="${X(0)}" y1="${Y(2)}" x2="${X(9.5)}" y2="${Y(11.5)}" style="stroke:var(--note); stroke-width:2; stroke-dasharray:6 4"/>`;
    s += `<line x1="${X(0)}" y1="${Y(12)}" x2="${X(14)}" y2="${Y(5)}" style="stroke:var(--serial); stroke-width:2.4"/>`;
    s += `<text x="${X(14)}" y="${Y(9) - 8}" text-anchor="end" style="fill:var(--note); font:700 11.5px Geist, sans-serif">offre de travail</text>`;
    s += `<text x="${X(9.7)}" y="${Y(11.5) + 4}" style="fill:var(--note); font:600 11px Geist, sans-serif">coût d’un salarié de plus</text>`;
    s += `<text x="${X(14)}" y="${Y(5) + 18}" text-anchor="end" style="fill:var(--serial); font:700 11.5px Geist, sans-serif">valeur produite</text>`;
    s += `<circle cx="${X(6.67)}" cy="${Y(5.33)}" r="5" style="fill:var(--gold)"/><line x1="${X(6.67)}" y1="${Y(8.67)}" x2="${X(6.67)}" y2="${B}" style="stroke:var(--gold); stroke-dasharray:3 3"/>`;
    s += `<line x1="${L}" y1="${Y(5.33)}" x2="${X(6.67)}" y2="${Y(5.33)}" style="stroke:var(--gold); stroke-dasharray:3 3"/>`;
    s += `<circle cx="${X(10)}" cy="${Y(7)}" r="5" style="fill:var(--plum)"/><line x1="${X(10)}" y1="${Y(7)}" x2="${X(10)}" y2="${B}" style="stroke:var(--plum); stroke-dasharray:3 3"/>`;
    s += `<text x="${L - 8}" y="${Y(5.33) + 4}" text-anchor="end" ${M}>5,3</text><text x="${L - 8}" y="${Y(7) + 4}" text-anchor="end" ${M}>7</text>`;
    s += `<text x="${X(6.67)}" y="${B + 16}" text-anchor="middle" ${M}>6,7</text><text x="${X(10)}" y="${B + 16}" text-anchor="middle" ${M}>10</text>`;
    s += `<text x="20" y="300" ${S}>Monopsone : 6,7 emplois payés 5,3. Concurrence, ou salaire minimum fixé à 7 : 10 emplois payés 7.</text>`;
    return s;
  })(), "Le cas étudié par Robinson en 1933. L’employeur unique sait que pour embaucher un salarié de plus, il doit augmenter le salaire de tous. Il embauche donc moins et paie moins qu’un marché concurrentiel. Un salaire minimum bien choisi peut alors augmenter à la fois les salaires et l’emploi. Chiffres illustratifs.", "Graphique du monopsone avec offre de travail et valeur produite");

  const cambridges = fig(260, (() => {
    let s = `<text x="20" y="24" ${T}>La controverse des deux Cambridge sur le capital (années 1950-1960)</text>`;
    s += `<rect x="20" y="46" width="290" height="160" rx="10" style="fill:var(--card); stroke:var(--plum); stroke-width:2"/><text x="165" y="72" text-anchor="middle" style="fill:var(--plum); font:700 13px Geist, sans-serif">Cambridge, Angleterre</text>`;
    ["Joan Robinson, Piero Sraffa, Kaldor", "le « capital » est un ensemble", "de machines hétérogènes : on ne peut", "le mesurer sans connaître le taux", "de profit, qu’il est censé expliquer"].forEach((t, i) => (s += `<text x="40" y="${98 + i * 20}" ${S}>${t}</text>`));
    s += `<rect x="330" y="46" width="290" height="160" rx="10" style="fill:var(--card); stroke:var(--note); stroke-width:2"/><text x="475" y="72" text-anchor="middle" style="fill:var(--note); font:700 13px Geist, sans-serif">Cambridge, Massachusetts</text>`;
    ["Paul Samuelson, Robert Solow (MIT)", "une fonction de production agrégée", "relie capital, travail et production ;", "le profit rémunère la productivité", "marginale du capital"].forEach((t, i) => (s += `<text x="350" y="${98 + i * 20}" ${S}>${t}</text>`));
    s += `<text x="20" y="232" ${S}>En 1966, Samuelson donne raison aux Anglais sur le plan logique ; les modèles restent utilisés.</text>`;
    return s;
  })(), "La controverse porte sur un point technique aux conséquences profondes : peut-on expliquer le profit par la productivité d’un « capital » mesuré en une seule quantité ? Le phénomène du « retour des techniques », démontré par Sraffa et ses élèves, montre que non dans le cas général.", "Deux colonnes opposant les deux Cambridge");

  OEC.portraits["robinson"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Joan Robinson (1903-1983), économiste britannique de Cambridge, est l’une des figures les plus originales et les plus combatives du XXe siècle. Elle a été l’une des fondatrices de la théorie de la concurrence imparfaite, a introduit le mot « monopsone » et participé à l’élaboration de la Théorie générale de Keynes.",
      "Elle a ensuite cherché à prolonger Keynes dans le long terme, en étudiant l’accumulation et la croissance, et à réconcilier Keynes et Marx. Elle a mené contre les économistes du MIT la « controverse des deux Cambridge » sur la mesure du capital.",
      "Figure de proue du post-keynésianisme, critique acerbe de l’économie dominante, elle reste aussi controversée pour son admiration de la Chine maoïste. Beaucoup jugent qu’elle aurait mérité le prix Nobel."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Joan Violet Maurice naît le 31 octobre 1903 à Camberley, dans le Surrey, dans une famille de la haute société britannique. Son père, le général Frederick Maurice, déclenche en 1918 une crise politique en accusant publiquement le Premier ministre Lloyd George d’avoir trompé le Parlement sur l’état des forces britanniques. L’affaire lui vaut une mise à la retraite d’office, et Ses biographes y voient souvent l’origine de son goût pour la vérité dite au pouvoir. Elle étudie l’économie au Girton College de Cambridge à partir de 1922, à une époque où les femmes ne reçoivent pas de diplôme complet.</p>
<p>En 1926, elle épouse l’économiste Austin Robinson, avec qui elle passe deux ans en Inde. De retour à Cambridge, elle rejoint le « cirque », un petit cercle de jeunes économistes où l’on trouve aussi Richard Kahn, Piero Sraffa, James Meade et Austin Robinson. En 1930-1931, ils passent au crible le Traité sur la monnaie de <a href="#eco-keynes">Keynes</a> et contribuent à l’élaboration de la Théorie générale.</p>
${vieRobinson}
<p>En 1933, L’Économie de la concurrence imparfaite la fait connaître. Elle publie ensuite un Essai sur l’économie marxiste (1942). Après la guerre, elle devient l’une des principales figures de Cambridge, publie L’Accumulation du capital (1956) et mène la controverse sur le capital contre Paul <a href="#eco-samuelson">Samuelson</a> et Robert Solow. Il lui faut pourtant attendre 1965 pour obtenir une chaire. Grande voyageuse, elle parcourt l’Inde, la Chine, la Corée du Nord et le Sri Lanka. Elle meurt à Cambridge le 5 août 1983.</p>` },
      { id: "epoque", titre: "Le monde qu’elle voulait comprendre", html: `
<p>Joan Robinson commence sa carrière dans les années 1930, pendant la Grande Dépression, quand l’économie de Cambridge est dominée par l’héritage de <a href="#eco-marshall">Marshall</a> et bouleversée par Keynes. Au même moment, le modèle de la concurrence parfaite semble de plus en plus loin d’une économie où règnent les grandes entreprises, les marques et les cartels.</p>
<p>Après la guerre, l’économie occidentale connaît une croissance rapide, et les économistes se mettent à bâtir des théories de la croissance. Aux États-Unis, une « synthèse néoclassique » combine Keynes à court terme et l’équilibre néoclassique à long terme. Robinson juge que cette synthèse trahit Keynes, en évacuant l’incertitude, le temps historique et les questions de répartition.</p>
<p>C’est aussi l’époque de la décolonisation et de la guerre froide. Robinson s’intéresse de près aux économies en développement et aux expériences socialistes, de l’Inde à Cuba en passant par la Chine, qu’elle regarde souvent avec une sympathie que l’histoire n’a pas confirmée.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. La concurrence imparfaite</h4>
<p><b>La question.</b> Que se passe-t-il quand une entreprise peut fixer son prix ?</p>
<p><b>Son raisonnement.</b> En 1933, la même année que l’Américain Edward Chamberlin et sa théorie de la concurrence monopolistique, Robinson rompt avec le modèle de la concurrence parfaite. Dans L’Économie de la concurrence imparfaite, elle étudie les entreprises qui ont un pouvoir sur leurs prix. Avec des outils comme la recette marginale, ce que rapporte une unité vendue en plus, elle montre qu’elles produisent moins et vendent plus cher qu’en concurrence.</p>
<p><b>Un exemple.</b> Prenons une marque connue. Elle n’a pas de concurrent exactement identique. Si elle augmente un peu son prix, elle perd quelques clients, pas tous. Elle a donc intérêt à vendre moins, mais plus cher, que sur un marché parfaitement concurrentiel.</p>
<p><a href="#c-concurrence-imparfaite">Pour aller plus loin, la notice « Monopole, oligopole et monopsone » →</a></p>
<h4>2. Le monopsone</h4>
<p><b>La question.</b> Que se passe-t-il quand il n’y a qu’un seul employeur ?</p>
<p><b>Son raisonnement.</b> Robinson étudie aussi le cas symétrique du monopole, celui d’un acheteur unique, comme le seul employeur d’une ville. Elle le nomme « monopsone », un mot que lui suggère un collègue helléniste, Bertrand Hallward. Cet employeur paie des salaires inférieurs à la valeur de ce que produisent les salariés, un écart que Robinson appelle « exploitation », au sens technique du mot.</p>
<p><b>Un exemple.</b> Longtemps jugée marginale, l’idée a pris une grande importance depuis les années 1990. En 1994, David Card et Alan Krueger montrent qu’une hausse du salaire minimum au New Jersey n’a pas réduit l’emploi dans la restauration rapide. Le monopsone peut expliquer ce résultat. Celui-ci reste toutefois discuté, d’autres études trouvant, avec d’autres données, un léger recul de l’emploi.</p>
${monopsone}
<h4>3. Avec Keynes</h4>
<p><b>La question.</b> Qu’est-ce que la synthèse a oublié de Keynes ?</p>
<p><b>Son raisonnement.</b> Membre du « cirque » de Cambridge, le petit groupe de jeunes économistes qui discute les idées de Keynes, Robinson participe à la critique et à la relecture des épreuves de la Théorie générale. Elle en devient ensuite l’une des grandes vulgarisatrices, avec son Introduction à la théorie de l’emploi (1937). Surtout, elle insiste sur ce que la synthèse oubliera, l’incertitude, les anticipations et l’irréversibilité du temps historique.</p>
<p><b>Un exemple.</b> Une entreprise qui hésite à construire une usine ne connaît pas ses ventes des dix prochaines années, et aucun calcul ne peut les lui donner. Sa décision repose donc sur la confiance du moment, et c’est pourquoi l’investissement peut s’effondrer d’un coup.</p>
<p><a href="#c-demande-effective">Pour aller plus loin, la notice « Demande effective » →</a></p>
<h4>4. Keynes et Marx</h4>
<p><b>La question.</b> Que peut retenir une keynésienne de Marx ?</p>
<p><b>Son raisonnement.</b> Dans son Essai sur l’économie marxiste (1942), Robinson lit Marx en économiste keynésienne. Elle rejette la théorie de la valeur-travail, qu’elle juge métaphysique, mais retient l’analyse de l’accumulation, de la répartition et des crises. À ses yeux, Marx et Keynes se posent au fond les mêmes questions sur la marche du capitalisme.</p>
<p><b>Un exemple.</b> Parmi les explications des crises que propose Marx, Robinson retient surtout celle d’une économie qui produit plus qu’elle ne vend. Les entreprises cessent alors d’investir et le chômage monte. Elle y voit une première version de l’insuffisance de la demande chez Keynes.</p>
<p><a href="#c-plus-value">Pour aller plus loin, la notice « Plus-value » →</a></p>
<h4>5. L’accumulation du capital</h4>
<p><b>La question.</b> De quoi dépendent les profits ?</p>
<p><b>Son raisonnement.</b> Dans L’Accumulation du capital (1956), elle cherche à étendre l’analyse de Keynes au long terme, en étudiant la croissance, l’investissement, la répartition entre salaires et profits et le progrès technique. Elle développe avec Nicholas Kaldor une théorie post-keynésienne de la répartition, où le taux de profit dépend du rythme d’accumulation.</p>
<p><b>Un exemple.</b> Une formule venue de Michał Kalecki résume l’esprit de cette école. Les travailleurs, qui n’épargnent pas, dépensent ce qu’ils gagnent, tandis que les capitalistes gagnent ce qu’ils dépensent. Le résultat a de quoi surprendre. Plus les entreprises investissent, plus les profits sont élevés, car ce qu’une entreprise dépense pour investir devient le chiffre d’affaires d’autres entreprises.</p>
<p><a href="#c-r-g">Pour aller plus loin, la notice « r > g », sur le partage entre capital et travail →</a></p>
<h4>6. La controverse sur le capital</h4>
<p><b>La question.</b> Qu’est-ce que « le capital », et comment le mesurer ?</p>
<p><b>Son raisonnement.</b> Robinson pose en 1953 une question simple en apparence. Les manuels décrivent la production avec une quantité de « capital ». Mais comment additionner des tracteurs, des ordinateurs et des usines ? Il faut passer par leurs prix. Or ces prix dépendent du taux de profit, que le capital est justement censé expliquer. On tourne en rond. Ce cercle ouvre la controverse des deux Cambridge, qui oppose celle d’Angleterre à celle du Massachusetts (<a href="#controverse-robinson-samuelson" data-debat="robinson-samuelson">voir la controverse</a>).</p>
<p><b>Un exemple.</b> En 1966, Paul Samuelson reconnaît dans un article que la critique est fondée sur un point technique. Une méthode de production abandonnée quand le taux de profit monte peut redevenir la plus rentable s’il monte encore, ce que les économistes appellent le « retour des techniques ». Les modèles de croissance n’en continuent pas moins de traiter le capital comme une seule grandeur.</p>
<p><a href="#c-modele-solow">Pour aller plus loin, la notice « Croissance et modèle de Solow » →</a></p>
${cambridges}
<h4>7. Le temps historique</h4>
<p><b>La question.</b> Peut-on revenir en arrière en économie ?</p>
<p><b>Son raisonnement.</b> Robinson reproche à l’économie dominante de raisonner en « temps logique », en comparant des équilibres comme si l’on pouvait revenir en arrière. Or dans le temps historique, celui où vivent les entreprises et les ménages, les décisions sont irréversibles et prises dans l’incertitude. L’équilibre devient alors, selon elle, une fiction dangereuse. Cette critique est au cœur du post-keynésianisme.</p>
<p><b>Un exemple.</b> Une usine fermée pendant une crise ne rouvre pas simplement parce que la demande revient. Les ouvriers sont partis, les machines ont été vendues, les clients ont trouvé d’autres fournisseurs. L’économie ne retrouve pas son point de départ.</p>
<p><a href="#c-hysterese">Pour aller plus loin, la notice « Hystérèse du chômage » →</a></p>` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>L’Économie de la concurrence imparfaite (1933).</b> Le livre qui la rend célèbre, consacré au monopole, à la discrimination par les prix et au monopsone.</p>
<p><b>Essai sur l’économie marxiste (1942).</b> Une lecture de Marx par une économiste keynésienne, qui fait scandale à Cambridge.</p>
<p><b>L’Accumulation du capital (1956).</b> Sa grande tentative de théorie de la croissance post-keynésienne.</p>
<p><b>Hérésies économiques (1971).</b> Un recueil d’essais critiques sur l’économie dominante, accessible et polémique.</p>
<p><b>Introduction à l’économie moderne (1973), avec John Eatwell.</b> Un manuel conçu comme une alternative aux manuels néoclassiques, sans le succès espéré.</p>` }
    ],
    cas: [
      { titre: "Le « cirque » de Cambridge", html: `
<p>En 1930-1931, cinq jeunes économistes de Cambridge, Richard Kahn, Joan et Austin Robinson, Piero Sraffa et James Meade, se réunissent pour discuter le Traité sur la monnaie de Keynes. Kahn sert de messager et transmet leurs objections à Keynes. Ces discussions contribuent à le convaincre de chercher une théorie du niveau de la production et de l’emploi. Joan Robinson relit ensuite les épreuves de la Théorie générale. Elle racontera plus tard avoir eu du mal à faire comprendre à Keynes certaines implications de la théorie dont il était l’auteur.</p>` },
      { titre: "Samuelson reconnaît une faille", html: `
<p>En 1966, dans un article du Quarterly Journal of Economics intitulé « Un résumé », Paul Samuelson reconnaît que les critiques de Cambridge en Angleterre ont raison sur le plan logique. Le « retour des techniques » est possible, et il n’existe pas en général de relation simple entre l’abondance du capital et le taux de profit. C’est l’un des rares aveux publics de ce genre dans l’histoire de l’économie. Pour autant, les économistes continuent d’utiliser des fonctions de production agrégées, jugées commodes à l’usage.</p>` },
      { titre: "La Chine et la Corée du Nord", html: `
<p>Robinson se rend plusieurs fois en Chine populaire et publie en 1969 un livre favorable à la Révolution culturelle, dont elle ignore ou minimise les violences. En 1965, elle publie un article sur le « miracle coréen » à propos de la Corée du Nord, qu’elle juge plus dynamique que le Sud. L’histoire a cruellement démenti ces jugements. Ces engagements, souvent rappelés par ses critiques, sont fréquemment avancés pour expliquer qu’elle n’ait jamais reçu le prix Nobel.</p>` },
      { titre: "Le Nobel manqué", html: `
<p>En 1975, l’année internationale de la femme, la presse spécule sur l’attribution du prix Nobel d’économie à Joan Robinson. Le prix va finalement au Soviétique Leonid Kantorovitch et à l’Américain Tjalling Koopmans. Robinson ne le recevra jamais, et il faudra attendre 2009 pour qu’une femme, Elinor <a href="#eco-ostrom">Ostrom</a>, l’obtienne.</p>` }
    ],
    objections: `
<h4>1. Une critique sans alternative</h4>
<p>Ses adversaires reconnaissent la force de ses critiques, mais lui reprochent de ne pas avoir proposé de théorie alternative complète et utilisable. Le post-keynésianisme est resté une école minoritaire.</p>
<h4>2. Le monopsone, cas rare ?</h4>
<p>Pendant longtemps, les économistes ont jugé le monopsone marginal, limité aux villes mono-industrielles. Les travaux d’Alan Manning et de Card et Krueger suggèrent au contraire que le pouvoir des employeurs sur les salaires est répandu, ce qui, pour beaucoup d’économistes du travail, donne raison à Robinson.</p>
<h4>3. Les jugements politiques</h4>
<p>Son admiration pour la Chine maoïste et la Corée du Nord est un point noir de sa réputation. Ses critiques y voient la preuve que son anticapitalisme l’aveuglait. Ses défenseurs rappellent que de nombreux intellectuels de son époque ont commis des erreurs semblables.</p>
<h4>4. La controverse oubliée</h4>
<p>Malgré la victoire logique des Anglais dans la controverse sur le capital, l’économie dominante a continué comme si de rien n’était. Les héritiers de Robinson y voient un aveuglement de la discipline, les autres la preuve que les modèles simplifiés restent utiles malgré leurs limites théoriques.</p>`,
    ecoles: `
<p><b><a href="#eco-marshall">Marshall</a></b> et <b>Pigou</b> forment l’héritage qu’elle conteste ; <b><a href="#eco-keynes">Keynes</a></b> est son grand maître.</p>
<p><b>Richard Kahn</b>, <b>Nicholas Kaldor</b>, <b>Piero Sraffa</b> et <b>Michał Kalecki</b> forment avec elle le cœur du post-keynésianisme.</p>
<p><b>Les post-keynésiens</b>, comme Paul Davidson ou Marc Lavoie, prolongent son œuvre.</p>
<p><b><a href="#eco-minsky">Hyman Minsky</a></b> partage son insistance sur l’incertitude et l’instabilité.</p>
<p><b>Alan Manning</b> et l’économie du travail moderne redécouvrent le monopsone.</p>
<p><b>Amartya <a href="#eco-sen">Sen</a></b>, son ancien étudiant, garde sa critique de l’économie étroite.</p>`,
    source: {
      titre: "Joan Robinson, Marx, Marshall and Keynes, 1955",
      texte: "Le but de l’étude de l’économie n’est pas d’acquérir un ensemble de réponses toutes faites aux questions économiques, mais d’apprendre à ne pas se laisser tromper par les économistes.",
      notes: `
<p><b>Une conférence à Delhi.</b> Robinson prononce cette phrase lors d’une conférence à la Delhi School of Economics. Elle invite les étudiants indiens à ne pas importer sans esprit critique les théories occidentales.</p>
<p><b>Une économie critique.</b> La phrase résume sa conception du métier. L’économie est un champ de controverses, où les théories servent aussi des intérêts et des idéologies, et l’économiste doit savoir les démonter.</p>
<p><b>Une devise populaire.</b> La formule est devenue l’une des citations les plus reprises par les étudiants et les enseignants qui défendent le pluralisme en économie.</p>`
    },
    quiz: [
      { q: "Quel mot Joan Robinson a-t-elle introduit en économie ?",
        o: ["Oligopole", "Monopsone", "Stagflation", "Multiplicateur"], c: 1,
        e: "Pour désigner un marché avec un seul acheteur, comme un employeur unique. Le mot lui a été suggéré par l’helléniste Bertrand Hallward." },
      { q: "Dans le schéma chiffré, quel est l’effet d’un salaire minimum fixé à 7 face à un monopsone ?",
        o: ["L’emploi baisse, car chaque salarié coûte plus cher", "Le salaire et l’emploi augmentent en même temps", "Rien ne change, car le patron fixe le salaire à son gré", "L’entreprise ferme, car elle ne peut plus couvrir ses coûts"], c: 1,
        e: "L’emploi passe de 6,7 à 10, le salaire de 5,3 à 7." },
      { q: "Quel groupe a contribué à l’élaboration de la Théorie générale de Keynes ?",
        o: ["La Société du Mont-Pèlerin, fondée autour de Hayek", "Le « cirque » de Cambridge, un cercle de jeunes économistes", "L’école de Chicago, réunie autour de Frank Knight", "Le Club de Rome, réuni autour de rapports sur la croissance et les ressources"], c: 1,
        e: "Kahn, les Robinson, Sraffa et Meade, en 1930-1931." },
      { q: "Sur quoi porte la controverse des deux Cambridge ?",
        o: ["Sur la monnaie et le rôle de la banque centrale", "Sur la mesure du capital et l’explication du profit", "Sur le commerce international et les droits de douane", "Sur la population et les ressources de la planète"], c: 1,
        e: "Samuelson reconnaît en 1966 que les critiques ont raison sur le plan logique." },
      { q: "Quelle femme a reçu la première le prix Nobel d’économie, en 2009 ?",
        o: ["Joan Robinson", "Elinor Ostrom", "Esther Duflo", "Claudia Goldin"], c: 1,
        e: "Robinson ne l’a jamais reçu." }
    ],
    ouverte: {
      q: "Plusieurs cantons suisses, comme Neuchâtel, Genève ou le Jura, ont introduit un salaire minimum, alors que les Suisses ont refusé un salaire minimum national en 2014. L’analyse du monopsone de Joan Robinson plaide-t-elle pour ces salaires minimum ?",
      r: "En partie. Si les employeurs disposent d’un pouvoir sur les salaires, parce que les travailleurs ont peu d’alternatives, changent difficilement d’emploi ou de région, un salaire minimum modéré peut augmenter les salaires sans réduire l’emploi, voire en l’augmentant, comme le montre le schéma de Robinson. À Neuchâtel, une étude de l’Université de Neuchâtel sur les restaurants (Berger et Lanz, 2020) n’a pas trouvé de baisse de l’emploi après l’entrée en vigueur du salaire minimum. Mais l’argument dépend du niveau. Un salaire minimum trop élevé, au-dessus de la valeur produite par les travailleurs les moins qualifiés, peut réduire l’emploi. Les opposants soulignent aussi que le marché du travail suisse est en général dynamique, que les conventions collectives fixent déjà des minimums dans de nombreuses branches, et qu’un salaire minimum unique ne tient pas compte des différences régionales de coût de la vie. Les salaires minimum cantonaux, adaptés aux réalités locales, peuvent être vus comme un compromis."
    },
    lectures: [
      ["Accessible", "Joan Robinson, Hérésies économiques, 1971."],
      ["Accessible", "Robert Heilbroner, Les Grands Économistes, édition récente, passages sur Cambridge."],
      ["Intermédiaire", "Joan Robinson, L’Économie de la concurrence imparfaite (1933), chapitres sur le monopsone."],
      ["Intermédiaire", "Geoffrey Harcourt et Prue Kerr, Joan Robinson, 2009."],
      ["Recherche", "Joan Robinson, « The Production Function and the Theory of Capital », Review of Economic Studies, 1953 ; Avi Cohen et Geoffrey Harcourt, « Whatever Happened to the Cambridge Capital Theory Controversies? », Journal of Economic Perspectives, 2003."]
    ],
    decouvrir: {
      questions: [
        { q: "Selon Joan Robinson, que peut faire un employeur qui domine seul le marché du travail d’une ville ?",
          o: ["Payer ses salariés moins que ce que leur travail rapporte", "Payer plus que ses concurrents pour attirer les meilleurs", "Embaucher tous les chômeurs de la ville à un salaire fixe et garanti", "Fixer les prix de tous les biens vendus dans la ville"], c: 0,
          e: "C’est le monopsone. Un salaire minimum bien choisi peut alors augmenter salaires et emploi." },
        { q: "Sur quoi porte la longue bataille de Joan Robinson contre les économistes du MIT ?",
          o: ["Sur la mesure du capital", "Sur le libre-échange", "Sur la politique monétaire", "Sur la démographie"], c: 0,
          e: "Samuelson admet en 1966 une faille logique, mais les modèles agrégés restent utilisés." }
      ],
      duree: 6,
      html: `
<h3>Une femme dans le cercle de Keynes</h3>
<p>Joan Robinson (1903-1983) étudie l’économie à Cambridge à une époque où les femmes ne reçoivent pas de diplôme complet. Elle fait partie du petit groupe de jeunes économistes qui aide Keynes à élaborer sa Théorie générale. Elle devient l’une des économistes les plus brillantes et les plus combatives de son siècle.</p>
${vieRobinson}
<h3>Quand un seul employeur fixe les salaires</h3>
<p>En 1933, elle montre que les entreprises qui dominent leur marché vendent plus cher et produisent moins. Elle introduit aussi le mot « monopsone », pour le cas où un seul employeur domine une ville et peut payer moins que ce que produisent ses salariés. Un salaire minimum bien choisi peut alors augmenter à la fois les salaires et l’emploi.</p>
${monopsone}
<h3>Une critique infatigable</h3>
<p>Elle mène une longue bataille contre les économistes américains du MIT sur la mesure du capital, qu’ils finissent par reconnaître perdue en théorie. Mais ses jugements politiques, favorables à la Chine de Mao, lui sont reprochés, et elle n’a jamais reçu le prix Nobel.</p>
<h3>À retenir</h3>
<p>« Le but de l’étude de l’économie n’est pas d’acquérir un ensemble de réponses toutes faites aux questions économiques, mais d’apprendre à ne pas se laisser tromper par les économistes. » Le portrait complet présente sa vie, ses idées et ses controverses.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      vie: "De Camberley à Girton, au cirque de Cambridge et à la chaire de 1965.",
      epoque: "La Grande Dépression, la synthèse néoclassique et la décolonisation.",
      pensee: "Sept étapes, de la concurrence imparfaite au temps historique.",
      livres: "De la Concurrence imparfaite aux Hérésies économiques.",
      cas: "Le cirque de Cambridge, l’aveu de Samuelson, la Chine, le Nobel manqué.",
      objections: "Une critique sans alternative, le monopsone, les jugements politiques, la controverse oubliée.",
      ecoles: "Keynes, Kahn, Kaldor, Sraffa et Kalecki, les post-keynésiens, Minsky, Manning, Sen.",
      source: "Ne pas se laisser tromper par les économistes.",
      quiz: "Cinq questions corrigées, dont un calcul, et une question sur les salaires minimum cantonaux.",
      lectures: "Cinq lectures classées par niveau."
    }
  };

  /* =====================================================================
     JOHN KENNETH GALBRAITH
     ===================================================================== */
  const vieGalbraith = lifeline(1908, 2006, [
    [1908, "naissance en Ontario", true], [1934, "doctorat à Berkeley", false], [1941, "contrôle des prix", true], [1958, "L’Ère de l’opulence", false],
    [1961, "ambassadeur en Inde", true], [1967, "Le Nouvel État industriel", false], [1977, "L’Ère de l’incertitude", true], [2006, "mort à Cambridge", false]
  ], "John Kenneth Galbraith, 1908-2006", "Canadien devenu Américain, professeur à Harvard, au service de Roosevelt puis conseiller de Kennedy et de Johnson, ambassadeur, auteur de best-sellers et vedette de la télévision, Galbraith a été l’économiste le plus lu de son temps.");

  const sequence = fig(280, (() => {
    let s = `<text x="20" y="24" ${T}>La « filière inversée » selon Galbraith (Le Nouvel État industriel, 1967)</text>`;
    s += `<text x="165" y="56" text-anchor="middle" style="fill:var(--note); font:700 12.5px Geist, sans-serif">Filière classique</text>`;
    s += node(20, 70, 130, 54, "Consommateur", "exprime ses goûts", "var(--note)") + node(180, 70, 130, 54, "Marché", "prix et quantités", "var(--note)");
    s += node(20, 150, 290, 54, "Entreprise", "produit ce qui est demandé", "var(--note)");
    s += arrow(152, 97, 178, 97, "var(--note)") + arrow(245, 126, 200, 148, "var(--note)");
    s += `<text x="475" y="56" text-anchor="middle" style="fill:var(--serial); font:700 12.5px Geist, sans-serif">Filière inversée</text>`;
    s += node(330, 70, 130, 54, "Technostructure", "planifie la production", "var(--serial)") + node(490, 70, 130, 54, "Publicité", "crée la demande", "var(--gold)");
    s += node(330, 150, 290, 54, "Consommateur", "achète ce qui a été planifié", "var(--plum)");
    s += arrow(462, 97, 488, 97, "var(--serial)") + arrow(555, 126, 520, 148, "var(--gold)");
    s += `<text x="20" y="242" ${S}>Les grandes entreprises ne se contentent pas de répondre à la demande : elles la façonnent pour garantir</text>`;
    s += `<text x="20" y="260" ${S}>le succès d’investissements lourds et de longue durée. Le marché perd une partie de son rôle de guide.</text>`;
    return s;
  })(), "Pour Galbraith, la grande entreprise moderne est dirigée par une « technostructure » d’ingénieurs, de gestionnaires et de spécialistes, qui cherche d’abord la sécurité et la croissance de l’entreprise. Elle planifie et influence la demande par la publicité, au lieu de s’y soumettre.", "Deux filières comparées : classique et inversée");

  OEC.portraits["galbraith"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "John Kenneth Galbraith (1908-2006), économiste américain d’origine canadienne, professeur à Harvard, a été l’un des économistes les plus lus et les plus influents du XXe siècle, par ses livres pour le grand public, son style ironique et ses fonctions politiques.",
      "Il a décrit une économie dominée par les grandes entreprises, dirigées par une « technostructure », qui façonnent la demande par la publicité, et dénoncé dans L’Ère de l’opulence (1958) le contraste entre l’opulence privée et la misère des services publics.",
      "Keynésien de gauche, critique de l’économie néoclassique et de la « sagesse conventionnelle », il a été conseiller de présidents démocrates et ambassadeur en Inde. Ses idées ont été contestées par les économistes, mais elles ont marqué durablement le débat public."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>John Kenneth Galbraith naît le 15 octobre 1908 à Iona Station, en Ontario, dans une famille de fermiers d’origine écossaise, libéraux en politique. Il étudie l’agriculture à l’Ontario Agricultural College, puis l’économie agricole à l’université de Californie à Berkeley, où il obtient son doctorat en 1934. Il enseigne à Harvard et à Princeton. En 1937, l’année où il devient citoyen américain, un séjour à Cambridge lui fait découvrir Keynes. Il mesure plus de deux mètres, un détail qui ajoutera à sa légende.</p>
<p>Pendant la Seconde Guerre mondiale, il est l’un des principaux responsables du contrôle des prix, comme administrateur adjoint chargé des prix à l’Office of Price Administration, une fonction qui lui vaut de nombreuses inimitiés et qu’il quitte en 1943. En 1945, il participe à l’enquête américaine sur les effets des bombardements stratégiques en Allemagne, qui conclut que les bombardements ont beaucoup moins réduit la production allemande que prévu. Il travaille aussi comme rédacteur au magazine Fortune, avant de devenir professeur à Harvard en 1949.</p>
${vieGalbraith}
<p>Ses livres connaissent des succès considérables, du Capitalisme américain (1952) à La Crise économique de 1929 (1955), de L’Ère de l’opulence (1958) au Nouvel État industriel (1967). Conseiller de John F. Kennedy, il est ambassadeur des États-Unis en Inde de 1961 à 1963, puis conseiller de Lyndon Johnson, avec qui il rompt à cause de la guerre du Vietnam. En 1977, il présente sur la BBC une série télévisée, L’Ère de l’incertitude. Il préside l’American Economic Association en 1972. Il meurt à Cambridge, dans le Massachusetts, le 29 avril 2006, à 97 ans.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Galbraith observe l’économie américaine des Trente Glorieuses, celle d’un pays devenu la société la plus riche de l’histoire. Les grandes entreprises, General Motors, General Electric, US Steel, dominent l’industrie, investissent massivement et emploient des centaines de milliers de salariés. La publicité gagne la télévision, et la consommation de masse s’impose.</p>
<p>Les manuels, eux, en sont restés à l’image d’un marché concurrentiel où le consommateur est souverain. Galbraith juge cette image dépassée, car elle correspond à une économie de petites entreprises, non à celle des géants industriels. Il appelle « sagesse conventionnelle » les idées admises par confort plutôt que par vérification.</p>
<p>Il s’inquiète aussi des priorités d’une société riche, qui produit toujours plus de biens privés, voitures, téléviseurs, gadgets, mais néglige les écoles, les parcs, les transports publics et l’environnement.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. Le pouvoir compensateur</h4>
<p><b>La question.</b> Qui limite le pouvoir des grandes entreprises ?</p>
<p><b>Son raisonnement.</b> Dans Le Capitalisme américain (1952), Galbraith soutient que la concurrence entre petites entreprises a laissé place à de grandes organisations. Ce qui limite leur pouvoir, ce n’est plus la concurrence, mais le « pouvoir compensateur » d’autres grandes organisations, les syndicats face aux employeurs, la grande distribution face aux producteurs, l’État face aux uns et aux autres.</p>
<p><b>Un exemple.</b> En 1950, le syndicat de l’automobile signe avec General Motors un contrat de cinq ans qui garantit hausses de salaires, retraites et une prise en charge partielle de l’assurance maladie. Là où un ouvrier isolé n’aurait guère pesé, un syndicat puissant fait jeu égal avec le géant.</p>
<h4>2. La sagesse conventionnelle</h4>
<p><b>La question.</b> Pourquoi des idées fausses peuvent-elles durer longtemps ?</p>
<p><b>Son raisonnement.</b> Dans L’Ère de l’opulence (1958), Galbraith forge l’expression de « sagesse conventionnelle » pour désigner les idées acceptées parce qu’elles sont familières, commodes et rassurantes, plutôt que vraies. Selon lui, les économistes y sont particulièrement sujets, tout comme les hommes politiques.</p>
<p><b>Un exemple.</b> Dans La Crise économique de 1929 (1955), il avait déjà raconté comment, avant le krach, presque tout le monde tenait pour acquis que la Bourse ne pouvait que monter. L’idée rassurait tant que personne ne voulait la mettre en doute.</p>
<h4>3. L’ère de l’opulence</h4>
<p><b>La question.</b> Une société riche doit-elle encore viser à produire toujours plus ?</p>
<p><b>Son raisonnement.</b> Dans L’Ère de l’opulence (1958), Galbraith observe que la production de biens de consommation reste l’objectif central de la politique économique, alors que les besoins essentiels sont satisfaits. Il dénonce le déséquilibre entre « l’opulence privée et la misère publique ».</p>
<p><b>Un exemple.</b> Il met en scène une famille partie en promenade dans une voiture luxueuse et climatisée. Elle traverse des villes mal pavées, sales et enlaidies par les panneaux publicitaires, puis pique-nique au bord d’une rivière polluée. Tout ce qui s’achète est somptueux, tout ce qui est public est négligé.</p>
<p><a href="#c-pib">Pour aller plus loin, la notice « PIB et ses limites » →</a></p>
<h4>4. L’effet de dépendance</h4>
<p><b>La question.</b> Nos besoins viennent-ils vraiment de nous ?</p>
<p><b>Son raisonnement.</b> Dans une société riche, explique Galbraith, les besoins ne précèdent pas la production. C’est la production elle-même qui les crée, par la publicité et l’imitation. C’est l’« effet de dépendance ». Il est donc absurde, à ses yeux, de justifier la croissance de la production privée par la satisfaction de besoins qu’elle a elle-même suscités.</p>
<p><b>Un exemple.</b> Personne ne réclamait un téléphone tactile avant qu’on le lui montre. Les entreprises consacrent aujourd’hui des sommes énormes à la publicité, plusieurs centaines de milliards de dollars par an aux seuls États-Unis, justement pour créer le désir.</p>
<p><a href="#c-consommation-ostentatoire">Pour aller plus loin, la notice « Consommation ostentatoire » →</a></p>
<h4>5. La technostructure</h4>
<p><b>La question.</b> Qui décide vraiment dans une grande entreprise ?</p>
<p><b>Son raisonnement.</b> Dans Le Nouvel État industriel (1967), Galbraith va plus loin. Dans la grande entreprise, explique-t-il, le pouvoir n’appartient plus aux actionnaires ni même aux dirigeants, mais à la « technostructure », l’ensemble des spécialistes qui décident collectivement. Cette technostructure vise moins le profit maximal que la sécurité et la croissance de l’entreprise.</p>
<p><b>Un exemple.</b> Lancer un nouveau modèle de voiture mobilise pendant des années des ingénieurs, des juristes, des financiers et des spécialistes du marketing. Aucun actionnaire, et même aucun patron, ne maîtrise seul toutes les informations nécessaires pour juger le projet.</p>
<p><a href="#c-asymetrie-information">Pour aller plus loin, la notice « Asymétrie d’information » →</a></p>
<h4>6. La filière inversée</h4>
<p><b>La question.</b> Est-ce le consommateur qui décide ce qu’on produit ?</p>
<p><b>Son raisonnement.</b> Pour sécuriser des investissements lourds et longs, la grande entreprise planifie, en contrôlant ses prix, ses approvisionnements et ses ventes. La décision ne part plus du client vers l’entreprise, mais de l’entreprise vers le client. C’est la « filière inversée ».</p>
<p><b>Un exemple.</b> Une entreprise qui investit des milliards dans un nouveau produit ne laisse pas sa demande au hasard. Études de marché, campagnes publicitaires, contrats à long terme avec ses fournisseurs, tout est organisé bien avant la mise en vente.</p>
<p><a href="#c-concurrence-imparfaite">Pour aller plus loin, la notice « Monopole, oligopole et monopsone » →</a></p>
${sequence}
<h4>7. Le rôle de l’État</h4>
<p><b>La question.</b> Que doit faire l’État dans une société riche ?</p>
<p><b>Son raisonnement.</b> Galbraith en tire un programme keynésien et social, l’investissement public dans l’éducation, la santé, les transports et l’environnement, le contrôle des prix et des salaires dans les secteurs concentrés pour lutter contre l’inflation, et la réglementation de la grande entreprise. Il défend une économie mixte, où l’État équilibre le pouvoir des grandes organisations.</p>
<p><b>Un exemple.</b> Galbraith parle d’expérience, puisque pendant la Seconde Guerre mondiale, il a été l’un des responsables du contrôle des prix aux États-Unis.</p>
<p><a href="#c-bien-public">Pour aller plus loin, la notice « Bien public » →</a></p>` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>Le Capitalisme américain : le concept de pouvoir compensateur (1952).</b> Une description de l’économie américaine dominée par de grandes organisations qui se font contrepoids.</p>
<p><b>La Crise économique de 1929 (1955).</b> Un récit vivant et ironique du krach et de la spéculation qui l’a précédé, toujours réédité, notamment après chaque crise boursière.</p>
<p><b>L’Ère de l’opulence (1958).</b> Son livre le plus influent, sur les priorités d’une société riche et le déséquilibre entre biens privés et services publics.</p>
<p><b>Le Nouvel État industriel (1967).</b> Une théorie de la grande entreprise moderne, de la technostructure et de la filière inversée.</p>
<p><b>L’Ère de l’incertitude (1977).</b> Le livre tiré de sa série télévisée, qui raconte l’histoire des idées économiques au grand public.</p>
<p><b>Les Mensonges de l’économie (2004).</b> Son dernier livre, une critique des idées reçues sur le marché et l’entreprise.</p>` }
    ],
    cas: [
      { titre: "Le contrôle des prix pendant la guerre", html: `
<p>En 1941, Galbraith, à trente-deux ans, devient l’un des responsables du contrôle des prix aux États-Unis. Il lui revient de fixer les prix de milliers de produits, pour contenir l’inflation pendant l’effort de guerre. Il découvre que les prix sont plus faciles à contrôler dans les secteurs dominés par quelques grandes entreprises que dans ceux où les producteurs sont nombreux, une observation qui nourrira sa théorie. Attaqué par les milieux d’affaires et le Congrès, il démissionne en 1943. L’inflation américaine est restée modérée pendant la guerre.</p>` },
      { titre: "L’enquête sur les bombardements", html: `
<p>En 1945, Galbraith dirige la division économique du Strategic Bombing Survey, chargé d’évaluer les effets des bombardements alliés sur l’Allemagne. Les économistes de l’enquête concluent que la production d’armements allemande a continué d’augmenter jusqu’en 1944 malgré les bombardements massifs, les Allemands ayant dispersé et réorganisé leurs usines. Ces conclusions, gênantes pour l’armée de l’air, renforcent son scepticisme envers les certitudes officielles.</p>` },
      { titre: "L’ambassadeur en Inde", html: `
<p>Nommé par John F. Kennedy, Galbraith est ambassadeur des États-Unis en Inde de 1961 à 1963. Il se lie avec le Premier ministre Nehru, soutient l’aide américaine au développement indien et joue un rôle de médiateur pendant la guerre sino-indienne de 1962. Il adresse régulièrement à Kennedy des lettres pleines d’humour et de conseils. Il tient aussi un journal, publié en 1969 sous le titre Journal d’un ambassadeur.</p>` },
      { titre: "La télévision et le grand public", html: `
<p>En 1977, la BBC diffuse L’Ère de l’incertitude, une série en treize épisodes où Galbraith raconte l’histoire des idées économiques, de Smith à Keynes, en voyageant sur les lieux de cette histoire. Le succès est mondial, et la série appelle une réponse directe. En 1980, Milton <a href="#eco-friedman">Friedman</a> présente sur la télévision américaine sa propre série, La Liberté du choix. Les deux séries incarnent l’affrontement entre deux visions de l’économie.</p>` }
    ],
    objections: `
<h4>1. Les économistes sceptiques</h4>
<p>La plupart des économistes universitaires jugeaient les thèses de Galbraith brillantes mais peu rigoureuses, rarement formalisées ni testées. Robert Solow, dans une recension célèbre du Nouvel État industriel, conteste l’idée que les grandes entreprises ne cherchent pas le profit et qu’elles contrôlent leur demande.</p>
<h4>2. La publicité ne crée pas tout</h4>
<p>De nombreux produits massivement promus échouent pourtant, ce qui montre, pour ses critiques, que les consommateurs ne sont pas aussi manipulables que le suggère la filière inversée. Les entreprises doivent toujours satisfaire des besoins réels, et la concurrence reste vive.</p>
<h4>3. Le contrôle des prix</h4>
<p>Les économistes libéraux, comme <a href="#eco-friedman">Friedman</a>, critiquent sa défense du contrôle des prix et des salaires, qui, selon eux, a échoué aux États-Unis en 1971-1974 et crée pénuries et distorsions.</p>
<h4>4. Une description datée ?</h4>
<p>Les géants industriels stables des années 1960 ont été bousculés par la mondialisation, la finance et les nouvelles technologies, et beaucoup ont disparu. Mais l’essor des géants du numérique et de la publicité ciblée a redonné une actualité à ses analyses sur le pouvoir des grandes entreprises et la fabrication de la demande.</p>`,
    ecoles: `
<p><b><a href="#eco-veblen">Thorstein Veblen</a></b> et les institutionnalistes sont ses grands prédécesseurs.</p>
<p><b><a href="#eco-keynes">Keynes</a></b> lui inspire sa défense de la demande et de l’intervention publique.</p>
<p><b>Adolf Berle et Gardiner Means</b> avaient montré en 1932 la séparation de la propriété et du contrôle.</p>
<p><b>James K. Galbraith</b>, son fils, poursuit son œuvre en économie des inégalités.</p>
<p><b>Les économistes de la concurrence</b> contemporains, inquiets de la concentration, retrouvent ses thèmes.</p>
<p><b>Les critiques de la croissance</b> et de la société de consommation se réclament de L’Ère de l’opulence.</p>`,
    source: {
      titre: "John Kenneth Galbraith, L’Ère de l’opulence, 1958, chapitre 18",
      texte: "La famille qui part en promenade dans son automobile mauve et cerise, climatisée, à direction et freins assistés, traverse des villes mal pavées, enlaidies par les détritus, les immeubles délabrés et les panneaux d’affichage.",
      notes: `
<p><b>Le déséquilibre social.</b> Le passage illustre ce que Galbraith appelle le déséquilibre entre biens privés et biens publics. La suite décrit la famille pique-niquant au bord d’une rivière polluée, dans un parc qui menace la santé publique.</p>
<p><b>Une question de priorités.</b> Galbraith ne condamne pas la richesse privée, mais la manière dont la société riche continue d’accorder la priorité à la production de biens de consommation, tout en jugeant les dépenses publiques comme un fardeau.</p>
<p><b>Une image durable.</b> La formule « opulence privée et misère publique » est devenue un lieu commun du débat sur les services publics, l’environnement et la fiscalité.</p>`
    },
    quiz: [
      { q: "Qu’est-ce que le « pouvoir compensateur » selon Galbraith ?",
        o: ["La concurrence entre une multitude de petites entreprises sur un marché", "Le contrepoids de grandes organisations, comme les syndicats face aux employeurs", "Le pouvoir de la banque centrale de corriger les excès des banques commerciales et d’investissement", "Le pouvoir des actionnaires de renverser les dirigeants d’une société"], c: 1,
        e: "Une grande organisation en équilibre une autre. Ce pouvoir remplace la concurrence comme limite au pouvoir des grandes entreprises." },
      { q: "Que dénonce Galbraith dans L’Ère de l’opulence ?",
        o: ["La pauvreté générale d’une population qui manque de biens de base et de nourriture", "Le contraste entre l’opulence privée et la misère des services publics", "L’inflation qui ronge le pouvoir d’achat des ménages américains", "Des impôts trop élevés qui découragent les entreprises d’investir"], c: 1,
        e: "Des voitures de luxe dans des villes sales et mal entretenues." },
      { q: "Qu’est-ce que la « technostructure » ?",
        o: ["L’ensemble des machines automatiques qui font tourner une grande usine d’assemblage", "L’ensemble des spécialistes qui décident ensemble dans la grande entreprise", "Le conseil des actionnaires qui élit les dirigeants de l’entreprise", "Un syndicat qui réunit les techniciens et les ingénieurs d’une branche"], c: 1,
        e: "Son objectif est la sécurité et la croissance de l’entreprise." },
      { q: "Que signifie la « filière inversée » ?",
        o: ["Le consommateur dicte la production par ses choix d’achat sur le marché", "La grande entreprise planifie et façonne la demande par la publicité", "Les ouvriers dirigent l’entreprise à travers leurs conseils élus", "Les importations remplacent peu à peu la production nationale du pays"], c: 1,
        e: "La souveraineté du consommateur serait en partie une fiction." },
      { q: "Quelle fonction diplomatique Galbraith a-t-il occupée ?",
        o: ["Ambassadeur des États-Unis en France sous Eisenhower", "Ambassadeur des États-Unis en Inde, sous Kennedy", "Secrétaire d’État sous la présidence de Kennedy", "Représentant des États-Unis auprès de l’ONU à New York"], c: 1,
        e: "De 1961 à 1963, nommé par Kennedy." }
    ],
    ouverte: {
      q: "Migros et Coop, deux coopératives, dominent la grande distribution suisse. Sont-elles un exemple du « pouvoir compensateur » de Galbraith, ou un problème de concentration ?",
      r: "Les deux lectures sont possibles. Dans l’esprit de Galbraith, les deux grandes coopératives exercent un pouvoir compensateur face aux grands fournisseurs, notamment les multinationales de l’alimentation. Leur taille leur permet de négocier des prix plus bas, en principe au bénéfice des consommateurs, et leur statut coopératif, avec des millions de membres, les distingue d’entreprises orientées vers les actionnaires. Migros a d’ailleurs été fondée en 1925 par Gottlieb Duttweiler précisément pour casser les prix pratiqués par les commerçants établis. Mais leur position dominante pose aussi des questions de concurrence. Face à des producteurs, notamment agricoles, plus petits, elles exercent un pouvoir d’achat important, et leur duopole peut limiter la concurrence sur les prix pour les consommateurs. L’arrivée des discounters allemands, Aldi en 2005 puis Lidl en 2009, a d’ailleurs fait baisser certains prix. Dans la logique de Galbraith, c’est un rappel que le pouvoir compensateur doit lui-même être surveillé."
    },
    lectures: [
      ["Accessible", "John Kenneth Galbraith, La Crise économique de 1929, 1955."],
      ["Accessible", "John Kenneth Galbraith, L’Ère de l’opulence, 1958."],
      ["Intermédiaire", "John Kenneth Galbraith, Le Nouvel État industriel, 1967."],
      ["Intermédiaire", "Richard Parker, John Kenneth Galbraith: His Life, His Politics, His Economics, 2005."],
      ["Recherche", "Robert Solow, « The New Industrial State or Son of Affluence », The Public Interest, 1967 ; Adolf Berle et Gardiner Means, The Modern Corporation and Private Property, 1932."]
    ],
    decouvrir: {
      questions: [
        { q: "Que dénonce Galbraith par l’expression « opulence privée et misère publique » ?",
          o: ["Une Amérique riche en biens privés mais pauvre en écoles et en parcs", "Une Amérique où les campagnes restent plus pauvres que les villes", "Une Amérique où les impôts trop élevés freinent les entreprises", "Une Amérique où la faillite des banques ruine les petits épargnants"], c: 0,
          e: "Il l’écrit dans L’Ère de l’opulence, en 1958." },
        { q: "Selon Galbraith, que font les grandes entreprises avec la publicité ?",
          o: ["Elles façonnent les désirs des consommateurs au lieu de seulement y répondre", "Elles informent objectivement les acheteurs sur la qualité des produits", "Elles font baisser les prix en attirant un plus grand nombre de clients", "Elles financent les services publics grâce aux taxes sur la publicité"], c: 0,
          e: "Pour lui, la publicité crée les besoins qu’elle prétend satisfaire. Hayek a contesté cet « effet de dépendance » en 1961." }
      ],
      duree: 6,
      html: `
<h3>Le géant de Harvard</h3>
<p>John Kenneth Galbraith (1908-2006), fils de fermiers canadiens, mesure plus de deux mètres. Professeur à Harvard, haut fonctionnaire sous Roosevelt, conseiller de Kennedy, ambassadeur en Inde, auteur de best-sellers et présentateur d’une série télévisée, il a été l’économiste le plus lu de son époque.</p>
${vieGalbraith}
<h3>Riches en voitures, pauvres en écoles</h3>
<p>Dans L’Ère de l’opulence (1958), Galbraith observe que l’Amérique produit toujours plus de voitures et de gadgets, mais néglige ses écoles, ses parcs et ses rues. Il parle d’« opulence privée et de misère publique ». Il remarque aussi que la publicité crée les besoins qu’elle prétend satisfaire.</p>
<h3>Le pouvoir des grandes entreprises</h3>
<p>Pour Galbraith, l’économie moderne est dominée par de grandes entreprises dirigées par des équipes de spécialistes, la « technostructure ». Elles ne se contentent pas de répondre aux désirs des consommateurs, elles les façonnent par la publicité. L’État doit donc équilibrer leur pouvoir.</p>
${sequence}
<h3>À retenir</h3>
<p>Galbraith a mis le pouvoir et les priorités de la société au centre de l’économie. Le portrait complet présente sa vie, ses livres et ses critiques.</p>`,
      quiz: [1, 3]
    },
    resumes: {
      vie: "De l’Ontario à Harvard, au contrôle des prix, à l’ambassade en Inde et à la BBC.",
      epoque: "Les Trente Glorieuses, les grandes entreprises et la consommation de masse.",
      pensee: "Sept étapes, du pouvoir compensateur au rôle de l’État.",
      livres: "Du Capitalisme américain aux Mensonges de l’économie.",
      cas: "Le contrôle des prix, les bombardements, l’Inde, la télévision.",
      objections: "Les économistes sceptiques, la publicité, le contrôle des prix, une description datée.",
      ecoles: "Veblen, Keynes, Berle et Means, James K. Galbraith, la concurrence, la critique de la croissance.",
      source: "L’automobile mauve et cerise dans des villes mal pavées.",
      quiz: "Cinq questions corrigées et une question sur Migros et Coop.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
})();
