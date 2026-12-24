/* Œconomia — portraits longs des économistes (format leçon, deux niveaux de lecture) */
OEC.portraits = OEC.portraits || {};
(function () {
  const T = 'style="fill:var(--ink); font:600 13px Geist, sans-serif"';
  const S = 'style="fill:var(--ink-soft); font:500 11.5px Geist, sans-serif"';
  const M = 'style="fill:var(--ink-soft); font:500 11px \'Geist Mono\', monospace"';
  const fig = (h, body, caption, label) => `<figure class="schema"><svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;
  const arrow = (x1, y1, x2, y2, col = "var(--ink-soft)") => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${col}; stroke-width:1.8"/><polygon points="${x2},${y2} ${x2 - h * Math.cos(a - 0.4)},${y2 - h * Math.sin(a - 0.4)} ${x2 - h * Math.cos(a + 0.4)},${y2 - h * Math.sin(a + 0.4)}" style="fill:${col}"/>`;
  };
  /* Frise de vie : events = [[année, libellé, au-dessus ?]] */
  /* Chaque étiquette prend la première rangée libre de son côté (trois rangées au-dessus, trois en dessous). */
  const lifeline = (a, b, events, title, caption, fmt = (t) => t) => fig(300, (() => {
    const L = 40, R = 600, y = 150, X = (t) => L + (t - a) * (R - L) / (b - a);
    const rows = { true: [[], [], []], false: [[], [], []] };
    let s = `<text x="20" y="24" ${T}>${title}</text>`;
    s += `<line x1="${L}" y1="${y}" x2="${R}" y2="${y}" style="stroke:var(--ink-soft); stroke-width:2"/>`;
    events.forEach(([t, lab, up]) => {
      const x = X(t), w = Math.max(lab.length * 6.1, 30) + 10;
      const anchor = x - w / 2 < 8 ? "start" : x + w / 2 > 632 ? "end" : "middle";
      const x0 = anchor === "start" ? x - 4 : anchor === "end" ? x - w + 4 : x - w / 2, x1 = x0 + w;
      const side = rows[up]; let lv = side.findIndex((r) => r.every(([p, q]) => x1 < p || x0 > q)); if (lv < 0) lv = 2;
      side[lv].push([x0, x1]);
      const yy = up ? y - 30 - lv * 34 : y + 36 + lv * 34;
      const tx = anchor === "start" ? x - 4 : anchor === "end" ? x + 4 : x;
      s += `<circle cx="${x}" cy="${y}" r="5" style="fill:var(--plum)"/><line x1="${x}" y1="${y}" x2="${x}" y2="${up ? yy + 4 : yy - 14}" style="stroke:var(--line)"/>`;
      s += `<text x="${tx}" y="${up ? yy - 14 : yy}" text-anchor="${anchor}" style="fill:var(--ink); font:700 11px 'Geist Mono', monospace">${fmt(t)}</text>`;
      s += `<text x="${tx}" y="${up ? yy : yy + 14}" text-anchor="${anchor}" ${S}>${lab}</text>`;
    });
    return s;
  })(), caption, title);
  /* Outils partagés avec les fichiers portraits-*.js */
  OEC.pfx = { T, S, M, fig, arrow, lifeline };

  /* =====================================================================
     KEYNES
     ===================================================================== */
  const vieKeynes = lifeline(1883, 1946, [
    [1883, "naissance à Cambridge", true], [1906, "India Office", false], [1919, "quitte Versailles", true], [1925, "épouse Lydia Lopokova", false],
    [1930, "Traité sur la monnaie", true], [1936, "Théorie générale", false], [1940, "Comment payer la guerre", true], [1944, "Bretton Woods", false]
  ], "John Maynard Keynes, 1883-1946", "Une vie partagée entre Cambridge, le Trésor britannique, les milieux artistiques de Bloomsbury et les grandes négociations internationales. Keynes meurt d’une crise cardiaque en avril 1946, peu après la conférence de Savannah, qui lance le FMI et la Banque mondiale, et quelques mois après les éprouvantes négociations du prêt américain au Royaume-Uni.");

  const chaine = fig(300, (() => {
    const box = (x, y, w, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="54" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + 23}" text-anchor="middle" style="fill:var(--ink); font:700 12.5px Geist, sans-serif">${t}</text><text x="${x + w / 2}" y="${y + 41}" text-anchor="middle" ${S}>${sub}</text>`;
    let s = `<text x="20" y="24" ${T}>La chaîne de la Théorie générale (schéma)</text>`;
    s += box(20, 44, 180, "Incertitude", "l’avenir est inconnaissable", "var(--plum)");
    s += box(230, 44, 180, "Préférence pour la liquidité", "on garde de la monnaie", "var(--plum)");
    s += box(440, 44, 180, "Taux d’intérêt", "fixé sur le marché de la monnaie", "var(--gold)");
    s += box(440, 140, 180, "Investissement", "taux contre profits espérés", "var(--note)");
    s += box(230, 140, 180, "Multiplicateur", "la dépense se propage", "var(--note)");
    s += box(20, 140, 180, "Production et emploi", "fixés par la demande effective", "var(--serial)");
    s += arrow(202, 71, 228, 71) + arrow(412, 71, 438, 71) + arrow(530, 100, 530, 138) + arrow(438, 167, 412, 167) + arrow(228, 167, 202, 167);
    s += `<text x="530" y="222" text-anchor="middle" ${S}>« esprits animaux » :</text><text x="530" y="238" text-anchor="middle" ${S}>la confiance des entrepreneurs</text>`;
    s += arrow(530, 210, 530, 196, "var(--note)");
    s += `<text x="110" y="222" text-anchor="middle" ${S}>Rien ne garantit</text><text x="110" y="238" text-anchor="middle" ${S}>le plein emploi</text>`;
    s += `<text x="20" y="282" ${S}>Baisser les salaires ne suffit pas : cela réduit aussi les revenus et donc la demande.</text>`;
    return s;
  })(), "Le raisonnement central de 1936, simplifié. L’investissement, instable parce qu’il dépend d’anticipations incertaines, détermine avec la consommation le niveau de la production. L’économie peut se stabiliser durablement avec du chômage involontaire, sans force automatique pour l’en sortir.", "Six cases reliées décrivant la chaîne keynésienne");

  const chomageUK = fig(260, (() => {
    const L = 80, B = 200, w = 70, sc = 6.5;
    const data = [["1913", 2], ["1921", 17], ["1925", 11], ["1929", 10], ["1932", 22], ["1937", 11]];
    let s = `<text x="20" y="24" ${T}>Chômage des salariés assurés au Royaume-Uni (en %, ordre de grandeur)</text>`;
    data.forEach(([y, v], i) => {
      const x = L + i * 88, h = v * sc;
      s += `<rect x="${x}" y="${B - h}" width="${w}" height="${h}" rx="4" style="fill:${v >= 15 ? "var(--serial)" : "var(--note)"}"/>`;
      s += `<text x="${x + w / 2}" y="${B - h - 6}" text-anchor="middle" style="fill:var(--ink); font:700 12px 'Geist Mono', monospace">${v}</text>`;
      s += `<text x="${x + w / 2}" y="${B + 18}" text-anchor="middle" ${M}>${y}</text>`;
    });
    s += `<text x="20" y="246" ${S}>Le chômage ne redescend jamais sous 10 % entre les deux guerres : c’est le problème que Keynes veut expliquer.</text>`;
    return s;
  })(), "Taux de chômage parmi les salariés couverts par l’assurance chômage britannique, arrondis. Le retour à l’étalon-or à l’ancienne parité en 1925, que Keynes combat, maintient la livre trop chère et pèse sur les industries exportatrices.", "Barres du chômage britannique de 1913 à 1937");

  OEC.portraits["keynes"] = {
    portrait: true,
    labels: { cas: "Épisodes marquants", objections: "Critiques et adversaires", ecoles: "Héritiers et postérité" },
    essentiel: [
      "John Maynard Keynes (1883-1946) est souvent présenté comme le fondateur de la macroéconomie moderne. Sa Théorie générale (1936) soutient qu’une économie de marché peut rester durablement en sous-emploi, parce que la demande globale peut être insuffisante, et qu’aucun mécanisme automatique ne garantit le retour au plein emploi.",
      "Il n’était pas seulement un théoricien : haut fonctionnaire du Trésor, négociateur à Versailles et à Bretton Woods, investisseur, mécène des arts, polémiste brillant. Sa pensée s’est construite dans l’action et contre l’orthodoxie de son temps.",
      "Ses idées ont inspiré les politiques de plein emploi de l’après-guerre, ont été vivement contestées dans les années 1970, puis sont revenues au premier plan avec la crise de 2008 et la pandémie."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>John Maynard Keynes naît à Cambridge le 5 juin 1883, dans une famille de la bourgeoisie intellectuelle. Son père, John Neville Keynes, est économiste et administrateur de l’université, et sa mère, Florence Ada, sera un jour maire de Cambridge. Boursier à Eton, il étudie les mathématiques au King’s College de Cambridge, où il suit aussi les cours d’Alfred <a href="#eco-marshall">Marshall</a>, qui le pousse vers l’économie. Il fréquente les Apôtres, une société de discussion où se retrouvent des étudiants brillants, et se lie avec les écrivains et artistes qui formeront le groupe de Bloomsbury, parmi lesquels Virginia Woolf, Lytton Strachey et le peintre Duncan Grant.</p>
<p>Après deux ans à l’India Office, l’administration chargée de l’Inde, il revient à Cambridge en 1908, et c’est encore l’Inde qui lui fournit le sujet d’un livre sur la monnaie indienne, publié en 1913. Pendant la Première Guerre mondiale, il entre au Trésor, où il gère le financement de la guerre et les dettes entre alliés. En 1919, il fait partie de la délégation britannique à la conférence de paix de Paris. Convaincu que les réparations exigées de l’Allemagne sont impossibles à payer et ruineront l’Europe, il démissionne. Quelques mois plus tard paraît Les Conséquences économiques de la paix, le livre qui fait de lui une célébrité mondiale.</p>
${vieKeynes}
<p>Les années 1920 le voient sur tous les fronts. Il enseigne à Cambridge, dirige les finances du King’s College, spécule en bourse et sur les devises, écrit dans la presse et conseille les gouvernements. En 1925, il épouse la danseuse russe Lydia Lopokova, étoile des Ballets russes. Il combat le retour de la livre à l’étalon-or, puis cherche, à travers le Traité sur la monnaie (1930) et surtout la Théorie générale (1936), à comprendre pourquoi le chômage ne disparaît pas. Une grave crise cardiaque le frappe en 1937, ce qui ne l’empêche pas de retourner au Trésor pendant la Seconde Guerre mondiale. Devenu lord Keynes en 1942, il conduit la délégation britannique à Bretton Woods en 1944, puis négocie un prêt américain vital pour le Royaume-Uni. Il meurt le 21 avril 1946, à 62 ans.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Keynes appartient à une génération qui voit s’effondrer le monde stable d’avant 1914, celui du libre-échange, de l’étalon-or et de la prospérité britannique. Après la guerre, le Royaume-Uni s’installe dans un chômage persistant, qui reste de 1921 à 1939 autour de 10 % des salariés assurés, ou au-dessus. Or la théorie économique de l’époque tient un chômage durable pour impossible dans une économie de marché, puisque les salaires devraient baisser jusqu’à ce que tout le monde trouve un emploi.</p>
${chomageUK}
<p>En 1925, le chancelier de l’Échiquier Winston Churchill rétablit la convertibilité de la livre en or à sa parité d’avant-guerre. Keynes y voit une erreur grave. La livre trop chère pénalise les exportations britanniques et oblige à baisser les salaires, au prix de conflits sociaux, ce qu’il dénonce dans un pamphlet, Les Conséquences économiques de M. Churchill. La grève générale de 1926 fait écho à ses mises en garde sur le plan social. Puis, à partir de 1929, la Grande Dépression frappe le monde entier.</p>
<p>Face à la crise, l’orthodoxie, celle du Trésor britannique, recommande l’équilibre budgétaire et la patience, au motif que les dépenses publiques ne feraient que détourner des capitaux du secteur privé. Keynes s’y oppose dès 1929 en soutenant le programme de travaux publics de Lloyd George. Mais ses arguments de 1929, exposés avec Hubert Henderson dans le pamphlet Can Lloyd George Do It?, ne reposent pas encore sur une théorie d’ensemble. La Théorie générale sera, selon ses propres mots, une longue lutte pour échapper aux modes de pensée habituels.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. De la monnaie à l’emploi</h4>
<p><b>La question.</b> Faut-il attendre que l’économie se répare d’elle-même ?</p>
<p><b>Son raisonnement.</b> Le jeune Keynes est un spécialiste de la monnaie, élève de Marshall. Mais le chômage de masse des années 1920 au Royaume-Uni, puis la crise de 1929, le convainquent que les remèdes de son temps arrivent trop tard. La Théorie générale (1936) cherche donc ce qui fixe, ici et maintenant, le niveau de la production et de l’emploi dans tout un pays.</p>
<p><b>Un exemple.</b> Sa formule la plus célèbre date de 1923. « À long terme, nous serons tous morts. » Keynes reproche aux économistes de se contenter d’annoncer qu’après la tempête, la mer redeviendra calme, alors que les gens souffrent pendant la tempête.</p>
<h4>2. La demande effective</h4>
<p><b>La question.</b> Pourquoi une économie peut-elle rester durablement au chômage ?</p>
<p><b>Son raisonnement.</b> Le point de départ est simple. Les entreprises produisent ce qu’elles pensent pouvoir vendre, si bien que la production totale dépend de la dépense attendue des ménages et des entreprises. Or les ménages ne dépensent pas tout revenu supplémentaire, et rien ne garantit que l’investissement viendra combler la différence. L’économie peut alors se stabiliser avec des travailleurs qui cherchent un emploi sans en trouver. Keynes rejette ainsi la loi des débouchés de Say, selon laquelle l’offre crée sa propre demande.</p>
<p><b>Un exemple.</b> Pendant la Grande Dépression, les usines et les ouvriers sont là, prêts à produire, mais les clients manquent. Les patrons n’embauchent pas, et faute de salaires, les clients se font plus rares encore. Aux États-Unis, environ un quart de la population active est au chômage en 1933. Pour Keynes, aucune force automatique ne peut rompre rapidement ce cercle.</p>
<p><a href="#c-demande-effective">Pour aller plus loin, les notices « Demande effective »</a> et <a href="#c-loi-debouches">« Loi des débouchés » →</a></p>
<h4>3. L’incertitude et les esprits animaux</h4>
<p><b>La question.</b> Pourquoi l’investissement est-il si instable ?</p>
<p><b>Son raisonnement.</b> Investir, c’est parier sur des profits futurs que personne ne peut calculer. Keynes distingue le risque, qu’on peut mesurer, de l’incertitude radicale, qu’on ne peut pas mesurer. Face à l’inconnu, les entrepreneurs s’en remettent à des conventions, en supposant que demain ressemblera à aujourd’hui, et à leurs « esprits animaux », ce besoin spontané d’agir plutôt que de rester inactif.</p>
<p><b>Un exemple.</b> Que rapportera dans vingt ans une usine, une ligne de chemin de fer ou un immeuble ? Dans un article de 1937, Keynes répond qu’on n’en sait tout simplement rien. Quand la confiance s’effondre, comme après 1929, l’investissement chute, même si les taux d’intérêt baissent.</p>
<p><a href="#c-instabilite-financiere">Pour aller plus loin, la notice « Hypothèse d’instabilité financière », que Minsky a tirée de cette idée →</a></p>
<h4>4. La monnaie et le taux d’intérêt</h4>
<p><b>La question.</b> Pourquoi une baisse des taux d’intérêt ne suffit-elle pas toujours à relancer l’investissement ?</p>
<p><b>Son raisonnement.</b> Pour les économistes classiques, de Ricardo à Marshall, le taux d’intérêt est le prix qui égalise l’épargne et l’investissement. Keynes y voit autre chose, la récompense de celui qui renonce à la liquidité, c’est-à-dire à garder sa richesse sous forme de monnaie. Quand l’avenir inquiète, chacun veut garder de la monnaie, et le taux peut rester trop élevé pour que l’investissement assure le plein emploi. À l’extrême, même une monnaie abondante ne fait plus baisser les taux, un cas limite que Keynes évoque tout en précisant qu’il n’en connaît encore aucun exemple. Le nom de « trappe à liquidité » viendra plus tard, de l’économiste Dennis Robertson.</p>
<p><b>Un exemple.</b> Au Japon dans les années 1990, puis en Europe et aux États-Unis après 2008, les banques centrales ont ramené leurs taux près de zéro sans relancer vite l’économie. Beaucoup d’économistes y ont vu une forme de trappe à liquidité.</p>
<p><a href="#c-preference-liquidite">Pour aller plus loin, les notices « Préférence pour la liquidité »</a> et <a href="#c-trappe-liquidite">« Trappe à liquidité » →</a></p>
${chaine}
<h4>5. Le multiplicateur</h4>
<p><b>La question.</b> Que rapporte vraiment une dépense publique ?</p>
<p><b>Son raisonnement.</b> Reprenant l’idée que son élève Richard Kahn a formalisée en 1931, et dont on trouve des intuitions plus anciennes, Keynes montre qu’une dépense supplémentaire devient le revenu de quelqu’un, qui en dépense une partie, laquelle devient le revenu d’un autre, et ainsi de suite. Au bout de la chaîne, le revenu total augmente plus que la dépense de départ. Mais le mécanisme joue dans les deux sens, et il amplifie aussi les récessions.</p>
<p><b>Un exemple.</b> Si chacun dépense 80 % de tout revenu supplémentaire, 100 millions de travaux publics créent d’abord 100 millions de revenus, puis 80, puis 64, et ainsi de suite, soit jusqu’à 500 millions au total dans ce modèle simple. Dans la réalité, une partie de chaque revenu supplémentaire part aussi en impôts et, dans une économie ouverte, en importations, si bien que l’effet est nettement plus faible.</p>
<p><a href="#c-multiplicateur">Pour aller plus loin, la notice « Multiplicateur » →</a></p>
<h4>6. Pourquoi baisser les salaires ne suffit pas</h4>
<p><b>La question.</b> Faut-il baisser les salaires pour réduire le chômage ?</p>
<p><b>Son raisonnement.</b> Pour un patron isolé, une baisse de salaire réduit les coûts. Mais ce qui vaut pour une entreprise ne vaut pas pour toutes. Si tous les salaires baissent, les revenus des ménages baissent aussi, et avec eux la demande. Les prix peuvent alors baisser à leur tour sans que l’emploi augmente. Les dettes, elles, ne baissent pas et deviennent plus lourdes à rembourser. Enfin, les salariés négocient un salaire en monnaie, pas en pouvoir d’achat. Si les prix baissent autant que les salaires, ce que leur salaire permet d’acheter ne change pas, et les entreprises n’ont aucune raison d’embaucher.</p>
<p><b>Un exemple.</b> En décembre 1931, le chancelier allemand Heinrich Brüning fait baisser par décret les salaires et les prix pour rétablir la compétitivité du pays. Le chômage n’en continue pas moins de grimper et dépasse six millions de personnes au début de 1932.</p>
<p><a href="#c-paradoxe-epargne">Pour aller plus loin, la notice « Paradoxe de l’épargne », qui repose sur le même raisonnement →</a></p>
<h4>7. Les conséquences politiques</h4>
<p><b>La question.</b> Que doit faire l’État ?</p>
<p><b>Son raisonnement.</b> Veiller au niveau de la demande et de l’investissement, par des taux d’intérêt bas, par des travaux publics en période de crise et, à plus long terme, par une certaine « socialisation de l’investissement », c’est-à-dire une influence durable de l’État sur le volume total de l’investissement, sans nationaliser les entreprises. Il ne s’agit pas de supprimer le marché, que Keynes juge efficace pour répartir les ressources, mais de lui donner le cadre qui assure le plein emploi. Keynes se veut un libéral réformateur, qui entend sauver le capitalisme de ses propres défauts.</p>
<p><b>Un exemple.</b> Après 1945, la plupart des pays occidentaux suivent cette voie pendant trente ans. Elle recule avec la stagflation des années 1970, avant de revenir avec les plans de relance de 2008-2009 et de 2020.</p>
<p><a href="#c-stagflation">Pour aller plus loin, la notice « Stagflation », qui a mis ces politiques en difficulté →</a></p>` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>Les Conséquences économiques de la paix (1919).</b> Un pamphlet brillant contre le traité de Versailles, où Clemenceau, Wilson et Lloyd George ont droit à des portraits cruels. Keynes y prédit que des réparations excessives ruineront l’Allemagne et déstabiliseront l’Europe. Traduit en une douzaine de langues, il connaît un immense succès et pèse durablement sur le débat autour de la paix.</p>
<p><b>Traité sur la probabilité (1921).</b> Un ouvrage de philosophie et de logique, issu de sa thèse, qui défend une conception de la probabilité comme degré de croyance rationnelle. Il éclaire sa réflexion ultérieure sur l’incertitude.</p>
<p><b>La Réforme monétaire (1923).</b> Un plaidoyer pour une politique monétaire qui stabilise les prix intérieurs plutôt que le change, et contre le retour à l’étalon-or.</p>
<p><b>Essais de persuasion (1931).</b> Un recueil de ses articles, dont « Perspectives économiques pour nos petits-enfants » (1930), dans lequel il imagine un monde où le problème économique serait résolu, et « La fin du laissez-faire » (1926).</p>
<p><b>Théorie générale de l’emploi, de l’intérêt et de la monnaie (1936).</b> Son chef-d’œuvre, difficile et parfois touffu, souvent tenu pour l’acte de naissance de la macroéconomie moderne. Pour y entrer, mieux vaut commencer par les chapitres les plus accessibles, 1 à 3, 12 sur les anticipations et 24 sur la philosophie sociale.</p>
<p><b>Comment payer la guerre (1940).</b> Une application de sa théorie à l’économie de guerre, avec une proposition d’épargne forcée pour éviter l’inflation, et l’une des premières utilisations des comptes nationaux.</p>` }
    ],
    cas: [
      { titre: "Versailles, 1919 : la démission", html: `
<p>Keynes participe aux négociations de paix comme principal représentant du Trésor britannique. Il propose un plan de reconstruction européenne et l’annulation des dettes entre alliés, que les États-Unis refusent. Les réparations exigées de l’Allemagne lui paraissent à la fois injustes et impossibles à payer. Épuisé et écœuré, il démissionne en juin 1919 et écrit en deux mois Les Conséquences économiques de la paix. L’historien Étienne Mantoux lui reprochera en 1946 d’avoir encouragé, par ce livre, la complaisance britannique envers l’Allemagne nazie. Le débat sur le poids réel des réparations reste ouvert chez les historiens.</p>` },
      { titre: "Bretton Woods, 1944 : le bancor", html: `
<p>Pour l’après-guerre, Keynes conçoit une « union internationale de compensation », dotée d’une monnaie internationale, le bancor. Les pays en excédent commercial comme les pays en déficit auraient été incités à rééquilibrer leurs échanges, pour éviter que les seuls débiteurs supportent l’ajustement. C’est pourtant le plan américain, porté par Harry Dexter White, qui l’emporte. Le système de Bretton Woods repose sur le dollar et crée le Fonds monétaire international et la Banque mondiale. L’idée de Keynes d’une responsabilité partagée des pays excédentaires n’a pas disparu pour autant. Elle revient régulièrement, par exemple dans les débats sur les excédents commerciaux de l’Allemagne ou, plus récemment, de la Chine.</p>` },
      { titre: "Keynes investisseur", html: `
<p>Keynes gère pendant plus de vingt ans les placements du King’s College, ainsi que sa propre fortune. Il commence par spéculer sur les devises et les matières premières, frôle la ruine en 1920, puis se tourne vers les actions, en concentrant ses placements sur quelques entreprises qu’il connaît bien. David Chambers et Elroy Dimson (2013) montrent qu’il fut un pionnier de l’investissement en actions pour les institutions, et que ses résultats ont nettement dépassé ceux du marché britannique sur l’ensemble de sa gestion, malgré de lourdes pertes en 1929 et 1937. Son expérience nourrit le célèbre chapitre 12 de la Théorie générale, où il compare la bourse à un concours de beauté.</p>` },
      { titre: "Les petits-enfants de 1930", html: `
<p>En pleine dépression, Keynes publie un court essai optimiste, « Perspectives économiques pour nos petits-enfants ». Il prédit que dans cent ans, le niveau de vie des pays avancés sera quatre à huit fois plus élevé, et que le problème économique de la rareté pourrait être résolu, laissant à l’humanité la question de savoir comment bien vivre. Il imagine même une semaine de quinze heures. Sa prévision de croissance s’est révélée assez juste, celle sur le temps de travail beaucoup moins, un écart que de nombreux économistes ont cherché à expliquer.</p>` }
    ],
    objections: `
<h4>1. Hayek et l’école autrichienne</h4>
<p>Dès 1931, Friedrich <a href="#eco-hayek">Hayek</a> engage avec Keynes une controverse célèbre. Pour lui, les crises viennent d’un crédit trop abondant qui fausse la structure de la production, et la relance par la dépense ne fait que prolonger les déséquilibres. Keynes juge la théorie de Hayek confuse, et Hayek regrettera plus tard de ne pas avoir répondu en détail à la Théorie générale (<a href="#controverses">voir le débat Keynes-Hayek</a>).</p>
<h4>2. Friedman et le monétarisme</h4>
<p>Milton <a href="#eco-friedman">Friedman</a> soutient que la Grande Dépression s’explique par les erreurs de la Réserve fédérale plutôt que par une instabilité du capitalisme, que la politique budgétaire a peu d’effet durable, et que la tentative de maintenir un chômage bas par la demande conduit à l’inflation. La stagflation des années 1970, que sa conférence de 1967 avait en partie annoncée, renforce son audience, même si les chocs pétroliers y jouent aussi un grand rôle (<a href="#c-stagflation">voir stagflation</a>).</p>
<h4>3. Lucas et les anticipations rationnelles</h4>
<p>Robert <a href="#eco-lucas">Lucas</a> reproche aux modèles keynésiens de ne pas reposer sur les choix des individus et d’ignorer les anticipations. En 1980, il constate que l’on ne trouve plus de bons économistes de moins de quarante ans se disant keynésiens. Après la crise de 2008, de nombreux économistes et gouvernements se réclament pourtant de nouveau de Keynes, même si les modèles des banques centrales restent bâtis sur les fondements que Lucas défendait.</p>
<h4>4. Les keynésiens contre la synthèse</h4>
<p>À l’inverse, Joan <a href="#eco-robinson">Robinson</a> et les post-keynésiens accusent la synthèse d’après-guerre d’avoir trahi Keynes en réduisant sa pensée à un modèle mécanique, où le chômage ne vient que de salaires rigides et où l’incertitude disparaît. Robinson a pour les tenants de cette synthèse une formule cinglante, les « keynésiens bâtards ».</p>`,
    ecoles: `
<p><b>John Hicks</b> traduit en 1937 la Théorie générale en un modèle simple, IS-LM, qui deviendra l’outil d’enseignement standard.</p>
<p><b><a href="#eco-samuelson">Paul Samuelson</a></b> et la synthèse néoclassique combinent Keynes à court terme et l’équilibre classique à long terme.</p>
<p><b>Richard Kahn</b>, <b><a href="#eco-robinson">Joan Robinson</a></b>, <b>Nicholas Kaldor</b> et les post-keynésiens insistent sur l’incertitude et la répartition.</p>
<p><b><a href="#eco-minsky">Hyman Minsky</a></b> bâtit sa théorie de l’instabilité financière en relisant Keynes, et aussi Irving Fisher.</p>
<p><b>Les néokeynésiens</b>, comme Gregory Mankiw et Olivier Blanchard, fondent les rigidités sur des comportements individuels.</p>
<p><b><a href="#eco-krugman">Paul Krugman</a></b> et <a href="#eco-summers">Lawrence Summers</a> remettent Keynes au premier plan après 2008, avec la trappe à liquidité et la stagnation séculaire.</p>`,
    source: {
      titre: "J. M. Keynes, Théorie générale de l’emploi, de l’intérêt et de la monnaie, 1936, chapitre 24",
      texte: "Les idées des économistes et des philosophes politiques, qu’elles soient justes ou fausses, sont plus puissantes qu’on ne le pense généralement. À vrai dire, le monde n’est guère mené par autre chose. Les hommes d’action qui se croient affranchis de toute influence intellectuelle sont d’ordinaire les esclaves de quelque économiste défunt.",
      notes: `
<p><b>La fin du livre.</b> Ce passage conclut la Théorie générale. Après des centaines de pages techniques, Keynes affirme la puissance des idées, plus grande à ses yeux que celle des intérêts. C’est aussi un pari, celui que ses idées finiront par s’imposer.</p>
<p><b>La suite.</b> Keynes ajoute que les idées agissent avec retard, car peu de gens se laissent influencer par des théories nouvelles passé l’âge de vingt-cinq ou trente ans, si bien que les idées appliquées par les fonctionnaires et les hommes politiques sont rarement les plus récentes.</p>
<p><b>Une ironie.</b> La formule s’est appliquée à Keynes lui-même. Pendant des décennies, des responsables ont appliqué des versions simplifiées de sa pensée, puis des critiques de celle-ci, sans toujours en connaître les sources.</p>`
    },
    quiz: [
      { q: "Quel livre fait de Keynes une célébrité mondiale en 1919 ?",
        o: ["La Théorie générale de l’emploi, de l’intérêt et de la monnaie", "Les Conséquences économiques de la paix", "Le Traité sur la monnaie, publié en 1930", "Comment payer la guerre, publié en 1940"], c: 1,
        e: "Il y critique les réparations imposées à l’Allemagne au traité de Versailles." },
      { q: "Pourquoi, selon Keynes, une économie peut-elle rester durablement en sous-emploi ?",
        o: ["Parce que les salaires sont trop bas pour inciter les gens à travailler", "Parce que la demande peut manquer, sans mécanisme automatique pour la rétablir", "Parce que l’État dépense trop et évince les investissements des entreprises", "Parce que la population augmente plus vite que le nombre d’emplois créés"], c: 1,
        e: "Rien ne garantit que l’investissement comble l’écart entre revenu et consommation." },
      { q: "Que désignent les « esprits animaux » ?",
        o: ["Les spéculateurs malhonnêtes qui profitent de la naïveté des petits épargnants", "Le besoin spontané d’agir des entrepreneurs face à un avenir incertain", "Les grèves ouvrières qui bloquent régulièrement l’activité des entreprises", "Les anticipations rationnelles que les investisseurs forment à partir des données"], c: 1,
        e: "L’investissement dépend de la confiance autant que du calcul." },
      { q: "Que proposait Keynes à Bretton Woods en 1944 ?",
        o: ["Le retour à l’étalon-or tel qu’il existait avant la Première Guerre mondiale", "Une union de compensation avec une monnaie internationale, le bancor", "Des taux de change entièrement flottants, fixés librement par les marchés", "Un système monétaire international fondé sur la convertibilité du dollar"], c: 1,
        e: "Le plan américain de Harry Dexter White, fondé sur le dollar, l’a emporté." },
      { q: "Pourquoi Keynes juge-t-il qu’une baisse générale des salaires ne résout pas le chômage ?",
        o: ["Parce qu’elle fait monter les taux d’intérêt et décourage les emprunteurs", "Parce qu’elle réduit aussi les revenus, donc la demande des ménages", "Parce qu’elle augmente les prix et réduit le pouvoir d’achat des salariés", "Parce que les syndicats l’empêchent dans la plupart des grandes entreprises"], c: 1,
        e: "Elle peut faire baisser les prix sans augmenter l’emploi, et alourdir les dettes." }
    ],
    ouverte: {
      q: "Le frein à l’endettement suisse est-il compatible avec la pensée de Keynes ?",
      r: "En partie, plus qu’on ne le croit. Keynes n’était pas partisan de déficits permanents. Dans ses notes de 1943-1945 sur le plein emploi, il propose de séparer un budget ordinaire, qui devrait être équilibré, et un budget d’investissement, qui pourrait varier pour stabiliser l’économie. Le frein à l’endettement, qui autorise des déficits en récession à condition de les compenser en période de croissance, reprend l’idée de stabilisation sur le cycle. Mais il ne distingue pas les dépenses d’investissement, contrairement à ce que proposait Keynes, et ses règles laissent une marge de relance limitée en cas de crise profonde. Les propositions de « règle d’or », qui exclurait certains investissements du frein, se rapprochent de la conception keynésienne. Enfin, dans une petite économie très ouverte comme la Suisse, l’effet d’une relance nationale est réduit par les importations, une fuite que Keynes signalait déjà dans la Théorie générale."
    },
    lectures: [
      ["Accessible", "Robert Skidelsky, Keynes: A Very Short Introduction, 2010."],
      ["Accessible", "Zachary Carter, The Price of Peace: Money, Democracy, and the Life of John Maynard Keynes, 2020."],
      ["Intermédiaire", "J. M. Keynes, Les Conséquences économiques de la paix (1919, traduction française 1920) et « Perspectives économiques pour nos petits-enfants » (1930)."],
      ["Intermédiaire", "Robert Skidelsky, John Maynard Keynes, 1883-1946: Economist, Philosopher, Statesman, 2003, version abrégée de sa biographie en trois volumes."],
      ["Recherche", "J. M. Keynes, Théorie générale (1936, traduction française chez Payot en 1942), chapitres 1 à 3, 12 et 24 ; David Chambers et Elroy Dimson, « John Maynard Keynes, Investment Innovator », Journal of Economic Perspectives, 2013."]
    ],
    decouvrir: {
      questions: [
        { q: "Que répondait la théorie classique de l’entre-deux-guerres face au chômage massif ?",
          o: ["Qu’il suffisait d’attendre, car la baisse des salaires ramènerait l’emploi", "Que l’État devait dépenser davantage pour relancer la demande des ménages", "Qu’il fallait imprimer de la monnaie pour financer des emplois publics", "Que le chômage venait d’abord d’un manque de machines dans les usines"], c: 0,
          e: "Keynes rejettera cette patience. Dès 1923, à propos de la monnaie, il avait écrit « À long terme, nous serons tous morts »." },
        { q: "Selon Keynes, que doit faire l’État quand ménages et entreprises, inquiets, dépensent moins ?",
          o: ["Soutenir la demande par des taux bas et des dépenses publiques", "Réduire ses propres dépenses pour donner l’exemple aux ménages", "Laisser les salaires baisser pour rendre l’emploi moins coûteux", "Augmenter les impôts pour rembourser sa dette le plus vite possible"], c: 0,
          e: "Sinon, la production baisse et le chômage peut durer." }
      ],
      duree: 6,
      html: `
<h3>Un homme aux mille vies</h3>
<p>On imagine volontiers un économiste seul dans son bureau, entouré de chiffres. John Maynard Keynes (1883-1946) aurait trouvé cela bien ennuyeux. Il enseigne à Cambridge, spécule en bourse, fréquente Virginia Woolf et les artistes de Bloomsbury, et épouse en 1925 une étoile des Ballets russes, Lydia Lopokova.</p>
<p>Il se fait connaître du monde entier par une démission. En 1919, il participe pour le Trésor britannique à la conférence de paix de Paris. Convaincu que les sommes exigées de l’Allemagne sont impossibles à payer et ruineront l’Europe, il claque la porte et l’écrit dans un livre qui fait grand bruit. Vingt-cinq ans plus tard, en 1944, c’est lui qui conduira la délégation britannique à <a href="#t-bretton-woods">Bretton Woods</a>, où l’on dessine l’économie de l’après-guerre.</p>
${vieKeynes}
<h3>« À long terme, nous serons tous morts »</h3>
<p>Entre les deux guerres, le chômage s’installe au Royaume-Uni, puis la Grande Dépression gagne le monde entier. Beaucoup d’économistes conseillent la patience : il suffit d’attendre que les salaires baissent, et tout le monde retrouvera du travail. Keynes appellera cela la théorie classique, et cette patience l’agace depuis longtemps. « À long terme, nous serons tous morts », écrivait-il en 1923 déjà, à propos de la monnaie. À quoi servent les économistes, demandait-il en substance, s’ils savent seulement nous dire, en pleine tempête, que la mer redeviendra calme une fois l’orage passé ?</p>
<h3>Quand tout le monde se serre la ceinture</h3>
<p>Sa réponse paraît en 1936 dans la Théorie générale. Une entreprise ne produit que ce qu’elle pense pouvoir vendre. Si les gens ont peur de l’avenir, ils dépensent moins, les magasins vendent moins, les usines produisent moins et licencient, ce qui n’a rien de rassurant pour les autres. Le <a href="#c-chomage">chômage</a> peut ainsi durer très longtemps. Baisser les salaires n’arrange pas forcément les choses, puisque des employés moins bien payés achètent encore moins.</p>
<p>Il faut donc que quelqu’un recommence à dépenser, et Keynes pense à l’État. Quand les ménages et les entreprises n’osent plus, c’est à lui de soutenir la demande, avec des taux d’intérêt bas et des dépenses publiques.</p>
<h3>Son héritage</h3>
<p>Après la guerre, ses idées inspirent une grande partie des gouvernements. Dans les années 1970, <a href="#eco-friedman">Friedman</a> et <a href="#eco-lucas">Lucas</a> les critiquent vivement, et on les croit dépassées. Puis arrive la crise de 2008, et les États ressortent Keynes de la bibliothèque. Il est souvent présenté comme le fondateur de la macroéconomie moderne, et l’on n’a pas fini de se disputer à son sujet.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      vie: "De Cambridge à Bretton Woods : professeur, haut fonctionnaire, négociateur, mécène.",
      epoque: "Le chômage britannique de l’entre-deux-guerres, l’étalon-or et la Grande Dépression.",
      pensee: "Sept étapes, de la monnaie à la demande effective et à ses conséquences politiques.",
      livres: "Six livres, du pamphlet de 1919 à la Théorie générale.",
      cas: "Versailles, Bretton Woods, l’investisseur, les petits-enfants de 1930.",
      objections: "Hayek, Friedman, Lucas, et les post-keynésiens contre la synthèse.",
      ecoles: "Hicks, Samuelson, les post-keynésiens, Minsky, les néokeynésiens, Krugman.",
      source: "Théorie générale, chapitre 24 : les esclaves de quelque économiste défunt.",
      quiz: "Cinq questions corrigées et une question sur le frein à l’endettement.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
})();
