/* Œconomia — notices longues, lot 5 (b) : trappe à liquidité, anticipations rationnelles */
(function () {
  const T = 'style="fill:var(--ink); font:600 13px Geist, sans-serif"';
  const S = 'style="fill:var(--ink-soft); font:500 11.5px Geist, sans-serif"';
  const M = 'style="fill:var(--ink-soft); font:500 11px \'Geist Mono\', monospace"';
  const fig = (h, body, caption, label) => `<figure class="schema"><svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;

  /* =====================================================================
     25. TRAPPE À LIQUIDITÉ
     ===================================================================== */
  const lm = fig(300, (() => {
    const L = 80, R = 600, Top = 50, B = 250;
    let s = `<text x="20" y="24" ${T}>La demande de monnaie et le plancher des taux (d’après Keynes et Hicks)</text>`;
    s += `<line x1="${L}" y1="${Top}" x2="${L}" y2="${B}" style="stroke:var(--ink-soft)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" style="stroke:var(--ink-soft)"/>`;
    s += `<text x="${L - 8}" y="${Top + 4}" text-anchor="end" ${M}>taux</text>`;
    s += `<text x="${R}" y="${B + 20}" text-anchor="end" ${M}>quantité de monnaie détenue</text>`;
    s += `<path d="M ${L + 30} ${Top + 10} C ${L + 120} ${B - 60}, ${L + 200} ${B - 32}, ${L + 290} ${B - 30} L ${R - 20} ${B - 30}" style="fill:none; stroke:var(--plum); stroke-width:2.6"/>`;
    s += `<text x="${L + 300}" y="${B - 40}" style="fill:var(--plum); font:700 12px Geist, sans-serif">trappe : la courbe devient horizontale</text>`;
    [[L + 130, "var(--ink-soft)"], [L + 230, "var(--note)"], [L + 400, "var(--gold)"]].forEach(([x, c], i) => {
      s += `<line x1="${x}" y1="${Top + 20}" x2="${x}" y2="${B}" style="stroke:${c}; stroke-dasharray:4 4"/>`;
      s += `<text x="${x}" y="${Top + 14}" text-anchor="middle" ${M}>offre ${i + 1}</text>`;
    });
    s += `<text x="${L + 140}" y="${Top + 70}" ${S}>Plus de monnaie :</text><text x="${L + 140}" y="${Top + 86}" ${S}>le taux baisse.</text>`;
    s += `<text x="${L + 410}" y="${Top + 70}" ${S}>Encore plus de monnaie :</text><text x="${L + 410}" y="${Top + 86}" ${S}>le taux ne bouge plus.</text>`;
    s += `<text x="${L - 8}" y="${B - 26}" text-anchor="end" ${M}>≈ 0</text>`;
    return s;
  })(), "Quand le taux est déjà très bas, détenir de la monnaie ne coûte presque rien et les titres ne rapportent presque plus, et le public absorbe alors toute la monnaie supplémentaire sans la dépenser ni la prêter. La banque centrale peut bien augmenter l’offre de monnaie, le taux ne baisse plus.", "Courbe de demande de monnaie qui devient horizontale près de zéro");

  const periodes = fig(250, (() => {
    const L = 140, R = 610, X = (y) => L + (y - 1995) * (R - L) / 30;
    const rows = [["Japon", [[1999, 2006], [2008, 2024]], "var(--serial)"], ["États-Unis", [[2008, 2015.9], [2020.2, 2022.2]], "var(--note)"], ["Zone euro", [[2012.5, 2022.6]], "var(--plum)"], ["Suisse", [[2011.6, 2022.7]], "var(--gold)"]];
    let s = `<text x="20" y="24" ${T}>Périodes où le taux directeur était à zéro ou en dessous (arrondies)</text>`;
    [1995, 2000, 2005, 2010, 2015, 2020, 2025].forEach((y) => (s += `<line x1="${X(y)}" y1="44" x2="${X(y)}" y2="204" style="stroke:var(--line)"/><text x="${X(y)}" y="222" text-anchor="middle" ${M}>${y}</text>`));
    rows.forEach(([n, ps, c], i) => {
      const y = 56 + i * 38;
      s += `<text x="${L - 12}" y="${y + 15}" text-anchor="end" ${T}>${n}</text>`;
      ps.forEach(([a, b]) => (s += `<rect x="${X(a)}" y="${y}" width="${X(b) - X(a)}" height="22" rx="4" style="fill:${c}"/>`));
    });
    return s;
  })(), "Taux nuls ou négatifs (moins de 0,25 % environ). Le Japon a ouvert la voie en 1999 ; il ne sort des taux négatifs qu’en mars 2024. La Suisse a appliqué −0,75 % de janvier 2015 à juin 2022. Dates arrondies, à titre d’ordre de grandeur.", "Frise de quatre pays montrant les périodes de taux nuls");

  OEC.notices["trappe-liquidite"] = {
    essentiel: [
      "Il y a trappe à liquidité quand les taux d’intérêt sont si bas que la banque centrale ne peut plus les faire baisser : la monnaie qu’elle crée est conservée au lieu d’être prêtée ou dépensée, et la politique monétaire classique perd son efficacité.",
      "Keynes en évoque la possibilité en 1936 tout en disant n’en connaître aucun exemple. Après la guerre, l’idée reste une curiosité théorique jusqu’au Japon des années 1990, puis devient centrale après 2008, quand les grandes banques centrales atteignent toutes le plancher des taux.",
      "Pour en sortir, les banques centrales ont inventé des outils non conventionnels : promesses sur les taux futurs, achats massifs de titres, taux négatifs, cours plancher en Suisse. Beaucoup d’économistes y ajoutent la relance budgétaire, plus efficace dans ces circonstances."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : que faire quand les taux sont déjà à zéro ?", html: `
<p>Contre une récession, le remède classique tient en une phrase. La banque centrale baisse ses taux d’intérêt, les crédits deviennent moins chers, les entreprises investissent, les ménages empruntent pour acheter un logement ou une voiture, et la demande repart. Mais que se passe-t-il quand les taux sont déjà à zéro et que l’économie reste déprimée ?</p>
<p>Après la Seconde Guerre mondiale, pendant un demi-siècle, la question paraît purement théorique. Puis vient le Japon. Après presque dix ans de stagnation consécutive à l’éclatement de sa bulle financière, la Banque du Japon ramène à zéro, en février 1999, son taux directeur, c’est-à-dire le taux auquel elle prête aux banques. Et l’économie ne repart pas. En 1998 déjà, Paul <a href="#eco-krugman">Krugman</a> avait publié un article au titre provocateur : « Elle est de retour : la crise japonaise et le retour de la trappe à liquidité ». Dix ans plus tard, après la faillite de Lehman Brothers, la Réserve fédérale et la Banque d’Angleterre ramènent leurs taux à zéro ou presque, et la BNS puis la BCE les rejoignent dans les années qui suivent.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Pourquoi détient-on de la monnaie ?</h4>
<p>Chez <a href="#eco-keynes">Keynes</a>, on garde de la monnaie pour effectuer ses transactions, par précaution, et par spéculation. C’est ce troisième motif qui compte ici, et il tient aux obligations, ces titres de dette qui versent un intérêt fixe. Si les taux d’intérêt montent, les nouvelles obligations rapportent davantage, et les anciennes perdent de leur valeur. Celui qui pense que les taux vont monter préfère donc garder sa monnaie plutôt qu’acheter des obligations. C’est la <a href="#c-preference-liquidite">préférence pour la liquidité</a>, et le taux d’intérêt devient, dans cette optique, la récompense de ceux qui acceptent d’y renoncer.</p>
<h4>2. Comment la banque centrale agit-elle ?</h4>
<p>En temps normal, quand la banque centrale crée davantage de monnaie, les taux baissent. Le public, qui se retrouve avec plus de monnaie qu’il n’en souhaite, achète des titres, ce qui fait monter leur prix et baisser leur rendement. Les crédits deviennent moins chers, et l’investissement augmente.</p>
<h4>3. Le plancher</h4>
<p>Mais quand les taux sont déjà très bas, détenir de la monnaie ne coûte presque rien, et les titres ne rapportent presque plus rien, tout en exposant à une perte si les taux remontent. Le public est alors prêt à absorber toute la monnaie supplémentaire sans rien acheter d’autre. Keynes écrit au chapitre 15 de la Théorie générale que la préférence pour la liquidité peut devenir « virtuellement absolue ». John Hicks traduit l’idée dans son célèbre schéma de 1937, connu depuis sous le nom d’IS-LM. La courbe LM y représente les combinaisons de revenu et de taux d’intérêt pour lesquelles le public détient exactement la monnaie disponible. Aux taux très bas, cette courbe devient horizontale, et c’est la trappe.</p>
${lm}
<h4>4. Pourquoi pas des taux négatifs ?</h4>
<p>Une banque centrale peut fixer des taux légèrement négatifs, comme la BCE, la BNS ou la Banque du Japon l’ont fait. Mais pas très négatifs, à cause des billets de banque, qui rapportent zéro. Si les dépôts coûtaient trop cher, les épargnants et les entreprises retireraient leur argent en liquide et l’entasseraient dans des coffres. Le plancher effectif se situe donc un peu en dessous de zéro, à un niveau qui dépend du coût de stockage et d’assurance des billets.</p>
<h4>5. Le piège de la déflation</h4>
<p>Le problème s’aggrave si les prix baissent. Prenons un taux nominal nul et des prix qui baissent de 2 % par an. Le taux réel, celui qui compte pour l’emprunteur, atteint alors 2 %, ce qui est trop élevé pour une économie déprimée. La déflation pousse aussi à reporter les achats, puisque les prix seront plus bas demain, et elle alourdit le poids des dettes. Une économie peut ainsi rester coincée dans une stagnation déflationniste, ce que la <a href="#c-stagnation-seculaire">stagnation séculaire</a> décrit à plus long terme.</p>
<h4>6. La promesse d’être irresponsable</h4>
<p>Krugman propose en 1998 une solution paradoxale. La banque centrale doit promettre de manière crédible de laisser l’inflation monter à l’avenir, une fois la reprise venue. Si le public y croit, les taux réels baissent dès aujourd’hui, même avec un taux nominal nul. Selon sa formule, la banque centrale doit « promettre de manière crédible d’être irresponsable ». C’est l’idée qui inspire le « forward guidance », les engagements sur les taux futurs, adopté par la Réserve fédérale après 2008.</p>
<h4>7. Les autres outils</h4>
<p>Les banques centrales ont développé tout un arsenal. Le premier outil est l’assouplissement quantitatif. Il consiste à acheter massivement des obligations d’État et d’entreprises, en les payant avec de la monnaie nouvelle, pour faire baisser les taux à long terme. S’y ajoutent les taux négatifs et les prêts ciblés aux banques. Un petit pays ouvert peut aussi jouer sur le change, et Lars Svensson avait proposé en 2001 de déprécier délibérément la monnaie pour sortir de la trappe. Reste enfin la politique budgétaire. Plusieurs travaux, comme ceux de Lawrence Christiano, Martin Eichenbaum et Sergio Rebelo (2011), montrent que le <a href="#c-multiplicateur">multiplicateur</a> des dépenses publiques est nettement plus élevé quand les taux sont bloqués à zéro.</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Les années 1930</h4>
<p>Aux États-Unis, les taux des bons du Trésor à court terme tombent pratiquement à zéro à partir de 1932 et y restent jusqu’à la Seconde Guerre mondiale. Au lieu de prêter, les banques accumulent des réserves excédentaires considérables, c’est-à-dire de l’argent déposé à la banque centrale au-delà du minimum exigé. Pour beaucoup d’économistes, c’est la première trappe à liquidité de l’histoire moderne, même si Keynes ne l’avait pas identifiée comme telle.</p>
<h4>Le Japon, laboratoire du monde</h4>
<p>Le Japon sert de banc d’essai à presque tous les outils. Il passe au taux zéro dès 1999 et à l’assouplissement quantitatif de 2001 à 2006, puis lance à partir de 2013 l’« Abenomics » (la politique du Premier ministre Shinzo Abe), avec des achats massifs de titres par la Banque du Japon sous la direction de Haruhiko Kuroda, avant d’adopter des taux négatifs en 2016. La déflation a cessé, mais l’inflation est restée durablement inférieure à l’objectif de 2 % jusqu’au choc mondial de 2022.</p>
${periodes}
<h4>Après 2008</h4>
<p>La Réserve fédérale maintient son taux entre 0 et 0,25 % de décembre 2008 à décembre 2015, et achète plusieurs milliers de milliards de dollars de titres. L’inflation reste faible malgré l’énorme création de monnaie de banque centrale. Beaucoup d’économistes y voient une confirmation de l’intuition de la trappe, puisque la monnaie créée a été conservée sous forme de réserves bancaires. D’autres l’expliquent en partie par la rémunération de ces réserves, introduite par la Réserve fédérale en octobre 2008. Les études concluent en général que l’assouplissement quantitatif a fait baisser les taux à long terme, mais son effet sur l’activité reste débattu.</p>` }
    ],
    cas: [
      { titre: "Le Japon et les « Abenomics », 2013", html: `
<p>Après quinze ans de prix stagnants ou en baisse, le Japon lance en 2013 une politique de choc. La Banque du Japon se fixe un objectif d’inflation de 2 % et promet de doubler la base monétaire (les billets et les dépôts des banques à la banque centrale) en deux ans, en achetant massivement des obligations d’État. En 2016, elle y ajoute un taux légèrement négatif. Le bilan est mitigé. Le yen baisse, les profits des entreprises et l’emploi progressent, mais l’inflation reste longtemps sous l’objectif. Il faudra le choc mondial de 2022 pour qu’elle le dépasse durablement, et la Banque du Japon ne sortira des taux négatifs qu’en mars 2024. L’épisode montre à la fois les ressources et les limites d’une banque centrale prise dans la trappe.</p>` },
      { titre: "Le débat sur la suppression des billets", html: `
<p>Puisque ce sont les billets qui empêchent les taux de descendre très en dessous de zéro, certains économistes ont proposé de les limiter. Kenneth Rogoff, dans The Curse of Cash (2016), propose de supprimer progressivement les grosses coupures, qui servent aussi à l’évasion fiscale et aux trafics. La BCE a cessé d’émettre le billet de 500 euros en 2019. La Suisse a fait le choix inverse. Le billet de 1 000 francs, l’un des plus élevés en valeur au monde, reste émis, et les Suisses tiennent à leur argent liquide. Garder des billets y coûte donc moins cher qu’ailleurs, ce qui devrait en principe rapprocher de zéro le plancher des taux. La BNS a pourtant maintenu un taux de −0,75 % de 2015 à 2022, en exonérant une partie des avoirs des banques, sans que la suppression des billets soit à l’ordre du jour.</p>` },
      { titre: "Keynes et l’investissement public", html: `
<p>Keynes ne comptait pas sur la politique monétaire pour sortir de la dépression. Dans une lettre ouverte au président Roosevelt publiée dans le New York Times en décembre 1933, il recommande avant tout des dépenses publiques financées par l’emprunt. Il ajoute que la baisse des taux à long terme pourrait aider, mais qu’elle ne suffira pas. On lui attribue souvent une comparaison célèbre, selon laquelle la politique monétaire en dépression revient à « pousser sur une ficelle ». L’image dit bien l’asymétrie. On peut tirer sur une ficelle pour freiner l’économie, pas pousser dessus pour l’accélérer.</p>` }
    ],
    objections: `
<h4>1. La trappe n’existe pas vraiment</h4>
<p>Milton <a href="#eco-friedman">Friedman</a> et les monétaristes soutiennent qu’une banque centrale résolue peut toujours relancer les dépenses en créant assez de monnaie, en achetant n’importe quel actif. Friedman accusait la Réserve fédérale des années 1930 de ne pas avoir créé assez de monnaie. À ses yeux, la trappe traduit un manque de volonté, pas une impossibilité.</p>
<h4>2. Les outils non conventionnels ont fonctionné</h4>
<p>Ben Bernanke, président de la Réserve fédérale de 2006 à 2014, estime que l’assouplissement quantitatif et les engagements sur les taux futurs ont fourni l’équivalent de plusieurs points de baisse de taux. Pour lui, le plancher limite la politique monétaire, mais ne la rend pas impuissante.</p>
<h4>3. Les effets secondaires</h4>
<p>Des taux nuls ou négatifs pendant des années ne vont pas sans effets secondaires. On leur reproche de faire monter le prix des actifs et de l’immobilier, de mettre en difficulté les caisses de pension et les assureurs, de maintenir en vie des entreprises peu productives et de rogner les marges des banques. La Banque des règlements internationales a souvent mis en garde contre ces risques.</p>
<h4>4. Un phénomène peut-être révolu</h4>
<p>Avec le retour de l’inflation en 2021-2022, les banques centrales ont relevé leurs taux bien au-dessus de zéro. Pour certains, la trappe à liquidité était liée à des circonstances exceptionnelles ; pour d’autres, elle reviendra à la prochaine grande récession si les taux naturels restent bas.</p>`,
    ecoles: `
<p><b><a href="#eco-keynes">Keynes</a></b> en évoque la possibilité en 1936 ; Hicks la formalise en 1937 ; Robertson la nomme.</p>
<p><b><a href="#eco-friedman">Friedman</a></b> et les monétaristes en contestent la portée.</p>
<p><b><a href="#eco-krugman">Krugman</a></b> la remet au premier plan en 1998 avec le Japon.</p>
<p><b>Bernanke</b>, Svensson et Woodford conçoivent les politiques non conventionnelles.</p>
<p><b><a href="#eco-summers">Summers</a></b> l’intègre dans la théorie de la stagnation séculaire.</p>
<p><b>Rogoff</b> propose de repousser le plancher en limitant les billets.</p>`,
    source: {
      titre: "J. M. Keynes, Théorie générale de l’emploi, de l’intérêt et de la monnaie, 1936, chapitre 15",
      texte: "Il est possible qu’après que le taux de l’intérêt est tombé à un certain niveau, la préférence pour la liquidité devienne virtuellement absolue.",
      notes: `
<p><b>La suite du passage.</b> Keynes précise qu’il ne connaît pas d’exemple de cette situation, mais que si elle se produisait, l’autorité monétaire perdrait le contrôle effectif du taux d’intérêt. Il s’agit pour lui d’un cas limite.</p>
<p><b>« Un certain niveau ».</b> Keynes ne parle pas de taux nul : il pensait que le plancher pouvait être positif, de l’ordre de 2 %, en raison du risque de perte sur les obligations à long terme. L’expérience récente a montré que le plancher pouvait se situer sous zéro.</p>
<p><b>Ce que le chapitre veut montrer.</b> Le taux d’intérêt est un phénomène monétaire et psychologique, qui dépend des anticipations sur les taux futurs. Il ne s’ajuste pas automatiquement pour égaliser épargne et investissement, contrairement à ce que pensaient les classiques.</p>`
    },
    quiz: [
      { q: "Qu’est-ce qu’une trappe à liquidité ?",
        o: ["Une situation où la banque centrale n’a plus les moyens de créer de monnaie", "Une situation où les taux sont si bas que la monnaie créée est conservée, non dépensée", "Une situation où les taux sont trop élevés pour que l’on emprunte", "Un excès d’inflation qui pousse chacun à dépenser avant la hausse des prix"], c: 1,
        e: "La banque centrale ne peut plus faire baisser les taux, et la politique monétaire classique perd son effet." },
      { q: "Pourquoi les taux ne peuvent-ils pas descendre très en dessous de zéro ?",
        o: ["Parce que l’inflation deviendrait incontrôlable pour la banque centrale", "Parce que l’on peut garder son argent en billets, qui rapportent zéro", "Parce que les banques feraient faillite en cascade dans tout le pays", "Parce que les banques centrales n’ont pas le droit de perdre de l’argent"], c: 1,
        e: "Si les dépôts coûtaient trop cher, on retirerait son argent en billets." },
      { q: "Avec un taux nominal nul et des prix qui baissent de 2 % par an, quel est le taux réel ?",
        o: ["−2 %", "0 %", "+2 %", "+4 %"], c: 2,
        e: "Taux réel ≈ taux nominal − inflation = 0 − (−2) = +2 %. La déflation rend le crédit plus cher." },
      { q: "Que propose Krugman en 1998 pour sortir le Japon de la trappe ?",
        o: ["Que l’État augmente les impôts pour assainir ses finances publiques", "Que la banque centrale promette de façon crédible une inflation plus élevée", "Que le Japon revienne à l’étalon-or pour stabiliser sa monnaie et ses prix", "Que l’État rembourse rapidement sa dette pour rassurer les marchés"], c: 1,
        e: "Si le public anticipe plus d’inflation, le taux réel baisse même avec un taux nominal nul." },
      { q: "Que promet la Banque du Japon en 2013 pour sortir de la trappe à liquidité ?",
        o: ["De doubler la base monétaire, avec un objectif d’inflation de 2 %", "De relever fortement ses taux directeurs pour renforcer la valeur du yen", "De rattacher le yen au dollar à un taux de change fixe pour stabiliser le commerce", "De supprimer les billets de 10 000 yens pour décourager la thésaurisation"], c: 0,
        e: "La Banque du Japon a promis de doubler la base monétaire par des achats massifs d’obligations. Les résultats ont été mitigés : l’inflation est restée longtemps sous l’objectif." }
    ],
    transfert: { q: "Un pays a ramené ses taux à zéro il y a trois ans. Les prix baissent légèrement, et le crédit ne repart pas malgré la création de monnaie. Quelle politique les économistes keynésiens recommanderaient-ils en priorité ?",
      o: ["Une relance par la dépense publique, la politique monétaire ayant perdu sa force", "Une hausse des taux d’intérêt pour restaurer la confiance des épargnants", "Une réduction de la dépense publique pour rassurer les créanciers de l’État", "Une hausse des impôts sur la consommation pour réduire les déficits de l’État"], c: 0,
      e: "À taux zéro, la banque centrale ne peut plus guère stimuler la demande : l’État prend le relais." },
    ouverte: {
      q: "Faudrait-il supprimer les grosses coupures, comme le billet de 500 euros ou de 1 000 francs, pour permettre aux banques centrales de descendre plus bas en taux négatifs ?",
      r: "Les partisans de la suppression, dans la ligne de Kenneth Rogoff, font valoir deux arguments : elle permettrait aux banques centrales de descendre plus bas en taux négatifs en cas de crise grave, et elle compliquerait l’évasion fiscale et le blanchiment. La BCE a d’ailleurs cessé d’émettre le billet de 500 euros en 2019, surtout pour ce second motif. Les opposants rappellent que l’argent liquide reste apprécié dans de nombreux pays, comme l’Allemagne ou la Suisse, pour des raisons de protection de la vie privée, de résilience en cas de panne des systèmes de paiement, et de confiance. Du point de vue de la politique monétaire, les banques centrales ont pu gérer des taux légèrement négatifs avec les billets existants, en exonérant une partie des dépôts bancaires. La question ne devient pressante que si l’on pense qu’une crise future exigerait des taux beaucoup plus négatifs."
    },
    lectures: [
      ["Accessible", "Paul Krugman, Pourquoi les crises reviennent toujours, 2009, chapitre sur le Japon."],
      ["Accessible", "Ben Bernanke, 21st Century Monetary Policy, 2022, chapitres sur l’assouplissement quantitatif."],
      ["Intermédiaire", "J. M. Keynes, Théorie générale (1936), chapitres 13 et 15."],
      ["Intermédiaire", "Kenneth Rogoff, The Curse of Cash, 2016."],
      ["Recherche", "Paul Krugman, « It’s Baaack: Japan’s Slump and the Return of the Liquidity Trap », Brookings Papers on Economic Activity, 1998 ; Lars Svensson, « The Zero Bound in an Open Economy: A Foolproof Way of Escaping from a Liquidity Trap », 2001."]
    ],
    decouvrir: {
      questions: [
        { q: "Quand les taux sont nuls, pourquoi la monnaie créée par la banque centrale reste-t-elle immobile ?",
          o: ["Parce que garder de l’argent ne coûte rien et que le placer rapporte à peine", "Parce que la banque centrale interdit aux banques de la prêter à l’économie", "Parce que les prix montent trop vite et découragent les achats des ménages", "Parce que les banques ont fermé leurs guichets pendant la crise financière"], c: 0,
          e: "Banques, entreprises et ménages la gardent en réserve." },
        { q: "Quels outils les banques centrales ont-elles inventés face à la trappe à liquidité ?",
          o: ["Des achats massifs d’obligations et des taux légèrement négatifs", "La suppression des billets de banque pour obliger à dépenser", "Le retour à l’étalon-or pour ancrer la valeur de la monnaie", "Le contrôle des prix pour empêcher toute baisse du niveau général"], c: 0,
          e: "Beaucoup d’économistes recommandent aussi une relance par la dépense publique." }
      ],
      duree: 5,
      html: `
<h3>Un crédit gratuit dont personne ne veut</h3>
<p>La boulangère reçoit un appel de sa banque. Bonne nouvelle : elle peut emprunter presque gratuitement pour acheter le second four dont elle rêvait autrefois. Elle regarde sa vitrine. Il est cinq heures du soir, la moitié des pains sont encore là, et trois commerces de la rue ont fermé depuis le printemps. Elle remercie son banquier et raccroche. Que ferait-elle d’un second four, alors que le premier ne sert déjà plus à grand-chose ?</p>
<p>D’habitude, quand l’économie va mal, la banque centrale baisse ses taux d’intérêt. Emprunter coûte moins cher, on achète une voiture, on agrandit son atelier, et l’activité repart. Mais il arrive que les taux soient déjà à zéro et que rien ne se passe. L’économie est alors prise dans une <b>trappe à liquidité</b>. <a href="#eco-keynes">Keynes</a> avait imaginé une situation de ce genre en 1936.</p>
<h3>Pourquoi l’argent ne bouge plus</h3>
<p>La banque centrale peut bien créer davantage de monnaie, cela n’y change pas grand-chose. Quand un placement ne rapporte presque rien, autant garder son argent sous la main, puisque l’avenir fait peur. Les ménages le laissent sur leur compte, les entreprises attendent, et les banques le mettent en réserve faute de trouver des clients à qui prêter. On compare souvent cette politique à une ficelle : on peut tirer dessus pour retenir l’économie, mais on ne peut pas la pousser avec.</p>
<p>Et pourquoi ne pas descendre en dessous de zéro ? C’est possible, mais pas très loin. Si votre banque vous prenait chaque année 5 % de vos économies, vous finiriez par retirer vos billets et par les garder dans un coffre.</p>
<h3>Le Japon d’abord</h3>
<p>Pendant longtemps, on a cru que ce problème appartenait aux livres d’histoire. Puis le Japon y est tombé à la fin des années 1990 : ses taux étaient à zéro, et son économie ne repartait pas. Dix ans plus tard, après la crise de 2008, les États-Unis et l’Europe se retrouvaient dans la même situation.</p>
${periodes}
<p>Il a donc fallu inventer. Les banques centrales ont acheté des quantités énormes d’obligations, c’est-à-dire de dettes d’États et d’entreprises, afin de faire baisser aussi les taux des crédits à long terme. Certaines ont osé des taux un peu négatifs, comme en Suisse, où l’on est descendu à −0,75 % de 2015 à 2022. Les économistes discutent encore des résultats. Beaucoup d’entre eux, à la suite de Keynes, estiment que dans un tel moment, c’est à l’État de dépenser, parce qu’il est le seul à oser le faire. D’autres s’inquiètent de la dette qu’il laisse derrière lui.</p>
<h3>À retenir</h3>
<p>Baisser les taux aide ceux qui ont envie d’emprunter. Quand ils sont déjà à zéro et que tout le monde a peur de l’avenir, la banque centrale perd son principal outil, et elle doit en trouver d’autres.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "Que faire quand les taux sont à zéro ? Le Japon de 1999 et le monde de 2008.",
      raisonnement: "Sept étapes, de la préférence pour la liquidité aux outils non conventionnels.",
      preuves: "Les années 1930, le laboratoire japonais, la Réserve fédérale après 2008.",
      cas: "Les « Abenomics » au Japon, le débat sur les billets, Keynes et l’investissement public.",
      objections: "Friedman, l’efficacité des outils non conventionnels, les effets secondaires, un phénomène révolu ?",
      ecoles: "Keynes et Hicks, Friedman, Krugman, Bernanke et Svensson, Summers, Rogoff.",
      source: "Keynes, 1936 : une préférence pour la liquidité virtuellement absolue.",
      quiz: "Six questions corrigées, dont un calcul, et une question de réflexion.",
      lectures: "Cinq lectures classées par niveau."
    }
  };

  /* =====================================================================
     26. ANTICIPATIONS RATIONNELLES
     ===================================================================== */
  const trois = fig(310, (() => {
    const L = 80, R = 600, B = 262, X = (t) => L + t * (R - L) / 10, Y = (v) => B - v * 25;
    const real = [2, 2, 6, 6, 6, 6, 6, 6, 6, 6, 6];
    const naive = [2, 2, 2, 6, 6, 6, 6, 6, 6, 6, 6];
    const adapt = [2, 2]; for (let t = 2; t <= 10; t++) adapt.push(adapt[t - 1] + 0.5 * (real[t - 1] - adapt[t - 1]));
    const rat = [2, 2, 6, 6, 6, 6, 6, 6, 6, 6, 6];
    const line = (arr, col, dash, w) => `<polyline points="${arr.map((v, t) => `${X(t)},${Y(v)}`).join(" ")}" style="fill:none; stroke:${col}; stroke-width:${w}; ${dash ? "stroke-dasharray:" + dash : ""}"/>`;
    let s = `<text x="20" y="24" ${T}>L’inflation passe durablement de 2 % à 6 % : trois façons de l’anticiper</text>`;
    [0, 2, 4, 6, 8].forEach((v) => (s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v} %</text>`));
    for (let t = 0; t <= 10; t += 2) s += `<text x="${X(t)}" y="${B + 20}" text-anchor="middle" ${M}>année ${t}</text>`;
    s += line(real, "var(--ink)", "", 5).replace("stroke-width:5", "stroke-width:7; opacity:.15");
    s += line(naive, "var(--serial)", "6 4", 2.2) + line(adapt, "var(--note)", "", 2.6) + line(rat, "var(--gold)", "2 3", 3);
    const leg = [["Anticipation naïve : l’an passé", "var(--serial)"], ["Adaptative : on corrige la moitié de l’erreur", "var(--note)"], ["Rationnelle : le changement est compris aussitôt", "var(--gold)"]];
    leg.forEach(([t, c], i) => (s += `<rect x="${X(4.6)}" y="${Y(3.6) + i * 18 - 9}" width="14" height="4" style="fill:${c}"/><text x="${X(4.6) + 20}" y="${Y(3.6) + i * 18 - 4}" ${S}>${t}</text>`));
    s += `<text x="${X(5)}" y="${Y(6) - 10}" ${S}>inflation effective (en gris)</text>`;
    return s;
  })(), "Exemple chiffré. Avec des anticipations adaptatives (Cagan, Friedman), les agents se trompent systématiquement dans le même sens pendant plusieurs années. Avec des anticipations rationnelles (Muth, Lucas), ils comprennent le changement de régime dès qu’il est connu, et ne font plus que des erreurs imprévisibles.", "Trois courbes d’anticipation face à une hausse d’inflation");

  const toile = fig(300, (() => {
    const L = 90, R = 560, Top = 50, B = 250, X = (q) => L + q * (R - L) / 10, Y = (p) => B - p * 19;
    const dem = (q) => 8 - 0.6 * q, off = (q) => 0.8 * q + 0.5;
    let s = `<text x="20" y="24" ${T}>Le cycle du porc : quand les éleveurs se fient au prix de l’an passé</text>`;
    s += `<line x1="${L}" y1="${Top}" x2="${L}" y2="${B}" style="stroke:var(--ink-soft)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" style="stroke:var(--ink-soft)"/>`;
    s += `<text x="${L - 8}" y="${Top + 4}" text-anchor="end" ${M}>prix</text><text x="${R}" y="${B + 20}" text-anchor="end" ${M}>quantité</text>`;
    s += `<line x1="${X(0.5)}" y1="${Y(dem(0.5))}" x2="${X(10)}" y2="${Y(dem(10))}" style="stroke:var(--serial); stroke-width:2.4"/>`;
    s += `<line x1="${X(0.5)}" y1="${Y(off(0.5))}" x2="${X(10)}" y2="${Y(off(10))}" style="stroke:var(--note); stroke-width:2.4"/>`;
    s += `<text x="${X(9.4)}" y="${Y(dem(9.4)) - 8}" style="fill:var(--serial); font:700 12px Geist, sans-serif">demande</text>`;
    s += `<text x="${X(9.2)}" y="${Y(off(9.2)) - 8}" style="fill:var(--note); font:700 12px Geist, sans-serif">offre</text>`;
    let q = 2.5, pts = [];
    for (let i = 0; i < 6; i++) { const p = dem(q); pts.push([q, p]); const q2 = (p - 0.5) / 0.8; pts.push([q2, p]); q = q2; }
    let path = `M ${X(2.5)} ${Y(off(2.5))}`;
    let cq = 2.5;
    for (let i = 0; i < 5; i++) { const p = dem(cq); path += ` L ${X(cq)} ${Y(p)}`; const nq = (p - 0.5) / 0.8; path += ` L ${X(nq)} ${Y(p)}`; cq = nq; }
    s += `<path d="${path}" style="fill:none; stroke:var(--gold); stroke-width:1.8"/>`;
    s += `<text x="${X(2.5) + 6}" y="${Y(off(2.5)) + 16}" ${S}>départ</text>`;
    s += `<text x="${X(3)}" y="${Top + 12}" ${S}>Prix élevé → on élève beaucoup →</text><text x="${X(3)}" y="${Top + 28}" ${S}>prix bas → on élève peu → prix élevé…</text>`;
    return s;
  })(), "Le modèle de la « toile d’araignée », étudié par Mordecai Ezekiel en 1938. Si les producteurs décident aujourd’hui en fonction du prix d’hier, les prix oscillent. John Muth (1961) montre que des producteurs qui anticipent rationnellement le prix futur supprimeraient ces cycles prévisibles, ou presque.", "Diagramme en toile d’araignée entre offre et demande");

  OEC.notices["anticipations-rationnelles"] = {
    essentiel: [
      "L’hypothèse des anticipations rationnelles suppose que les agents économiques forment leurs prévisions en utilisant toute l’information disponible et une bonne compréhension du fonctionnement de l’économie. Ils peuvent se tromper, mais pas systématiquement dans le même sens.",
      "Proposée par John Muth en 1961, elle est appliquée à la macroéconomie par Robert Lucas, Thomas Sargent et Neil Wallace dans les années 1970. Elle conduit à douter de la capacité des politiques de relance à réduire durablement le chômage, et fonde la « critique de Lucas ».",
      "Elle a transformé la politique monétaire : indépendance des banques centrales, crédibilité, communication, ciblage de l’inflation. Elle reste discutée, car les prévisions réelles des ménages et des entreprises s’en écartent souvent."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : peut-on tromper les gens indéfiniment ?", html: `
<p>Dans les années 1960, beaucoup d’économistes pensent qu’on peut réduire durablement le chômage en acceptant un peu plus d’inflation. Cet arbitrage porte un nom, la <a href="#c-courbe-phillips">courbe de Phillips</a>. En 1968, Milton <a href="#eco-friedman">Friedman</a> objecte que cela ne marche que tant que les salariés ne se sont pas aperçus que les prix montent. Une fois qu’ils l’ont compris, ils réclament des hausses de salaires, et le chômage revient à son niveau <a href="#c-taux-naturel">naturel</a>. Dans son raisonnement, pourtant, les gens apprennent lentement, en corrigeant peu à peu leurs erreurs passées.</p>
<p>Robert <a href="#eco-lucas">Lucas</a>, alors à l’université Carnegie-Mellon de Pittsburgh avant de rejoindre Chicago au milieu des années 1970, pousse l’argument plus loin. Pourquoi les gens se laisseraient-ils tromper pendant des années par une politique qui suit une règle connue ? S’ils comprennent comment la banque centrale réagit, ils anticiperont l’inflation dès que la politique change. Pour le montrer, il s’appuie sur une idée qu’un économiste discret, John Muth, avait formulée en 1961 dans la revue Econometrica, dans un article que presque personne n’avait remarqué.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Les anticipations comptent</h4>
<p>Presque toutes les décisions économiques dépendent de l’avenir. Un salarié négocie son salaire en fonction de l’inflation qu’il prévoit ; une entreprise investit selon les ventes qu’elle attend ; un éleveur décide du nombre de bêtes en fonction du prix qu’il espère. Or la manière de modéliser ces anticipations change profondément les conclusions, comme la suite va le montrer.</p>
<h4>2. Les anticipations naïves et le cycle du porc</h4>
<p>La façon la plus simple de prévoir est de supposer que demain ressemblera à aujourd’hui. Les économistes des années 1930 en ont étudié un exemple célèbre, le « cycle du porc ». Si les éleveurs décident de leur production en fonction du prix actuel, un prix élevé les pousse à élever beaucoup, ce qui fait baisser le prix l’année suivante et les pousse alors à élever peu, et ainsi de suite.</p>
${toile}
<h4>3. Les anticipations adaptatives</h4>
<p>Dans les années 1950, Phillip Cagan et Milton Friedman proposent une règle plus raffinée, selon laquelle chacun corrige sa prévision d’une fraction de l’erreur qu’il vient de commettre. Les anticipations finissent par rattraper la réalité, mais avec retard, et pendant ce temps les agents se trompent toujours dans le même sens. Une politique peut donc les « surprendre » durablement.</p>
<h4>4. L’idée de Muth</h4>
<p>John Muth objecte en 1961 qu’il est étrange de supposer que les agents ignorent ce que l’économiste, lui, sait. Si l’économiste peut prévoir l’erreur des éleveurs, ceux-ci peuvent le faire aussi, et en profiteraient. Il propose de supposer que les anticipations des agents sont, en moyenne, celles que prédit la théorie économique elle-même. Cela ne signifie pas que chacun connaît l’avenir. Chacun peut se tromper, mais pas de façon systématique, et les erreurs sont imprévisibles et se compensent en moyenne.</p>
${trois}
<h4>5. L’inefficacité des politiques systématiques</h4>
<p>Thomas Sargent et Neil Wallace en tirent en 1975 une conclusion frappante. Si la banque centrale suit une règle connue, par exemple relancer quand le chômage monte, les agents l’anticipent et ajustent leurs prix et leurs salaires en conséquence. La politique n’a alors aucun effet sur la production et l’emploi ; elle ne fait que modifier l’inflation. Seules les surprises ont un effet réel, et l’on ne peut pas surprendre les gens de manière systématique.</p>
<h4>6. La critique de Lucas</h4>
<p>En 1976, Lucas formule une critique devenue classique contre les grands modèles économétriques de l’époque, ces systèmes de centaines d’équations estimées sur les données passées qui servaient à prévoir l’économie. Ils reprennent des relations observées dans le passé, comme la courbe de Phillips, et s’en servent pour prévoir les effets d’une nouvelle politique. Le problème est que, si la politique change, les agents changent aussi leur comportement, et les relations estimées cessent de tenir. Pour évaluer une politique, il faut des modèles fondés sur le comportement des agents et leurs anticipations, et non sur de simples régularités statistiques.</p>
<h4>7. La crédibilité et l’incohérence temporelle</h4>
<p>Finn Kydland et Edward Prescott montrent en 1977 un problème plus subtil. Un gouvernement peut annoncer une inflation faible, puis être tenté, une fois les salaires fixés, de relancer l’économie par une inflation surprise. Les agents le savent et ne croient pas à l’annonce. Au bout du compte, l’inflation est élevée, sans aucun gain d’emploi. Kydland et Prescott en concluent qu’il vaut mieux suivre des règles que décider au cas par cas. Robert Barro et David Gordon appliquent le raisonnement à la politique monétaire en 1983, et Kenneth Rogoff montre en 1985 l’intérêt de la confier à un banquier central indépendant, plus attaché que le gouvernement à la stabilité des prix. Ces travaux ont nourri l’indépendance des banques centrales et le ciblage de l’inflation, adoptés dans une grande partie du monde depuis 1990.</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>La fin des hyperinflations</h4>
<p>En 1982, Thomas Sargent étudie la fin des hyperinflations en Autriche, en Hongrie, en Pologne et en Allemagne au début des années 1920. Dans chaque cas, l’inflation s’arrête brutalement, en quelques semaines, dès qu’un changement de régime crédible est mis en place, avec une banque centrale indépendante, un budget équilibré et la fin du financement monétaire du déficit. Le coût en chômage est bien plus faible que ne le prévoyaient les modèles à anticipations adaptatives. Sargent y voit un argument fort en faveur du rôle des anticipations.</p>
<h4>La désinflation de Volcker</h4>
<p>L’expérience américaine raconte une autre histoire. Président de la Réserve fédérale à partir de 1979, Paul Volcker fait monter les taux à près de 20 % pour casser l’inflation, et les États-Unis connaissent deux récessions, avec un chômage proche de 11 % fin 1982. Si les anticipations avaient été parfaitement rationnelles et la politique crédible, la désinflation aurait dû être presque indolore. Les défenseurs de l’hypothèse répondent que la politique de Volcker n’était pas crédible au départ, après des années d’échecs ; ses critiques y voient la preuve que les anticipations s’ajustent lentement.</p>
<h4>Les enquêtes d’anticipations</h4>
<p>Les enquêtes auprès des ménages et des entreprises, étudiées notamment par Olivier Coibion et Yuriy Gorodnichenko, montrent que les anticipations d’inflation sont souvent mal informées, dispersées et lentes à réagir. Les ménages surestiment fréquemment l’inflation et se fient aux prix qu’ils croisent souvent, comme ceux de l’essence et de l’alimentation. Ces résultats ne réfutent pas l’hypothèse comme outil de modélisation, mais montrent ses limites comme description des comportements.</p>` }
    ],
    cas: [
      { titre: "La Nouvelle-Zélande et le ciblage de l’inflation", html: `
<p>En 1989, la Nouvelle-Zélande adopte une loi qui donne à sa banque centrale un objectif unique, la stabilité des prix, précisée par un accord avec le ministre des Finances. Le gouverneur peut être révoqué s’il ne le respecte pas. C’est le premier régime de ciblage de l’inflation au monde, directement inspiré par les travaux sur la crédibilité et les anticipations. Toute la politique monétaire y est orientée vers une cible d’inflation chiffrée et annoncée. L’inflation, qui dépassait 15 % au milieu des années 1980, tombe à moins de 2 % au début des années 1990. Le modèle fait ensuite école au Canada en 1991, au Royaume-Uni en 1992 et en Suède en 1993, puis dans la plupart des grandes banques centrales.</p>` },
      { titre: "La BNS et le 15 janvier 2015", html: `
<p>Depuis 2000, la BNS définit la stabilité des prix comme une inflation inférieure à 2 % et publie une prévision d’inflation conditionnelle, calculée en supposant que son taux directeur ne change pas, ce qui aide le public à anticiper sa politique. Le 15 janvier 2015, elle abandonne pourtant sans préavis le cours plancher de 1,20 franc pour un euro, quelques jours après que l’un de ses dirigeants l’a encore présenté comme une pierre angulaire de sa politique. L’euro s’effondre en quelques minutes, passe brièvement sous la parité, puis se stabilise vers 1,04 franc, soit une baisse d’environ 13 %. La BNS justifie la surprise en expliquant qu’annoncer la fin du plancher à l’avance aurait provoqué des achats spéculatifs massifs de francs. L’épisode illustre la tension entre la transparence, qui guide les anticipations, et la nécessité de surprendre les marchés dans certains cas.</p>` },
      { titre: "Le prix Nobel et la controverse", html: `
<p>Les travaux sur les anticipations ont été récompensés par plusieurs prix Nobel, attribués à Lucas en 1995, à Kydland et Prescott en 2004, puis à Sargent et Christopher Sims en 2011. Mais la crise de 2008 a ravivé la controverse. Des économistes comme Paul <a href="#eco-krugman">Krugman</a> ont reproché aux modèles fondés sur ces hypothèses de n’avoir pas vu venir la crise et d’avoir sous-estimé l’instabilité financière. Leurs défenseurs répondent qu’aucun modèle ne peut prédire une crise dont la date est par nature imprévisible, et que les modèles ont depuis intégré le secteur financier.</p>` }
    ],
    objections: `
<h4>1. La rationalité limitée</h4>
<p>Herbert Simon, prix Nobel 1978, souligne que les individus n’ont ni le temps ni les capacités de traiter toute l’information disponible, et qu’ils se contentent de règles simples. Les travaux de Daniel <a href="#eco-kahneman">Kahneman</a> et Amos Tversky mettent en évidence des biais systématiques dans les prévisions, précisément ce que l’hypothèse exclut.</p>
<h4>2. L’incertitude radicale</h4>
<p><a href="#eco-keynes">Keynes</a> distinguait le risque, qu’on peut mesurer, de l’incertitude, qu’on ne peut pas. Face à un avenir réellement inconnu, aucun modèle ne permet, selon lui, de prévoir cet avenir de façon fiable, et les décisions dépendent alors des conventions et des « esprits animaux ».</p>
<h4>3. Les rigidités de prix</h4>
<p>Même avec des anticipations rationnelles, la politique monétaire a des effets réels si les prix et les salaires ne s’ajustent pas immédiatement, par exemple à cause de contrats pluriannuels. Stanley Fischer, ainsi qu’Edmund Phelps et John Taylor, l’ont montré dès 1977, ouvrant ainsi la voie à la synthèse néokeynésienne, qui combine anticipations rationnelles et rigidités.</p>
<h4>4. L’apprentissage</h4>
<p>George Evans et Seppo Honkapohja proposent de remplacer l’hypothèse par des modèles où les agents apprennent progressivement. Les anticipations peuvent alors converger vers les anticipations rationnelles, ou au contraire dériver, ce qui permet d’expliquer des bulles et des épisodes d’instabilité.</p>`,
    ecoles: `
<p><b>John Muth</b> (1961) formule l’hypothèse en microéconomie.</p>
<p><b><a href="#eco-friedman">Friedman</a></b> et Cagan avaient introduit les anticipations adaptatives.</p>
<p><b><a href="#eco-lucas">Lucas</a></b>, Sargent et Wallace fondent la nouvelle macroéconomie classique.</p>
<p><b>Kydland et Prescott</b> en tirent la théorie de la crédibilité et de l’incohérence temporelle.</p>
<p><b>Fischer, Taylor</b> et les néokeynésiens les combinent avec la rigidité des prix.</p>
<p><b>Simon</b>, <a href="#eco-kahneman">Kahneman</a> et les économistes comportementaux en contestent le réalisme.</p>`,
    source: {
      titre: "John F. Muth, « Rational Expectations and the Theory of Price Movements », Econometrica, 1961",
      texte: "Les anticipations, puisqu’elles sont des prédictions informées d’événements futurs, sont pour l’essentiel les mêmes que les prédictions de la théorie économique pertinente.",
      notes: `
<p><b>Une hypothèse de cohérence.</b> Muth ne prétend pas décrire la psychologie des agents. Il demande que le modèle de l’économiste ne suppose pas des agents plus bêtes que l’économiste lui-même.</p>
<p><b>« Pour l’essentiel ».</b> Muth précise qu’il ne s’agit pas de prévisions parfaites : les erreurs existent, mais elles ne sont pas prévisibles à partir de l’information disponible.</p>
<p><b>Une réception tardive.</b> L’article reste presque ignoré pendant dix ans, avant que Lucas en fasse le fondement de la nouvelle macroéconomie classique. Muth lui-même s’est ensuite intéressé à la rationalité limitée, en partie en réaction à l’usage fait de son idée.</p>`
    },
    quiz: [
      { q: "Que suppose l’hypothèse des anticipations rationnelles ?",
        o: ["Que chacun connaît d’avance l’avenir de l’économie et prévoit à coup sûr", "Que les agents exploitent l’information disponible sans erreur systématique", "Que les agents suivent le prix de l’an passé pour fixer leurs prévisions", "Que les agents se fient surtout à l’avis des experts et des journaux"], c: 1,
        e: "Les erreurs existent, mais elles sont imprévisibles et se compensent en moyenne." },
      { q: "Avec des anticipations adaptatives, que se passe-t-il quand l’inflation augmente durablement ?",
        o: ["Les agents l’anticipent aussitôt et ajustent immédiatement leurs prix", "Ils se trompent dans le même sens pendant plusieurs périodes", "Ils prévoient une baisse de l’inflation dès la période suivante", "L’inflation disparaît d’elle-même au bout de quelques mois"], c: 1,
        e: "Ils ne corrigent qu’une partie de leur erreur à chaque période, ce qui crée un retard systématique." },
      { q: "Que dit la « critique de Lucas » (1976) ?",
        o: ["Que la monnaie est neutre et n’agit pas sur l’économie réelle, même à court terme", "Que les relations estimées dans le passé changent quand la politique change", "Que les modèles doivent se fonder sur de longues séries de données historiques", "Que la politique budgétaire est sans effet sur la production et l’emploi"], c: 1,
        e: "On ne peut pas évaluer une nouvelle politique avec des régularités observées sous l’ancienne." },
      { q: "Quelle solution a-t-on tirée, dans le prolongement de Kydland et Prescott, du problème de l’incohérence temporelle ?",
        o: ["Laisser le gouvernement ajuster la politique monétaire au cas par cas selon la conjoncture", "Confier la politique monétaire à une banque indépendante, à objectif clair", "Confier la politique monétaire à un comité d’élus renouvelé à chaque législature", "Changer souvent d’objectif pour surprendre les marchés et les salariés"], c: 1,
        e: "Kydland et Prescott plaident pour des règles plutôt que pour la discrétion. Barro et Gordon, puis Rogoff, en tirent l’idée de confier la politique monétaire à une banque centrale indépendante, ce qui rend l’objectif crédible." },
      { q: "Que montre Sargent en étudiant la fin des hyperinflations des années 1920 ?",
        o: ["Que l’inflation diminue lentement, au rythme des réformes budgétaires", "Qu’un changement de régime crédible peut stopper l’inflation vite, à coût limité", "Qu’il faut plusieurs années de chômage élevé pour parvenir à l’arrêter", "Qu’une forte baisse des salaires est nécessaire pour l’arrêter, au prix d’une récession"], c: 1,
        e: "Dès que la réforme est crédible, les anticipations changent et l’inflation s’arrête en quelques semaines." }
    ],
    transfert: { q: "Un gouvernement annonce chaque année qu’il va relancer l’économie en créant un peu d’inflation « surprise ». Selon les anticipations rationnelles, que se passe-t-il au bout de quelques années ?",
      o: ["Elle est anticipée et intégrée aux prix et aux salaires, sans gain d’emploi", "L’emploi augmente chaque année davantage grâce à ces relances répétées", "L’inflation disparaît parce que les entreprises cessent d’augmenter leurs prix", "Les salaires baissent en termes réels chaque année et l’emploi progresse"], c: 0,
      e: "On ne surprend pas les gens indéfiniment : la relance permanente ne fait qu’augmenter l’inflation." },
    ouverte: {
      q: "La BNS avait-elle raison de surprendre complètement les marchés le 15 janvier 2015, alors que sa crédibilité repose sur des anticipations bien guidées ?",
      r: "Du point de vue de la théorie des anticipations, une banque centrale crédible doit être prévisible, car ses annonces guident les comportements. La surprise de janvier 2015 a donc eu un coût : des entreprises exportatrices et des ménages endettés en devises ont subi des pertes brutales, et une partie du public s’est sentie trompée. Mais la BNS fait valoir qu’un abandon annoncé à l’avance, ou même laissé entrevoir, aurait déclenché des achats spéculatifs massifs de francs qu’elle aurait dû contrer en achetant encore plus d’euros, avec des pertes considérables. Une politique de change est particulièrement vulnérable aux anticipations, car les marchés peuvent parier contre elle. La plupart des économistes jugent que la décision était défendable, mais que la communication des jours précédents a nui à la crédibilité. La BNS a depuis évité de présenter ses instruments comme permanents."
    },
    lectures: [
      ["Accessible", "Robert Lucas, conférence Nobel « Monetary Neutrality », 1995."],
      ["Accessible", "Michel De Vroey, A History of Macroeconomics from Keynes to Lucas and Beyond, 2016, chapitres sur Lucas."],
      ["Intermédiaire", "Thomas Sargent, « The Ends of Four Big Inflations », dans R. Hall (dir.), Inflation: Causes and Effects, 1982."],
      ["Intermédiaire", "Finn Kydland et Edward Prescott, « Rules Rather than Discretion », Journal of Political Economy, 1977."],
      ["Recherche", "John Muth, « Rational Expectations and the Theory of Price Movements », Econometrica, 1961 ; Robert Lucas, « Econometric Policy Evaluation: A Critique », 1976."]
    ],
    decouvrir: {
      questions: [
        { q: "Si l’on prévoit simplement que demain sera comme hier, que se passe-t-il quand l’inflation monte durablement ?",
          o: ["On se trompe longtemps dans le même sens, par sous-estimation", "On prévoit juste dès que l’inflation commence à monter, sans retard", "On surestime l’inflation et l’on prévoit une baisse des prix à venir", "On ne peut plus rien prévoir du tout, faute d’information utilisable"], c: 0,
          e: "C’est la limite des anticipations fondées sur le passé." },
        { q: "Pourquoi les banques centrales annoncent-elles un objectif d’inflation clair ?",
          o: ["Pour que chacun anticipe leur politique, ce qui renforce leur crédibilité", "Pour surprendre les marchés et obtenir un effet plus fort sur les prix", "Parce que la loi leur interdit de changer de taux avant la fin de l’année", "Pour fixer elles-mêmes les salaires et éviter les conflits sociaux"], c: 0,
          e: "Si l’on ne peut pas tromper les gens durablement, la crédibilité devient un instrument." }
      ],
      duree: 5,
      html: `
<h3>Le magasin toujours en liquidation</h3>
<p>« Liquidation totale, derniers jours ! » La première fois que l’affiche apparaît dans la vitrine du marchand de tapis, on se dépêche d’entrer. L’année suivante, elle est de nouveau là, et l’on se dit que c’est tout de même curieux. La cinquième année, plus personne ne tourne la tête. L’affiche n’a pas changé d’un mot, mais les passants ont compris.</p>
<p>Dans les années 1970, l’Américain Robert <a href="#eco-lucas">Lucas</a> applique à peu près ce raisonnement aux gouvernements. À l’époque, beaucoup pensent qu’il suffit de créer un peu d’inflation pour faire baisser le chômage. Le truc peut marcher une fois, puisque les salariés ne se rendent pas compte que leur salaire vaut moins. Mais pourquoi se laisseraient-ils surprendre chaque année par la même affiche ?</p>
<h3>Trois façons de deviner l’avenir</h3>
<p>Nous passons notre temps à faire des prévisions, souvent sans y penser. Si les prix augmentent de 2 % par an depuis longtemps et qu’ils se mettent à augmenter de 6 %, que va-t-on prévoir pour la suite ?</p>
<p>Le plus simple est de croire que demain ressemblera à hier. On peut aussi corriger son erreur petit à petit, un peu plus chaque année. Dans ces deux cas, on finit par comprendre, mais on se trompe longtemps dans le même sens. La troisième façon consiste à utiliser tout ce que l’on sait, y compris ce que le gouvernement et la banque centrale sont en train de faire. On se trompe encore, bien sûr, car personne ne lit l’avenir ; mais on se trompe tantôt trop haut, tantôt trop bas. C’est ce que l’on appelle les <b>anticipations rationnelles</b>, une idée proposée par John Muth en 1961.</p>
${trois}
<h3>La parole d’une banque centrale</h3>
<p>Cette idée a changé la manière de conduire la politique monétaire. Si l’on ne peut pas surprendre les gens indéfiniment, mieux vaut être cru. En 1977, Finn Kydland et Edward Prescott montrent qu’un gouvernement qui décide au coup par coup perd sa crédibilité, même avec les meilleures intentions, exactement comme notre marchand de tapis.</p>
<p>La Nouvelle-Zélande en tire les conséquences la première. En 1989, elle donne à sa banque centrale une mission claire, tenir les prix, et l’inflation visée est annoncée à l’avance. Beaucoup de pays l’ont suivie depuis. Quand chacun est convaincu que les prix augmenteront d’environ 2 %, les salaires et les tarifs s’alignent sur ce chiffre, et une bonne partie du travail est déjà faite.</p>
<h3>Sommes-nous si bien informés ?</h3>
<p>Reste une objection que chacun peut vérifier autour de soi. Qui lit les rapports de la banque centrale au petit-déjeuner ? Les enquêtes montrent que les ménages connaissent souvent mal l’inflation, et qu’ils la jugent surtout d’après les prix qu’ils voient tous les jours, comme ceux de l’essence et de la nourriture. Les défenseurs de la théorie répondent qu’elle n’a jamais prétendu décrire chaque personne ; elle rappelle surtout qu’une politique ne peut pas compter sur la naïveté des gens.</p>
<h3>À retenir</h3>
<p>Les gens réagissent à ce qu’ils pensent qu’il va se passer. Une politique qui repose sur la surprise finit donc par perdre son effet, alors qu’une promesse à laquelle on croit agit déjà avant d’être tenue.</p>`,
      quiz: [0, 3]
    },
    resumes: {
      depart: "De Friedman à Lucas : peut-on tromper les gens indéfiniment ?",
      raisonnement: "Sept étapes, du cycle du porc à l’incohérence temporelle.",
      preuves: "La fin des hyperinflations, la désinflation de Volcker, les enquêtes d’anticipations.",
      cas: "Le ciblage d’inflation néo-zélandais, la BNS le 15 janvier 2015, Nobel et controverse.",
      objections: "Rationalité limitée, incertitude radicale, rigidités de prix, apprentissage.",
      ecoles: "Muth, Friedman et Cagan, Lucas et Sargent, Kydland et Prescott, néokeynésiens, comportementalistes.",
      source: "Muth, 1961 : les anticipations sont les prédictions de la théorie pertinente.",
      quiz: "Six questions corrigées et une question sur la surprise de la BNS.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
})();
