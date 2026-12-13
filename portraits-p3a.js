/* Œconomia — portraits longs, lot 3 (a) : Thomas Malthus, Jean-Baptiste Say */
(function () {
  const { T, S, M, fig, arrow, lifeline } = OEC.pfx;
  const LABELS = { cas: "Épisodes marquants", objections: "Critiques et adversaires", ecoles: "Héritiers et postérité" };

  /* =====================================================================
     THOMAS MALTHUS
     ===================================================================== */
  const vieMalthus = lifeline(1766, 1834, [
    [1766, "naissance dans le Surrey", true], [1788, "Cambridge, mathématiques", false], [1789, "pasteur anglican", true], [1798, "Essai sur la population", false],
    [1803, "deuxième édition", true], [1805, "premier professeur d’économie", false], [1820, "Principes d’économie", true], [1834, "mort à Bath", false]
  ], "Thomas Robert Malthus, 1766-1834", "Pasteur de l’Église anglicane, puis premier professeur d’économie politique d’Angleterre au collège de la Compagnie des Indes orientales, Malthus révise son Essai jusqu’à la sixième édition, en 1826, en l’enrichissant de données venues du monde entier.");

  const progressions = fig(300, (() => {
    const L = 80, B = 240, w = 34, sc = 3.2;
    const pop = [1, 2, 4, 8, 16, 32, 64], sub = [1, 2, 3, 4, 5, 6, 7];
    let s = `<text x="20" y="24" ${T}>Les deux progressions de Malthus, par périodes de 25 ans (indice 1 au départ)</text>`;
    pop.forEach((p, i) => {
      const x = L + i * 76, hp = Math.min(p, 60) * sc, hs = sub[i] * sc;
      s += `<rect x="${x}" y="${B - hp}" width="${w}" height="${hp}" rx="3" style="fill:var(--serial)"/>`;
      s += `<rect x="${x + w + 4}" y="${B - hs}" width="${w}" height="${hs}" rx="3" style="fill:var(--note)"/>`;
      s += `<text x="${x + w / 2}" y="${B - hp - 6}" text-anchor="middle" style="fill:var(--serial); font:700 11px 'Geist Mono', monospace">${p}</text>`;
      s += `<text x="${x + w * 1.5 + 4}" y="${B - hs - 6}" text-anchor="middle" style="fill:var(--note); font:700 11px 'Geist Mono', monospace">${sub[i]}</text>`;
      s += `<text x="${x + w + 2}" y="${B + 18}" text-anchor="middle" ${M}>${i * 25} ans</text>`;
    });
    s += `<rect x="${L}" y="40" width="12" height="12" style="fill:var(--serial)"/><text x="${L + 18}" y="50" ${S}>population sans frein : progression géométrique</text>`;
    s += `<rect x="${L}" y="58" width="12" height="12" style="fill:var(--note)"/><text x="${L + 18}" y="68" ${S}>subsistances : progression arithmétique</text>`;
    s += `<text x="20" y="286" ${S}>Après 150 ans, 64 contre 7 : l’écart doit être comblé par des « freins », la misère ou la contrainte morale.</text>`;
    return s;
  })(), "Le raisonnement de l’Essai de 1798, sous forme chiffrée. Malthus s’appuie sur l’exemple des colonies américaines, où la population doublait en vingt-cinq ans. La progression arithmétique des subsistances est une hypothèse plus qu’une observation ; la dernière barre de population est tronquée pour rester dans le cadre.", "Barres comparant croissance géométrique de la population et arithmétique des subsistances");

  const transition = fig(290, (() => {
    const L = 70, R = 600, B = 220, X = (t) => L + t * (R - L) / 10, Y = (v) => B - v * 4;
    let s = `<text x="20" y="24" ${T}>La transition démographique, que Malthus n’a pas vue venir (schéma)</text>`;
    const nat = (t) => t < 4 ? 40 : t < 8 ? 40 - (t - 4) * 7 : 12;
    const mort = (t) => t < 2 ? 38 : t < 6 ? 38 - (t - 2) * 7 : 10;
    let d1 = "", d2 = ""; for (let t = 0; t <= 10.001; t += 0.1) { d1 += `${t === 0 ? "M" : "L"} ${X(t)} ${Y(nat(t))} `; d2 += `${t === 0 ? "M" : "L"} ${X(t)} ${Y(mort(t))} `; }
    s += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" style="stroke:var(--ink-soft)"/>`;
    s += `<path d="${d1}" style="fill:none; stroke:var(--note); stroke-width:2.6"/><path d="${d2}" style="fill:none; stroke:var(--serial); stroke-width:2.6; stroke-dasharray:6 4"/>`;
    s += `<text x="${X(0.2)}" y="${Y(40) - 10}" style="fill:var(--note); font:700 12px Geist, sans-serif">natalité</text>`;
    s += `<text x="${X(0.2)}" y="${Y(38) + 22}" style="fill:var(--serial); font:700 12px Geist, sans-serif">mortalité</text>`;
    [[1, "1. régime ancien"], [4, "2. la mortalité baisse"], [7, "3. la natalité suit"], [9.2, "4. régime moderne"]].forEach(([t, l]) => (s += `<text x="${X(t)}" y="${B + 20}" text-anchor="middle" ${S}>${l}</text>`));
    s += `<text x="20" y="270" ${S}>Entre les deux courbes, la population croît vite ; puis la croissance ralentit quand les familles ont moins d’enfants.</text>`;
    return s;
  })(), "Les pays européens, puis la plupart des pays du monde, ont connu cette transition. La mortalité baisse d’abord, grâce à l’alimentation et à l’hygiène, puis la natalité recule à son tour, avec l’urbanisation, l’éducation des femmes et la contraception. La population se stabilise sans passer par la misère généralisée que Malthus annonçait.", "Deux courbes de natalité et de mortalité qui baissent successivement");

  OEC.portraits["malthus"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Thomas Robert Malthus (1766-1834), pasteur anglican et premier professeur d’économie politique d’Angleterre, est célèbre pour son Essai sur le principe de population (1798) : la population tend à croître plus vite que les subsistances, et cet écart est corrigé par la misère et le vice, ou par la « contrainte morale ».",
      "Il est aussi un économiste original, qui défend contre Ricardo la possibilité d’une insuffisance générale de la demande. Keynes verra en lui un précurseur de la demande effective.",
      "Ses prédictions démographiques ont été démenties par la révolution agricole et la transition démographique, mais le « malthusianisme » reste une référence dans les débats sur la population, les ressources et l’environnement. La lecture de son Essai a mis Darwin sur la voie de la sélection naturelle."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Thomas Robert Malthus naît le 13 février 1766 au Rookery, une maison de campagne près de Dorking, dans le Surrey. Son père, Daniel Malthus, est un gentleman cultivé, passionné par les idées de progrès des Lumières et admirateur de Rousseau, qu’il a reçu chez lui. Le jeune Robert, né avec un bec-de-lièvre qui gênera toujours son élocution, est éduqué à domicile puis à l’académie dissidente de Warrington. Il étudie les mathématiques au Jesus College de Cambridge, dont il sort brillamment en 1788.</p>
<p>Ordonné pasteur de l’Église anglicane, il devient vicaire à Okewood, dans le Surrey, où il observe la pauvreté rurale. Au fil de ses conversations avec son père, il conteste l’optimisme des penseurs qui, comme William Godwin en Angleterre et Condorcet en France, annoncent une perfectibilité indéfinie de l’humanité. Il rassemble ses objections dans un essai publié anonymement en 1798, l’Essai sur le principe de population. Le livre fait scandale et rend son auteur célèbre.</p>
${vieMalthus}
<p>Il voyage ensuite en Scandinavie et en Russie pour rassembler des données, puis en France et en Suisse. En 1803 paraît une deuxième édition, très augmentée, qui ajoute la « contrainte morale » aux freins à la population. En 1804, il épouse Harriet Eckersall, avec qui il a trois enfants. En 1805, il devient professeur d’histoire et d’économie politique au collège de la Compagnie des Indes orientales, à Haileybury, le premier poste de ce genre en Angleterre. Il publie en 1820 ses Principes d’économie politique, débat pendant des années avec son ami <a href="#eco-ricardo">Ricardo</a> et participe en 1821 à la fondation du Political Economy Club. Il meurt à Bath le 29 décembre 1834.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Malthus écrit au lendemain de la Révolution française, dans une Angleterre inquiète. La population augmente rapidement, les mauvaises récoltes de la fin des années 1790 font flamber le prix du pain, et les guerres contre la France pèsent sur l’économie. Dans le cadre des « lois sur les pauvres », ce sont les paroisses qui financent l’assistance, et la facture augmente fortement, notamment avec le système de Speenhamland, qui complète les salaires selon le prix du pain et la taille des familles.</p>
<p>Pour les penseurs radicaux, Godwin et Condorcet, la misère vient des mauvaises institutions, et une société plus juste l’abolirait. Malthus répond qu’une loi naturelle, la tendance de la population à dépasser les subsistances, rendrait toute société égalitaire instable. Sans propriété et sans responsabilité familiale, dit-il, la population exploserait et la misère reviendrait.</p>
<p>Malthus écrit aussi au moment où commence la révolution industrielle. Personne, autour de lui, ne sait encore que la productivité agricole et industrielle va augmenter comme jamais auparavant. Les données qu’il rassemble, elles, décrivent des sociétés où le niveau de vie de la majorité est resté, pendant des siècles, proche de la subsistance.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. Deux postulats</h4>
<p><b>La question.</b> La population peut-elle croître sans limite ?</p>
<p><b>Son raisonnement.</b> L’Essai sur le principe de population part de deux postulats. La nourriture est nécessaire à l’existence de l’homme, et la passion entre les sexes est nécessaire et restera à peu près ce qu’elle est. Malthus en tire un « principe de population », selon lequel la capacité de la population à s’accroître est infiniment plus grande que celle de la terre à produire des subsistances.</p>
<p><b>Un exemple.</b> Godwin imagine une société égalitaire où chacun mangerait à sa faim. Malthus répond que, dans une telle société, les familles s’agrandiraient, la nourriture viendrait à manquer et la misère reviendrait. Aucune réforme, conclut-il, ne peut la supprimer si la population croît plus vite que la nourriture.</p>
<h4>2. Les deux progressions</h4>
<p><b>La question.</b> Pourquoi la population risque-t-elle de dépasser la nourriture ?</p>
<p><b>Son raisonnement.</b> Sans frein, la population croît selon une progression géométrique et double tous les vingt-cinq ans, comme dans les colonies américaines. Les subsistances, au mieux, croissent selon une progression arithmétique, car les terres fertiles sont limitées et chaque nouvelle terre rapporte moins que la précédente.</p>
<p><b>Un exemple.</b> La population suit 1, 2, 4, 8, 16, la nourriture 1, 2, 3, 4, 5. Au bout de deux siècles, calcule Malthus, la population serait aux subsistances comme 256 est à 9. Un tel écart ne peut pas durer. Il doit se refermer, d’une manière ou d’une autre.</p>
<p><a href="#c-rente">Pour aller plus loin, la notice « Rente différentielle », qui explique les rendements décroissants de la terre →</a></p>
${progressions}
<h4>3. Les freins</h4>
<p><b>La question.</b> Comment l’écart entre population et nourriture se referme-t-il ?</p>
<p><b>Son raisonnement.</b> Par des « freins ». Les freins « positifs », qui n’ont rien de bon malgré leur nom, agissent sur la population déjà née et augmentent la mortalité, par les famines, les épidémies, les guerres et la misère. Les freins préventifs réduisent la natalité. En 1798, Malthus les associe surtout au vice. À partir de 1803, il ajoute la « contrainte morale », c’est-à-dire le mariage tardif et la chasteté avant le mariage. Pasteur anglican, Malthus rejette la contraception.</p>
<p><b>Un exemple.</b> Dans l’Europe d’avant la révolution industrielle, une mauvaise récolte faisait bondir à la fois le prix du pain et la mortalité. En France, la famine de 1693-1694 tue plus d’un million de personnes.</p>
<h4>4. La critique des lois sur les pauvres</h4>
<p><b>La question.</b> Aider les pauvres réduit-il la pauvreté ?</p>
<p><b>Son raisonnement.</b> Pour Malthus, l’assistance permet aux pauvres de nourrir des familles plus nombreuses. Elle augmente donc la population sans augmenter la nourriture, et finit par faire monter le prix du pain pour tous. Il propose d’abolir peu à peu le droit à l’assistance pour les enfants nés après une certaine date.</p>
<p><b>Un exemple.</b> Ces idées pèsent sur la réforme de la loi sur les pauvres de 1834, qui généralise les sinistres « workhouses ». Les paroisses sont regroupées, et l’aide n’est plus accordée qu’en échange d’un enfermement et d’un travail pénible. Dickens en fait le procès dans Oliver Twist, publié à partir de 1837.</p>
<p><a href="#c-alea-moral">Pour aller plus loin, la notice « Aléa moral », qui étudie les effets d’une protection sur les comportements →</a></p>
<h4>5. La rente et les Corn Laws</h4>
<p><b>La question.</b> Faut-il protéger l’agriculture nationale ?</p>
<p><b>Son raisonnement.</b> Malthus formule en 1815, en même temps que Ricardo et Edward West, la théorie de la rente différentielle. Mais il en tire une conclusion opposée à celle de Ricardo et défend les Corn Laws, qui freinent les importations de blé, au nom de la sécurité alimentaire. Il ajoute que les propriétaires fonciers, dont la rente est ainsi protégée, dépensent leurs revenus et soutiennent la demande, une idée qu’il développera plus tard.</p>
<p><b>Un exemple.</b> Malthus pense aux guerres contre la France, pendant lesquelles les importations de blé étaient incertaines et chères. Un pays qui dépend du blé étranger, craint-il, est à la merci de la prochaine guerre.</p>
<p><a href="#c-rente">Pour aller plus loin, la notice « Rente différentielle » →</a></p>
<h4>6. La demande effective</h4>
<p><b>La question.</b> Une économie peut-elle produire trop ?</p>
<p><b>Son raisonnement.</b> Dans ses Principes (1820), Malthus soutient, contre Ricardo et Say, qu’une surproduction générale est possible. Si les capitalistes épargnent trop, la demande ne suffit plus à acheter la production. D’où, à ses yeux, le rôle utile de la consommation des propriétaires fonciers et des dépenses publiques.</p>
<p><b>Un exemple.</b> Après 1815, la fin des guerres provoque au Royaume-Uni une crise de débouchés et un chômage massif. Malthus y voit une insuffisance de la demande. Plus d’un siècle plus tard, en 1933, Keynes regrettera que Ricardo l’ait emporté sur ce point, et que l’économie du XIXe siècle ne soit pas partie de Malthus.</p>
<p><a href="#c-demande-effective">Pour aller plus loin, la notice « Demande effective » →</a></p>
<h4>7. Ce que Malthus n’a pas vu</h4>
<p><b>La question.</b> Malthus avait-il raison ?</p>
<p><b>Son raisonnement.</b> Il décrit bien les sociétés préindustrielles, où les gains de productivité se transformaient en hausse de la population plutôt qu’en hausse durable du niveau de vie. Mais il n’a anticipé ni la révolution agricole et industrielle, qui a permis de nourrir une population multipliée, ni la transition démographique, qui a vu les familles choisir d’avoir moins d’enfants.</p>
<p><b>Un exemple.</b> Depuis 1800, la population mondiale a été multipliée par huit environ, et la nourriture disponible par habitant a pourtant augmenté. Dans la plupart des pays riches, les femmes ont aujourd’hui moins de deux enfants en moyenne.</p>
<p><a href="#c-modele-solow">Pour aller plus loin, la notice « Croissance et modèle de Solow » →</a></p>
${transition}` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>Essai sur le principe de population (1798).</b> La première édition, anonyme, courte et polémique, écrite contre Godwin et Condorcet. C’est la plus lue et la plus vivante.</p>
<p><b>Essai sur le principe de population, deuxième édition (1803).</b> Un ouvrage presque nouveau, quatre fois plus long, nourri d’observations historiques et géographiques sur de nombreux pays, qui ajoute la contrainte morale. Malthus le révisera jusqu’à la sixième édition, en 1826.</p>
<p><b>Recherches sur la nature et le progrès de la rente (1815).</b> Une brochure où il formule la théorie de la rente différentielle.</p>
<p><b>Principes d’économie politique (1820).</b> Son traité, où il défend la possibilité de la surproduction générale et le rôle de la demande. Longtemps négligé, il sera réhabilité par Keynes.</p>
<p><b>Définitions en économie politique (1827).</b> Un petit livre sur la nécessité de définir rigoureusement les termes économiques, qui témoigne de son souci de méthode.</p>` }
    ],
    cas: [
      { titre: "Darwin lit Malthus", html: `
<p>En septembre 1838, Charles Darwin lit « pour se distraire » l’Essai sur le principe de population. Il est frappé par l’idée que les êtres vivants produisent beaucoup plus de descendants que les ressources ne peuvent en nourrir, et en tire l’intuition de la sélection naturelle. Dans cette lutte pour l’existence, les variations favorables tendent à être préservées. Alfred Russel Wallace, codécouvreur de la sélection naturelle, connaîtra la même illumination en se souvenant de Malthus. Un essai d’économie politique se trouve ainsi aux sources de l’une des plus grandes théories scientifiques.</p>` },
      { titre: "Le piège malthusien dans l’histoire", html: `
<p>Les historiens de l’économie, comme Gregory Clark dans A Farewell to Alms (2007), soutiennent que Malthus a très bien décrit le monde d’avant 1800. Selon eux, pendant des millénaires, le revenu moyen par habitant est resté à peu près stable. Chaque progrès technique ou chaque bonne récolte se traduisait par une hausse de la population, qui ramenait le niveau de vie vers la subsistance. Après la peste noire de 1348, qui tue un tiers de la population européenne, les salaires réels augmentent fortement, faute de bras. Ce « piège malthusien » n’est rompu qu’avec la révolution industrielle.</p>` },
      { titre: "L’initiative Ecopop, 2014", html: `
<p>En novembre 2014, les Suisses votent sur l’initiative « Halte à la surpopulation – Oui à la préservation durable des ressources naturelles », dite Ecopop. Elle voulait limiter l’accroissement de la population résidente dû à l’immigration à 0,2 % par an, et consacrer une partie de l’aide au développement à la planification familiale volontaire. Ses promoteurs invoquaient la pression sur les paysages, les ressources et le climat, dans une logique proche du néo-malthusianisme. L’initiative est rejetée par environ 74 % des votants et par tous les cantons.</p>` },
      { titre: "La « bombe P » et la révolution verte", html: `
<p>En 1968, le biologiste américain Paul Ehrlich publie La Bombe P, qui annonce des famines massives dans les années 1970 et 1980 à cause de la surpopulation. Ses prédictions ne se réalisent pas. La « révolution verte », avec des variétés de blé et de riz à haut rendement développées notamment par Norman Borlaug, prix Nobel de la paix 1970, multiplie la production agricole. En 1980, l’économiste Julian Simon parie avec Ehrlich que le prix de cinq métaux baissera en dix ans. Dix ans plus tard, Simon empoche la mise. Le débat entre malthusiens et optimistes se poursuit aujourd’hui à propos du climat.</p>` }
    ],
    objections: `
<h4>1. Le progrès technique</h4>
<p>La production agricole a augmenté bien plus vite que la progression arithmétique supposée par Malthus, grâce à la mécanisation, aux engrais et à la sélection des semences. La population mondiale a été multipliée par huit depuis 1800, tandis que la nourriture disponible par personne a augmenté.</p>
<h4>2. La transition démographique</h4>
<p>Contrairement à ce que prévoyait Malthus, l’enrichissement a conduit à une baisse de la natalité. Dans les pays riches, et désormais dans une grande partie du monde, la fécondité est inférieure au seuil de remplacement des générations, et le problème est devenu le vieillissement.</p>
<h4>3. Marx et la critique sociale</h4>
<p><a href="#eco-marx">Marx</a> qualifie Malthus de « plagiaire » et d’apologiste des classes dominantes. Pour lui, la misère ne viendrait pas d’une loi naturelle, mais du capitalisme, qui crée une armée de réserve de chômeurs. La critique malthusienne des aides aux pauvres a servi à justifier des politiques dures.</p>
<h4>4. Le néo-malthusianisme contesté</h4>
<p>Les politiques de contrôle des naissances inspirées du malthusianisme ont parfois été coercitives, comme les stérilisations forcées en Inde dans les années 1970 ou la politique de l’enfant unique en Chine. Amartya <a href="#eco-sen">Sen</a> soutient que le développement, l’éducation des femmes et la démocratie réduisent la natalité plus efficacement et plus humainement que la contrainte.</p>`,
    ecoles: `
<p><b><a href="#eco-ricardo">Ricardo</a></b> intègre le principe de population à sa théorie des salaires et de la rente.</p>
<p><b>Charles Darwin</b> et <b>Alfred Russel Wallace</b> en tirent l’idée de la sélection naturelle.</p>
<p><b>Les néo-malthusiens</b> du XIXe siècle, comme Francis Place, défendent la contraception, que Malthus rejetait.</p>
<p><b><a href="#eco-keynes">Keynes</a></b> le réhabilite comme précurseur de la demande effective.</p>
<p><b>Le Club de Rome</b> et Les Limites à la croissance (1972) prolongent ses inquiétudes sur les ressources.</p>
<p><b>Les historiens de la croissance</b>, comme Oded Galor et Gregory Clark, utilisent le « piège malthusien » pour expliquer l’économie préindustrielle.</p>`,
    source: {
      titre: "Thomas Malthus, Essai sur le principe de population, 1798, chapitre 1",
      texte: "La population, lorsqu’elle n’est pas freinée, s’accroît selon une progression géométrique. Les subsistances ne s’accroissent que selon une progression arithmétique.",
      notes: `
<p><b>Un raisonnement plus qu’une observation.</b> Malthus présente ces deux progressions comme évidentes pour quiconque connaît un peu les nombres. Mais si la première est appuyée sur l’exemple américain, la seconde est une hypothèse, que les faits n’ont pas confirmée.</p>
<p><b>La conclusion.</b> Malthus en tire que la puissance de la population est infiniment plus grande que celle de la terre, et que leurs effets ne peuvent être maintenus égaux que par des freins puissants et constants sur la population.</p>
<p><b>Une phrase devenue proverbiale.</b> Elle a résumé pendant deux siècles la crainte de la surpopulation, des débats sur la loi des pauvres jusqu’aux discussions sur le climat et les ressources.</p>`
    },
    quiz: [
      { q: "Contre quels penseurs Malthus écrit-il son Essai de 1798 ?",
        o: ["Smith et Hume, tenants d’une économie de marché sans frein", "Godwin et Condorcet, qui croient à une société parfaite", "Rousseau et Voltaire, grands philosophes des Lumières", "Quesnay et les physiocrates, défenseurs de l’agriculture"], c: 1,
        e: "Il conteste leur optimisme sur la possibilité d’une société sans misère." },
      { q: "Selon Malthus, comment croissent la population et les subsistances ?",
        o: ["Toutes deux géométriquement, à des rythmes différents", "La population géométriquement, les subsistances arithmétiquement", "La population arithmétiquement, les subsistances géométriquement", "Toutes deux arithmétiquement, au même rythme constant"], c: 1,
        e: "D’où un écart croissant que les freins doivent combler." },
      { q: "Qu’est-ce que la « contrainte morale » ajoutée en 1803 ?",
        o: ["La contraception pour limiter les naissances", "Le mariage tardif et la chasteté avant le mariage", "L’interdiction légale des mariages avant l’âge de vingt ans", "L’émigration des plus pauvres vers les colonies"], c: 1,
        e: "C’est un frein préventif ; Malthus, pasteur, rejette la contraception." },
      { q: "Pourquoi Keynes admire-t-il Malthus ?",
        o: ["Pour sa théorie de la population, qu’il juge parfaitement exacte", "Pour avoir défendu, contre Ricardo, une insuffisance générale de la demande", "Pour sa défense des Corn Laws et des intérêts des propriétaires fonciers anglais", "Pour son plaidoyer en faveur d’un libre-échange sans restriction"], c: 1,
        e: "Il y voit un précurseur de la demande effective." },
      { q: "Quel savant a trouvé chez Malthus l’intuition de la sélection naturelle ?",
        o: ["Gregor Mendel", "Charles Darwin", "Jean-Baptiste Lamarck", "Thomas Huxley"], c: 1,
        e: "Darwin lit l’Essai en septembre 1838." }
    ],
    ouverte: {
      q: "La fécondité en Suisse est d’environ 1,3 enfant par femme, bien en dessous du seuil de remplacement. Le problème de la Suisse est-il devenu l’inverse de celui que craignait Malthus ?",
      r: "Pour la natalité, oui. La Suisse, comme la plupart des pays riches, connaît une fécondité très inférieure aux 2,1 enfants par femme nécessaires au renouvellement des générations, ce qui entraîne un vieillissement de la population et pèse sur le financement des retraites, comme l’AVS. Ce n’est pas la surpopulation qui menace l’économie suisse, mais plutôt le manque de main-d’œuvre, compensé en partie par l’immigration. Mais une inquiétude d’inspiration malthusienne persiste sous une autre forme, celle des limites des ressources naturelles, du sol, du paysage et du climat, comme l’a montré l’initiative Ecopop. Le débat suisse oppose ainsi la crainte d’une croissance démographique trop rapide, alimentée par l’immigration, et celle d’un vieillissement qui exige de nouveaux travailleurs. Malthus aurait sans doute été surpris de voir une société riche limiter volontairement sa natalité sans contrainte morale, grâce à la contraception qu’il réprouvait."
    },
    lectures: [
      ["Accessible", "Robert Mayhew, Malthus: The Life and Legacies of an Untimely Prophet, 2014."],
      ["Accessible", "Robert Heilbroner, Les Grands Économistes, chapitre sur Malthus et Ricardo."],
      ["Intermédiaire", "Thomas Malthus, Essai sur le principe de population (1798), chapitres 1 à 7."],
      ["Intermédiaire", "Gregory Clark, A Farewell to Alms: A Brief Economic History of the World, 2007."],
      ["Recherche", "Thomas Malthus, Principes d’économie politique (1820), livre II ; J. M. Keynes, « Robert Malthus », dans Essais biographiques, 1933."]
    ],
    decouvrir: {
      questions: [
        { q: "Selon Malthus, comment l’écart entre population et nourriture est-il comblé ?",
          o: ["Par la misère, les famines et les épidémies, ou par des mariages plus tardifs", "Par le commerce international, qui fait venir du blé bon marché de l’étranger", "Par la hausse générale des salaires, qui permet d’acheter davantage", "Par l’aide aux pauvres, qui assure à chacun de quoi vivre décemment"], c: 0,
          e: "Il en conclut, de façon controversée, que l’aide aux pauvres augmente leur nombre." },
        { q: "Qu’est-ce que Malthus n’a pas prévu ?",
          o: ["Les progrès agricoles et la baisse volontaire du nombre d’enfants", "Une croissance rapide de la population au fil des générations", "Le retour périodique des famines dans les pays pauvres", "Le rôle des guerres et des épidémies pour freiner la population"], c: 0,
          e: "Ses prédictions ont été démenties, mais ses questions sur les ressources demeurent." }
      ],
      duree: 6,
      html: `
<h3>Le pasteur pessimiste</h3>
<p>Thomas Robert Malthus (1766-1834) est un pasteur anglais passionné de mathématiques. En 1798, il publie un livre qui fait scandale, l’Essai sur le principe de population. Contre ceux qui annoncent un avenir radieux pour l’humanité, il soutient que la pauvreté a une cause naturelle.</p>
${vieMalthus}
<h3>Trop de bouches à nourrir</h3>
<p>Selon Malthus, la population, si rien ne la freine, croît selon une progression géométrique (1, 2, 4, 8…) et double tous les vingt-cinq ans. La nourriture, elle, ne croît au mieux que selon une progression arithmétique (1, 2, 3, 4…). L’écart est comblé par la misère, les famines et les épidémies, à moins que les gens ne se marient plus tard et aient moins d’enfants. Il en conclut que l’aide aux pauvres ne fait qu’augmenter le nombre de pauvres.</p>
${progressions}
<h3>Démenti, mais pas oublié</h3>
<p>Malthus n’a pas prévu que l’agriculture deviendrait beaucoup plus productive, ni que les familles feraient volontairement moins d’enfants en s’enrichissant. Ses idées ont pourtant inspiré Darwin, puis les débats sur les ressources et l’environnement. L’économiste Keynes, de son côté, l’admirait pour avoir soutenu que la demande peut manquer.</p>
<h3>À retenir</h3>
<p>Malthus a posé la question des limites de la croissance face aux ressources. Le portrait complet présente sa vie, sa pensée et ses héritiers.</p>`,
      quiz: [1, 4]
    },
    resumes: {
      vie: "Du Surrey à Cambridge, à l’Église anglicane et au collège de la Compagnie des Indes.",
      epoque: "La Révolution française, la cherté du pain et les lois sur les pauvres.",
      pensee: "Sept étapes, des deux postulats à la transition démographique qu’il n’a pas vue.",
      livres: "Les éditions de l’Essai, la rente, les Principes et les Définitions.",
      cas: "Darwin, le piège malthusien, l’initiative Ecopop, la bombe P.",
      objections: "Le progrès technique, la transition démographique, Marx, les politiques coercitives.",
      ecoles: "Ricardo, Darwin et Wallace, les néo-malthusiens, Keynes, le Club de Rome, Galor et Clark.",
      source: "Essai de 1798 : les deux progressions.",
      quiz: "Cinq questions corrigées et une question sur la natalité suisse.",
      lectures: "Cinq lectures classées par niveau."
    }
  };

  /* =====================================================================
     JEAN-BAPTISTE SAY
     ===================================================================== */
  const vieSay = lifeline(1767, 1832, [
    [1767, "naissance à Lyon", true], [1785, "séjour en Angleterre", false], [1794, "journaliste, La Décade", true], [1803, "Traité d’économie politique", false],
    [1804, "écarté par Napoléon", true], [1805, "filature dans le Pas-de-Calais", false], [1820, "Conservatoire des arts et métiers", true], [1831, "Collège de France", false]
  ], "Jean-Baptiste Say, 1767-1832", "Journaliste, homme politique, industriel du coton puis professeur, Say a connu l’économie de l’intérieur avant de l’enseigner. Il meurt à Paris en 1832, un an après avoir obtenu la première chaire d’économie politique du Collège de France.");

  const facteurs = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>L’entrepreneur au centre de la production selon Say (schéma)</text>`;
    const box = (x, y, w, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="54" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + 23}" text-anchor="middle" style="fill:var(--ink); font:700 12.5px Geist, sans-serif">${t}</text><text x="${x + w / 2}" y="${y + 41}" text-anchor="middle" ${S}>${sub}</text>`;
    s += box(20, 50, 170, "Travailleurs", "louent leur industrie", "var(--note)") + box(235, 50, 170, "Capitalistes", "prêtent leurs capitaux", "var(--gold)") + box(450, 50, 170, "Propriétaires", "louent leurs terres", "var(--plum)");
    s += box(220, 150, 200, "L’entrepreneur", "combine et dirige", "var(--serial)");
    s += arrow(105, 106, 260, 148) + arrow(320, 106, 320, 148) + arrow(535, 106, 380, 148);
    s += box(220, 230, 200, "Le produit", "vendu aux consommateurs", "var(--ink-soft)");
    s += arrow(320, 206, 320, 228);
    s += `<text x="20" y="180" ${S}>salaires</text><text x="20" y="196" ${S}>intérêts</text><text x="20" y="212" ${S}>fermages</text>`;
    s += `<text x="470" y="180" ${S}>son propre revenu :</text><text x="470" y="196" ${S}>le profit d’entreprise,</text><text x="470" y="212" ${S}>prix de son talent et du risque</text>`;
    return s;
  })(), "Say est l’un des premiers à distinguer clairement l’entrepreneur du capitaliste. L’entrepreneur réunit les « services productifs » des trois facteurs, en supporte les risques et en tire un revenu propre. Cette figure annonce celle de Schumpeter, avec moins d’accent sur l’innovation.", "Schéma des trois facteurs combinés par l’entrepreneur");

  OEC.portraits["say"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Jean-Baptiste Say (1767-1832), économiste français, a diffusé et systématisé la pensée d’Adam Smith sur le continent. Son Traité d’économie politique (1803) a été le manuel de référence de l’économie libérale en Europe et en Amérique pendant un demi-siècle.",
      "Il est célèbre pour la loi des débouchés, selon laquelle la production crée les moyens d’acheter d’autres produits, si bien qu’une surproduction générale est impossible. Il a aussi mis en valeur le rôle de l’entrepreneur et fondé la valeur sur l’utilité.",
      "Industriel du coton avant d’être professeur, il défend la liberté d’entreprendre, la production et l’instruction industrielle. Keynes en fera sa cible en 1936, au prix d’une simplification que plusieurs historiens lui reprochent."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Jean-Baptiste Say naît à Lyon le 5 janvier 1767, dans une famille de négociants protestants dont les ancêtres, originaires de Nîmes, s’étaient réfugiés à Genève après la révocation de l’édit de Nantes. Après une pension près de Lyon, il part en 1785 pour l’Angleterre. À Croydon et à Londres, il apprend l’anglais et observe de près une économie en pleine industrialisation. De retour à Paris, il entre dans une compagnie d’assurances dirigée par Étienne Clavière, futur ministre des Finances, qui lui fait lire la Richesse des nations d’Adam <a href="#eco-smith">Smith</a>. C’est une révélation.</p>
<p>Pendant la Révolution, il est journaliste, puis cofonde en 1794 et dirige La Décade philosophique, revue des « Idéologues » républicains. En 1799, Bonaparte le nomme au Tribunat, l’une des assemblées du Consulat. C’est pendant ce mandat qu’il publie, en 1803, son Traité d’économie politique. Bonaparte lui demande alors de réécrire certains chapitres pour soutenir sa politique de guerre et de protection. Say refuse, et il est écarté du Tribunat en 1804.</p>
${vieSay}
<p>Il se fait alors industriel. Il apprend le métier de filateur et fonde à Auchy, dans le Pas-de-Calais, une filature de coton qui emploie plusieurs centaines d’ouvriers. Il la revend en 1813, quand le blocus continental et la conjoncture rendent l’affaire difficile. Après la chute de l’Empire, il publie une deuxième édition du Traité (1814), effectue une mission d’observation en Grande-Bretagne et rencontre <a href="#eco-ricardo">Ricardo</a>, <a href="#eco-malthus">Malthus</a> et Bentham. À partir de 1820, il enseigne l’économie industrielle au Conservatoire national des arts et métiers. Ses leçons nourrissent le Cours complet d’économie politique pratique (1828-1829). Il obtient en 1831 la première chaire d’économie politique du Collège de France. Il meurt à Paris le 15 novembre 1832.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>La vie de Say épouse les secousses de l’histoire de France, de la fin de l’Ancien Régime à la Restauration, en passant par la Révolution, le Consulat et l’Empire. La France sort d’un siècle de mercantilisme et de réglementations corporatives, que la Révolution a supprimées en 1791. L’Empire, pourtant, impose le blocus continental contre l’Angleterre et des droits de douane élevés, et met l’économie au service de la guerre.</p>
<p>Say veut faire de l’économie politique une science utile aux citoyens et aux producteurs, et non un savoir réservé aux gouvernants. Il admire l’industrie anglaise, qu’il a vue de près, et pense que la prospérité de la France dépend de la liberté d’entreprendre, de l’instruction technique et de la paix.</p>
<p>Après 1815, l’Angleterre connaît des crises commerciales, et les marchandises s’entassent sans trouver preneur. Beaucoup y voient une surproduction générale due aux machines. Say leur oppose sa loi des débouchés, déjà formulée dans le Traité de 1803, ce qui ouvre une controverse européenne avec Malthus et le Genevois Sismondi.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. Une science d’observation</h4>
<p><b>La question.</b> Comment étudier l’économie ?</p>
<p><b>Son raisonnement.</b> Say veut une économie fondée sur l’observation des faits, à la manière des sciences physiques, mais il se méfie des mathématiques, qu’il juge mal adaptées à des phénomènes trop variables. Il organise la discipline en trois parties devenues classiques, la production, la répartition et la consommation des richesses.</p>
<p><b>Un exemple.</b> Le trajet d’une baguette suit ce plan en trois temps. Le boulanger la produit, son prix se répartit entre le salaire du mitron, le loyer du fournil et le revenu du boulanger, puis le client la consomme.</p>
<h4>2. La valeur fondée sur l’utilité</h4>
<p><b>La question.</b> D’où vient la valeur d’un bien ?</p>
<p><b>Son raisonnement.</b> Contrairement à Smith et à Ricardo, qui fondent la valeur sur le travail, Say la fonde sur l’utilité. Produire, c’est créer de l’utilité. Le prix reflète l’utilité que les acheteurs attribuent aux biens, compte tenu des frais de production, une approche qui annonce les marginalistes.</p>
<p><b>Un exemple.</b> Un grand vin se vend bien plus cher qu’un vin ordinaire, sans avoir demandé dix fois plus de travail. Ce qui fait son prix, pour Say, c’est l’utilité, ou le plaisir, que les acheteurs lui prêtent.</p>
<p><a href="#c-utilite-marginale">Pour aller plus loin, la notice « Utilité marginale » →</a></p>
<h4>3. Les services sont productifs</h4>
<p><b>La question.</b> Un médecin ou un musicien produit-il de la richesse ?</p>
<p><b>Son raisonnement.</b> Smith jugeait improductif le travail des médecins, des avocats ou des artistes, qui ne laisse pas d’objet durable. Say le conteste. À ses yeux, ces « produits immatériels » ont une utilité et une valeur, et sont donc productifs.</p>
<p><b>Un exemple.</b> La statistique moderne va dans son sens. Dans les pays riches, les services représentent aujourd’hui environ les trois quarts de la production, et la comptabilité nationale les compte tous dans le PIB.</p>
<p><a href="#c-pib">Pour aller plus loin, la notice « PIB et ses limites » →</a></p>
<h4>4. L’entrepreneur</h4>
<p><b>La question.</b> Qui organise la production ?</p>
<p><b>Son raisonnement.</b> Say distingue trois « services productifs », l’industrie humaine, le capital et la terre, rémunérés par les salaires, les intérêts et les fermages. Il met au centre l’entrepreneur, qui les combine, dirige la production et en supporte les risques. Son profit rémunère son talent, ce qui le distingue de l’intérêt que touche le capitaliste.</p>
<p><b>Un exemple.</b> Dans une filature, l’entrepreneur loue le bâtiment, emprunte pour acheter les machines, embauche les ouvriers et décide quoi produire. Si le fil ne se vend pas, c’est lui qui perd, pas le propriétaire du bâtiment ni le prêteur. Say sait de quoi il parle, puisqu’il a lui-même dirigé une filature de coton.</p>
${facteurs}
<h4>5. La loi des débouchés</h4>
<p><b>La question.</b> Peut-il y avoir trop de produits dans une économie ?</p>
<p><b>Son raisonnement.</b> Pour Say, les produits s’échangent contre des produits. Chaque production fournit les moyens d’acheter d’autres produits. Une surabondance de certains biens est possible, mais elle correspond à une insuffisance d’autres biens, si bien qu’une surproduction générale est impossible. La prospérité d’un pays dépend donc de sa production.</p>
<p><b>Un exemple.</b> Un cordonnier qui vend ses chaussures se sert de l’argent reçu pour acheter du pain, du cuir ou des outils. La monnaie n’est qu’un intermédiaire, et ce qu’il produit lui permet de demander d’autres produits. Say en tire une conclusion favorable au commerce, puisqu’un voisin prospère est un client. Malthus objectera qu’une épargne excessive peut faire manquer la demande, et Keynes, plus d’un siècle plus tard, qu’on peut garder sa monnaie au lieu de la dépenser.</p>
<p><a href="#c-loi-debouches">Pour aller plus loin, la notice « Loi des débouchés » →</a></p>
<h4>6. La liberté et l’instruction</h4>
<p><b>La question.</b> D’où vient l’ingéniosité qui enrichit les nations ?</p>
<p><b>Son raisonnement.</b> Say défend la liberté du travail, du commerce et de l’industrie, et critique les privilèges, les douanes et les dépenses de guerre. Mais il insiste aussi sur l’instruction, car l’ingéniosité des entrepreneurs et l’habileté des ouvriers sont pour lui des sources essentielles de richesse.</p>
<p><b>Un exemple.</b> Une machine anglaise ne sert à rien en France si personne ne sait la construire, la régler ou la réparer. C’est pourquoi Say enseigne au Conservatoire des arts et métiers, à partir de 1820, les connaissances qui font la prospérité industrielle.</p>
<h4>7. Les impôts et l’État</h4>
<p><b>La question.</b> Combien l’État doit-il dépenser ?</p>
<p><b>Son raisonnement.</b> Say se méfie des dépenses publiques, qu’il juge improductives quand elles ne créent pas d’utilité durable. Il en tire un principe souvent cité, selon lequel le meilleur de tous les plans de finances est de dépenser peu, et le meilleur de tous les impôts est le plus petit. Il reconnaît cependant l’utilité des dépenses pour l’instruction, les routes et la sécurité.</p>
<p><b>Un exemple.</b> Les éditions du Traité parues à partir de 1814 s’adressent à une France qui sort de plus de vingt ans de guerres. Celles-ci ont été financées par l’impôt, par les contributions imposées aux pays conquis et par les assignats, un papier-monnaie émis en masse pendant la Révolution. La sobriété budgétaire lui paraît la condition de la paix et de la prospérité.</p>
<p><a href="#c-bien-public">Pour aller plus loin, la notice « Bien public », sur les dépenses que le marché ne financerait pas →</a></p>` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>Traité d’économie politique (1803).</b> Son grand ouvrage, clair et ordonné, réédité et enrichi jusqu’à la cinquième édition (1826). Traduit en anglais, en allemand et dans bien d’autres langues, il devient le manuel de référence en Europe et aux États-Unis, où Thomas Jefferson le recommande.</p>
<p><b>Catéchisme d’économie politique (1815).</b> Une présentation de l’économie sous forme de questions et réponses, destinée au grand public, et l’un des premiers ouvrages de vulgarisation économique.</p>
<p><b>De l’Angleterre et des Anglais (1815).</b> Le compte rendu de sa mission d’observation de l’industrie britannique.</p>
<p><b>Lettres à M. Malthus (1820).</b> Sa réponse aux objections de Malthus sur la loi des débouchés, où il précise et nuance sa position.</p>
<p><b>Cours complet d’économie politique pratique (1828-1829).</b> Ses leçons du Conservatoire, plus concrètes, consacrées à l’industrie, au commerce et aux institutions.</p>` }
    ],
    cas: [
      { titre: "Le refus de Napoléon", html: `
<p>Après la publication du Traité en 1803, Bonaparte, alors Premier consul, reçoit Say à la Malmaison et lui demande de modifier son livre pour soutenir sa politique, notamment le protectionnisme et le financement de la guerre. Say refuse. Il est écarté du Tribunat en 1804, et la deuxième édition de son Traité est interdite par la censure impériale. Say se tourne alors vers l’industrie. L’épisode a fait de lui une figure de l’indépendance intellectuelle face au pouvoir.</p>` },
      { titre: "La filature d’Auchy", html: `
<p>De 1805 à 1813, Say dirige une filature de coton qu’il a fondée à Auchy, dans le Pas-de-Calais, en installant des machines venues d’Angleterre dans une ancienne abbaye. Il y emploie plusieurs centaines d’ouvriers, organise le travail et fait face aux difficultés d’approvisionnement en coton dues au blocus. Cette expérience nourrit sa théorie de l’entrepreneur. Combiner travail, capital et risques, il sait d’expérience ce que cela signifie.</p>` },
      { titre: "La controverse avec Sismondi", html: `
<p>Le Genevois Jean Charles Léonard Simonde de Sismondi, d’abord disciple de Smith, publie en 1819 les Nouveaux Principes d’économie politique, où il conteste la loi des débouchés. Selon lui, les ouvriers, mal payés, ne peuvent racheter ce qu’ils produisent, et la concurrence pousse à produire au-delà de ce que le marché peut absorber. Il en conclut que les pouvoirs publics doivent intervenir pour protéger les ouvriers. La polémique entre Say et Sismondi, puis Malthus, est l’un des premiers grands débats européens sur les crises et la demande.</p>` },
      { titre: "Say et le mot « entrepreneur »", html: `
<p>Le mot existait avant Say. Dès les années 1730, l’économiste franco-irlandais Richard Cantillon décrivait l’entrepreneur comme celui qui achète à prix certain pour vendre à prix incertain. Mais c’est Say qui en fait une figure centrale de l’économie, distincte du capitaliste et de l’ouvrier. En anglais, faute d’équivalent, la traduction de son Traité de 1821 le rend par « adventurer ». Le mot français ne s’imposera tel quel que plus tard.</p>` }
    ],
    objections: `
<h4>1. Malthus, Sismondi et la surproduction</h4>
<p>Dès les années 1820, <a href="#eco-malthus">Malthus</a> et Sismondi contestent la loi des débouchés. <a href="#eco-marx">Marx</a> soutient ensuite que la monnaie peut rompre la chaîne des échanges, et <a href="#eco-keynes">Keynes</a> fait en 1936 du rejet de la loi de Say le point de départ de sa Théorie générale.</p>
<h4>2. Une caricature ?</h4>
<p>Plusieurs historiens, comme Steven Kates ou Thomas Sowell, soutiennent que Keynes a caricaturé Say. Selon eux, celui-ci admettait des crises liées à la confiance et au crédit, et voulait surtout montrer que la prospérité dépend de la production.</p>
<h4>3. Un vulgarisateur plus qu’un théoricien</h4>
<p>Marx le traite de « vulgarisateur » sans profondeur, et les économistes anglais du XIXe siècle le jugent moins rigoureux que Ricardo. Ses défenseurs soulignent au contraire sa clarté, son sens des faits et ses intuitions sur l’utilité, les services et l’entrepreneur.</p>
<h4>4. La méfiance envers l’État</h4>
<p>Son libéralisme et sa méfiance envers les dépenses publiques sont critiqués par ceux qui voient dans l’État un acteur nécessaire de l’investissement et de la protection sociale. Ses défenseurs rappellent qu’il écrivait contre un État de guerre et de privilèges.</p>`,
    ecoles: `
<p><b><a href="#eco-smith">Smith</a></b> est son maître ; <b>Cantillon</b> et <b>Turgot</b> sont ses précurseurs français.</p>
<p><b>Frédéric Bastiat</b>, <b>Charles Dunoyer</b> et l’école libérale française prolongent son œuvre.</p>
<p><b><a href="#eco-walras">Walras</a></b> reprend, par son père, la tradition française de la valeur-utilité.</p>
<p><b><a href="#eco-schumpeter">Schumpeter</a></b> fait de l’entrepreneur le moteur du changement économique.</p>
<p><b>Les économistes de l’offre</b> des années 1970 et 1980 se réclament de la loi de Say.</p>
<p><b>Son fils Horace Say</b> et <b>son petit-fils Léon Say</b>, ministre des Finances, perpétuent la tradition familiale.</p>`,
    source: {
      titre: "Jean-Baptiste Say, Traité d’économie politique, 1803 (édition de 1814), livre I, chapitre « Des débouchés »",
      texte: "C’est la production qui ouvre des débouchés aux produits.",
      notes: `
<p><b>Le cœur de la loi.</b> Say explique que l’argent n’est qu’un intermédiaire, et que celui qui produit et vend obtient les moyens d’acheter. Plus un pays produit, plus il offre de débouchés aux autres producteurs.</p>
<p><b>Les conséquences pratiques.</b> Say en tire qu’il ne faut pas encourager la consommation pour elle-même, mais la production ; que chaque nation a intérêt à la prospérité des autres ; et que les mauvaises récoltes ou les guerres, en réduisant la production, réduisent aussi les débouchés.</p>
<p><b>Ce que Say admettait.</b> Dans les éditions ultérieures et les Lettres à Malthus, Say reconnaît des engorgements temporaires, liés à des erreurs de production, aux obstacles au commerce ou à la défiance. La formule est plus nuancée que le résumé qu’en donnera Keynes.</p>`
    },
    quiz: [
      { q: "Quel livre fait découvrir l’économie politique à Say ?",
        o: ["Le Tableau économique de Quesnay", "La Richesse des nations d’Adam Smith", "L’Esprit des lois de Montesquieu", "Le Contrat social de Jean-Jacques Rousseau"], c: 1,
        e: "Son employeur Étienne Clavière le lui fait lire." },
      { q: "Pourquoi Say est-il écarté du Tribunat en 1804 ?",
        o: ["Pour corruption dans la gestion de fonds publics", "Pour avoir refusé de modifier son Traité au gré de Napoléon", "Pour royalisme, après avoir critiqué le régime consulaire en public", "Pour faillite, après de lourdes pertes dans le commerce"], c: 1,
        e: "Il devient alors industriel du coton." },
      { q: "Sur quoi Say fonde-t-il la valeur ?",
        o: ["Sur le travail", "Sur l’utilité", "Sur l’or", "Sur la rente"], c: 1,
        e: "Produire, c’est créer de l’utilité." },
      { q: "Quel rôle Say donne-t-il à l’entrepreneur ?",
        o: ["Il apporte le capital de départ et laisse d’autres diriger", "Il combine les facteurs, dirige la production et en porte les risques", "Il prête son capital à l’entreprise contre un intérêt versé chaque année", "Il exécute lui-même le travail manuel et fixe les salaires"], c: 1,
        e: "Il le distingue clairement du capitaliste." },
      { q: "Quel économiste genevois conteste la loi des débouchés en 1819 ?",
        o: ["Necker", "Sismondi", "Walras", "Rousseau"], c: 1,
        e: "Dans les Nouveaux Principes d’économie politique." }
    ],
    ouverte: {
      q: "Say fondait la prospérité sur l’entrepreneur et l’instruction industrielle. La Suisse, avec ses PME et sa formation professionnelle, est-elle un pays « sayien » ?",
      r: "À bien des égards, oui. Say insistait sur trois sources de prospérité, à savoir la liberté d’entreprendre, le talent des entrepreneurs et l’habileté des ouvriers, acquise par l’instruction technique. Le tissu de petites et moyennes entreprises suisses, souvent familiales et très spécialisées, et le système de formation professionnelle, qui transmet des savoir-faire en entreprise, correspondent bien à cette vision. Say aurait aussi apprécié la prudence budgétaire suisse, conforme à son principe selon lequel le meilleur impôt est le plus petit. Mais la Suisse ne suit pas Say sur tout. Elle protège fortement son agriculture, et sa prospérité doit beaucoup à des facteurs qu’il considérait peu, comme la stabilité monétaire, la place financière et l’ouverture aux capitaux étrangers. Et la loi des débouchés n’a pas protégé la Suisse des crises de demande, comme dans les années 1930 ou 1990."
    },
    lectures: [
      ["Accessible", "Jean-Baptiste Say, Catéchisme d’économie politique, 1815, un petit livre accessible."],
      ["Accessible", "Robert Heilbroner, Les Grands Économistes, passages sur Say et la loi des débouchés."],
      ["Intermédiaire", "Jean-Baptiste Say, Traité d’économie politique (1803), discours préliminaire et livre I, chapitres 1 et 15."],
      ["Intermédiaire", "Évelyn Forget, The Social Economics of Jean-Baptiste Say, 1999."],
      ["Recherche", "Thomas Sowell, Say’s Law: An Historical Analysis, 1972 ; Steven Kates (dir.), Two Hundred Years of Say’s Law, 2003."]
    ],
    decouvrir: {
      questions: [
        { q: "Que fait Say quand Napoléon lui demande de réécrire son Traité ?",
          o: ["Il refuse, et se lance dans l’industrie du coton", "Il accepte, et devient ministre de l’Empereur", "Il s’exile en Angleterre pour poursuivre ses travaux", "Il devient banquier à Lyon, sa ville natale"], c: 0,
          e: "Il terminera sa vie professeur au Collège de France." },
        { q: "Selon Say, les services, comme ceux des médecins, sont-ils productifs ?",
          o: ["Oui, autant que les objets", "Non, seule l’agriculture est productive", "Non, seuls les objets créent de la valeur", "Seulement s’ils sont payés par l’État"], c: 0,
          e: "Say s’écarte ici des physiocrates et d’une partie des classiques." }
      ],
      duree: 6,
      html: `
<h3>Journaliste, industriel, professeur</h3>
<p>Jean-Baptiste Say (1767-1832), né à Lyon, découvre l’économie en lisant Adam <a href="#eco-smith">Smith</a>. Journaliste pendant la Révolution, il siège ensuite au Tribunat, une assemblée du Consulat, quand il publie en 1803 un Traité d’économie politique. Bonaparte lui demande de le réécrire pour soutenir sa politique. Say refuse, il est écarté du Tribunat en 1804 et devient industriel du coton, avant de terminer sa vie professeur au Collège de France.</p>
${vieSay}
<h3>L’entrepreneur</h3>
<p>Say met au centre de l’économie l’entrepreneur, qui réunit travail, capital et terre pour produire, et qui prend des risques. Il pense aussi que la valeur des biens vient de leur utilité, et que les services, comme ceux des médecins, sont aussi productifs que les objets.</p>
${facteurs}
<h3>La loi des débouchés</h3>
<p>Son idée la plus célèbre tient en une phrase. En produisant et en vendant, on gagne de quoi acheter autre chose. On peut produire trop de certains biens, mais pas trop de tout. Keynes contestera vivement cette idée en 1936, en soutenant que la demande peut manquer quand on garde son argent.</p>
<h3>À retenir</h3>
<p>Say a fait connaître Smith en Europe et placé la production et l’entrepreneur au cœur de l’économie. Le portrait complet présente sa vie, ses idées et les débats qu’il a suscités.</p>`,
      quiz: [1, 3]
    },
    resumes: {
      vie: "De Lyon à l’Angleterre, au Tribunat, à la filature d’Auchy et au Collège de France.",
      epoque: "La Révolution, l’Empire, le blocus et les crises d’après 1815.",
      pensee: "Sept étapes, de la science d’observation à l’impôt le plus petit.",
      livres: "Du Traité au Catéchisme, aux Lettres à Malthus et au Cours complet.",
      cas: "Le refus de Napoléon, la filature d’Auchy, Sismondi, le mot « entrepreneur ».",
      objections: "La surproduction, la caricature de Keynes, le vulgarisateur, la méfiance envers l’État.",
      ecoles: "Smith, Cantillon et Turgot, Bastiat, Walras, Schumpeter, l’économie de l’offre, la famille Say.",
      source: "C’est la production qui ouvre des débouchés aux produits.",
      quiz: "Cinq questions corrigées et une question sur la Suisse et l’entrepreneur.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
})();
