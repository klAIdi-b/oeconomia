/* Œconomia — portraits longs, lot 2 (a) : Milton Friedman, Joseph Schumpeter */
(function () {
  const { T, S, M, fig, arrow, lifeline } = OEC.pfx;
  const LABELS = { cas: "Épisodes marquants", objections: "Critiques et adversaires", ecoles: "Héritiers et postérité" };
  const cards = (items, w, h, y0) => items.map(([n, d, c], i) => {
    const x = 20 + i * (w + 10);
    let s = `<rect x="${x}" y="${y0}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y0 + 28}" text-anchor="middle" style="fill:${c}; font:700 13px Geist, sans-serif">${n}</text>`;
    const words = d.split(" "); let line = "", ly = y0 + 56; const max = Math.floor(w / 6.6);
    words.forEach((wd) => { if ((line + wd).length > max) { s += `<text x="${x + w / 2}" y="${ly}" text-anchor="middle" ${S}>${line.trim()}</text>`; ly += 17; line = ""; } line += wd + " "; });
    return s + `<text x="${x + w / 2}" y="${ly}" text-anchor="middle" ${S}>${line.trim()}</text>`;
  }).join("");

  /* =====================================================================
     MILTON FRIEDMAN
     ===================================================================== */
  const vieFriedman = lifeline(1912, 2006, [
    [1912, "naissance à Brooklyn", true], [1932, "Chicago, rencontre Rose Director", false], [1946, "professeur à Chicago", true], [1962, "Capitalisme et liberté", false],
    [1963, "Histoire monétaire", true], [1968, "le taux naturel", false], [1976, "prix Nobel", true], [1980, "La Liberté du choix", false]
  ], "Milton Friedman, 1912-2006", "Fils d’immigrés juifs venus de Ruthénie subcarpatique, alors hongroise, Friedman passe l’essentiel de sa carrière à l’université de Chicago, puis à la Hoover Institution de Stanford. Il meurt à San Francisco en 2006, à 94 ans.");

  const phillipsLT = fig(300, (() => {
    const L = 90, R = 560, Top = 50, B = 250, X = (u) => L + (u - 2) * (R - L) / 8, Y = (p) => B - p * 22;
    let s = `<text x="20" y="24" ${T}>La courbe de Phillips selon Friedman : courte et longue période (schéma)</text>`;
    s += `<line x1="${L}" y1="${Top}" x2="${L}" y2="${B}" style="stroke:var(--ink-soft)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" style="stroke:var(--ink-soft)"/>`;
    s += `<text x="${L - 8}" y="${Top + 4}" text-anchor="end" ${M}>inflation</text><text x="${R}" y="${B + 20}" text-anchor="end" ${M}>chômage</text>`;
    const curve = (shift, c, op) => { let d = ""; for (let u = 3; u <= 9.001; u += 0.1) d += `${u === 3 ? "M" : "L"} ${X(u)} ${Y(shift + 6 / (u - 1.5) - 1)} `; return `<path d="${d}" style="fill:none; stroke:${c}; stroke-width:2.4; opacity:${op}"/>`; };
    s += curve(0, "var(--note)", 1) + curve(3, "var(--serial)", 1);
    s += `<line x1="${X(6)}" y1="${Top}" x2="${X(6)}" y2="${B}" style="stroke:var(--gold); stroke-width:3"/>`;
    s += `<text x="${X(6) + 8}" y="${Top + 12}" style="fill:var(--gold); font:700 12px Geist, sans-serif">long terme : verticale</text><text x="${X(6) + 8}" y="${Top + 28}" ${S}>au taux de chômage naturel</text>`;
    s += `<text x="${X(8.6)}" y="${Y(1.3) + 18}" text-anchor="end" style="fill:var(--note); font:600 11.5px Geist, sans-serif">inflation anticipée : 2 %</text>`;
    s += `<text x="${X(8.6)}" y="${Y(4.3) - 8}" text-anchor="end" style="fill:var(--serial); font:600 11.5px Geist, sans-serif">inflation anticipée : 5 %</text>`;
    s += `<text x="20" y="286" ${S}>Sous le taux naturel, le gain ne dure pas : les anticipations s’ajustent.</text>`;
    return s;
  })(), "Le cœur du discours présidentiel de 1967 à l’American Economic Association. Chaque courbe de court terme correspond à une inflation anticipée donnée. À long terme, quand les anticipations rattrapent la réalité, il n’y a plus d’arbitrage entre inflation et chômage. La stagflation des années 1970 a semblé lui donner raison.", "Deux courbes de Phillips décalées et une verticale de long terme");

  const masse = fig(260, (() => {
    const L = 90, B = 200, w = 74, sc = 3.2;
    const data = [["1929", 46], ["1930", 45], ["1931", 42], ["1932", 35], ["1933", 31]];
    let s = `<text x="20" y="24" ${T}>Masse monétaire américaine pendant la Grande Contraction (milliards de dollars, arrondis)</text>`;
    data.forEach(([y, v], i) => {
      const x = L + i * 100, h = v * sc;
      s += `<rect x="${x}" y="${B - h}" width="${w}" height="${h}" rx="4" style="fill:${i > 2 ? "var(--serial)" : "var(--note)"}"/>`;
      s += `<text x="${x + w / 2}" y="${B - h - 6}" text-anchor="middle" style="fill:var(--ink); font:700 12px 'Geist Mono', monospace">${v}</text>`;
      s += `<text x="${x + w / 2}" y="${B + 18}" text-anchor="middle" ${M}>${y}</text>`;
    });
    s += `<text x="20" y="244" ${S}>Baisse d’environ un tiers en quatre ans, pendant que des milliers de banques font faillite.</text>`;
    return s;
  })(), "Ordre de grandeur de la masse monétaire au sens large (M2), d’après Friedman et Schwartz (1963). Pour eux, la Réserve fédérale aurait pu et dû empêcher cette chute en jouant son rôle de prêteur en dernier ressort. La Grande Dépression devient une faute de politique monétaire plutôt qu’un échec du capitalisme.", "Barres décroissantes de la masse monétaire de 1929 à 1933");

  OEC.portraits["friedman"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Milton Friedman (1912-2006), figure de l’école de Chicago et prix Nobel 1976, a mené la contre-révolution monétariste contre le keynésianisme. Pour lui, la monnaie compte avant tout. L’inflation est un phénomène monétaire, et la Grande Dépression est d’abord une faute de la banque centrale.",
      "On lui doit aussi la théorie du revenu permanent, la critique de la courbe de Phillips et la notion de taux de chômage naturel, qui ont transformé la macroéconomie et la politique monétaire.",
      "Grand vulgarisateur, défenseur du libre marché, des changes flexibles, des chèques éducation et de l’impôt négatif sur le revenu, il a exercé une influence politique considérable, de Reagan à Thatcher, et suscité de vives controverses, notamment pour ses liens avec le Chili de Pinochet."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Milton Friedman naît le 31 juillet 1912 à Brooklyn, quatrième enfant d’immigrés juifs pauvres venus de Ruthénie subcarpatique. La famille part bientôt pour Rahway, dans le New Jersey, où sa mère tient une petite mercerie. Boursier à l’université Rutgers, il y étudie les mathématiques et l’économie, et rencontre Arthur Burns, futur président de la Réserve fédérale. En 1932, en pleine dépression, il tranche en faveur de l’économie, qui lui paraît la discipline la plus utile, et part pour Chicago. C’est là qu’il rencontre Rose Director, qui deviendra sa femme et sa coautrice.</p>
<p>Pendant le New Deal, il travaille à Washington sur une vaste enquête consacrée à la consommation des ménages. La guerre le conduit ensuite au Trésor, où il participe à la conception du prélèvement de l’impôt à la source, un dispositif qu’il regrettera plus tard. Il soutient sa thèse à Columbia en 1946 et devient la même année professeur à l’université de Chicago, où il enseigne pendant trente ans et forme des générations d’économistes.</p>
${vieFriedman}
<p>Ses travaux théoriques et empiriques, sur la consommation, la monnaie et l’inflation, lui valent le prix Nobel en 1976. Parallèlement, il s’impose comme un intellectuel public de premier plan. Il tient une chronique à Newsweek, conseille des candidats républicains, signe des best-sellers et une série télévisée, La Liberté du choix (1980). Retiré à la Hoover Institution de Stanford en 1977, il continue d’écrire et de débattre jusqu’à sa mort, le 16 novembre 2006, à San Francisco.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Friedman commence sa carrière au moment où le keynésianisme s’impose. Après la guerre, la plupart des économistes pensent que la politique budgétaire peut assurer le plein emploi, que la monnaie compte peu, et que l’on peut choisir une combinaison d’inflation et de chômage le long de la <a href="#c-courbe-phillips">courbe de Phillips</a>. L’État intervient massivement, avec le contrôle des prix pendant la guerre, les réglementations et la protection sociale.</p>
<p>Friedman, lui, nage à contre-courant. Pendant des décennies, il accumule des données sur la monnaie et les prix, convaincu que l’histoire monétaire réfute l’idée que la monnaie ne compte pas. Longtemps, ses idées restent minoritaires, jusqu’aux années 1960.</p>
<p>Les années 1970 changent tout. L’inflation monte dans tous les pays occidentaux en même temps que le chômage, ce que la courbe de Phillips n’explique pas (<a href="#c-stagflation">voir stagflation</a>). Les prévisions de Friedman semblent alors confirmées. Dans la foulée, les banques centrales adoptent des objectifs de croissance de la masse monétaire, et les gouvernements Thatcher et Reagan se réclament de ses idées.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. La méthode, juger une théorie à ses prédictions</h4>
<p><b>La question.</b> Une théorie économique doit-elle partir d’hypothèses réalistes ?</p>
<p><b>Son raisonnement.</b> Dans un essai de 1953, « La méthodologie de l’économie positive », Friedman soutient que le réalisme des hypothèses importe peu. Selon lui, une théorie se juge à la justesse de ses prédictions. L’essai a influencé, et divisé, des générations d’économistes.</p>
<p><b>Un exemple.</b> Un joueur de billard expert joue comme s’il calculait les trajectoires avec les lois de la physique, alors qu’il ne les connaît pas. Lui prêter ce calcul permet pourtant de bien prévoir ses coups. De même, dit Friedman, supposer que les entreprises maximisent leur profit peut bien prédire leurs choix, même si aucun patron ne fait ce calcul.</p>
<h4>2. Le revenu permanent</h4>
<p><b>La question.</b> Les ménages dépensent-ils ce qu’ils gagnent ce mois-ci ?</p>
<p><b>Son raisonnement.</b> Dans Une théorie de la fonction de consommation (1957), Friedman soutient que les ménages règlent leur consommation sur le revenu qu’ils attendent à long terme, le « revenu permanent », plutôt que sur leur revenu du moment. Une hausse passagère du revenu est donc largement épargnée.</p>
<p><b>Un exemple.</b> Un salarié qui touche une prime exceptionnelle en met une grande partie de côté, alors qu’une augmentation durable change son train de vie. Dans cette logique, une baisse d’impôt présentée comme temporaire relance moins la consommation qu’on ne l’espère.</p>
<p><a href="#c-multiplicateur">Pour aller plus loin, la notice « Multiplicateur », dont cet argument réduit l’effet →</a></p>
<h4>3. La monnaie compte</h4>
<p><b>La question.</b> Qu’est-ce qui a rendu la Grande Dépression si grave ?</p>
<p><b>Son raisonnement.</b> Avec Anna Schwartz, Friedman publie en 1963 Une histoire monétaire des États-Unis, 1867-1960, qui suit sur près d’un siècle le lien étroit entre la quantité de monnaie, l’activité et les prix. Pour eux, la Dépression de 1929-1933 est devenue une catastrophe parce que la Réserve fédérale a laissé la masse monétaire fondre d’environ un tiers.</p>
<p><b>Un exemple.</b> Entre 1930 et 1933, les faillites bancaires se comptent par milliers aux États-Unis, sans que la banque centrale leur prête les liquidités qui les auraient sauvées. En 2002, Ben Bernanke, alors gouverneur de la Fed, dira à Friedman et Schwartz « Vous avez raison, nous l’avons fait. Nous sommes vraiment désolés. »</p>
<p><a href="#c-preteur-dernier-ressort">Pour aller plus loin, la notice « Prêteur en dernier ressort » →</a></p>
${masse}
<h4>4. L’inflation, phénomène monétaire</h4>
<p><b>La question.</b> Qui est responsable de l’inflation ?</p>
<p><b>Son raisonnement.</b> Friedman reprend et modernise la théorie quantitative. À long terme, si la quantité de monnaie croît plus vite que la production, les prix montent. « L’inflation est toujours et partout un phénomène monétaire », écrit-il. Pour lui, la responsabilité de l’inflation revient donc à la banque centrale, pas aux syndicats, au pétrole ou aux entreprises.</p>
<p><b>Un exemple.</b> Dans les années 1970, beaucoup accusent la hausse du prix du pétrole. Friedman répond qu’un pétrole plus cher, sans création de monnaie supplémentaire, obligerait les ménages à dépenser moins ailleurs, si bien que d’autres prix baisseraient. Une hausse générale et durable des prix suppose que la monnaie suive.</p>
<p><a href="#c-theorie-quantitative">Pour aller plus loin, la notice « Théorie quantitative de la monnaie » →</a></p>
<h4>5. Le taux de chômage naturel</h4>
<p><b>La question.</b> Peut-on réduire durablement le chômage en acceptant un peu plus d’inflation ?</p>
<p><b>Son raisonnement.</b> En 1967, devant l’American Economic Association, Friedman soutient, en même temps qu’Edmund Phelps, qu’il existe un taux de chômage « naturel », fixé par les institutions du marché du travail. Une politique qui veut descendre plus bas en acceptant de l’inflation ne fonctionne que tant que celle-ci surprend. Dès qu’elle est anticipée, le chômage revient à son niveau naturel, et il ne reste que l’inflation en plus.</p>
<p><b>Un exemple.</b> Dans les années 1970, les États-Unis et l’Europe connaissent à la fois plus d’inflation et plus de chômage, ce que la courbe de Phillips des années 1960 jugeait impossible. Friedman l’avait annoncé.</p>
<p><a href="#c-taux-naturel">Pour aller plus loin, la notice « Taux de chômage naturel » →</a></p>
${phillipsLT}
<h4>6. Des règles plutôt que de la discrétion</h4>
<p><b>La question.</b> Faut-il laisser la banque centrale décider au cas par cas ?</p>
<p><b>Son raisonnement.</b> Friedman se méfie de la capacité des banques centrales à piloter finement l’économie, car leurs décisions agissent avec des délais longs et variables. Il propose une règle simple, faire croître la masse monétaire à un rythme constant, de l’ordre de 3 à 5 % par an, quelle que soit la conjoncture. Aucune banque centrale ne l’a appliquée à la lettre. Les objectifs de masse monétaire qui s’en inspiraient ont été abandonnés dans les années 1980 et 1990, car la demande de monnaie s’est révélée instable. L’idée de règles et de crédibilité a pourtant profondément marqué les banques centrales.</p>
<p><b>Un exemple.</b> La plupart des banques centrales annoncent aujourd’hui un objectif d’inflation chiffré, par exemple 2 % pour la Banque centrale européenne, ou une hausse des prix positive mais inférieure à 2 % pour la Banque nationale suisse. Le public sait ainsi à quoi s’attendre.</p>
<p><a href="#c-politique-monetaire">Pour aller plus loin, la notice « Politique monétaire » →</a></p>
<h4>7. Le libéralisme économique et politique</h4>
<p><b>La question.</b> Liberté économique et liberté politique vont-elles ensemble ?</p>
<p><b>Son raisonnement.</b> Dans Capitalisme et liberté (1962), Friedman soutient que la liberté économique est une condition de la liberté politique. Quand l’État contrôle tous les emplois et toutes les imprimeries, un opposant ne peut plus gagner sa vie ni publier ses idées. Le marché disperse le pouvoir économique et laisse ainsi une place à la dissidence. Il en tire un programme concret. Il propose des changes flexibles, des chèques éducation qui permettent aux familles de choisir leur école, la fin de la conscription et la suppression de nombreuses licences professionnelles. Il défend aussi un impôt négatif sur le revenu, c’est-à-dire une allocation versée par le fisc aux plus bas revenus à la place des aides sociales.</p>
<p><b>Un exemple.</b> Plusieurs de ces idées, longtemps jugées extravagantes, ont été appliquées. Les États-Unis abandonnent la conscription en 1973, après les travaux d’une commission dont Friedman est membre, et les grandes monnaies flottent depuis la même année.</p>` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>Essais d’économie positive (1953).</b> Un recueil qui contient l’essai méthodologique et un plaidoyer précoce pour les changes flexibles, vingt ans avant la fin du système de Bretton Woods.</p>
<p><b>Une théorie de la fonction de consommation (1957).</b> Le livre que de nombreux économistes considèrent comme son meilleur travail scientifique, fondé sur l’hypothèse du revenu permanent.</p>
<p><b>Capitalisme et liberté (1962).</b> Un manifeste libéral accessible, écrit avec Rose Friedman, vendu à des centaines de milliers d’exemplaires.</p>
<p><b>Une histoire monétaire des États-Unis, 1867-1960 (1963), avec Anna Schwartz.</b> Près de neuf cents pages de données et d’analyses, qui ont changé l’interprétation de la Grande Dépression.</p>
<p><b>« The Role of Monetary Policy » (1968).</b> Son discours présidentiel, l’un des articles les plus influents de la macroéconomie d’après-guerre.</p>
<p><b>La Liberté du choix (1980), avec Rose Friedman.</b> Tiré de la série télévisée, ce best-seller mondial porte ses idées jusqu’au grand public.</p>` }
    ],
    cas: [
      { titre: "La fin de la conscription", html: `
<p>En 1969, le président Nixon crée une commission sur l’armée de volontaires, dont Friedman est l’un des membres les plus actifs. Il défend l’idée qu’une armée professionnelle, payée au prix du marché, est plus efficace et plus juste que la conscription, qui fait payer aux appelés un impôt caché. Lors d’un débat, un général lui reproche de vouloir une armée de mercenaires. Friedman lui demande alors s’il préfère commander une armée d’esclaves, et ajoute que, dans ce cas, lui-même est un professeur mercenaire et son interlocuteur un général mercenaire. La conscription prend fin aux États-Unis en 1973. Friedman considérait ce succès comme l’une de ses contributions les plus importantes.</p>` },
      { titre: "Le Chili et le prix Nobel", html: `
<p>En mars 1975, Friedman se rend au Chili pour une série de conférences et rencontre le général Pinochet, à qui il recommande un « traitement de choc » contre l’inflation. Plusieurs ministres chiliens ont été formés à Chicago, d’où le nom de « Chicago Boys ». L’année suivante, à la remise du prix Nobel, des manifestants protestent contre ces liens. Friedman répond qu’il a aussi donné des conférences dans des pays communistes sans être accusé de les soutenir, et que la libéralisation économique conduirait, selon lui, à la liberté politique. Le Chili est revenu à la démocratie en 1990, mais le débat sur cet épisode reste vif.</p>` },
      { titre: "La responsabilité sociale de l’entreprise", html: `
<p>Le 13 septembre 1970, Friedman publie dans le New York Times Magazine un article au titre provocateur. La responsabilité sociale de l’entreprise, y lit-on, est d’augmenter ses profits. Les dirigeants, soutient-il, sont les mandataires des actionnaires. S’ils dépensent l’argent de l’entreprise pour des causes sociales, ils lèvent en somme un impôt sans mandat démocratique. L’article est devenu la référence centrale du débat sur la valeur actionnariale, et la cible de tous les défenseurs de la responsabilité sociale et environnementale des entreprises.</p>` },
      { titre: "La BNS et les objectifs monétaires", html: `
<p>En 1975, deux ans après l’abandon des changes fixes, la Banque nationale suisse devient l’une des premières banques centrales à annoncer un objectif de croissance de la masse monétaire, dans l’esprit de Friedman. L’inflation suisse, proche de 10 % en 1974, redescend rapidement. La BNS reste fidèle aux objectifs monétaires jusqu’à la fin des années 1990. En 2000, elle adopte une nouvelle stratégie, fondée sur une définition de la stabilité des prix et une prévision d’inflation. La Suisse a souvent été citée comme l’un des exemples les plus réussis de la politique monétariste.</p>` }
    ],
    objections: `
<h4>1. La demande de monnaie instable</h4>
<p>Dans les années 1980, les innovations financières brouillent la relation entre la masse monétaire et l’activité, qui devient instable. Les banques centrales qui avaient adopté des objectifs monétaires les abandonnent progressivement. Le gouverneur de la Banque du Canada Gerald Bouey résume : « Nous n’avons pas abandonné les agrégats monétaires, ce sont eux qui nous ont abandonnés. »</p>
<h4>2. La méthode contestée</h4>
<p>L’idée qu’une théorie peut reposer sur des hypothèses irréalistes si ses prédictions sont bonnes est critiquée par de nombreux philosophes et économistes, comme Paul <a href="#eco-samuelson">Samuelson</a>. Selon eux, elle aurait encouragé une économie détachée de la réalité des comportements.</p>
<h4>3. Les keynésiens et la Grande Dépression</h4>
<p>Les keynésiens jugent que Friedman exagère le rôle de la monnaie dans la Dépression. Pour eux, la chute de la masse monétaire était autant une conséquence de l’effondrement de l’activité qu’une cause. Ben Bernanke, tout en reconnaissant la dette envers Friedman, a ajouté le rôle de l’effondrement du crédit et des faillites bancaires.</p>
<h4>4. Le libéralisme et ses coûts</h4>
<p>Ses critiques reprochent aux politiques inspirées de Friedman (privatisations, dérégulation, priorité à l’inflation sur l’emploi) d’avoir accru les inégalités et la précarité. La doctrine de la valeur actionnariale est accusée d’avoir encouragé une vision court-termiste de l’entreprise.</p>`,
    ecoles: `
<p><b>Frank Knight</b>, <b>Jacob Viner</b> et <b>Henry Simons</b>, ses maîtres de Chicago, lui transmettent le libéralisme et la théorie des prix.</p>
<p><b>Anna Schwartz</b>, <b>Karl Brunner</b> et <b>Allan Meltzer</b> développent le monétarisme.</p>
<p><b><a href="#eco-lucas">Robert Lucas</a></b> et les nouveaux classiques radicalisent sa critique de la courbe de Phillips.</p>
<p><b>Ben Bernanke</b> applique en 2008 sa leçon sur la Grande Dépression, et le lui dit dès 2002 : « Vous avez raison, nous l’avons fait. Nous sommes vraiment désolés. Mais grâce à vous, nous ne recommencerons pas. »</p>
<p><b>Les banques centrales indépendantes</b> et le ciblage d’inflation héritent de son insistance sur la stabilité des prix.</p>
<p><b><a href="#eco-hayek">Hayek</a></b>, qu’il rencontre au Mont-Pèlerin en 1947, partage son libéralisme mais non sa théorie monétaire.</p>`,
    source: {
      titre: "Milton Friedman, The Counter-Revolution in Monetary Theory, conférence Wincott, Londres, 1970",
      texte: "L’inflation est toujours et partout un phénomène monétaire, en ce sens qu’elle n’est et ne peut être produite que par une augmentation plus rapide de la quantité de monnaie que de la production.",
      notes: `
<p><b>La formule la plus célèbre de Friedman.</b> Elle résume la conclusion de ses travaux historiques. Dans tous les pays et à toutes les époques étudiées, les périodes d’inflation durable s’accompagnent d’une croissance rapide de la monnaie.</p>
<p><b>Les nuances.</b> Friedman reconnaît que d’autres facteurs, comme un choc pétrolier, peuvent faire monter les prix temporairement. Mais une hausse durable et générale des prix ne peut se maintenir que si la monnaie l’accompagne. La responsabilité revient donc à la banque centrale.</p>
<p><b>Le débat actuel.</b> L’inflation de 2021-2023, qui a suivi une forte croissance de la masse monétaire pendant la pandémie, a relancé l’intérêt pour cette formule, même si la plupart des économistes y voient aussi le rôle des chocs d’offre.</p>`
    },
    quiz: [
      { q: "Selon l’hypothèse du revenu permanent, comment les ménages réagissent-ils à une hausse temporaire de revenu ?",
        o: ["Ils la dépensent entièrement", "Ils en épargnent une grande partie", "Ils réduisent leur consommation", "Ils empruntent davantage"], c: 1,
        e: "La consommation dépend du revenu attendu à long terme." },
      { q: "À quoi Friedman et Schwartz attribuent-ils la gravité de la Grande Dépression ?",
        o: ["À la spéculation boursière des années 1920 et au krach de 1929", "À la chute d’un tiers de la masse monétaire, laissée faire par la Fed", "Au pouvoir excessif des syndicats, qui ont bloqué les salaires", "Au protectionnisme du tarif Smoot-Hawley, qui a freiné le commerce"], c: 1,
        e: "Une faute de politique monétaire plutôt qu’un échec du capitalisme." },
      { q: "Que devient la courbe de Phillips à long terme selon Friedman ?",
        o: ["Elle disparaît, car l’inflation ne dépend plus du chômage", "Elle devient verticale, au niveau du chômage naturel", "Elle devient horizontale au taux d’inflation observé", "Elle s’inverse, et l’inflation fait alors monter le chômage"], c: 1,
        e: "Quand les anticipations s’ajustent, il n’y a plus d’arbitrage entre inflation et chômage." },
      { q: "Quelle règle monétaire Friedman propose-t-il ?",
        o: ["Fixer les taux d’intérêt à zéro en toute circonstance", "Faire croître la masse monétaire à un taux constant", "Revenir à l’étalon-or pour limiter la création de monnaie", "Ajuster la monnaie en suivant de près le taux de chômage"], c: 1,
        e: "Une croissance de 3 à 5 % par an, quelle que soit la conjoncture." },
      { q: "Quelle banque centrale adopte dès 1975 un objectif de croissance de la masse monétaire ?",
        o: ["La Banque de Suède à Stockholm", "La Banque nationale suisse", "La Banque de France à Paris", "La Banque du Japon à Tokyo"], c: 1,
        e: "Elle est l’une des premières, et l’inflation suisse baisse rapidement." }
    ],
    ouverte: {
      q: "La BNS a abandonné les objectifs de masse monétaire en 1999. Friedman avait-il tort, ou la politique monétaire suisse reste-t-elle fidèle à son esprit ?",
      r: "Friedman avait tort sur un point précis. La relation entre la masse monétaire et les prix s’est révélée trop instable à court et moyen terme pour qu’un objectif de croissance monétaire puisse guider la politique au jour le jour, notamment à cause des innovations financières et, en Suisse, des grands mouvements de capitaux liés au franc refuge. C’est pourquoi la BNS est passée en 2000 à une stratégie fondée sur une définition de la stabilité des prix, moins de 2 % d’inflation, et une prévision d’inflation. Mais l’esprit de Friedman reste présent, avec la priorité à la stabilité des prix, la responsabilité de la banque centrale dans l’inflation, l’importance de la crédibilité et des règles annoncées, et l’attention portée aux agrégats monétaires, que la BNS continue de suivre. Le succès suisse en matière d’inflation, y compris en 2022, doit beaucoup à cette tradition."
    },
    lectures: [
      ["Accessible", "Milton et Rose Friedman, La Liberté du choix, 1980."],
      ["Accessible", "Lanny Ebenstein, Milton Friedman: A Biography, 2007."],
      ["Intermédiaire", "Milton Friedman, Capitalisme et liberté, 1962, chapitres 1, 3 et 6."],
      ["Intermédiaire", "Jennifer Burns, Milton Friedman: The Last Conservative, 2023."],
      ["Recherche", "Milton Friedman, « The Role of Monetary Policy », American Economic Review, 1968 ; Milton Friedman et Anna Schwartz, A Monetary History of the United States, 1867-1960, 1963, chapitre 7."]
    ],
    decouvrir: {
      questions: [
        { q: "Selon Friedman, d’où vient toujours l’inflation ?",
          o: ["D’une création de monnaie plus rapide que la production", "D’une hausse des salaires imposée par les syndicats", "De chocs sur le prix du pétrole et des matières premières", "D’impôts trop élevés qui renchérissent les produits"], c: 0,
          e: "Pour lui, la monnaie est la clé de l’économie." },
        { q: "Lequel de ces combats Friedman a-t-il mené ?",
          o: ["La fin du service militaire obligatoire aux États-Unis", "La nationalisation des grandes banques américaines", "Le retour de l’étalon-or comme monnaie internationale", "Le contrôle des prix et des salaires par l’État"], c: 0,
          e: "Il défendait aussi les changes flexibles et des chèques pour choisir son école." }
      ],
      duree: 6,
      html: `
<h3>Le fils de la mercière</h3>
<p>Milton Friedman (1912-2006) naît à Brooklyn, quatrième enfant d’une famille d’immigrés pauvres. Sa mère tient bientôt une petite mercerie dans le New Jersey, et c’est grâce à une bourse qu’il entre à l’université. En 1932, l’Amérique est en pleine dépression et il hésite entre les mathématiques et l’économie. Il choisit la seconde, qui lui paraît plus utile, et part pour Chicago.</p>
<p>Il y enseignera pendant trente ans et recevra le prix Nobel en 1976. Mais on ne le croise pas seulement à l’université. Il écrit dans les journaux, conseille des politiciens et présente même une série télévisée. Il adore débattre, et il ne manque pas d’adversaires, car il défend une idée qui n’est pas à la mode : pendant que la plupart de ses collègues suivent <a href="#eco-keynes">Keynes</a>, il répète que la clé de l’économie, c’est la monnaie.</p>
${vieFriedman}
<h3>Tout est affaire de monnaie</h3>
<p>Avec Anna Schwartz, il reprend l’histoire de la Grande Dépression et désigne un coupable inattendu, la banque centrale américaine. Elle a laissé la quantité de monnaie baisser d’un tiers, et une crise grave est devenue une catastrophe. À l’inverse, si l’on crée de la monnaie plus vite que l’on ne produit, les prix montent. Pour Friedman, l’<a href="#c-inflation">inflation</a> n’a jamais d’autre origine.</p>
<p>Il s’attaque ensuite à une croyance bien commode, selon laquelle un peu plus d’inflation permettrait d’avoir moins de chômage. Cela marche un moment, admet-il. Puis les gens comprennent que les prix vont monter, demandent de meilleurs salaires, et le chômage revient à son taux « naturel », avec l’inflation en plus. La <a href="#c-courbe-phillips">courbe de Phillips</a>, qui oppose les deux, devient donc verticale à long terme. Dans les années 1970, les prix et le chômage augmentent en même temps, et beaucoup se disent qu’il avait raison.</p>
<h3>Admiré et contesté</h3>
<p>Friedman fait confiance au marché en toutes circonstances ou presque. Il défend les changes flexibles, des chèques pour que les parents choisissent l’école de leurs enfants, et la fin du service militaire obligatoire aux États-Unis. Ronald Reagan et Margaret Thatcher s’inspirent de ses idées, et en Suisse, la Banque nationale adopte dès 1975 une politique proche de ses conseils. La même année, il rencontre au Chili le général Pinochet pour lui parler d’inflation, ce qui lui sera vivement reproché.</p>
<h3>À retenir</h3>
<p>Friedman a remis la monnaie et la lutte contre l’inflation au centre de la politique économique.</p>`,
      quiz: [1, 2]
    },
    resumes: {
      vie: "De Brooklyn à Chicago, au prix Nobel et à la télévision.",
      epoque: "Le triomphe keynésien, puis la stagflation des années 1970.",
      pensee: "Sept étapes, de la méthode positive au libéralisme politique.",
      livres: "Des Essais d’économie positive à La Liberté du choix.",
      cas: "La fin de la conscription, le Chili, la responsabilité sociale de l’entreprise, la BNS.",
      objections: "La demande de monnaie instable, la méthode, la Grande Dépression, les coûts du libéralisme.",
      ecoles: "Knight et Simons, les monétaristes, Lucas, Bernanke, les banques centrales, Hayek.",
      source: "L’inflation est toujours et partout un phénomène monétaire.",
      quiz: "Cinq questions corrigées et une question sur la BNS.",
      lectures: "Cinq lectures classées par niveau."
    }
  };

  /* =====================================================================
     JOSEPH SCHUMPETER
     ===================================================================== */
  const vieSchumpeter = lifeline(1883, 1950, [
    [1883, "naissance en Moravie", true], [1911, "Théorie de l’évolution économique", false], [1919, "ministre des Finances", true], [1924, "faillite de sa banque", false],
    [1926, "deuils", true], [1932, "Harvard", false], [1942, "Capitalisme, socialisme et démocratie", true], [1950, "mort", false]
  ], "Joseph Schumpeter, 1883-1950", "Né la même année que Keynes, Schumpeter a été professeur, ministre, banquier ruiné, puis l’une des figures de Harvard. Sa monumentale Histoire de l’analyse économique paraît après sa mort, éditée par sa troisième femme, l’économiste Elizabeth Boody.");

  const innovations = fig(270, (() => {
    let s = `<text x="20" y="24" ${T}>Les cinq formes de l’innovation selon Schumpeter (1911)</text>`;
    s += cards([["Produit", "un bien nouveau ou une qualité nouvelle", "var(--note)"], ["Procédé", "une nouvelle méthode de production", "var(--note)"], ["Marché", "l’ouverture d’un débouché nouveau", "var(--gold)"], ["Ressource", "une nouvelle source de matières premières", "var(--gold)"], ["Organisation", "une nouvelle structure, comme un monopole ou sa rupture", "var(--plum)"]], 112, 200, 44);
    return s;
  })(), "L’innovation, pour Schumpeter, n’est pas l’invention. C’est la « réalisation de nouvelles combinaisons » par un entrepreneur. Elle peut porter sur bien plus que la technique. Le chemin de fer, la grande distribution ou l’ouverture d’un nouveau marché d’exportation sont autant d’innovations.", "Cinq cartes décrivant les formes d’innovation");

  const montres = fig(260, (() => {
    const L = 90, B = 200, w = 70, sc = 1.6;
    const data = [["1970", 90], ["1975", 70], ["1980", 45], ["1984", 32], ["1990", 34], ["2019", 57]];
    let s = `<text x="20" y="24" ${T}>Emplois dans l’horlogerie suisse (milliers, ordre de grandeur)</text>`;
    data.forEach(([y, v], i) => {
      const x = L + i * 88, h = v * sc;
      s += `<rect x="${x}" y="${B - h}" width="${w}" height="${h}" rx="4" style="fill:${i === 3 ? "var(--serial)" : i === 5 ? "var(--gold)" : "var(--note)"}"/>`;
      s += `<text x="${x + w / 2}" y="${B - h - 6}" text-anchor="middle" style="fill:var(--ink); font:700 12px 'Geist Mono', monospace">${v}</text>`;
      s += `<text x="${x + w / 2}" y="${B + 18}" text-anchor="middle" ${M}>${y}</text>`;
    });
    s += `<text x="20" y="244" ${S}>La montre à quartz détruit les deux tiers des emplois ; la Swatch (1983) et le luxe reconstruisent l’industrie.</text>`;
    return s;
  })(), "Ordres de grandeur d’après les statistiques de la Convention patronale de l’industrie horlogère suisse. La « crise du quartz » est un exemple type de destruction créatrice. Une innovation venue d’ailleurs détruit une industrie, qui renaît sous une autre forme grâce à de nouvelles combinaisons.", "Barres de l’emploi horloger suisse de 1970 à 2019");

  OEC.portraits["schumpeter"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Joseph Schumpeter (1883-1950), économiste autrichien installé à Harvard, a fait de l’innovation et de l’entrepreneur le moteur du capitalisme. Celui-ci est pour lui un processus de « destruction créatrice », qui renouvelle sans cesse les produits, les techniques et les entreprises.",
      "Il explique les cycles économiques par des vagues d’innovations, souligne le rôle du crédit bancaire dans le financement des nouveautés, et prédit dans Capitalisme, socialisme et démocratie (1942) que le capitalisme pourrait être victime de ses propres succès.",
      "Longtemps éclipsé par Keynes, il est aujourd’hui l’un des économistes les plus cités dans les débats sur l’innovation, la croissance et la concurrence, et l’inspirateur de la théorie de la croissance d’Aghion et Howitt, récompensée par le prix Nobel en 2025."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Joseph Alois Schumpeter naît le 8 février 1883 à Triesch, en Moravie, alors dans l’Empire austro-hongrois, aujourd’hui en République tchèque. Son père, industriel du textile, meurt quand il a quatre ans. Sa mère épouse en secondes noces un général de haut rang, ce qui permet au jeune Joseph d’entrer au Theresianum de Vienne, l’école de l’aristocratie impériale. À l’université de Vienne, il étudie le droit et l’économie auprès d’Eugen von Böhm-Bawerk. Il brille dans son séminaire, où figurent aussi Ludwig von <a href="#eco-mises">Mises</a> et le futur théoricien marxiste Otto Bauer.</p>
<p>Après un séjour en Angleterre et un passage comme avocat au tribunal mixte du Caire, il devient professeur à Czernowitz, aux confins de l’Empire, puis à Graz. Il publie à vingt-huit ans sa Théorie de l’évolution économique (1911). En 1919, le voici ministre des Finances de la jeune république autrichienne. L’aventure tourne court, et son gouvernement de coalition le renvoie au bout de sept mois. Il prend ensuite la présidence d’une banque privée, la Biedermann Bank, qui fait faillite en 1924, le laissant lourdement endetté pendant des années.</p>
${vieSchumpeter}
<p>En 1925, il devient professeur à Bonn. L’année suivante, il perd en quelques semaines sa mère et sa jeune épouse, Annie, morte en couches avec leur enfant. Il ne s’en remettra jamais tout à fait. En 1932, il rejoint l’université Harvard, qu’il ne quittera plus. Il y marque de nombreux étudiants, dont Paul <a href="#eco-samuelson">Samuelson</a>, et publie Business Cycles (1939) puis Capitalisme, socialisme et démocratie (1942). Il meurt le 8 janvier 1950, en laissant inachevée son Histoire de l’analyse économique.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Schumpeter grandit à Vienne, capitale d’un empire en plein essor industriel, où l’électricité, le chemin de fer et la chimie transforment l’économie. L’école autrichienne de Menger et de Böhm-Bawerk domine l’université, mais Schumpeter est aussi fasciné par l’équilibre général de <a href="#eco-walras">Walras</a>, qu’il juge la plus grande réalisation de la théorie économique. Il lit aussi <a href="#eco-marx">Marx</a> de près, et admire sa vision dynamique du capitalisme.</p>
<p>Un problème l’occupe. La théorie de l’équilibre décrit une économie qui se reproduit à l’identique, un « circuit », où les profits tendent vers zéro. Or le capitalisme réel est en mouvement permanent, avec des booms, des crises, des produits nouveaux et des fortunes qui se font et se défont. Il manque donc, à ses yeux, une théorie du changement économique venu de l’intérieur.</p>
<p>Plus tard, Schumpeter traverse l’effondrement de l’Empire, l’hyperinflation autrichienne, la Grande Dépression et la montée des économies dirigées. Son livre de 1942 se demande si le capitalisme peut survivre, et répond, de façon provocatrice, qu’il ne le pense pas.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. Le circuit et l’évolution</h4>
<p><b>La question.</b> D’où vient le changement dans une économie ?</p>
<p><b>Son raisonnement.</b> Schumpeter part d’une économie immobile, le « circuit », où chaque année se répète à l’identique, avec les mêmes biens et les mêmes méthodes. Dans ce monde sans surprise, il n’y a ni profit ni intérêt, seulement des salaires et des rentes de la terre. Le profit n’apparaît qu’avec l’innovation, et l’intérêt n’est pour lui qu’une part de ce profit. Le changement ne vient donc pas d’une croissance progressive, mais de ruptures introduites de l’intérieur de l’économie par des innovations.</p>
<p><b>Un exemple.</b> Ajoutez autant de diligences que vous voudrez, explique-t-il en substance, vous n’obtiendrez jamais un chemin de fer. Le chemin de fer n’est pas une diligence de plus, c’est une autre manière de transporter.</p>
<h4>2. L’innovation et l’entrepreneur</h4>
<p><b>La question.</b> Qui fait avancer l’économie ?</p>
<p><b>Son raisonnement.</b> L’innovation consiste à réaliser de « nouvelles combinaisons », un nouveau produit, un nouveau procédé, un nouveau marché, une nouvelle source de matières premières ou une nouvelle organisation. Celui qui les réalise, c’est l’entrepreneur, une figure distincte de l’inventeur, du gestionnaire et du capitaliste. Il est poussé par le désir de fonder un « royaume privé », la volonté de vaincre et la joie de créer, plus que par le seul calcul.</p>
<p><b>Un exemple.</b> Henry Ford n’invente ni l’automobile ni le travail à la chaîne. Il les combine en 1913 pour produire en masse une voiture que ses propres ouvriers peuvent acheter. C’est cette combinaison, et non l’invention, qui fait de lui un entrepreneur au sens de Schumpeter.</p>
${innovations}
<h4>3. Le crédit et le banquier</h4>
<p><b>La question.</b> Comment l’innovateur finance-t-il ses projets ?</p>
<p><b>Son raisonnement.</b> L’entrepreneur, en général, n’a pas les ressources nécessaires. C’est le banquier qui les lui avance, en créant du crédit, c’est-à-dire un pouvoir d’achat nouveau. Schumpeter fait du crédit bancaire une condition de l’innovation, et du banquier le gardien de l’économie de marché.</p>
<p><b>Un exemple.</b> Une jeune entreprise n’a ni épargne ni clients, mais le crédit lui permet d’acheter des machines et d’embaucher avant d’avoir vendu quoi que ce soit. Aujourd’hui, les fonds de capital-risque jouent souvent ce rôle pour les jeunes entreprises technologiques.</p>
<p><a href="#c-monnaie-endogene">Pour aller plus loin, la notice « Monnaie endogène », sur la création de monnaie par le crédit →</a></p>
<h4>4. Le profit et la destruction créatrice</h4>
<p><b>La question.</b> La concurrence, est-ce surtout une guerre des prix ?</p>
<p><b>Son raisonnement.</b> Non, répond Schumpeter. L’innovateur obtient un profit temporaire, une sorte de monopole, jusqu’à ce que les imitateurs le rattrapent. Au passage, les entreprises et les produits anciens disparaissent. C’est la destruction créatrice, « le fait essentiel du capitalisme ». La concurrence qui compte est celle des nouveaux produits et des nouvelles techniques.</p>
<p><b>Un exemple.</b> L’appareil photo numérique a fait disparaître la pellicule. Kodak, qui avait pourtant mis au point l’un des premiers appareils numériques en 1975, se déclare en faillite en 2012, en partie pour n’avoir pas su quitter à temps la pellicule, qui lui rapportait beaucoup.</p>
<p><a href="#c-destruction-creatrice">Pour aller plus loin, la notice « Destruction créatrice » →</a></p>
<h4>5. Les cycles</h4>
<p><b>La question.</b> Pourquoi l’économie avance-t-elle par vagues ?</p>
<p><b>Son raisonnement.</b> Les innovations n’arrivent pas à intervalles réguliers. Elles viennent par grappes, une innovation majeure en entraînant d’autres dans son sillage. Viennent alors des booms, suivis de dépressions pendant lesquelles l’économie absorbe les nouveautés et élimine les entreprises dépassées. Dans Business Cycles (1939), Schumpeter combine des cycles de durées différentes, jusqu’aux ondes longues d’une cinquantaine d’années repérées par Kondratiev.</p>
<p><b>Un exemple.</b> Au XIXe siècle, le chemin de fer entraîne l’acier, le charbon, la construction mécanique et les banques, puis une longue période où les excès d’investissement se liquident. L’électricité et l’automobile joueront le même rôle au début du XXe siècle.</p>
<p><a href="#c-cycles">Pour aller plus loin, la notice « Cycles économiques » →</a></p>
<h4>6. La grande entreprise et la fin de l’entrepreneur</h4>
<p><b>La question.</b> Qui innove au XXe siècle ?</p>
<p><b>Son raisonnement.</b> Dans Capitalisme, socialisme et démocratie (1942), Schumpeter observe que l’innovation se fait de plus en plus dans les laboratoires des grandes entreprises. Ces géants, accusés de monopole, sont à ses yeux les principaux moteurs du progrès, et il les défend. Mais l’entrepreneur héroïque perd son rôle, ce qui prépare la conclusion inquiète de son livre.</p>
<p><b>Un exemple.</b> Les laboratoires Bell, financés par le monopole du téléphone américain, inventent le transistor en 1947, base de toute l’électronique moderne. Un marché éclaté en petites entreprises aurait-il pu financer de telles recherches ? La question reste débattue.</p>
<p><a href="#c-concurrence-imparfaite">Pour aller plus loin, la notice « Monopole, oligopole et monopsone » →</a></p>
<h4>7. Le capitalisme peut-il survivre ?</h4>
<p><b>La question.</b> Le capitalisme peut-il mourir de ses succès ?</p>
<p><b>Son raisonnement.</b> Schumpeter répond oui, mais pas pour les raisons de Marx. Selon lui, le capitalisme ne s’effondrera pas sous le poids de ses échecs, mais sous celui de ses succès. Il crée une classe d’intellectuels critiques, affaiblit les institutions qui le protégeaient et rend l’entrepreneur superflu. Il pourrait céder la place à une forme de socialisme bureaucratique.</p>
<p><b>Un exemple.</b> Dans une grande entreprise, l’innovation est confiée à des équipes de salariés, et le propriétaire n’est plus qu’un actionnaire parmi d’autres, qui ne défend pas l’entreprise comme un fondateur défend la sienne. Pour Schumpeter, personne ne se battra longtemps pour un système que plus personne n’incarne. Jusqu’ici, l’histoire ne lui a pas donné raison sur ce point, mais le débat sur le pouvoir des actionnaires et des dirigeants salariés continue. Le même livre propose aussi une théorie de la démocratie, qui a marqué la science politique. Les partis s’y disputent les votes comme les entreprises se disputent les clients.</p>
<p><a href="#c-choix-public">Pour aller plus loin, la notice « Théorie des choix publics », qui prolonge cette idée →</a></p>` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>Théorie de l’évolution économique (1911).</b> Son premier grand livre, qui pose l’innovation, l’entrepreneur et le crédit au cœur du développement capitaliste. Le chapitre 2 est le plus important.</p>
<p><b>Business Cycles (1939).</b> Deux volumes de théorie et d’histoire des cycles depuis le XVIIIe siècle. Ils déçoivent à leur sortie, éclipsés par la Théorie générale de Keynes.</p>
<p><b>Capitalisme, socialisme et démocratie (1942).</b> Son livre le plus lu, brillant et provocateur, qui contient le célèbre chapitre 7 sur la destruction créatrice et une théorie de la démocratie.</p>
<p><b>Histoire de l’analyse économique (1954).</b> Une somme posthume de plus de mille pages, encore inégalée par son érudition, qui couvre la pensée économique depuis les Grecs.</p>` }
    ],
    cas: [
      { titre: "Le banquier ruiné", html: `
<p>En 1921, Schumpeter obtient une licence bancaire et devient président de la Biedermann Bank, à Vienne. Il investit aussi personnellement dans des entreprises, avec de l’argent emprunté. En 1924, l’échec d’une vaste spéculation contre le franc français provoque un krach à la Bourse de Vienne, suivi d’une crise bancaire. La banque fait faillite, et Schumpeter se retrouve avec des dettes considérables, qu’il remboursera pendant de longues années avec ses honoraires de conférences et d’articles. Le théoricien de l’entrepreneur a ainsi connu, à ses dépens, l’expérience de la destruction.</p>` },
      { titre: "Les trois ambitions", html: `
<p>Selon une anecdote souvent rapportée, Schumpeter aurait déclaré dans sa jeunesse qu’il voulait devenir le plus grand économiste du monde, le meilleur cavalier d’Autriche et le plus grand amant de Vienne. Plus tard, il aurait ajouté qu’il n’avait réalisé que deux de ces trois ambitions, sans préciser lesquelles. Vraie ou non, l’anecdote dit bien son goût de la provocation et de l’élégance, qui contrastait avec le sérieux de ses collègues de Harvard.</p>` },
      { titre: "La crise du quartz et la Swatch", html: `
<p>À la fin des années 1960, des montres électroniques à quartz, développées en partie en Suisse mais industrialisées par des entreprises japonaises et américaines, deviennent bien plus précises et moins chères que les montres mécaniques. L’industrie horlogère suisse s’effondre. L’emploi passe d’environ 90 000 personnes en 1970 à environ 30 000 au milieu des années 1980, soit une chute des deux tiers. En 1983, poussés par les banques, les deux principaux groupes, ASUAG et SSIH, fusionnent sur la base d’un rapport du consultant Nicolas G. Hayek. La même année, leur filiale ETA lance la Swatch, une montre à quartz bon marché fabriquée de manière très automatisée, mise au point par les ingénieurs Elmar Mock et Jacques Müller sous la direction d’Ernst Thomke. Hayek prend la tête du groupe en 1985 et l’oriente aussi vers le luxe. C’est une illustration presque parfaite de la destruction créatrice et des nouvelles combinaisons de Schumpeter.</p>` },
      { titre: "Le duel avec Keynes", html: `
<p>Schumpeter et Keynes sont nés la même année, en 1883. Mais en 1936, la Théorie générale éclipse tout, y compris Business Cycles, publié trois ans plus tard. Schumpeter reproche à Keynes une théorie de court terme, centrée sur la demande, qui ignore l’innovation et le changement. Dans sa notice nécrologique de Keynes (1946), il lui rend hommage tout en critiquant ses conclusions politiques, tirées de modèles trop simples. Dans son Histoire de l’analyse économique (1954), il appellera ce travers le « vice ricardien ». Cette rivalité entre une économie vue par la demande et une économie vue par l’innovation traverse encore la macroéconomie.</p>` }
    ],
    objections: `
<h4>1. L’innovation est aussi le fait des petites entreprises</h4>
<p>Le jeune Schumpeter de 1911 voyait dans l’entrepreneur individuel le moteur du progrès. Celui de 1942 voit les grandes entreprises. Les études empiriques ne tranchent pas. Les grandes entreprises dépensent plus en recherche, mais les innovations radicales viennent souvent de nouvelles entreprises, comme dans l’informatique.</p>
<h4>2. Une prédiction démentie</h4>
<p>Le capitalisme n’a pas cédé la place au socialisme. Au contraire, l’entrepreneur est revenu au centre de l’économie avec la révolution numérique, et les économies planifiées se sont effondrées. Pour ses critiques, Schumpeter a sous-estimé la capacité de renouvellement du capitalisme, qu’il décrivait pourtant mieux que quiconque.</p>
<h4>3. Le coût humain de la destruction</h4>
<p>La destruction créatrice fait des perdants, des travailleurs licenciés aux régions industrielles en déclin. Schumpeter s’intéresse peu à leur sort. Les études sur les travailleurs licenciés montrent des pertes de revenus durables (<a href="#c-hysterese">voir hystérèse</a>).</p>
<h4>4. Une théorie difficile à formaliser</h4>
<p>Les économistes ont longtemps négligé Schumpeter parce que ses idées se prêtaient mal aux modèles mathématiques. Il a fallu attendre les années 1990 pour que Philippe Aghion et Peter Howitt en proposent une formalisation rigoureuse.</p>`,
    ecoles: `
<p><b>Böhm-Bawerk</b> et <b><a href="#eco-walras">Walras</a></b> sont ses grandes références ; il dialogue toute sa vie avec <b><a href="#eco-marx">Marx</a></b>.</p>
<p><b>Les économistes évolutionnistes</b>, Richard Nelson et Sidney Winter (1982), développent une théorie néo-schumpetérienne du changement technique.</p>
<p><b>Philippe Aghion</b> et <b>Peter Howitt</b> formalisent la croissance par destruction créatrice (1992) ; leurs travaux sont récompensés par le prix Nobel en 2025.</p>
<p><b>Christopher Freeman</b> et <b>Carlota Perez</b> reprennent les ondes longues liées aux révolutions technologiques.</p>
<p><b>Les théoriciens de la démocratie</b>, comme Anthony Downs, s’inspirent de sa conception de la démocratie comme compétition.</p>
<p><b>Les politiques d’innovation</b>, des agences de soutien aux start-up aux politiques de concurrence, se réclament souvent de lui.</p>`,
    source: {
      titre: "Joseph Schumpeter, Capitalisme, socialisme et démocratie, 1942, chapitre 7",
      texte: "Ce processus de destruction créatrice constitue la donnée fondamentale du capitalisme : c’est en elle que consiste, en dernière analyse, le capitalisme, et toute entreprise capitaliste doit, bon gré mal gré, s’y adapter.",
      notes: `
<p><b>Le contexte.</b> Juste avant, Schumpeter décrit l’histoire des révolutions industrielles, du rouet à la filature mécanique, de la diligence à l’avion. Le capitalisme est par nature une forme de changement économique, qui ne peut jamais être stationnaire.</p>
<p><b>Contre la concurrence des manuels.</b> Schumpeter en tire que les économistes regardent la mauvaise concurrence, celle des prix entre produits identiques. La concurrence qui compte vient de la marchandise nouvelle, de la technique nouvelle, de la source d’approvisionnement nouvelle, qui frappe non les marges, mais l’existence même des entreprises.</p>
<p><b>Une expression empruntée.</b> L’idée de destruction créatrice a des antécédents chez Marx et chez le sociologue Werner Sombart, mais c’est Schumpeter qui en a fait le concept central d’une théorie du capitalisme.</p>`
    },
    quiz: [
      { q: "Quelle différence Schumpeter fait-il entre invention et innovation ?",
        o: ["L’invention est le fait des entreprises, l’innovation celui des savants", "L’innovation est une nouvelle combinaison mise en œuvre par un entrepreneur", "L’innovation désigne uniquement les nouveaux produits, pas les méthodes", "L’invention compte davantage, car elle seule crée de la croissance"], c: 1,
        e: "Un inventeur n’est pas forcément un entrepreneur." },
      { q: "Quel rôle Schumpeter donne-t-il au banquier ?",
        o: ["Il prête l’épargne des ménages aux entreprises existantes", "Il crée le crédit qui permet à l’entrepreneur d’innover", "Il fixe les prix du marché en accord avec les producteurs", "Il dirige lui-même les innovations et en tire les profits"], c: 1,
        e: "Le crédit bancaire est la condition de l’innovation." },
      { q: "Pourquoi le capitalisme pourrait-il disparaître selon Capitalisme, socialisme et démocratie ?",
        o: ["À cause de ses échecs et de la misère croissante des ouvriers", "À cause de ses succès, qui rendent l’entrepreneur superflu", "À cause de guerres entre grandes puissances qui ruinent l’industrie", "À cause d’une inflation qui détruit l’épargne des ménages"], c: 1,
        e: "Une réponse provocatrice, différente de celle de Marx." },
      { q: "Quelle fonction Schumpeter a-t-il exercée en Autriche en 1919 ?",
        o: ["Chancelier", "Ministre des Finances", "Gouverneur de la banque centrale", "Ambassadeur"], c: 1,
        e: "Pendant sept mois, dans un gouvernement de coalition." },
      { q: "Quel produit lancé en 1983 symbolise la renaissance de l’horlogerie suisse après la crise du quartz ?",
        o: ["La Rolex Submariner", "La Swatch", "La montre à quartz Beta 21", "La montre de poche"], c: 1,
        e: "Une montre à quartz bon marché, fabriquée de manière très automatisée." }
    ],
    ouverte: {
      q: "La Suisse est classée depuis des années en tête des indices mondiaux d’innovation. Est-ce le fait de grands groupes, comme le pensait le Schumpeter de 1942, ou d’entrepreneurs, comme celui de 1911 ?",
      r: "Les deux, ce qui donne raison aux deux Schumpeter. Une grande partie des dépenses de recherche et des brevets suisses vient de grands groupes, notamment dans la pharmacie, la chimie, l’alimentation et la machine, qui disposent de laboratoires puissants et routinisent l’innovation. Mais la Suisse compte aussi un tissu dense de petites et moyennes entreprises très spécialisées, souvent leaders mondiaux de niches, et un nombre croissant de jeunes entreprises issues des écoles polytechniques fédérales de Zurich et de Lausanne. Les indices d’innovation mesurent surtout les dépenses de recherche, les brevets, la qualité des universités et l’environnement institutionnel, des forces où la Suisse excelle. Le point faible souvent relevé est la difficulté pour les jeunes entreprises suisses de grandir et de trouver du capital-risque, ce qui rejoint l’importance que Schumpeter accordait au crédit et au financement des entrepreneurs."
    },
    lectures: [
      ["Accessible", "Thomas McCraw, Prophet of Innovation: Joseph Schumpeter and Creative Destruction, 2007."],
      ["Accessible", "Philippe Aghion, Céline Antonin et Simon Bunel, Le Pouvoir de la destruction créatrice, 2020."],
      ["Intermédiaire", "Joseph Schumpeter, Capitalisme, socialisme et démocratie, 1942, chapitres 5 à 8 et 22."],
      ["Intermédiaire", "Richard Swedberg, Schumpeter: A Biography, 1991."],
      ["Recherche", "Joseph Schumpeter, Théorie de l’évolution économique, 1911, chapitre 2 ; Philippe Aghion et Peter Howitt, « A Model of Growth through Creative Destruction », Econometrica, 1992."]
    ],
    decouvrir: {
      questions: [
        { q: "Pour Schumpeter, qu’est-ce qui compte avant tout dans l’économie ?",
          o: ["L’innovation", "La demande des ménages", "La quantité de monnaie", "Les droits de douane"], c: 0,
          e: "Né la même année que Keynes, il propose une vision très différente de la sienne." },
        { q: "Dans la destruction créatrice, que se passe-t-il après les profits de l’entrepreneur innovant ?",
          o: ["D’autres l’imitent, et les anciennes entreprises disparaissent", "Il conserve durablement son avantage sur ses concurrents", "L’État nationalise son entreprise pour préserver l’emploi", "Les prix montent sans fin, car la demande dépasse l’offre"], c: 0,
          e: "C’est, selon lui, « le fait essentiel du capitalisme »." }
      ],
      duree: 6,
      html: `
<h3>Un ministre, une faillite et beaucoup d’idées</h3>
<p>Joseph Schumpeter (1883-1950) a longtemps semblé réussir tout ce qu’il entreprenait. Né en Moravie, dans l’Empire austro-hongrois, il grandit parmi les jeunes aristocrates de Vienne, publie à vingt-huit ans un livre important et devient ministre des Finances de l’Autriche à trente-six ans. La suite est moins glorieuse. Son gouvernement le renvoie au bout de sept mois, et la banque qu’il préside ensuite fait faillite en 1924, le laissant couvert de dettes. Deux ans plus tard, il perd en quelques semaines sa mère, sa jeune épouse et leur enfant.</p>
<p>Il finit par trouver refuge à l’université Harvard, en 1932, et n’en partira plus. Né la même année que <a href="#eco-keynes">Keynes</a>, il voit l’économie tout autrement : ce qui la fait avancer, ce n’est pas la demande, c’est l’innovation.</p>
${vieSchumpeter}
<h3>Celui qui ose</h3>
<p>Son héros est l’entrepreneur, qui n’est pas forcément un inventeur. Beaucoup d’inventions dorment dans un tiroir. L’entrepreneur, lui, ose les mettre sur le marché : il lance un nouveau produit, essaie une autre méthode ou trouve des clients auxquels personne n’avait pensé, souvent avec l’argent d’une banque. Schumpeter parle de « nouvelles combinaisons ».</p>
<p>Si l’idée est bonne, les profits arrivent, et les imitateurs avec eux. Les entreprises qui n’ont rien vu venir perdent leurs clients, puis disparaissent. Ce mouvement, dans lequel on ne construit du neuf qu’en démolissant de l’ancien, s’appelle la <a href="#c-destruction-creatrice">destruction créatrice</a>, et c’est à ses yeux « le fait essentiel du capitalisme ». On y gagne de nouveaux produits, mais cela console rarement ceux qui viennent de perdre leur emploi.</p>
${montres}
<h3>La montre suisse a failli s’arrêter</h3>
<p>La Suisse en a fait l’expérience. Dans les années 1970, la montre à quartz bouleverse le marché, et l’horlogerie suisse perd les deux tiers de ses emplois. On la croit condamnée, et elle se relève pourtant grâce à de nouvelles combinaisons, la Swatch d’abord, le luxe ensuite. On y voit souvent une illustration de la théorie de Schumpeter.</p>
<h3>À retenir</h3>
<p>Pour Schumpeter, le capitalisme ne reste jamais en place : il avance en remplaçant sans cesse l’ancien par le nouveau.</p>`,
      quiz: [0, 4]
    },
    resumes: {
      vie: "De Moravie à Harvard : professeur, ministre, banquier ruiné.",
      epoque: "Vienne, l’équilibre de Walras et la question du changement.",
      pensee: "Sept étapes, du circuit à la survie du capitalisme.",
      livres: "De la Théorie de l’évolution économique à l’Histoire de l’analyse économique.",
      cas: "Le banquier ruiné, les trois ambitions, la crise du quartz, le duel avec Keynes.",
      objections: "Petites ou grandes entreprises, une prédiction démentie, les perdants, la formalisation.",
      ecoles: "Böhm-Bawerk, Walras et Marx, les évolutionnistes, Aghion et Howitt, Freeman et Perez.",
      source: "La destruction créatrice, donnée fondamentale du capitalisme.",
      quiz: "Cinq questions corrigées et une question sur l’innovation en Suisse.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
  // la figure de l’horlogerie figure aussi dans les épisodes
  OEC.portraits["schumpeter"].cas[2].html += montres;
})();
