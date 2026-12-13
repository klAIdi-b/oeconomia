/* Œconomia — notices longues, lot 8 (c) : équivalence ricardienne, rendements croissants */
(function () {
  const T = 'style="fill:var(--ink); font:600 13px Geist, sans-serif"';
  const S = 'style="fill:var(--ink-soft); font:500 11.5px Geist, sans-serif"';
  const M = 'style="fill:var(--ink-soft); font:500 11px \'Geist Mono\', monospace"';
  const fig = (h, body, caption, label) => `<figure class="schema"><svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;
  const arrow = (x1, y1, x2, y2, col = "var(--ink-soft)") => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${col}; stroke-width:1.8"/><polygon points="${x2},${y2} ${x2 - h * Math.cos(a - 0.4)},${y2 - h * Math.sin(a - 0.4)} ${x2 - h * Math.cos(a + 0.4)},${y2 - h * Math.sin(a + 0.4)}" style="fill:${col}"/>`;
  };

  /* =====================================================================
     45. ÉQUIVALENCE RICARDIENNE
     ===================================================================== */
  const calendrier = fig(290, (() => {
    let s = `<text x="20" y="24" ${T}>Une baisse d’impôt financée par l’emprunt, vue par un ménage « ricardien » (taux d’intérêt 5 %)</text>`;
    const col = (x, title, lines, c) => `<rect x="${x}" y="46" width="270" height="150" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + 135}" y="72" text-anchor="middle" style="fill:${c}; font:700 14px Geist, sans-serif">${title}</text>` + lines.map((l, i) => `<text x="${x + 18}" y="${100 + i * 22}" ${S}>${l}</text>`).join("");
    s += col(30, "Cette année", ["L’État baisse l’impôt de 100.", "Il emprunte 100 pour combler le trou.", "Le ménage reçoit 100 de plus…", "… et les place à 5 %."], "var(--note)");
    s += col(340, "L’an prochain", ["L’État doit rembourser 105.", "Il relève l’impôt de 105.", "Le ménage paie 105…", "… avec son épargne devenue 105."], "var(--serial)");
    s += arrow(302, 121, 338, 121);
    s += `<rect x="30" y="214" width="580" height="54" rx="8" style="fill:var(--paper-2); stroke:var(--line)"/>`;
    s += `<text x="320" y="238" text-anchor="middle" style="fill:var(--ink); font:700 12.5px Geist, sans-serif">Résultat : la consommation ne change pas. L’emprunt public a simplement remplacé l’impôt.</text>`;
    s += `<text x="320" y="256" text-anchor="middle" ${S}>L’épargne privée augmente exactement autant que l’épargne publique diminue.</text>`;
    return s;
  })(), "Le raisonnement de Robert Barro (1974). Si les ménages anticipent parfaitement les impôts futurs et peuvent épargner et emprunter librement, financer une dépense par l’impôt ou par la dette revient au même. Une baisse d’impôt temporaire, censée relancer l’économie, ne relance alors rien.", "Deux colonnes décrivant la baisse d’impôt cette année et la hausse l’an prochain");

  const depense = fig(260, (() => {
    const L = 260, W = 300;
    const rows = [["Prédiction ricardienne", 0, 0, "var(--ink-soft)"], ["Chèques de 2001, biens courants", 20, 40, "var(--note)"], ["Chèques de 2008, toutes dépenses", 50, 90, "var(--gold)"]];
    let s = `<text x="20" y="24" ${T}>Part des chèques fiscaux américains dépensée en trois mois (en %)</text>`;
    [0, 25, 50, 75, 100].forEach((v) => (s += `<line x1="${L + v / 100 * W}" y1="44" x2="${L + v / 100 * W}" y2="196" style="stroke:var(--line)"/><text x="${L + v / 100 * W}" y="212" text-anchor="middle" ${M}>${v}</text>`));
    rows.forEach(([n, a, b, c], i) => {
      const y = 58 + i * 46;
      s += `<text x="${L - 12}" y="${y + 18}" text-anchor="end" ${T}>${n}</text>`;
      if (b === 0) s += `<circle cx="${L}" cy="${y + 13}" r="6" style="fill:${c}"/><text x="${L + 12}" y="${y + 18}" ${M}>0</text>`;
      else s += `<rect x="${L + a / 100 * W}" y="${y}" width="${(b - a) / 100 * W}" height="26" rx="4" style="fill:${c}"/><text x="${L + b / 100 * W + 8}" y="${y + 18}" style="fill:var(--ink); font:700 12px 'Geist Mono', monospace">${a} à ${b}</text>`;
    });
    s += `<text x="20" y="242" ${S}>Fourchettes estimées : les ménages dépensent une bonne part d’un revenu temporaire.</text>`;
    return s;
  })(), "D’après David Johnson, Jonathan Parker et Nicholas Souleles (2006) pour 2001, et Jonathan Parker et ses coauteurs (2013) pour 2008. Ces études exploitent le fait que les chèques ont été envoyés à des dates tirées selon le numéro de sécurité sociale, ce qui permet une comparaison quasi expérimentale.", "Fourchettes de dépense comparées à la prédiction ricardienne nulle");

  OEC.notices["equivalence-ricardienne"] = {
    essentiel: [
      "L’équivalence ricardienne est l’hypothèse selon laquelle financer les dépenses publiques par l’emprunt ou par l’impôt a les mêmes effets sur l’économie : les ménages, sachant que la dette d’aujourd’hui sera remboursée par des impôts demain, épargnent en conséquence.",
      "Formulée et aussitôt mise en doute par David Ricardo en 1820, elle est relancée en 1974 par Robert Barro. Si elle était vraie, une baisse d’impôt financée par la dette ne relancerait pas la consommation, et le déficit public ne réduirait pas l’épargne nationale.",
      "Elle repose sur des hypothèses fortes : ménages prévoyants, liés à leurs descendants, sans contraintes d’emprunt. Les études trouvent qu’elle ne tient qu’en partie, mais elle rappelle que les anticipations comptent pour l’efficacité de la politique budgétaire."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : la guerre se paie-t-elle par l’impôt ou par la dette ?", html: `
<p>Les guerres contre Napoléon ont coûté une fortune à la Grande-Bretagne, au point qu’en 1815 sa dette publique dépasse largement deux fois son revenu national. Pour les guerres futures, faut-il recourir de nouveau à l’emprunt, ou lever tout de suite des impôts ? En 1820, David <a href="#eco-ricardo">Ricardo</a> aborde la question dans un « Essai sur le système de financement » rédigé pour l’Encyclopaedia Britannica.</p>
<p>Son calcul est simple. Si une guerre coûte 20 millions de livres, payer 20 millions d’impôt en une fois ou emprunter 20 millions et verser chaque année 1 million d’intérêts revient au même pour un contribuable prévoyant. Mais il ajoute aussitôt que les gens ne raisonnent pas ainsi et sous-estiment le fardeau d’une dette lointaine. Cent cinquante ans plus tard, Robert Barro reprend la première partie du raisonnement, et l’économiste James Buchanan baptise l’idée « équivalence ricardienne ».</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. La contrainte budgétaire de l’État</h4>
<p>Un État qui emprunte aujourd’hui doit, un jour, rembourser sa dette et payer des intérêts, en levant des impôts ou en réduisant ses dépenses. À dépenses inchangées, le déficit d’aujourd’hui annonce donc des impôts plus élevés demain. Vue sous cet angle, la dette publique n’est qu’un impôt différé.</p>
<h4>2. Le ménage prévoyant</h4>
<p>Si les ménages le comprennent, une baisse d’impôt financée par l’emprunt ne les enrichit pas. Elle leur donne 100 francs aujourd’hui, mais leur en reprendra 100, plus les intérêts, demain. Un ménage prévoyant met donc la baisse d’impôt de côté pour payer l’impôt futur, et sa consommation ne bouge pas.</p>
${calendrier}
<h4>3. Les générations futures</h4>
<p>L’objection saute aux yeux. Si la dette n’est remboursée qu’après la mort du contribuable, par ses enfants, il ne paiera rien lui-même. En 1974, Barro répond que les parents se soucient de leurs enfants et leur laissent des héritages. Ils savent que la dette alourdira les impôts de leurs enfants, et grossissent l’héritage d’autant. Les générations reliées par l’altruisme se comportent comme une seule famille immortelle.</p>
<h4>4. Les conséquences</h4>
<p>Si l’équivalence tient, une relance par baisse d’impôt financée par la dette n’a aucun effet sur la consommation ni sur la production (<a href="#c-multiplicateur">voir multiplicateur</a>). Le déficit public ne réduit pas l’épargne nationale, puisque l’épargne privée augmente d’autant, et ne fait donc pas monter les taux d’intérêt. La dette publique n’est pas une « richesse nette » pour les ménages. Les obligations d’État de leur portefeuille ont pour pendant exact les impôts futurs qui serviront à les rembourser.</p>
<h4>5. Les hypothèses</h4>
<p>Le résultat suppose beaucoup. Il faut des ménages qui anticipent correctement les impôts futurs ; qui peuvent emprunter librement, sinon ceux qui sont à court d’argent dépenseront la baisse d’impôt ; qui laissent tous des héritages motivés par l’altruisme ; des impôts qui ne modifient pas les comportements, comme un impôt forfaitaire du même montant pour tous, qui ne pèse ni sur le travail ni sur l’épargne ; et une population stable, car de nouveaux contribuables, immigrants ou enfants à naître sans parents actuels, paieront une partie de la dette.</p>
<h4>6. Ce qui reste vrai</h4>
<p>Même si l’équivalence ne tient pas entièrement, elle rappelle une vérité importante. Les effets d’une politique budgétaire dépendent de ce que les gens anticipent pour la suite. Une baisse d’impôt présentée comme permanente a plus d’effet qu’une baisse temporaire ; une relance qui fait craindre des hausses d’impôts massives peut être en partie neutralisée par l’épargne de précaution (<a href="#c-anticipations-rationnelles">voir anticipations rationnelles</a>).</p>
<h4>7. L’austérité expansionniste</h4>
<p>Le raisonnement fonctionne aussi à l’envers. Si un État très endetté réduit fortement son déficit, les ménages anticipent des impôts futurs plus faibles et peuvent consommer davantage. Francesco Giavazzi et Marco Pagano (1990) ont avancé cette hypothèse à propos du Danemark et de l’Irlande dans les années 1980, où des cures d’austérité ont été suivies de reprises. L’idée a refait surface en Europe après 2010, avec des résultats beaucoup plus décevants.</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Les chèques fiscaux américains</h4>
<p>En 2001 et en 2008, le gouvernement américain envoie aux ménages des chèques de remboursement d’impôts, à des dates qui dépendent des derniers chiffres de leur numéro de sécurité sociale, donc au hasard. Pour les économistes, c’est presque une expérience de laboratoire, puisqu’ils peuvent comparer les dépenses des ménages déjà servis avec celles des autres. En 2001, les ménages dépensent 20 à 40 % du chèque en biens courants dans les trois mois. En 2008, ils en dépensent 50 à 90 % si l’on compte les achats de voitures. On est très loin du zéro prédit par l’équivalence ricardienne.</p>
${depense}
<h4>Déficits et épargne privée</h4>
<p>À l’échelle des pays, l’épargne privée monte souvent quand le déficit public se creuse, mais en général bien moins que d’un pour un. Les études sur les pays de l’OCDE trouvent qu’elle compense en moyenne entre un tiers et la moitié des variations du déficit. Un déficit qui se creuse de 3 points de PIB s’accompagnerait ainsi de 1 à 1,5 point d’épargne privée en plus, ce qui suggère une équivalence partielle.</p>
<h4>Les ménages sans épargne</h4>
<p>Une partie importante des ménages vit « au jour le jour », sans épargne liquide, même parmi les classes moyennes. Greg Kaplan, Giovanni Violante et Justin Weidner (2014) estiment qu’environ un tiers des ménages américains sont dans ce cas. Comme ils dépensent presque entièrement tout revenu supplémentaire, leur seule présence suffit à rompre l’équivalence ricardienne à l’échelle de l’économie.</p>` }
    ],
    cas: [
      { titre: "Ricardo et la dette après Waterloo", html: `
<p>Après 1815, la Grande-Bretagne doit gérer une dette énorme, héritée des guerres. Ricardo défend un plan audacieux, un impôt exceptionnel sur le capital qui solderait la dette d’un coup. Il est convaincu que les contribuables, qui ne se sentent pas concernés par une dette lointaine, seraient tentés d’émigrer pour échapper aux impôts futurs, et que la dette affaiblit la vigilance des citoyens face aux dépenses de guerre. Son plan reste lettre morte. Le pays rembourse progressivement sa dette au fil du XIXe siècle, grâce à des excédents budgétaires et à la croissance, si bien qu’elle tombe à environ un quart du revenu national à la veille de 1914.</p>` },
      { titre: "La dette des communes suisses", html: `
<p>En Suisse, les communes ont une large autonomie fiscale, et les ménages peuvent comparer facilement les impôts et les dettes de communes voisines. Des travaux d’économistes suisses, notamment David Stadelmann et Reiner Eichenberger, suggèrent que la dette communale se reflète en partie dans les prix de l’immobilier : à impôts égaux, un logement dans une commune plus endettée vaut un peu moins, parce que l’acheteur anticipe des impôts futurs plus élevés. On retrouve là une forme locale d’équivalence ricardienne, qui passe par le prix du sol plutôt que par l’épargne. Elle rendrait les propriétaires actuels attentifs à la dette de leur commune, puisque cette dette pèse sur la valeur de leur bien.</p>` },
      { titre: "Le Danemark en 1983", html: `
<p>En 1982, le Danemark connaît un déficit public élevé, une inflation forte et une monnaie fragile. Le nouveau gouvernement serre brutalement la vis budgétaire et ancre la couronne au mark allemand. Contre toute attente keynésienne, la consommation privée et la croissance repartent fortement en 1983-1986. Giavazzi et Pagano y voient l’effet d’anticipations : la crédibilité retrouvée fait baisser les taux d’intérêt et rassure les ménages sur leurs impôts futurs. D’autres soulignent le rôle de la forte baisse des taux d’intérêt et de la libéralisation financière.</p>` }
    ],
    objections: `
<h4>1. Ricardo lui-même n’y croyait pas</h4>
<p>Ricardo jugeait que les contribuables ne raisonnent pas avec une telle prévoyance. Le paradoxe est piquant. L’« équivalence ricardienne » porte le nom d’un auteur qui la tenait pour fausse en pratique, comme Gerald O’Driscoll l’a souligné dès 1977.</p>
<h4>2. Les contraintes de crédit</h4>
<p>Beaucoup de ménages ne peuvent pas emprunter autant qu’ils le voudraient. Pour eux, une baisse d’impôt immédiate reste précieuse, même si un impôt futur la compense, parce qu’elle leur permet de consommer tout de suite. Les études sur les chèques fiscaux le confirment.</p>
<h4>3. Myopie et incertitude</h4>
<p>Les ménages ne savent pas quand ni comment la dette sera remboursée, ni qui paiera. L’économie comportementale montre qu’ils accordent peu de poids à l’avenir lointain. Les hypothèses de Barro supposent une rationalité et une information irréalistes.</p>
<h4>4. Quand le taux est inférieur à la croissance</h4>
<p>Si le taux d’intérêt sur la dette publique est durablement inférieur au taux de croissance de l’économie, l’État peut faire rouler sa dette, c’est-à-dire rembourser les anciens emprunts par de nouveaux, sans augmenter les impôts. Pourvu que ses autres dépenses soient couvertes par les recettes, le ratio de dette au PIB diminue de lui-même. Avec un taux de 2 % et une croissance de 4 %, par exemple, une dette de 100 % du PIB redescend à environ 98 % en un an, sans un franc d’impôt supplémentaire. La dette n’est alors plus un impôt différé, comme l’a souligné Olivier Blanchard en 2019 (<a href="#c-r-g">voir r et g</a>).</p>`,
    ecoles: `
<p><b><a href="#eco-ricardo">Ricardo</a></b> (1820) formule l’équivalence et la juge irréaliste.</p>
<p><b>Robert Barro</b> (1974) la relance avec l’altruisme intergénérationnel.</p>
<p><b>James Buchanan</b> lui donne son nom en 1976 et la critique.</p>
<p><b>Les nouveaux classiques</b>, autour de <a href="#eco-lucas">Lucas</a>, l’intègrent à la critique des politiques de relance.</p>
<p><b>Les keynésiens</b>, comme <a href="#eco-krugman">Krugman</a> et <a href="#eco-summers">Summers</a>, en contestent la portée.</p>
<p><b>Parker</b>, <b>Souleles</b>, <b>Kaplan</b> et <b>Violante</b> la testent avec des données de ménages.</p>`,
    source: {
      titre: "David Ricardo, « Essay on the Funding System », Encyclopaedia Britannica, supplément, 1820",
      texte: "Mais les gens qui paient les impôts ne les estiment jamais ainsi, et par conséquent ne gèrent pas leurs affaires privées en conséquence.",
      notes: `
<p><b>Le contexte de la phrase.</b> Ricardo vient de montrer qu’en théorie, payer un impôt une fois ou payer pour toujours l’intérêt de la dette équivalente revient au même. Il ajoute aussitôt cette réserve décisive, qui contredit l’usage moderne de son nom.</p>
<p><b>La crainte de Ricardo.</b> Parce que les contribuables sous-estiment la charge de la dette, Ricardo craint que l’emprunt rende les guerres trop faciles et les dépenses publiques moins contrôlées. Il juge l’emprunt « l’un des plus terribles fléaux » inventés pour affliger une nation.</p>
<p><b>Un nom paradoxal.</b> Barro, qui connaissait mal ce passage en 1974, a ensuite reconnu que Ricardo n’adhérait pas à la thèse qui porte son nom. L’étiquette est restée.</p>`
    },
    quiz: [
      { q: "Que dit l’équivalence ricardienne ?",
        o: ["Que la dette publique est dangereuse, car elle ruine les générations futures", "Qu’emprunter ou taxer revient au même, car les ménages anticipent les impôts futurs", "Que les impôts doivent être les mêmes pour tous les ménages, riches ou pauvres", "Que l’emprunt public relance davantage la consommation que l’impôt, car il ne se paie pas"], c: 1,
        e: "Les ménages épargnent la baisse d’impôt pour payer l’impôt futur." },
      { q: "Un ménage ricardien reçoit une baisse d’impôt de 100, financée par un emprunt à 5 %. Que fait-il ?",
        o: ["Il dépense les 100 tout de suite, ce qui relance la consommation", "Il épargne 100 pour payer l’impôt de 105 de l’année suivante", "Il dépense la moitié et épargne le reste pour plus tard", "Il emprunte 100 de plus pour consommer davantage encore"], c: 1,
        e: "Placés à 5 %, les 100 deviennent 105, exactement la hausse d’impôt future." },
      { q: "Comment Barro répond-il à l’objection des générations futures ?",
        o: ["En disant que la dette ne sera jamais remboursée et ne coûtera rien", "Par l’altruisme des parents, qui augmentent leurs héritages pour compenser", "En supposant que la dette sera effacée par l’inflation des années à venir", "En comptant sur la croissance pour alléger la dette de chaque génération"], c: 1,
        e: "Les générations reliées par l’altruisme se comportent comme une famille immortelle." },
      { q: "Que montrent les études sur les chèques fiscaux américains de 2001 et 2008 ?",
        o: ["Que les ménages ont épargné la totalité des chèques reçus", "Que les ménages ont dépensé une part importante des chèques", "Que la consommation a baissé après l’envoi des chèques, comme prévu", "Que les impôts ont été relevés pour rembourser les chèques"], c: 1,
        e: "20 à 40 % en biens courants en 2001, 50 à 90 % en 2008 en comptant les voitures." },
      { q: "Ricardo croyait-il à l’équivalence qui porte son nom ?",
        o: ["Oui, car il pensait que les contribuables anticipent tout l’impôt futur", "Non, car il jugeait que les contribuables ne raisonnent pas ainsi", "Il ne l’a jamais évoquée, elle n’a été formulée qu’au XXe siècle", "Oui, il l’a démontrée par un modèle mathématique dans ses Principes"], c: 1,
        e: "Il formule l’équivalence en théorie, mais la juge fausse en pratique." }
    ],
    transfert: { q: "Un gouvernement annonce une baisse d’impôts financée par un emprunt, en précisant qu’elle sera suivie d’une hausse d’impôts dans deux ans. Dans quel cas la relance aura-t-elle le moins d’effet ?",
      o: ["Si la plupart des ménages ont de l’épargne, anticipent la hausse et gardent l’argent", "Si la plupart des ménages vivent au jour le jour et dépensent tout ce qu’ils reçoivent", "Si les ménages ne croient pas à la hausse future et dépensent la baisse d’impôt", "Si la baisse d’impôt est versée surtout aux ménages les plus modestes du pays"], c: 0,
      e: "Plus les ménages raisonnent comme le suppose Barro, moins la baisse d’impôt relance la consommation." },
    ouverte: {
      q: "De nombreux pays, de l’Allemagne à la Suisse, et l’Union européenne elle-même, se sont donné des règles qui limitent les déficits publics. L’équivalence ricardienne justifie-t-elle ou affaiblit-elle ces règles ?",
      r: "L’équivalence ricardienne joue dans les deux sens. Si elle était parfaitement vraie, la dette n’aurait aucune importance économique, puisque les ménages compenseraient tout déficit par leur épargne : une règle budgétaire serait inutile. C’est justement parce qu’elle est en grande partie fausse, parce que les citoyens sous-estiment la charge future de la dette, comme le pensait Ricardo, qu’une règle peut se justifier : elle compense la myopie des électeurs et la tentation des élus de reporter les coûts sur l’avenir. Mais l’échec de l’équivalence signifie aussi que la politique budgétaire a des effets réels sur la demande, ce qui justifie des déficits temporaires en récession ; la plupart des règles les autorisent, et les règles européennes ont été suspendues pendant la pandémie. Le débat porte sur l’équilibre entre ces deux préoccupations, et sur le traitement des investissements publics."
    },
    lectures: [
      ["Accessible", "N. Gregory Mankiw, Macroéconomie, chapitre sur la dette publique et l’équivalence ricardienne."],
      ["Intermédiaire", "Olivier Blanchard, Fiscal Policy under Low Interest Rates, 2023, chapitres 1 et 2."],
      ["Intermédiaire", "David Ricardo, « Essay on the Funding System », 1820."],
      ["Intermédiaire", "Robert Barro, « The Ricardian Approach to Budget Deficits », Journal of Economic Perspectives, 1989."],
      ["Recherche", "Robert Barro, « Are Government Bonds Net Wealth? », Journal of Political Economy, 1974 ; Jonathan Parker et al., « Consumer Spending and the Economic Stimulus Payments of 2008 », American Economic Review, 2013."]
    ],
    decouvrir: {
      questions: [
        { q: "Selon l’équivalence ricardienne, que fait un ménage qui reçoit une baisse d’impôt financée par l’emprunt ?",
          o: ["Il met l’argent de côté pour payer les impôts futurs", "Il dépense toute la somme pour profiter de la baisse", "Il emprunte davantage, sûr que l’État remboursera pour lui", "Il demande une hausse de salaire à son employeur pour compenser"], c: 0,
          e: "Si chacun anticipe les impôts futurs, la baisse d’impôt ne relance pas l’économie." },
        { q: "Pourquoi l’équivalence ne tient-elle qu’en partie dans les faits ?",
          o: ["Parce que beaucoup de ménages n’ont pas d’épargne et dépensent tout", "Parce que l’État renonce en général à relever ses impôts plus tard", "Parce que les ménages ne reçoivent jamais les baisses d’impôt annoncées", "Parce que les ménages épargnent tout ce qu’ils reçoivent, par prudence"], c: 0,
          e: "Les chèques américains de 2001 et 2008 ont été en grande partie dépensés." }
      ],
      duree: 5,
      html: `
<h3>Un cadeau qu’on rendra plus tard</h3>
<p>Imaginez que l’État vous accorde une baisse d’impôt de 100 francs cette année, mais qu’il emprunte pour la financer. L’an prochain, il devra rembourser, et augmentera vos impôts de 105 francs. Si vous le savez, vous n’allez pas dépenser vos 100 francs, vous les mettrez de côté pour régler la note plus tard. C’est l’idée de l’<b>équivalence ricardienne</b>.</p>
${calendrier}
<h3>Une idée que Ricardo ne croyait pas</h3>
<p>David <a href="#eco-ricardo">Ricardo</a> l’avait formulée en 1820, tout en ajoutant que les gens ne raisonnent pas ainsi. L’économiste Robert Barro l’a relancée en 1974. Si elle était vraie, une baisse d’impôt financée par la dette ne relancerait pas l’économie.</p>
<h3>Ce que montrent les faits</h3>
<p>Quand les États-Unis ont envoyé des chèques d’impôts aux ménages en 2001 et 2008, ceux-ci en ont dépensé une grande partie en quelques mois. Beaucoup de ménages n’ont pas d’épargne et dépensent tout revenu supplémentaire. L’équivalence ne tient donc qu’en partie.</p>
<h3>À retenir</h3>
<p>Ce que les gens anticipent pour l’avenir influence l’effet des impôts et de la dette. La notice complète présente le raisonnement, ses hypothèses et les preuves.</p>`,
      quiz: [0, 4]
    },
    resumes: {
      depart: "Payer la guerre par l’impôt ou par la dette ? Ricardo en 1820.",
      raisonnement: "Sept étapes, de la contrainte budgétaire de l’État à l’austérité expansionniste.",
      preuves: "Les chèques fiscaux américains, déficits et épargne privée, les ménages sans épargne.",
      cas: "La dette britannique après Waterloo, la dette des communes suisses, le Danemark en 1983.",
      objections: "Ricardo n’y croyait pas, contraintes de crédit, myopie, taux inférieur à la croissance.",
      ecoles: "Ricardo, Barro, Buchanan, les nouveaux classiques, les keynésiens, les études de ménages.",
      source: "Ricardo, 1820 : les contribuables ne les estiment jamais ainsi.",
      quiz: "Six questions corrigées, dont un calcul, et une question de réflexion.",
      lectures: "Cinq lectures classées par niveau."
    }
  };

  /* =====================================================================
     46. RENDEMENTS CROISSANTS
     ===================================================================== */
  const courbe = fig(300, (() => {
    const L = 90, R = 580, Top = 50, B = 240, X = (q) => L + q * (R - L) / 10, Y = (c) => B - c * 16;
    let s = `<text x="20" y="24" ${T}>Rendements croissants : le coût moyen baisse quand la production augmente</text>`;
    s += `<line x1="${L}" y1="${Top}" x2="${L}" y2="${B}" style="stroke:var(--ink-soft)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" style="stroke:var(--ink-soft)"/>`;
    s += `<text x="${L - 8}" y="${Top + 4}" text-anchor="end" ${M}>coût</text><text x="${L - 8}" y="${Top + 16}" text-anchor="end" ${M}>par unité</text><text x="${R}" y="${B + 20}" text-anchor="end" ${M}>quantité produite</text>`;
    let d = ""; for (let q = 0.6; q <= 10.001; q += 0.1) d += `${q < 0.65 ? "M" : "L"} ${X(q)} ${Y(1.5 + 6 / q)} `;
    s += `<path d="${d}" style="fill:none; stroke:var(--plum); stroke-width:2.8"/>`;
    [[1, "petit atelier"], [4, "usine moyenne"], [9, "grande usine"]].forEach(([q, t]) => {
      const c = 1.5 + 6 / q;
      s += `<circle cx="${X(q)}" cy="${Y(c)}" r="5" style="fill:var(--gold)"/><text x="${X(q) + 10}" y="${Y(c) - 8}" ${S}>${t} : ${c.toFixed(1).replace(".", ",")}</text>`;
    });
    s += `<text x="20" y="274" ${S}>Les coûts fixes (machines, recherche, logiciel) se répartissent sur plus d’unités. Le plus grand producteur</text>`;
    s += `<text x="20" y="290" ${S}>peut vendre moins cher, gagner des parts de marché, et grandir encore.</text>`;
    return s;
  })(), "Exemple : un coût fixe de 6 et un coût de 1,5 par unité. À 1 unité, chaque unité coûte 7,5 ; à 9 unités, environ 2,2. Pour un logiciel ou un médicament, où presque tout le coût est fixe, l’écart est encore plus spectaculaire.", "Courbe de coût moyen décroissante avec trois points");

  const verrou = fig(300, (() => {
    const L = 80, R = 600, B = 240, X = (n) => L + n * (R - L) / 100, Y = (p) => B - p * 1.8;
    const pa = [50, 54, 58, 55, 60, 64, 67, 71, 74, 78, 81, 84, 86, 88, 90, 92, 93, 94, 95, 96, 97];
    let s = `<text x="20" y="24" ${T}>Une course entre deux technologies à rendements croissants (schéma d’après Brian Arthur)</text>`;
    [0, 25, 50, 75, 100].forEach((v) => (s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v} %</text>`));
    s += `<polyline points="${pa.map((p, i) => `${X(i * 5)},${Y(p)}`).join(" ")}" style="fill:none; stroke:var(--note); stroke-width:2.6"/>`;
    s += `<polyline points="${pa.map((p, i) => `${X(i * 5)},${Y(100 - p)}`).join(" ")}" style="fill:none; stroke:var(--serial); stroke-width:2.6"/>`;
    s += `<text x="${X(100)}" y="${Y(100) - 6}" text-anchor="end" style="fill:var(--note); font:700 12px Geist, sans-serif">technologie A : domine</text>`;
    s += `<text x="${X(100)}" y="${Y(20)}" text-anchor="end" style="fill:var(--serial); font:700 12px Geist, sans-serif">technologie B : marginalisée</text>`;
    s += `<text x="${X(12)}" y="${Y(92)}" ${S}>une petite avance due au hasard…</text>`;
    s += `<text x="${X(50)}" y="${Y(45)}" ${S}>… attire de nouveaux utilisateurs, et s’amplifie</text>`;
    s += `<text x="${R}" y="${B + 20}" text-anchor="end" ${M}>nombre d’adoptions</text>`;
    s += `<text x="20" y="286" ${S}>Rien ne garantit que A soit la meilleure technologie : l’issue dépend de l’histoire, et une fois verrouillée, elle dure.</text>`;
    return s;
  })(), "Brian Arthur (1989) montre que lorsque chaque adoption rend une technologie plus attractive, par des effets d’apprentissage ou de réseau, de petits événements fortuits peuvent décider du vainqueur. L’économie peut alors rester « verrouillée » dans une solution qui n’est pas la meilleure. Trajectoire illustrative.", "Deux courbes divergentes de parts de marché");

  OEC.notices["rendements-croissants"] = {
    essentiel: [
      "Il y a rendements croissants quand augmenter la production fait baisser le coût de chaque unité, ou quand doubler les moyens de production fait plus que doubler la production. Ils naissent des coûts fixes, de la spécialisation, de l’apprentissage, des effets de réseau et de la concentration géographique des activités.",
      "Ils remettent en cause plusieurs résultats de la théorie classique : ils favorisent les grandes entreprises et les monopoles, rendent l’histoire et le hasard décisifs, et expliquent pourquoi les activités se concentrent dans certaines villes et certains pays.",
      "Longtemps mis de côté parce qu’ils compliquaient les modèles, ils ont été réintroduits à partir de la fin des années 1970 par Paul Krugman, pour le commerce et la géographie, puis par Paul Romer, pour la croissance. Ils sont au cœur de l’économie numérique."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : pourquoi les horlogers se regroupent-ils dans le Jura ?", html: `
<p>Pourquoi l’horlogerie s’est-elle concentrée dans l’arc jurassien, l’industrie pharmaceutique à Bâle, la finance à Zurich et à Genève, l’informatique dans la Silicon Valley ? Ni le climat ni les ressources naturelles ne suffisent à expliquer pourquoi ces activités s’y sont concentrées. Pourtant, une fois installées, ces industries y prospèrent depuis des décennies, parfois des siècles, et attirent sans cesse de nouvelles entreprises et de nouveaux talents.</p>
<p>En 1890, Alfred <a href="#eco-marshall">Marshall</a> observe le même phénomène dans les « districts industriels » anglais, comme la coutellerie de Sheffield ou le textile du Lancashire. Dans ces districts, remarque-t-il, les secrets du métier ne sont plus des secrets, ils sont comme « dans l’air », et les entreprises gagnent à être proches les unes des autres. On a là une forme de rendements croissants, l’une des notions les plus fécondes et les plus embarrassantes de la théorie économique.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Constants, décroissants, croissants</h4>
<p>On parle de rendements constants quand doubler tous les moyens de production double la production, de rendements décroissants quand elle augmente moins, et de rendements croissants quand elle augmente davantage. Si un atelier de 10 personnes et 10 machines produit 100 pièces, en doubler la taille donne 200 pièces avec des rendements constants, 180 avec des rendements décroissants, 230 avec des rendements croissants. La théorie classique de Ricardo reposait sur les rendements décroissants de la terre (<a href="#c-rente">voir rente</a>). Adam <a href="#eco-smith">Smith</a> avait pourtant décrit des rendements croissants avec la <a href="#c-division-travail">division du travail</a>.</p>
<h4>2. Les économies d’échelle internes</h4>
<p>Dans une entreprise, les rendements croissants viennent surtout des coûts fixes : une usine, une machine, un programme de recherche, un logiciel coûtent la même chose qu’on produise peu ou beaucoup. Plus on produit, plus ils se répartissent sur un grand nombre d’unités. Le logiciel et le médicament en offrent le cas extrême. Leur conception a coûté des centaines de millions, mais une unité supplémentaire ne coûte presque rien.</p>
${courbe}
<h4>3. Les économies externes</h4>
<p>Marshall distingue les économies internes à l’entreprise et les économies externes, qui viennent de la taille de l’industrie ou de la région. Dans un district industriel, les entreprises bénéficient d’un marché de travailleurs qualifiés, de fournisseurs spécialisés, et de la circulation des idées. Chacune profite ainsi de la présence des autres, sans rien payer pour cela. C’est une <a href="#c-externalite">externalité</a> positive, qui explique la concentration géographique des activités.</p>
<h4>4. Le problème théorique</h4>
<p>Les rendements croissants internes posent un problème à la théorie de la concurrence : si le plus grand producteur a toujours les coûts les plus bas, il finit par éliminer les autres et former un monopole (<a href="#c-concurrence-imparfaite">voir concurrence imparfaite</a>). Piero Sraffa pointe la difficulté en 1926. Pendant des décennies, les économistes ont préféré contourner l’obstacle en supposant des rendements constants ou décroissants, plus faciles à modéliser.</p>
<h4>5. L’apprentissage et les effets de réseau</h4>
<p>Les rendements croissants naissent aussi de l’apprentissage. En 1936, l’ingénieur Theodore Wright observe que le coût de fabrication d’un avion baisse d’environ 20 % chaque fois que la production cumulée double. S’y ajoutent les effets de réseau, puisqu’un téléphone, un réseau social ou une plateforme sont d’autant plus utiles qu’ils ont d’utilisateurs. Ces mécanismes donnent l’avantage au premier qui prend de l’avance.</p>
<h4>6. Le hasard et le verrouillage</h4>
<p>Avec des rendements croissants, l’histoire compte. Brian Arthur montre en 1989 que de petits événements fortuits peuvent décider quelle technologie l’emporte, et que l’économie peut rester « verrouillée » dans un choix qui n’est pas le meilleur. Paul David en avait donné en 1985 un exemple resté célèbre, le clavier QWERTY, conçu pour les machines à écrire mécaniques et toujours dominant bien après leur disparition.</p>
${verrou}
<h4>7. La nouvelle théorie du commerce et de la croissance</h4>
<p>À partir de 1979, Paul <a href="#eco-krugman">Krugman</a> montre que les rendements croissants expliquent le commerce entre pays semblables, qui échangent des produits similaires mais différenciés, et la concentration des industries dans certaines régions. En 1990, Paul Romer montre que les idées, non rivales (une formule ou un procédé peut servir à tous en même temps sans s’user), engendrent des rendements croissants au niveau de toute l’économie, ce qui explique une croissance durable. Tous deux recevront le prix Nobel, Krugman en 2008 et Romer en 2018.</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Les usines à un million de dollars</h4>
<p>Michael Greenstone, Richard Hornbeck et Enrico Moretti (2010) suivent l’arrivée de très grandes usines dans des comtés américains. Leur astuce consiste à comparer les comtés gagnants avec ceux qui avaient été finalistes pour accueillir la même usine. Cinq ans après l’ouverture, la productivité des usines déjà présentes dans les comtés gagnants est supérieure d’environ 12 %. C’est une mesure directe des économies d’agglomération décrites par Marshall.</p>
<h4>La courbe d’apprentissage du solaire</h4>
<p>Le prix des panneaux solaires photovoltaïques a baissé de plus de 99 % depuis les années 1970, autrement dit il est tombé à moins d’un centième de son niveau d’alors. Les études montrent qu’il diminue d’environ 20 % chaque fois que la production mondiale cumulée double, à peu près au même rythme que les avions de Wright. Ce mécanisme explique pourquoi les subventions des débuts, en Allemagne notamment, ont contribué à faire baisser les prix pour le monde entier, puisqu’en gonflant la production cumulée, elles ont fait descendre tout le marché le long de la courbe.</p>
<h4>Les emplois qui en créent d’autres</h4>
<p>Enrico Moretti, dans The New Geography of Jobs (2012), estime qu’aux États-Unis, chaque nouvel emploi dans un secteur innovant d’une ville crée environ cinq emplois supplémentaires dans les services locaux. Les villes innovantes attirent ainsi toujours plus d’emplois et de talents, ce qui creuse l’écart avec les autres régions.</p>` }
    ],
    cas: [
      { titre: "Bâle et la pharmacie", html: `
<p>L’industrie chimique bâloise naît au XIXe siècle de la production de teintures pour l’industrie textile et la soierie, grâce à la proximité du Rhin, à la présence de chimistes et à une législation sur les brevets alors moins contraignante qu’ailleurs. Elle se transforme au XXe siècle en industrie pharmaceutique, avec des entreprises comme Roche et Novartis. Aujourd’hui, la région bâloise concentre des sièges mondiaux, des centres de recherche, des start-ups de biotechnologie, des universités et des sous-traitants spécialisés. Chaque acteur attire les autres, et l’ensemble offre un exemple type d’économies externes à la Marshall, où un avantage historique est devenu durable.</p>` },
      { titre: "La Silicon Valley", html: `
<p>En 1956, William Shockley, coinventeur du transistor, installe un laboratoire près de l’université Stanford, en Californie. L’année suivante, huit de ses chercheurs claquent la porte pour fonder Fairchild Semiconductor. L’entreprise devient une pépinière, puisque d’anciens employés de Fairchild créent par la suite des dizaines d’entreprises, dont Intel en 1968. Ingénieurs, investisseurs en capital-risque (qui financent des jeunes entreprises en échange d’une part de leur capital), avocats spécialisés et sous-traitants s’installent à leur tour dans la région, et chaque nouvelle entreprise la rend plus attractive pour la suivante. Malgré des loyers parmi les plus élevés du monde, la Silicon Valley reste souvent tenue pour le premier centre mondial de l’innovation numérique. Une avance prise dans les années 1950 s’est renforcée d’elle-même pendant soixante-dix ans.</p>` },
      { titre: "Le clavier QWERTY et sa controverse", html: `
<p>Pour Paul David (1985), le clavier QWERTY illustre le verrouillage : conçu dans les années 1870 pour éviter que les tiges des machines à écrire ne se coincent, il serait resté dominant malgré l’existence de dispositions plus efficaces, comme le clavier Dvorak, parce que dactylos et fabricants s’étaient coordonnés dessus. En 1990, Stan Liebowitz et Stephen Margolis jettent le doute avec « La fable des touches », où ils contestent les preuves de la supériorité du clavier Dvorak. Quelle qu’en soit l’issue, la controverse montre combien il est difficile de prouver qu’un marché est verrouillé dans une solution inférieure.</p>` }
    ],
    objections: `
<h4>1. Les rendements finissent par décroître</h4>
<p>Passé une certaine taille, les entreprises deviennent difficiles à gérer, tandis que les villes souffrent de congestion, de loyers élevés et de pollution. Les rendements croissants ne sont pas illimités, ce qui explique que plusieurs entreprises et plusieurs villes coexistent.</p>
<h4>2. Le verrouillage est rare</h4>
<p>Liebowitz et Margolis soutiennent que les marchés savent corriger les mauvais choix technologiques quand l’écart de qualité est important, et que les exemples de verrouillage dans une solution vraiment inférieure sont rares et contestables.</p>
<h4>3. La politique industrielle risquée</h4>
<p>Les rendements croissants peuvent justifier qu’un État soutienne ses industries pour qu’elles prennent l’avantage. C’est ce qu’on appelle la politique commerciale stratégique, formalisée par James Brander et Barbara Spencer en 1985. Mais choisir les bons secteurs est difficile, et les autres pays peuvent répliquer. Krugman a mis en garde contre ces politiques, souvent captées par des intérêts particuliers (<a href="#c-choix-public">voir choix publics</a>).</p>
<h4>4. Les gagnants emportent tout</h4>
<p>Dans l’économie numérique, les rendements croissants et les effets de réseau conduisent à des positions dominantes durables, et à des inégalités entre entreprises, régions et personnes. La question de leur régulation est devenue centrale.</p>`,
    ecoles: `
<p><b><a href="#eco-smith">Smith</a></b> relie la productivité à la division du travail et à la taille du marché.</p>
<p><b><a href="#eco-marshall">Marshall</a></b> distingue économies internes et externes, et décrit les districts industriels.</p>
<p><b>Sraffa</b> (1926) en montre l’incompatibilité avec la concurrence parfaite ; <b>Allyn Young</b> (1928) en fait un moteur de croissance.</p>
<p><b>Brian Arthur</b> et <b>Paul David</b> étudient le verrouillage technologique.</p>
<p><b><a href="#eco-krugman">Krugman</a></b> renouvelle le commerce international et la géographie économique.</p>
<p><b>Paul Romer</b> fonde la croissance endogène sur les idées.</p>`,
    source: {
      titre: "Alfred Marshall, Principes d’économie politique, 1890, livre IV, chapitre 10",
      texte: "Les secrets du métier cessent d’être des secrets ; ils sont pour ainsi dire dans l’air, et les enfants en apprennent inconsciemment beaucoup.",
      notes: `
<p><b>Les districts industriels.</b> Marshall décrit les régions où une industrie est concentrée depuis longtemps. Les compétences s’y transmettent, les innovations s’y diffusent rapidement : « si un homme a une idée nouvelle, elle est reprise par d’autres et combinée à leurs propres suggestions ».</p>
<p><b>Trois avantages.</b> Marshall identifie la transmission des savoirs, la présence d’industries auxiliaires spécialisées, et un marché du travail où les employeurs trouvent les compétences et les travailleurs des emplois. La recherche moderne sur l’agglomération reprend encore ces trois mécanismes.</p>
<p><b>Une idée redécouverte.</b> Marginalisée pendant des décennies, l’analyse de Marshall est redécouverte dans les années 1980 par les économistes de la géographie et les sociologues qui étudient les districts italiens et la Silicon Valley.</p>`
    },
    quiz: [
      { q: "Qu’est-ce que des rendements croissants ?",
        o: ["Une hausse du rendement des placements financiers, comme les intérêts d’une obligation", "Le fait que doubler les moyens de production fait plus que doubler la production", "Une hausse régulière des profits d’une entreprise d’une année à l’autre", "Le fait que chaque unité supplémentaire produite coûte de plus en plus cher"], c: 1,
        e: "Le coût unitaire baisse alors avec la quantité. Les coûts fixes, l’apprentissage et les effets de réseau en sont les principales sources." },
      { q: "Avec un coût fixe de 6 et un coût de 1,5 par unité, quel est le coût moyen pour 3 unités ?",
        o: ["1,5", "3,5", "6", "7,5"], c: 1,
        e: "(6 + 3 × 1,5) / 3 = 10,5 / 3 = 3,5." },
      { q: "Que sont les économies externes selon Marshall ?",
        o: ["Les économies réalisées par une entreprise en achetant ses intrants à l’étranger", "Les avantages tirés de la présence d’autres entreprises de la même industrie", "Les baisses de coûts obtenues grâce à la taille de l’entreprise elle-même", "Les gains tirés de l’exportation de ses produits vers d’autres régions"], c: 1,
        e: "Main-d’œuvre qualifiée, fournisseurs spécialisés, circulation des idées." },
      { q: "Qu’est-ce que le « verrouillage » technologique décrit par Brian Arthur ?",
        o: ["La protection légale d’une invention par un brevet, pendant une durée fixée", "La domination durable d’une technologie, due à une avance initiale amplifiée", "Le remplacement rapide d’une technologie par une autre, jugée meilleure", "L’obligation légale d’utiliser la même norme technique pour tous"], c: 1,
        e: "Avec des rendements croissants, l’histoire et le hasard peuvent décider du vainqueur, même si la technologie retenue n’est pas la meilleure." },
      { q: "Que montrent Greenstone, Hornbeck et Moretti avec l’arrivée de grandes usines ?",
        o: ["Qu’elles ne modifient pas la productivité des usines déjà installées", "Que la productivité des usines déjà là augmente d’environ 12 % en cinq ans", "Que les salaires baissent dans la région où les usines s’installent", "Que les entreprises locales ferment, car les nouvelles usines les évincent"], c: 1,
        e: "C’est une mesure directe des économies d’agglomération." }
    ],
    transfert: { q: "Une grande partie des entreprises de cinéma des États-Unis est concentrée à Los Angeles, et une grande partie de l’industrie mondiale des semi-conducteurs à Taïwan. Comment les rendements croissants l’expliquent-ils ?",
      o: ["Une avance initiale attire travailleurs et fournisseurs, ce qui renforce l’avantage", "Ces régions possèdent des ressources naturelles que l’on ne trouve nulle part ailleurs", "La loi réserve ces activités à ces régions et les interdit ailleurs", "Ces industries ont des coûts qui augmentent avec la taille de chaque entreprise"], c: 0,
      e: "Avec des rendements croissants, une petite avance historique peut devenir décisive et durable." },
    ouverte: {
      q: "Les États doivent-ils chercher à attirer et à concentrer certaines industries, comme les semi-conducteurs ou les batteries, par des subventions ou des avantages fiscaux ciblés ?",
      r: "Les rendements croissants d’agglomération plaident pour cette stratégie : une fois qu’un écosystème est constitué, il attire de lui-même entreprises et talents, et ses bénéfices peuvent dépasser l’aide initiale. Taïwan, la Corée du Sud ou plus récemment les États-Unis, avec leur grand programme de 2022 en faveur des puces, ont misé sur ce raisonnement. Mais la stratégie a des limites. Les subventions des uns appellent celles des autres, dans une course coûteuse ; les avantages fiscaux sont contraints par l’impôt minimum de 15 % sur les grandes entreprises, adopté sous l’égide de l’OCDE ; choisir les industries d’avenir est difficile, et un pôle bâti sur une seule aide peut disparaître avec elle. Les facteurs durables des grands pôles sont plutôt la qualité des universités et de la formation, la stabilité institutionnelle et l’ouverture aux talents étrangers. Beaucoup d’économistes recommandent d’investir dans ces conditions générales plutôt que de subventionner des secteurs particuliers."
    },
    lectures: [
      ["Accessible", "Enrico Moretti, The New Geography of Jobs, 2012."],
      ["Accessible", "Paul Krugman, La Mondialisation n’est pas coupable, 1998 (Pop Internationalism, 1996), chapitres sur la géographie et le commerce."],
      ["Intermédiaire", "Alfred Marshall, Principes d’économie politique (1890), livre IV, chapitres 9 à 13."],
      ["Intermédiaire", "W. Brian Arthur, Increasing Returns and Path Dependence in the Economy, 1994."],
      ["Recherche", "Paul Romer, « Endogenous Technological Change », Journal of Political Economy, 1990 ; Paul Krugman, « Increasing Returns and Economic Geography », Journal of Political Economy, 1991."]
    ],
    decouvrir: {
      questions: [
        { q: "Pourquoi le coût de chaque copie d’un logiciel baisse-t-il quand on en vend davantage ?",
          o: ["Parce que le coût de conception se répartit sur davantage de copies", "Parce que les programmeurs sont moins bien payés quand on en vend plus", "Parce que l’État subventionne les logiciels les plus vendus", "Parce que la demande baisse et que les entreprises réduisent leurs coûts"], c: 0,
          e: "Ce sont des rendements croissants : ils avantagent les grands et le premier arrivé." },
        { q: "Pourquoi les entreprises d’un même secteur gagnent-elles à se regrouper dans une région ?",
          o: ["Parce qu’elles partagent des travailleurs qualifiés, des fournisseurs et des idées", "Parce que les loyers y sont nettement plus bas que partout ailleurs dans le pays", "Parce que la loi les y oblige, dans des zones industrielles désignées", "Parce qu’elles peuvent s’entendre plus facilement sur les prix de vente"], c: 0,
          e: "Selon Marshall, les secrets du métier y sont « dans l’air »." }
      ],
      duree: 5,
      html: `
<h3>Plus on produit, moins ça coûte</h3>
<p>Concevoir un logiciel ou un médicament coûte des centaines de millions ; en produire une copie supplémentaire ne coûte presque rien. Plus on en vend, plus le coût de chaque unité baisse, ce que les économistes appellent des <b>rendements croissants</b>. Ils avantagent les grandes entreprises et le premier arrivé.</p>
${courbe}
<h3>Pourquoi les entreprises se regroupent</h3>
<p>La finance à Londres, l’informatique dans la Silicon Valley, la pharmacie à Bâle : les entreprises d’un même secteur gagnent à être proches, car elles partagent des travailleurs qualifiés, des fournisseurs et des idées. Alfred Marshall disait en 1890 que, dans ces régions, les secrets du métier sont « dans l’air ».</p>
<h3>Le hasard et l’histoire</h3>
<p>Avec les rendements croissants, une petite avance due au hasard peut devenir décisive : une technologie l’emporte parce qu’elle a été adoptée un peu plus tôt, pas forcément parce qu’elle est la meilleure. Le clavier QWERTY en serait un exemple, même si c’est discuté.</p>
<h3>À retenir</h3>
<p>Les rendements croissants expliquent la concentration des activités et des richesses. La notice complète présente les mécanismes, les preuves et les débats.</p>`,
      quiz: [0, 2]
    },
    resumes: {
      depart: "Pourquoi les horlogers se regroupent-ils dans le Jura ? Marshall et les districts industriels.",
      raisonnement: "Sept étapes, des économies d’échelle à la croissance endogène.",
      preuves: "Les usines à un million de dollars, la courbe d’apprentissage du solaire, les emplois qui en créent d’autres.",
      cas: "Bâle et la pharmacie, la Silicon Valley, le clavier QWERTY.",
      objections: "Rendements qui décroissent, verrouillage rare, politique industrielle risquée, les gagnants emportent tout.",
      ecoles: "Smith, Marshall, Sraffa et Young, Arthur et David, Krugman, Romer.",
      source: "Marshall, 1890 : les secrets du métier sont dans l’air.",
      quiz: "Six questions corrigées, dont un calcul, et une question de réflexion.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
})();
