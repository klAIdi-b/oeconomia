/* Œconomia, treizième grande question : les retraites par répartition sont-elles tenables ? (06.12.2026).
   Dossier complet. Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (n° 51 à 56). */
(function () {
  const { T, S, M, fig } = OEC.pfx;
  const essentiel = (pts) => `<div class="essentiel"><span>L’essentiel</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const B = (c) => `style="fill:${c}; font:700 13px Geist, sans-serif"`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;

  /* Glossaire de secours */
  const G = OEC.glossaire = OEC.glossaire || {};
  const g = (k, nom, def) => { if (!G[k]) G[k] = [nom, def]; };
  g("repartition", "Retraite par répartition", "Système où les cotisations payées par les actifs une année servent à verser les pensions des retraités la même année. Chacun acquiert des droits, que les générations suivantes financeront.");
  g("capitalisation", "Retraite par capitalisation", "Système où chacun, ou son employeur, épargne pendant sa vie active. L’argent est placé, et le capital accumulé, avec ses rendements, finance plus tard sa propre pension.");
  g("ratio-dependance", "Rapport de dépendance des âgés", "Nombre de personnes de 65 ans et plus pour 100 personnes en âge de travailler, de 20 à 64 ans. Il mesure le poids des retraités par rapport aux actifs potentiels.");
  g("taux-remplacement", "Taux de remplacement", "Montant de la première pension rapporté au dernier salaire ou au salaire moyen de la carrière. Un taux de 60 % signifie que la pension vaut 60 % du revenu d’activité.");
  g("comptes-notionnels", "Comptes notionnels", "Système par répartition où chaque cotisation est inscrite sur un compte individuel virtuel, revalorisé chaque année. Au départ, le compte est converti en pension selon l’espérance de vie de la génération.");
  g("condition-aaron", "Condition d’Aaron", "Résultat de l’économiste Henry Aaron (1966). La répartition rapporte davantage que la capitalisation tant que la masse des salaires, qui dépend de la population active et de la productivité, croît plus vite que le rendement des placements.");

  /* =====================================================================
     Figure 1. Répartition et capitalisation
     ===================================================================== */
  const arrow = (x1, y1, x2, y2, c) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${c}; stroke-width:2.2"/><polygon points="${x2},${y2} ${x2 - h * Math.cos(a - 0.4)},${y2 - h * Math.sin(a - 0.4)} ${x2 - h * Math.cos(a + 0.4)},${y2 - h * Math.sin(a + 0.4)}" style="fill:${c}"/>`;
  };
  const boite = (x, y, w, h, titre, l1, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/>`
    + `<text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" ${B(c)}>${titre}</text>`
    + `<text x="${x + w / 2}" y="${y + 43}" text-anchor="middle" ${S}>${l1}</text>`;
  const figSystemes = fig(330, (() => {
    let s = `<text x="20" y="24" ${T}>Qui paie ma pension ? Deux façons d’organiser les retraites</text>`;
    s += `<text x="160" y="56" text-anchor="middle" ${B("var(--ink)")}>Répartition</text>`;
    s += boite(70, 72, 180, 56, "Actifs d’aujourd’hui", "cotisent sur leur salaire", "var(--note)");
    s += arrow(160, 130, 160, 186, "var(--note)");
    s += `<text x="170" y="162" ${M}>chaque année</text>`;
    s += boite(70, 190, 180, 56, "Retraités d’aujourd’hui", "reçoivent ces cotisations", "var(--note)");
    s += `<text x="160" y="276" text-anchor="middle" ${S}>Le rendement suit la masse des salaires</text>`;
    s += `<line x1="320" y1="50" x2="320" y2="290" style="stroke:var(--line); stroke-width:1.5; stroke-dasharray:4 4"/>`;
    s += `<text x="480" y="56" text-anchor="middle" ${B("var(--ink)")}>Capitalisation</text>`;
    s += boite(390, 72, 180, 56, "Moi, quand je travaille", "j’épargne une part du salaire", "var(--plum)");
    s += arrow(480, 130, 480, 186, "var(--plum)");
    s += `<text x="490" y="152" ${M}>placé pendant</text><text x="490" y="166" ${M}>des décennies</text>`;
    s += boite(390, 190, 180, 56, "Moi, à la retraite", "je touche mon capital", "var(--plum)");
    s += `<text x="480" y="276" text-anchor="middle" ${S}>Le rendement suit celui des placements</text>`;
    s += `<text x="320" y="314" text-anchor="middle" ${S}>Dans les deux cas, les pensions sont payées par ce que produisent les actifs du moment.</text>`;
    return s;
  })(), "Schéma simplifié. En répartition, les cotisations d’une année paient les pensions de la même année, et chaque génération compte sur la suivante. En capitalisation, chacun accumule un capital placé en actions, en obligations ou en immobilier, qui financera sa propre pension. La plupart des pays combinent les deux, comme la Suisse avec ses trois piliers.", "Deux colonnes, l’une où les actifs paient les retraités, l’autre où chacun épargne pour lui-même");

  /* =====================================================================
     Figure 2. Le rapport de dépendance dans l’OCDE
     ===================================================================== */
  const figDependance = fig(310, (() => {
    let s = `<text x="20" y="24" ${T}>Personnes de 65 ans et plus pour 100 personnes de 20 à 64 ans, moyenne de l’OCDE</text>`;
    const Y = (v) => 240 - v * 3, donnees = [[2000, 22, "4,5"], [2025, 33, "3,0"], [2050, 52, "1,9"]];
    s += `<line x1="80" y1="240" x2="580" y2="240" style="stroke:var(--line); stroke-width:1.5"/>`;
    [20, 40, 60].forEach((v) => { s += `<line x1="80" y1="${Y(v)}" x2="580" y2="${Y(v)}" style="stroke:var(--line); stroke-width:0.6; stroke-dasharray:3 4"/><text x="72" y="${Y(v) + 4}" text-anchor="end" ${M}>${v}</text>`; });
    donnees.forEach(([an, v, ratio], i) => {
      const x = 140 + i * 180;
      s += `<rect x="${x - 40}" y="${Y(v)}" width="80" height="${v * 3}" rx="4" style="fill:${i === 2 ? "var(--plum)" : "var(--note)"}; opacity:${i === 2 ? 0.75 : 1}"/>`;
      s += `<text x="${x}" y="${Y(v) - 10}" text-anchor="middle" style="fill:var(--ink); font:700 14px 'Geist Mono', monospace">${v}</text>`;
      s += `<text x="${x}" y="260" text-anchor="middle" ${M}>${an}${i === 2 ? " (projection)" : ""}</text>`;
      s += `<text x="${x}" y="280" text-anchor="middle" ${S}>${ratio} personnes d’âge actif</text><text x="${x}" y="295" text-anchor="middle" ${S}>pour une de 65 ans et plus</text>`;
    });
    return s;
  })(), "D’après l’OCDE, Panorama des pensions 2025. Le rapport compte les personnes selon leur âge, pas selon qu’elles travaillent ou non. Le nombre réel de cotisants par retraité dépend aussi de l’emploi des jeunes, des femmes et des seniors, et de l’âge de départ.", "Trois barres croissantes, 22 en 2000, 33 en 2025 et 52 en 2050");

  /* =====================================================================
     Figure 3. Les trois leviers d’un système par répartition
     ===================================================================== */
  const figLeviers = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>L’équilibre d’un système par répartition</text>`;
    s += `<rect x="40" y="50" width="250" height="70" rx="10" style="fill:var(--card); stroke:var(--note); stroke-width:2"/>`;
    s += `<text x="165" y="78" text-anchor="middle" ${B("var(--note)")}>Recettes</text><text x="165" y="100" text-anchor="middle" ${S}>taux de cotisation × salaires × cotisants</text>`;
    s += `<text x="320" y="92" text-anchor="middle" style="fill:var(--ink); font:700 24px Geist, sans-serif">=</text>`;
    s += `<rect x="350" y="50" width="250" height="70" rx="10" style="fill:var(--card); stroke:var(--plum); stroke-width:2"/>`;
    s += `<text x="475" y="78" text-anchor="middle" ${B("var(--plum)")}>Dépenses</text><text x="475" y="100" text-anchor="middle" ${S}>pension moyenne × retraités</text>`;
    s += `<text x="320" y="152" text-anchor="middle" ${S}>Quand le nombre de retraités augmente plus vite que celui des cotisants, il faut…</text>`;
    const lev = [["cotiser plus", "hausse des cotisations", "ou des impôts", "var(--note)"], ["partir plus tard", "plus de cotisants,", "moins de retraités", "var(--gold)"], ["recevoir moins", "pension plus basse", "par rapport au salaire", "var(--serial)"]];
    lev.forEach(([t, d, d2, c], i) => {
      const x = 30 + i * 200;
      s += `<rect x="${x}" y="172" width="180" height="70" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/>`;
      s += `<text x="${x + 90}" y="200" text-anchor="middle" ${B(c)}>${t}</text><text x="${x + 90}" y="219" text-anchor="middle" ${S}>${d}</text><text x="${x + 90}" y="234" text-anchor="middle" ${S}>${d2}</text>`;
    });
    s += `<text x="320" y="272" text-anchor="middle" ${S}>…ou augmenter l’emploi et la productivité, qui font croître les salaires et les cotisants.</text>`;
    return s;
  })(), "Schéma de principe. Chaque année, un système par répartition équilibré verse autant qu’il encaisse. Si le nombre de retraités par cotisant augmente, il faut agir sur au moins un des trois leviers, ou compter sur une hausse de l’emploi et des salaires. Le choix entre ces leviers est politique, car chacun pèse sur des personnes différentes.", "Une égalité entre recettes et dépenses, puis trois boîtes, cotiser plus, partir plus tard, recevoir moins");

  /* =====================================================================
     LE DOSSIER
     ===================================================================== */
  OEC.questions.push({
    id: "retraites", titre: "Les retraites par répartition sont-elles tenables ?", court: "Les retraites",
    chapo: "Dans la plupart des pays riches, ce sont les cotisations de ceux qui travaillent qui paient les pensions. Or, la population vieillit : dans l’OCDE, on comptait trois personnes d’âge actif par personne de 65 ans et plus en 2025, contre moins de deux attendues en 2050. Faut-il travailler plus longtemps, cotiser davantage, accepter des pensions plus basses, ou passer à l’épargne individuelle ? Chaque pays tranche à sa manière, souvent dans la douleur, de la France à la Suisse en passant par l’Allemagne, les États-Unis ou le Chili.",
    auteurs: ["samuelson", "friedman", "stiglitz", "waring"],
    liens: { debat: "friedman-samuelson" },
    html: `
${essentiel([
  "Dans un système par répartition, les cotisations des actifs paient directement les pensions des retraités. Quand le nombre de retraités augmente plus vite que celui des cotisants, l’équilibre a un prix : cotiser plus, partir plus tard ou toucher moins.",
  "La capitalisation, où chacun épargne pour lui-même, n’échappe pas au vieillissement, car les pensions sont toujours payées par ce que produisent les actifs du moment. Ce qu’elle change surtout, c’est la répartition des risques, entre les marchés financiers et les décisions politiques.",
  "Les faits montrent que les systèmes peuvent s’adapter, et que tous l’ont fait. Le désaccord porte sur le partage de l’effort : entre générations, entre salariés et retraités, et entre métiers qui n’ont pas la même espérance de vie."
])}
<h3>Deux façons de financer les vieux jours</h3>
<p>Qui paie la pension d’un retraité ? Il existe deux grandes réponses à cette question. Dans la <dfn data-g="repartition">répartition</dfn>, les cotisations prélevées sur les salaires d’une année servent à payer les pensions de la même année, si bien que chaque génération paie pour la précédente et compte sur la suivante. Dans la <dfn data-g="capitalisation">capitalisation</dfn>, au contraire, chacun met de côté pendant sa vie active ; l’argent est placé, et le capital accumulé finance plus tard sa propre pension.</p>
<p>Dans les faits, la plupart des pays mélangent les deux. En Suisse, l’AVS fonctionne par répartition, la prévoyance professionnelle par capitalisation obligatoire, et l’épargne individuelle complète le tout (<a href="#ex-fi1-piliers">exercice « Les trois piliers de la prévoyance suisse »</a>).</p>
${figSystemes}
<p>Pendant longtemps, la plupart des personnes âgées ont dépendu de leur travail, de leur famille ou de la charité. Mais en 1889, sous le chancelier Bismarck, l’Allemagne crée la première assurance vieillesse publique, et d’autres pays vont suivre. Les États-Unis mettent en place la Sécurité sociale en 1935 ; la Suisse, l’assurance-vieillesse et survivants (AVS) en 1948, après l’avoir acceptée en votation populaire l’année précédente. La France, elle, généralise la retraite des salariés après 1945.</p>
<p>Le système allemand reposait d’abord sur des réserves placées. Or, l’inflation de 1918 à 1923 les a presque entièrement détruites, et le pays est ensuite passé à la répartition, en particulier avec la réforme de 1957.</p>
<p>Comment juger de la générosité d’un système ? L’indicateur principal est le <dfn data-g="taux-remplacement">taux de remplacement</dfn>, c’est-à-dire la pension rapportée au salaire. Prenons une personne au salaire moyen qui entre aujourd’hui sur le marché du travail et fait une carrière complète. Selon l’OCDE, elle peut s’attendre en moyenne à une pension nette égale à 63 % de son salaire net, soit un peu moins des deux tiers. Ce n’est toutefois qu’une moyenne, et les écarts entre pays sont considérables.</p>

<h3>Le défi démographique</h3>
<p>Deux évolutions se cumulent. D’un côté, nous vivons plus longtemps, ce qui allonge la durée de la retraite ; de l’autre, nous avons moins d’enfants depuis les années 1970, ce qui réduit le nombre des futurs actifs. À cela s’ajoute l’arrivée à la retraite des générations nombreuses du baby-boom, nées entre 1945 et le milieu des années 1960. Un indicateur résume ce changement, le <dfn data-g="ratio-dependance">rapport de dépendance des âgés</dfn>.</p>
${figDependance}
<p>Ce rapport impressionne, mais il ne dit pas tout, car un système par répartition vit du nombre de cotisants, pas du nombre de personnes d’âge actif. Or, ce nombre dépend de l’emploi des jeunes, des femmes, des seniors et des immigrés, qui peut augmenter. Les recettes dépendent aussi des salaires, qui grimpent avec la productivité, et un actif de 2050 produira sans doute davantage qu’un actif de 2000. En d’autres termes, la question n’est pas de savoir si le vieillissement rend la répartition impossible, mais combien il faudra ajuster, et comment.</p>

<h3>Ce que dit la théorie</h3>
<p>En 1958, Paul Samuelson montre dans un modèle célèbre qu’une société où chaque génération paie la pension de la précédente peut améliorer le sort de tous. Il y a une condition : que la chaîne des générations ne s’arrête jamais. Chacun obtient alors un rendement égal à la croissance de la population, que Samuelson appelle le « taux d’intérêt biologique ».</p>
<p>En 1966, l’économiste américain Henry Aaron précise la règle. La répartition rapporte davantage que la capitalisation tant que la masse des salaires croît plus vite que le rendement des placements ; c’est la <dfn data-g="condition-aaron">condition d’Aaron</dfn> (voir la notion <a href="#c-r-g">r et g</a>). Un an plus tard, Samuelson écrit dans Newsweek qu’« une nation qui grandit est la plus grande chaîne de Ponzi jamais imaginée ». La formule a de quoi surprendre, car une chaîne de Ponzi est un montage où les premiers participants sont payés avec l’argent des suivants. Samuelson n’y voit pourtant pas un reproche, puisque la croissance permet de verser à chacun plus qu’il n’a cotisé.</p>
<p>Mais que se passe-t-il quand la population active cesse d’augmenter et que la productivité ralentit ? Tout se complique, car cette condition devient plus difficile à remplir. Les partisans de la capitalisation en concluent qu’il faut passer à l’épargne placée, qui rapporte le rendement du capital. Dès 1962, dans Capitalisme et liberté, Milton Friedman critique l’obligation de cotiser à un système public. En 1974, Martin Feldstein estime que la Sécurité sociale américaine réduit l’épargne des ménages, et donc l’investissement. Ce résultat sera contesté après la découverte d’une erreur dans ses calculs, et l’effet sur l’épargne reste débattu. Vingt ans plus tard, en 1994, un rapport de la Banque mondiale recommande à de nombreux pays de compléter la répartition par des fonds de pension obligatoires.</p>
<p>D’autres économistes leur répondent que la capitalisation n’échappe pas à la démographie. Dès 1952, l’Allemand Gerhard Mackenroth note que toutes les dépenses sociales sont payées par le revenu national de l’année. Un argument financier est venu s’y ajouter plus tard : si les retraités sont nombreux, ils vendent leurs actions et leurs obligations à des actifs moins nombreux, ce qui peut en faire baisser le prix. Nicholas Barr le résume en 2002, « la variable centrale est la production ». Les partisans de la capitalisation, eux, font valoir qu’une épargne plus forte peut accroître le capital et donc la production future, et que les fonds peuvent placer à l’étranger, dans des pays plus jeunes.</p>
<p>La capitalisation a d’autres limites. En 1999, Peter Orszag et Joseph Stiglitz dénoncent dix « mythes » sur les comptes individuels gérés par des fonds privés, et rappellent que privatiser et épargner d’avance sont deux choses différentes. Le passage d’un système à l’autre pose en outre un problème de transition, puisqu’une génération doit payer deux fois : pour financer les pensions de ses parents, et pour épargner en vue de la sienne. On peut certes emprunter pour étaler la charge, mais l’avantage espéré s’en trouve réduit d’autant. Enfin, les placements comportent des risques. La crise de 2008 l’a rappelé durement : en quelques mois, elle a fait perdre, dans plusieurs pays, une part importante de leur épargne aux salariés proches de la retraite.</p>

<h3>Les trois leviers</h3>
${figLeviers}
<p><b>Cotiser plus.</b> On peut relever les cotisations sur les salaires ou financer une partie des pensions par l’impôt. Le revers, c’est que cela renchérit le travail ou pèse sur le pouvoir d’achat des actifs, et l’exemple suisse montre à quel point ce levier est difficile à actionner. Le 3 mars 2024, le peuple accepte une 13e rente AVS, versée pour la première fois en décembre 2026. Pour la financer en partie, le Parlement propose une hausse de la TVA de 0,4 point, que le peuple refuse le 29 novembre 2026 par 55,2 % des voix. La dépense nouvelle a été votée ; la recette, elle, reste à trouver.</p>
<p><b>Partir plus tard.</b> Reculer l’âge de la retraite agit des deux côtés à la fois, puisque le nombre de cotisants augmente et que celui des retraités diminue. L’Allemagne le porte progressivement à 67 ans d’ici 2031, les États-Unis à 67 ans pour les personnes nées depuis 1960. En France, la réforme de 2023 relève l’âge légal de 62 à 64 ans, malgré des manifestations massives. Elle est en partie suspendue en 2026, puis le relèvement doit reprendre progressivement, génération après génération.</p>
<p>En Suisse, l’âge de référence des femmes passe progressivement de 64 à 65 ans entre 2025 et 2028, après le vote de 2022. En revanche, une initiative pour le relever à 66 ans pour tous, puis selon l’espérance de vie, a été rejetée le 3 mars 2024, le jour même où la 13e rente était acceptée. Il faut dire que ce levier ne pèse pas sur tous de la même façon : il touche surtout ceux qui ont commencé à travailler tôt, ont un métier pénible ou une espérance de vie plus courte.</p>
<p><b>Recevoir moins.</b> On peut aussi réduire le montant des pensions par rapport aux salaires, souvent sans le dire, en les indexant sur les prix plutôt que sur les salaires. Le pouvoir d’achat des retraités est préservé ; leur niveau de vie, lui, décroche peu à peu de celui des actifs. L’Allemagne a choisi la voie inverse. Le paquet de réformes adopté en décembre 2025 y garantit jusqu’en 2031 un niveau de pension d’au moins 48 % du salaire moyen pour une personne ayant cotisé 45 ans au salaire moyen, au prix de dépenses publiques supplémentaires. Ses critiques jugent que la facture retombera sur les jeunes générations.</p>
<p>Reste un quatrième levier, moins douloureux mais plus incertain. Une hausse de l’emploi, en particulier celui des seniors et des femmes, ou une accélération de la productivité font rentrer davantage de cotisations sans toucher aux droits. L’immigration de travailleurs jeunes joue un rôle semblable, au moins pour un temps.</p>

<h3>Ce que font les autres pays</h3>
<p><b>La Suède</b> remplace en 1999 son ancien système par des <dfn data-g="comptes-notionnels">comptes notionnels</dfn>. Chaque cotisation est inscrite sur un compte individuel virtuel, revalorisé selon les salaires, puis converti au moment du départ en une pension qui dépend de l’espérance de vie de la génération. Et quand l’équilibre est menacé, un mécanisme automatique réduit la revalorisation. Votée par une large majorité, la réforme tient toujours. Elle n’a pourtant pas été indolore, car ce mécanisme a fait baisser les pensions après la crise de 2008, ce qui lui a valu de vives critiques.</p>
<p><b>Le Chili</b> prend un tout autre chemin. En 1981, sous la dictature militaire, il remplace la répartition par des comptes individuels gérés par des fonds privés, et le modèle fait école en Amérique latine et en Europe de l’Est. Mais de nombreuses pensions se révèlent très basses, faute de carrières complètes, et les frais de gestion sont critiqués. En 2008, l’État crée donc une pension de base solidaire, financée par l’impôt, qu’il élargit en 2022 en pension garantie universelle. Une réforme publiée en mars 2025 y ajoute une cotisation à la charge des employeurs, introduite progressivement à partir d’août 2025, dont une partie finance un mécanisme de solidarité. Le Chili n’est d’ailleurs pas seul à corriger le tir : plusieurs pays d’Europe de l’Est sont revenus en arrière après la crise de 2008.</p>
<p><b>Les États-Unis</b> avaient vu venir le problème, et ont accumulé des réserves en prévision de l’arrivée des baby-boomers à la retraite. Elles pourraient pourtant ne pas suffire. Selon le rapport des administrateurs de 2026, le fonds principal de la Sécurité sociale serait épuisé fin 2032 et, faute de décision du Congrès, les pensions seraient alors réduites d’environ un cinquième.</p>
<p><b>Les Pays-Bas</b>, souvent cités en modèle, combinent une pension de base publique et des fonds de pension professionnels très bien dotés. Ils basculent jusqu’en 2028 vers des contrats où la pension dépend davantage des rendements, ce qui fait débat. <b>Le Japon</b>, l’un des pays les plus âgés du monde, a introduit en 2004 un mécanisme qui freine automatiquement la hausse des pensions selon l’évolution de la population.</p>

<h3>La retraite et les inégalités</h3>
<p>Tout le monde ne profite pas de sa retraite aussi longtemps. En France, selon l’Insee, les 5 % d’hommes les plus aisés vivent en moyenne treize ans de plus que les 5 % les plus modestes. Dès lors, un même recul de l’âge de départ ampute davantage, en proportion, la retraite des plus pauvres. Les défenseurs des réformes répondent que des dispositifs pour les carrières longues ou pénibles peuvent corriger cet effet, et que les petites pensions sont souvent complétées par des minimums.</p>
<p>Les femmes, elles, touchent en général des pensions nettement plus basses que les hommes, car elles ont plus souvent interrompu leur carrière ou travaillé à temps partiel pour s’occuper des enfants ou de parents âgés. Le problème, c’est que ce <a href="#c-travail-non-remunere">travail non rémunéré</a>, mis en lumière par Marilyn Waring, ne donne souvent aucun droit à la retraite. Plusieurs systèmes accordent pourtant des droits pour ces périodes, comme l’AVS avec ses bonifications pour tâches éducatives.</p>
<p>Le débat touche enfin l’équité entre générations. Les premières générations de retraités, et dans une moindre mesure celles du baby-boom, ont souvent reçu des pensions supérieures à ce qu’elles ont cotisé, tandis que les jeunes d’aujourd’hui cotisent plus pour des promesses moins sûres. Pour certains, c’est une injustice à corriger. Pour d’autres, il faut juger l’ensemble de ce que chaque génération transmet, y compris l’éducation, les infrastructures et le patrimoine, et pas seulement les retraites.</p>

${table(["Position", "Argument principal", "Qui la défend"], [
  ["Préserver la répartition", "Elle protège des risques des marchés et repose sur la solidarité entre générations. On peut la financer par de nouvelles recettes, y compris sur le capital.", "Syndicats, économistes de gauche, Orszag et Stiglitz contre les « mythes » de la capitalisation"],
  ["Travailler plus longtemps", "On vit plus longtemps, il est logique de travailler plus longtemps. C’est le levier qui pèse le moins sur les jeunes actifs.", "OCDE, Commission européenne, la plupart des gouvernements"],
  ["Ajuster automatiquement", "Des règles liant pensions et âge à l’espérance de vie et à la démographie évitent des réformes douloureuses tous les dix ans.", "Modèle suédois des comptes notionnels, Japon, nombreux économistes"],
  ["Développer la capitalisation", "Elle rapporte le rendement du capital et renforce l’épargne et l’investissement.", "Friedman, Feldstein, Banque mondiale en 1994, partisans de fonds de pension obligatoires"],
  ["Garantir un niveau de pension", "Les pensions ne doivent pas décrocher des salaires. Il faut accepter des dépenses plus élevées pour une population plus âgée.", "Gouvernement allemand en 2025, partisans de la 13e rente AVS"],
  ["Corriger les inégalités d’abord", "Un recul uniforme de l’âge pénalise les métiers pénibles et ceux qui vivent moins longtemps. Les réformes doivent en tenir compte.", "Syndicats, économistes des inégalités, défenseurs des carrières longues"]
])}

<h3>Ce que les faits ont tranché, ce qui reste ouvert</h3>
<p><b>Ce que les faits ont tranché.</b> La population des pays riches vieillit, et le rapport entre retraités et personnes d’âge actif va continuer d’augmenter pendant au moins deux décennies. Un système par répartition doit donc s’ajuster, par les cotisations, l’âge, le niveau des pensions ou l’emploi. Plusieurs pays l’ont fait sans faillite, et aucun grand système public n’a cessé de payer ses pensions, même si certains, comme la Grèce après 2010, les ont fortement réduites. Quant à la capitalisation, elle dépend elle aussi de la production future et expose les épargnants aux risques des marchés. Enfin, l’espérance de vie varie fortement selon le revenu.</p>
<p><b>Ce qui reste ouvert.</b> Faut-il faire porter l’effort surtout sur les actifs, par les cotisations, sur les retraités, par le niveau des pensions, ou sur tous, par l’âge ? Quelle part de capitalisation est souhaitable, et augmente-t-elle vraiment l’épargne et la production ? Les gains d’emploi et de productivité suffiront-ils à alléger la facture ? Comment traiter équitablement les métiers pénibles et les carrières interrompues ? Autant de questions qui engagent des choix entre générations et entre groupes sociaux. Les économistes peuvent en chiffrer les conséquences ; il ne leur revient pas de trancher à la place des citoyens.</p>

<p>Milton Friedman et Paul Samuelson ont tenu des chroniques rivales dans Newsweek. Leur controverse porte sur la politique monétaire, mais elle met aux prises deux visions du rôle de l’État qui éclairent aussi ce débat (<a href="#controverses">voir les controverses</a>). Le dossier « Faut-il effacer la dette publique détenue par les banques centrales ? » aborde un autre transfert entre générations (<a href="#q-dette">lire le dossier</a>).</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>OCDE, Panorama des pensions 2025 (Pensions at a Glance 2025), résumé et communiqué du 26 novembre 2025 (${src("https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/executive-summary_68260caa.html", "lire")}).</li>
<li>Paul Samuelson, « An Exact Consumption-Loan Model of Interest with or without the Social Contrivance of Money », Journal of Political Economy, 1958 ; chronique dans Newsweek, 13 février 1967.</li>
<li>Henry Aaron, « The Social Insurance Paradox », Canadian Journal of Economics and Political Science, 1966.</li>
<li>Milton Friedman, Capitalism and Freedom, 1962 ; Martin Feldstein, « Social Security, Induced Retirement, and Aggregate Capital Accumulation », Journal of Political Economy, 1974.</li>
<li>Dean Leimer et Selig Lesnoy, « Social Security and Private Saving: New Time-Series Evidence », Journal of Political Economy, 1982.</li>
<li>Banque mondiale, Averting the Old Age Crisis, 1994.</li>
<li>Peter Orszag et Joseph Stiglitz, « Rethinking Pension Reform: Ten Myths About Social Security Systems », Banque mondiale, 1999.</li>
<li>Nicholas Barr, « Reforming pensions: myths, truths, and policy choices », International Social Security Review, 2002, et « Pension Reform: Lessons from Economic Theory », FMI, Economic Issues n° 29, 2002 ; Nicholas Barr et Peter Diamond, Reforming Pensions, 2008.</li>
<li>Insee, Insee Première n° 1687 (février 2018) et n° 2085 (décembre 2025), espérance de vie selon le niveau de vie.</li>
<li>Social Security Administration, rapport des administrateurs 2026 (${src("https://www.ssa.gov/OACT/TRSUM/index.html", "résumé")}).</li>
<li>Service public, suspension de la réforme des retraites de 2023 (${src("https://www.service-public.gouv.fr/particuliers/actualites/A18825", "lire")}).</li>
<li>Gouvernement fédéral allemand, Rentenpaket 2025 (${src("https://www.bundesregierung.de/breg-de/bundesregierung/bundeskanzleramt/rentenpaket-2025-2368678", "lire")}).</li>
<li>Office fédéral des assurances sociales, 13e rente AVS et financement additionnel (${src("https://www.bsv.admin.ch/fr/misenoeuvre-13-rente-avs", "lire")}) ; résultats de la votation du 29 novembre 2026 (Chancellerie fédérale).</li>
<li>Gouvernement du Chili, loi 21.735 sur la réforme des pensions, 2025 (${src("https://www.bcn.cl/portal/leyfacil/recurso/reforma-de-pensiones-de-2025", "présentation")}).</li>
</ul>

${retenir([
  "En répartition, les actifs paient les pensions des retraités du moment ; en capitalisation, chacun épargne pour lui-même. La plupart des pays combinent les deux.",
  "Le vieillissement oblige à ajuster les systèmes par répartition, en cotisant plus, en partant plus tard ou en recevant moins, à moins que l’emploi et la productivité ne compensent.",
  "La capitalisation n’échappe pas au vieillissement, car les pensions sont toujours payées par la production des actifs. Ce qu’elle fait, c’est déplacer les risques vers les marchés financiers.",
  "Les réformes touchent inégalement les personnes selon leur métier, leur sexe et leur espérance de vie. Le partage de l’effort est un choix politique."
], `<a href="#c-travail-non-remunere">travail non rémunéré</a>, <a href="#c-paradoxe-epargne">paradoxe de l’épargne</a>, <a href="#c-r-g">r et g</a>, les exercices <a href="#ex-fi1-piliers">« Les trois piliers de la prévoyance suisse »</a>, <a href="#ex-fi1-rente">« De l’avoir de vieillesse à la rente »</a> et <a href="#ex-fi2-bourse-epargne">« Compte d’épargne ou Bourse ? »</a>, et les portraits de <a href="#eco-samuelson">Paul Samuelson</a>, <a href="#eco-friedman">Milton Friedman</a>, <a href="#eco-stiglitz">Joseph Stiglitz</a> et <a href="#eco-waring">Marilyn Waring</a>.`)}
`
  });
})();
