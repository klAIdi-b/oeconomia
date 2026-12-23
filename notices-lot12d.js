/* Œconomia — notices longues, lot 12 (d) : dette publique */
(function () {
  const T = 'style="fill:var(--ink); font:600 13px Geist, sans-serif"';
  const S = 'style="fill:var(--ink-soft); font:500 11.5px Geist, sans-serif"';
  const fig = (h, body, caption, label) => `<figure class="schema"><svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;
  const arrow = (x1, y1, x2, y2, col = "var(--ink-soft)") => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${col}; stroke-width:1.8"/><polygon points="${x2},${y2} ${x2 - h * Math.cos(a - 0.4)},${y2 - h * Math.sin(a - 0.4)} ${x2 - h * Math.cos(a + 0.4)},${y2 - h * Math.sin(a + 0.4)}" style="fill:${col}"/>`;
  };
  const box = (x, y, w, h, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + h / 2 - 3}" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">${t}</text><text x="${x + w / 2}" y="${y + h / 2 + 15}" text-anchor="middle" ${S}>${sub}</text>`;

  /* =====================================================================
     DETTE PUBLIQUE
     ===================================================================== */
  /* déficit d'une année, dette de toutes les années (pays imaginaire) */
  const flux = fig(250, (() => {
    const X = 150, E = 2;
    let s = `<text x="20" y="22" ${T}>Le déficit d’une année s’ajoute à la dette</text>`;
    s += `<text x="20" y="61" ${S}>Recettes</text><rect x="${X}" y="44" width="${100 * E}" height="26" style="fill:var(--gold)"/><text x="${X + 100 * E + 10}" y="62" ${T}>100 milliards</text>`;
    s += `<text x="20" y="101" ${S}>Dépenses</text><rect x="${X}" y="84" width="${100 * E}" height="26" style="fill:var(--ink-soft)"/><rect x="${X + 100 * E}" y="84" width="${10 * E}" height="26" style="fill:var(--plum)"/><text x="${X + 110 * E + 10}" y="102" ${T}>110 milliards</text>`;
    s += `<text x="20" y="161" ${S}>Dette avant</text><rect x="${X}" y="144" width="${200 * E}" height="26" style="fill:var(--ink-soft)"/><text x="${X + 200 * E + 10}" y="162" ${T}>200</text>`;
    s += `<text x="20" y="201" ${S}>Dette après</text><rect x="${X}" y="184" width="${200 * E}" height="26" style="fill:var(--ink-soft)"/><rect x="${X + 200 * E}" y="184" width="${10 * E}" height="26" style="fill:var(--plum)"/><text x="${X + 210 * E + 10}" y="202" ${T}>210</text>`;
    s += `<rect x="20" y="228" width="14" height="14" style="fill:var(--plum)"/><text x="40" y="240" ${S}>déficit de l’année, 10 milliards empruntés</text>`;
    return s;
  })(), "Pays imaginaire, en milliards. L’État emprunte ce qui lui manque pendant l’année, et cette somme s’ajoute à ce qu’il devait déjà.", "Barres : l’État reçoit 100 milliards et en dépense 110 ; il emprunte 10 milliards et sa dette passe de 200 à 210 milliards");

  /* Royaume-Uni, dette publique en % du PIB, 1900-2024 (FMI, series.js) */
  const courbeGB = fig(260, (() => {
    const v = [32.4,35.8,39,41.2,40.7,39,37.4,35.3,35.7,34.9,34.5,31.6,29.8,27.9,27.3,39.3,65.6,97.8,119.1,142.8,137.8,158.4,183.5,195.5,188.8,177,187.1,177.5,175.8,170.5,171,184.8,190.1,194,186.6,178.1,170.2,158.7,155.1,149.7,121.1,133.7,153.2,174,200.6,234.7,269.8,264.1,239.6,220.3,216.9,196.8,180.9,169.8,163.2,154.2,143.8,135.7,131.1,124.9,117.9,113.8,110.5,108.6,101.1,94.6,91.9,89.1,88.5,82.8,73.4,67.9,65,58.5,56.2,49.6,47.7,53.7,47.3,44.5,43.7,41.1,44.7,44.2,44.1,42.9,42.9,41.8,36.6,31.4,28.3,28.7,34,42.1,40.7,45.1,44.7,44.1,42,40.4,37.7,35,35.4,36.8,39.8,41,42.1,43.2,50.8,64.9,75.9,81.4,84.5,85.3,87.1,87.9,87.8,86.7,86.3,85.7,105.8,105.1,99.6,100.4,101.3];
    const x = (a) => 60 + (a - 1900) * 4.3, y = (n) => 220 - n * 0.6;
    let s = `<text x="20" y="22" ${T}>Dette publique du Royaume-Uni, en % du PIB</text>`;
    [0, 100, 200].forEach((n) => { s += `<line x1="60" y1="${y(n)}" x2="600" y2="${y(n)}" style="stroke:var(--line); stroke-width:1"/><text x="50" y="${y(n) + 4}" text-anchor="end" ${S}>${n}</text>`; });
    [1900, 1925, 1950, 1975, 2000, 2024].forEach((a) => { s += `<text x="${x(a)}" y="242" text-anchor="middle" ${S}>${a}</text>`; });
    s += `<polyline points="${v.map((n, i) => x(1900 + i).toFixed(1) + "," + y(n).toFixed(1)).join(" ")}" style="fill:none; stroke:var(--plum); stroke-width:2.5"/>`;
    [[1946, 269.8, "1946 : 270 %", 12, 4, "start"], [1990, 28.3, "1990 : 28 %", 0, -26, "middle"], [2024, 101.3, "2024 : 101 %", 0, -20, "end"]].forEach((p) => { s += `<circle cx="${x(p[0])}" cy="${y(p[1])}" r="4.5" style="fill:var(--gold)"/><text x="${x(p[0]) + p[3]}" y="${y(p[1]) + p[4]}" text-anchor="${p[5]}" ${T}>${p[2]}</text>`; });
    return s;
  })(), "Source : FMI, base historique des finances publiques. Les deux guerres mondiales, la crise de 2008 et la pandémie de 2020 se voient nettement.", "Courbe de la dette publique britannique de 1900 à 2024 : elle monte pendant les deux guerres jusqu’à 270 % du PIB en 1946, redescend à 28 % en 1990, puis remonte à 101 % en 2024");

  OEC.notices["dette-publique"] = {
    essentiel: [
      "La dette publique est tout l’argent que l’État, les régions, les communes et les assurances sociales ont emprunté et n’ont pas encore remboursé. Elle augmente quand les dépenses d’une année dépassent les recettes.",
      "Pour savoir si une dette est lourde, on la compare à la richesse produite par le pays en un an, le PIB. Il faut aussi regarder le taux d’intérêt, la monnaie utilisée et la confiance des prêteurs.",
      "Un État ne fonctionne pas comme une famille. Il peut remplacer un ancien emprunt par un nouveau pendant très longtemps. Mais si les prêteurs n’ont plus confiance, les taux montent, et il peut se retrouver très vite en difficulté."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : un pays peut-il devoir plus que ce qu’il gagne en un an ?", html: `
<p>À la fin de 2025, l’État français, ses communes et ses assurances sociales doivent ensemble environ 3460 milliards d’euros. Cela représente environ 50 000 euros par habitant. C’est aussi plus que tout ce que le pays produit en une année.</p>
<p>Ces chiffres font peur, et ils reviennent dans toutes les campagnes électorales. Certains annoncent la faillite. D’autres répondent que la dette n’est pas un problème, puisque le Japon doit encore bien davantage et continue d’emprunter sans difficulté.</p>
<p>Les deux camps utilisent souvent les mêmes chiffres. Pour se faire un avis, il faut donc savoir ce que l’on compte, à qui un État doit de l’argent, et pourquoi certains pays s’en sortent alors que d’autres s’effondrent.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Quelle est la différence entre le déficit et la dette ?</h4>
<p>Prenons un pays imaginaire. Cette année, l’État reçoit 100 milliards d’impôts et de cotisations. Il dépense 110 milliards pour les écoles, les hôpitaux, les retraites, les routes et l’armée. Il lui manque 10 milliards. C’est le <b>déficit</b> de l’année.</p>
<p>Pour payer tout le monde, l’État emprunte ces 10 milliards. Il devait déjà 200 milliards à cause des années précédentes. Il en doit maintenant 210. C’est sa <b>dette</b>.</p>
${flux}
<p>On confond souvent les deux mots. Si le déficit passe de 10 à 5 milliards, beaucoup de gens pensent que la dette baisse. En réalité, elle continue d’augmenter, mais moins vite. Pour que son montant diminue, il faut que les recettes dépassent les dépenses.</p>
<h4>2. À qui l’État emprunte-t-il ?</h4>
<p>Il va rarement voir une banque comme le ferait un particulier. Il vend des <b>obligations</b>. Ce sont des titres qui promettent de rembourser une somme à une date précise et de verser un intérêt chaque année.</p>
<p>Les acheteurs sont des banques, des assurances, des caisses de pension, des banques centrales et des investisseurs étrangers. Vous avez peut-être prêté de l’argent à un État sans le savoir, si votre assurance vie ou votre caisse de pension a acheté ce genre de titres.</p>
<h4>3. Pourquoi compare-t-on la dette au PIB ?</h4>
<p>Une dette de 20 000 francs est énorme pour un étudiant et assez modeste pour un médecin. Pour un pays, c’est pareil. On compare donc la dette au <a href="#c-pib">PIB</a>, c’est-à-dire à la valeur de tout ce qui est produit en un an. Si notre pays imaginaire produit 300 milliards, sa dette de 210 milliards représente 70 % du PIB.</p>
<p>Une dette de 100 % du PIB ne veut pas dire que le pays est en faillite. Une famille peut très bien acheter une maison qui vaut cinq ans de salaire, parce qu’elle a beaucoup de temps pour la payer. L’État, lui aussi, rembourse sur une longue durée.</p>
<p>Cette comparaison a pourtant un défaut. L’État ne reçoit pas tout le PIB, mais seulement les impôts et les cotisations. Un pays où l’on paie peu d’impôts peut avoir du mal à supporter une dette de 60 %, alors qu’un autre supporte 120 %.</p>
<h4>4. L’État doit-il un jour tout rembourser ?</h4>
<p>Chaque prêteur est remboursé à la date prévue. Mais pour le payer, l’État emprunte en général à quelqu’un d’autre. On dit qu’il <b>refinance</b> sa dette. Une personne ne peut pas faire cela toute sa vie, car elle vieillit et ses revenus finissent par baisser. Un État n’a pas d’âge, et il pourra encore lever des impôts dans cinquante ans.</p>
<p>La plupart des pays ne ramènent donc jamais leur dette à zéro. L’important est de pouvoir payer les intérêts et de trouver de nouveaux prêteurs.</p>
<h4>5. Comment une dette peut-elle peser moins lourd sans être remboursée ?</h4>
<p>Revenons à notre pays. Il doit 210 milliards et produit 300 milliards. L’année suivante, il équilibre son budget, sauf pour les intérêts. Avec un taux de 3 %, il emprunte environ 6 milliards pour les payer. Sa dette atteint 216 milliards.</p>
<p>Pendant ce temps, la production et les prix ont augmenté. Le PIB a progressé de 5 % et vaut maintenant 315 milliards. La dette ne représente plus que 69 % du PIB, contre 70 % un an plus tôt. L’État doit plus d’argent qu’avant, et pourtant sa dette pèse un peu moins lourd.</p>
<p>Le calcul marche aussi dans l’autre sens. Si le taux d’intérêt est de 6 % et que le PIB n’augmente que de 1 %, la dette pèse chaque année un peu plus, même sans nouvelle dépense. C’est pourquoi les économistes comparent toujours le <a href="#c-taux-interet">taux d’intérêt</a> et la croissance du PIB.</p>
<h4>6. Quand la dette devient-elle dangereuse ?</h4>
<p>Le danger ne vient pas d’un chiffre précis. Il vient surtout de la confiance. Supposons que des prêteurs commencent à douter d’un pays. Ils demandent un taux plus élevé pour couvrir le risque. L’État paie alors plus d’intérêts, son déficit augmente, et les autres prêteurs s’inquiètent à leur tour. La peur peut ainsi créer le problème qu’elle craignait.</p>
<p>La monnaie joue aussi un rôle important. Le Japon emprunte dans sa propre monnaie, et sa banque centrale peut acheter ses titres si personne n’en veut. Un pays pauvre emprunte souvent en dollars. Il doit alors gagner des dollars en vendant des produits à l’étranger. Si sa monnaie perd la moitié de sa valeur, sa dette devient deux fois plus lourde.</p>
<h4>7. Que peut faire un pays trop endetté ?</h4>
<ul>
<li><b>Dépenser moins ou augmenter les impôts.</b> C’est efficace si l’économie va bien. En pleine crise, cela peut réduire l’activité, et donc les impôts que l’on reçoit (voir <a href="#c-multiplicateur">le multiplicateur</a>).</li>
<li><b>Compter sur la croissance.</b> C’est la solution la plus agréable, mais personne ne peut la commander.</li>
<li><b>Laisser monter les prix.</b> L’argent remboursé vaut alors moins que l’argent prêté. L’État y gagne, et les épargnants y perdent (voir <a href="#c-inflation">l’inflation</a>).</li>
<li><b>Ne pas tout rembourser.</b> Le pays négocie avec ses prêteurs pour payer moins ou plus tard. Il aura ensuite du mal à emprunter pendant plusieurs années.</li>
</ul>
<p>Aucune de ces solutions n’est gratuite. La différence vient de la personne qui paie. Ce sont parfois les contribuables ou les usagers des services publics, parfois les épargnants, et parfois les prêteurs.</p>
<p class="ex-revoir">Pour aller plus loin : <a href="#q-dette">le dossier « Faut-il effacer la dette publique détenue par les banques centrales ? »</a>. Fiche méthode : <a href="#methode-proportions">Parts, moyennes et médianes</a></p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Des pays voisins ont des dettes très différentes</h4>
<p>En 2025, la dette publique représente 24 % du PIB en Estonie, 63 % en Allemagne, 116 % en France, 137 % en Italie et 145 % en Grèce. Au Japon, elle dépasse 200 %. À l’échelle du monde, le Fonds monétaire international l’estime à environ 94 % du PIB, et elle augmente.</p>
<p>La taille de la dette ne suffit pourtant pas à dire combien elle coûte. La Grèce doit plus que l’Italie, mais elle a payé moins d’intérêts en 2025, environ 3,1 % du PIB contre 3,8 %. Après sa crise, elle a en effet reçu des prêts européens à des taux faibles et pour une très longue durée.</p>
<h4>Les pays pauvres paient beaucoup plus cher</h4>
<p>Selon les Nations unies, les pays en développement paient en moyenne un taux de 5,2 % sur leur dette publique, contre 2,2 % pour les pays développés. Dans 51 pays, l’État dépense davantage pour les intérêts que pour la santé ou pour l’éducation. Environ 3,7 milliards de personnes y vivent.</p>
<p>Le problème n’est donc pas seulement le montant de la dette. Un pays qui n’a pas la confiance des prêteurs paie plus cher, et il lui reste moins d’argent pour construire des écoles ou des hôpitaux.</p>
<h4>La confiance peut disparaître en quelques jours</h4>
<p>Le 23 septembre 2022, le gouvernement britannique de Liz Truss annonce 45 milliards de livres de baisses d’impôts, sans expliquer comment il va les financer. Les prêteurs s’inquiètent, et le taux des emprunts à long terme monte brusquement. Des caisses de pension se trouvent en danger, car elles avaient fait des placements qui dépendaient de ces taux.</p>
<p>Le 28 septembre, la Banque d’Angleterre achète des titres en urgence pour calmer la situation. Le gouvernement abandonne presque toutes ses mesures, et Liz Truss annonce sa démission en octobre. Le Royaume-Uni n’était pas en faillite. Sa dette était même plus faible que celle de la France. Mais les prêteurs avaient douté du projet.</p>` }
    ],
    cas: [
      { titre: "Haïti, 1825 : un pays obligé de payer pour sa liberté", html: `
<p>En 1804, Haïti devient indépendant après la révolte des esclaves contre les colons français. En 1825, le roi Charles X envoie des navires de guerre. Il accepte de reconnaître le pays, mais à une condition. Haïti doit verser 150 millions de francs-or pour dédommager les anciens colons, qui ont perdu leurs terres et les personnes qu’ils tenaient en esclavage.</p>
<p>Le pays n’a pas cet argent. Pour payer la première partie, il emprunte 30 millions à des banques françaises. Il doit donc à la fois l’indemnité et les intérêts de l’emprunt. En 1838, la France réduit la somme totale à 90 millions. Haïti la paie jusque dans les années 1880, et il doit prendre d’autres crédits pour y arriver.</p>
<p>Selon une enquête du <i>New York Times</i> publiée en 2022, les Haïtiens ont versé environ 112 millions de francs en tout. Cet argent n’a servi ni à des routes, ni à des écoles. Les historiens discutent encore de son poids dans la pauvreté actuelle du pays, qui a aussi d’autres causes. En 2025, le président français a reconnu que cette dette était injuste et a annoncé une commission d’historiens. Ce cas pose une question difficile. Une population doit-elle rembourser une dette qu’elle n’a jamais choisie ?</p>` },
      { titre: "Royaume-Uni, 1946-1990 : une dette immense qui fond peu à peu", html: `
<p>En 1946, le Royaume-Uni sort de la guerre avec une dette de 270 % du PIB. C’est plus que le Japon d’aujourd’hui. En 1990, elle n’en représente plus que 28 %. Que s’est-il passé ?</p>
${courbeGB}
<p>L’État n’a pas tout remboursé. Certains emprunts de la Première Guerre mondiale n’ont même été réglés qu’en 2015. La dette a surtout pesé de moins en moins lourd, car le PIB a beaucoup augmenté. La production a progressé, et les prix aussi, en particulier dans les années 1970.</p>
<p>Les épargnants ont payé une partie de la note. L’État limitait les placements possibles, et les titres publics rapportaient souvent moins que l’inflation. Selon Carmen Reinhart et Belen Sbrancia, le Royaume-Uni et les États-Unis ont ainsi effacé chaque année l’équivalent de 3 à 4 % du PIB. Cette solution serait plus difficile à utiliser aujourd’hui, parce que l’on peut plus facilement placer son argent dans un autre pays.</p>` },
      { titre: "Sri Lanka, 2022 : plus de dollars pour acheter de l’essence", html: `
<p>En 2019, le nouveau gouvernement du Sri Lanka baisse fortement les impôts, comme il l’avait promis. L’État reçoit alors beaucoup moins d’argent. Quelques mois plus tard, la pandémie fait disparaître les touristes, qui apportaient une grande partie des dollars du pays. En 2021, l’interdiction soudaine des engrais chimiques fait chuter les récoltes, dont celles du thé, le principal produit vendu à l’étranger.</p>
<p>Or le pays a emprunté des milliards de dollars à des investisseurs étrangers. Il utilise ses dernières réserves pour les rembourser, et il ne lui en reste presque plus pour acheter de l’essence, du gaz et des médicaments. Les files d’attente s’allongent devant les stations-service, et le courant est coupé plusieurs heures par jour.</p>
<p>En avril 2022, l’État annonce qu’il arrête de rembourser sa dette étrangère. En juillet, des manifestants envahissent le palais présidentiel, et le président s’enfuit. L’année suivante, le pays obtient un prêt du Fonds monétaire international, en échange d’impôts plus élevés. On voit ici la différence avec le Japon. Le Sri Lanka ne pouvait pas fabriquer les dollars qu’il devait.</p>` }
    ],
    objections: `
<h4>1. Un État doit-il gérer son budget comme une famille ?</h4>
<p>La comparaison est tentante. Une famille qui dépense chaque mois plus qu’elle ne gagne finit par avoir de graves problèmes. Un État qui emprunte sans cesse pour payer ses dépenses ordinaires peut aussi se mettre en danger.</p>
<p>Mais il y a deux grandes différences. L’État peut augmenter ses recettes en changeant les impôts, et il ne prend jamais sa retraite. De plus, quand une famille dépense moins, cela ne change rien à son salaire. Quand l’État dépense beaucoup moins d’un seul coup, des entreprises perdent des commandes, des gens perdent leur emploi, et il reçoit moins d’impôts.</p>
<h4>2. Laissons-nous une facture à nos enfants ?</h4>
<p>On entend souvent que chaque bébé français naît avec une dette de 50 000 euros. Le calcul est juste, mais il ne montre qu’une partie de la situation. Ces enfants vont aussi hériter des écoles, des hôpitaux et des lignes de train construits avec cet argent. Une partie d’entre eux possédera également les titres de la dette, et recevra donc les intérêts.</p>
<p>La vraie question est de savoir à quoi l’argent a servi. Emprunter pour construire une ligne de train utile pendant cinquante ans n’a pas le même effet qu’emprunter chaque année pour payer des dépenses courantes. De plus, quand une grande partie de la dette appartient à des étrangers, les intérêts quittent le pays.</p>
<h4>3. Existe-t-il une limite à ne pas dépasser ?</h4>
<p>En 2010, Carmen Reinhart et Kenneth Rogoff publient une étude très remarquée. Selon eux, la croissance s’effondre quand la dette dépasse 90 % du PIB. De nombreux responsables politiques utilisent ce chiffre pour défendre des économies.</p>
<p>Trois ans plus tard, Thomas Herndon, un étudiant américain, et deux de ses professeurs refont les calculs. Ils trouvent une erreur dans le tableur et critiquent la méthode. Pour les pays les plus endettés, la croissance moyenne n’est plus de −0,1 %, mais de 2,2 %. Les auteurs reconnaissent l’erreur, tout en défendant leur conclusion générale.</p>
<p>Il reste une autre difficulté. Les pays très endettés ont souvent une croissance plus faible, mais dans quel sens faut-il lire ce lien ? La dette peut ralentir la croissance. Une croissance faible peut aussi faire monter la dette, puisque l’État reçoit moins d’impôts. Aujourd’hui, la plupart des économistes ne croient plus à une limite valable pour tous les pays.</p>
<h4>4. Faut-il interdire les déficits ?</h4>
<p>Certains pays ont fixé des règles. Les traités européens demandent en principe un déficit de 3 % du PIB au maximum et une dette de 60 %. La Suisse utilise un « frein à l’endettement », qui oblige la Confédération à équilibrer ses comptes sur plusieurs années.</p>
<p>Les partisans de ces règles pensent que les élus dépensent trop facilement l’argent des générations suivantes. Leurs adversaires répondent qu’une règle trop stricte empêche de construire des choses utiles, comme des lignes de train ou des logements bien isolés. Elle peut aussi aggraver une crise, si l’on doit faire des économies au mauvais moment.</p>`,
    ecoles: `
<p><b>David Hume</b>, au XVIIIe siècle, se méfie de la dette. Selon lui, un ministre préfère toujours emprunter plutôt que lever un impôt, parce que personne ne proteste.</p>
<p><b>David <a href="#eco-ricardo">Ricardo</a></b> remarque qu’un emprunt ressemble à un impôt payé plus tard. Robert Barro reprend l’idée en 1974. Des ménages prévoyants mettraient de l’argent de côté pour payer les impôts futurs (voir <a href="#c-equivalence-ricardienne">l’équivalence ricardienne</a>).</p>
<p><b>John Maynard <a href="#eco-keynes">Keynes</a></b> accepte le déficit pendant une crise, quand les entreprises et les ménages ne dépensent plus. Pour lui, les économies doivent être faites quand tout va bien.</p>
<p><b>James Buchanan</b> pense que les démocraties ont tendance à trop emprunter, car les électeurs profitent des dépenses aujourd’hui alors que d’autres paieront demain (voir <a href="#c-choix-public">les choix publics</a>).</p>
<p><b>Olivier Blanchard</b> explique que la dette coûte peu quand le taux d’intérêt reste plus bas que la croissance. Il prévient aussi que cette situation peut changer.</p>
<p><b>Stephanie <a href="#eco-kelton">Kelton</a></b> et la théorie monétaire moderne vont plus loin. Un État qui fabrique sa propre monnaie ne peut pas en manquer. La vraie limite est l’inflation. Leurs critiques, comme <b>Larry <a href="#eco-summers">Summers</a></b>, jugent cette idée dangereuse, car il est difficile d’arrêter à temps.</p>`,
    source: {
      titre: "David Hume, Du crédit public, dans les Discours politiques, 1752 (notre traduction)",
      texte: "Il est très tentant pour un ministre d’utiliser un tel moyen, qui lui permet de faire grande figure pendant son administration, sans écraser le peuple d’impôts ni provoquer aussitôt des protestations contre lui. La pratique de l’endettement donnera donc presque infailliblement lieu à des abus, sous tous les gouvernements. Il serait à peine plus imprudent d’ouvrir à un fils prodigue un crédit chez tous les banquiers de Londres que de permettre à un homme d’État de tirer ainsi des traites sur la postérité.",
      notes: `
<p><b>Qui est l’auteur ?</b> David Hume est un philosophe écossais, ami d’Adam Smith. Quand il écrit ce texte, la Grande-Bretagne s’est beaucoup endettée pour faire la guerre.</p>
<p><b>Que veut-il dire ?</b> Une « traite » est un papier qui oblige quelqu’un à payer plus tard. Pour Hume, emprunter revient à envoyer la facture à des personnes qui ne sont pas encore nées. Le ministre est applaudi, et ses successeurs paient.</p>
<p><b>Avait-il raison ?</b> Plus loin, Hume annonce que la nation devra détruire le crédit public, ou que le crédit public détruira la nation. Rien de tel ne s’est produit. La dette britannique a encore beaucoup augmenté, et le pays est devenu le plus riche du monde au siècle suivant. Sa remarque sur les ministres reste pourtant souvent citée, y compris par des économistes d’aujourd’hui.</p>`
    },
    quiz: [
      { q: "Un État avait un déficit de 20 milliards. L’année suivante, son déficit est de 8 milliards. Que devient sa dette ?",
        o: ["Elle augmente de 8 milliards", "Elle baisse de 12 milliards", "Elle baisse de 8 milliards", "Elle ne change plus du tout"], c: 0,
        e: "Le déficit est plus petit, mais il manque encore 8 milliards. L’État doit les emprunter, et sa dette augmente. Elle ne baisserait que si les recettes dépassaient les dépenses." },
      { q: "Un pays doit 400 milliards et produit 500 milliards par an. Combien vaut sa dette en pourcentage du PIB ?",
        o: ["20 %", "100 %", "125 %", "80 %"], c: 3,
        e: "On divise la dette par le PIB. 400 ÷ 500 = 0,8, soit 80 %." },
      { q: "Pourquoi une dette en dollars est-elle plus risquée pour un pays pauvre ?",
        o: ["Parce que les États-Unis fixent le montant de ses impôts", "Parce que les dollars rapportent toujours moins d’intérêts", "Parce que le pays ne peut pas fabriquer lui-même des dollars", "Parce que les prêts en dollars doivent être payés en un an"], c: 2,
        e: "Le pays doit gagner des dollars en vendant des produits à l’étranger. S’il n’en a plus, il ne peut plus rembourser, comme le Sri Lanka en 2022." },
      { q: "Comment la dette britannique est-elle passée de 270 % à 28 % du PIB entre 1946 et 1990 ?",
        o: ["L’État a cessé de payer ses prêteurs étrangers", "Le PIB a beaucoup augmenté avec la production et les prix", "Les habitants ont remboursé la dette avec un impôt unique", "Les États-Unis ont effacé tous les emprunts de guerre"], c: 1,
        e: "L’État n’a pas tout remboursé. La production et les prix ont augmenté, et la dette a pesé de moins en moins lourd. Les épargnants ont payé une partie de la note." },
      { q: "En 2025, pourquoi la Grèce paie-t-elle moins d’intérêts que l’Italie, par rapport à son PIB ?",
        o: ["Parce que sa dette est beaucoup plus petite", "Parce qu’elle a quitté la zone euro après sa crise", "Parce qu’elle ne rembourse plus aucun de ses prêteurs", "Parce qu’elle a reçu des prêts européens à taux faible"], c: 3,
        e: "La dette grecque est plus élevée que celle de l’Italie. Mais une grande partie vient de prêts européens à des taux faibles et pour une très longue durée." }
    ],
    transfert: { q: "La dette d’un pays vaut 100 % du PIB. Le taux d’intérêt est de 2 % et le PIB augmente de 4 % par an. L’État équilibre son budget, sauf pour les intérêts. Que se passe-t-il ?",
      o: ["La dette pèse de plus en plus lourd par rapport au PIB", "La dette pèse de moins en moins lourd par rapport au PIB", "La dette disparaît au bout de quelques années seulement", "La dette reste toujours exactement égale à 100 % du PIB"], c: 1,
      e: "La dette augmente de 2 % à cause des intérêts, mais le PIB augmente de 4 %. Après un an, elle représente 102 ÷ 104, soit environ 98 % du PIB. Si le taux passait à 6 %, ce serait l’inverse." },
    ouverte: {
      q: "Un pays devrait-il emprunter pour lutter contre le changement climatique ?",
      r: "Plusieurs arguments vont dans ce sens. Les dépenses sont nécessaires maintenant, alors que les générations suivantes en profiteront le plus. Il peut donc sembler juste qu’elles en paient une partie. Attendre coûterait sans doute plus cher, à cause des dégâts. Certains projets, comme l’isolation des bâtiments, permettent aussi de faire des économies plus tard. D’autres arguments invitent à la prudence. Un pays déjà très endetté risque de payer des taux élevés, et il aura moins d’argent en cas de nouvelle crise. Un gouvernement peut aussi appeler « climatiques » des dépenses qui ne servent pas à grand-chose. Il existe d’autres moyens, comme une taxe sur la pollution. On peut chercher un équilibre en empruntant seulement pour des projets précis, dont on vérifie les résultats. La réponse dépend du taux d’intérêt, de la dette actuelle, et de ce que nous pensons devoir aux générations suivantes."
    },
    lectures: [
      ["Accessible", "David Hume, « Of Public Credit », dans Political Discourses, 1752, en accès libre sur davidhume.org."],
      ["Accessible", "ONU Commerce et Développement (CNUCED), A World of Debt 2026, rapport en ligne avec de nombreux graphiques."],
      ["Intermédiaire", "Olivier Blanchard, Fiscal Policy under Low Interest Rates, MIT Press, 2023."],
      ["Intermédiaire", "Fonds monétaire international, Moniteur des finances publiques, avril 2026."],
      ["Recherche", "Carmen Reinhart et Kenneth Rogoff, « Growth in a Time of Debt », American Economic Review, 2010 ; Thomas Herndon, Michael Ash et Robert Pollin, « Does High Public Debt Consistently Stifle Economic Growth? », Cambridge Journal of Economics, 2014."],
      ["Recherche", "Carmen Reinhart et Belen Sbrancia, « The Liquidation of Government Debt », Economic Policy, 2015."]
    ],
    decouvrir: {
      questions: [
        { q: "Un État reçoit 100 milliards et en dépense 110. Il devait déjà 200 milliards. Combien doit-il à la fin de l’année ?",
          o: ["10 milliards", "190 milliards", "210 milliards", "310 milliards"], c: 2,
          e: "Il lui manque 10 milliards, qu’il emprunte. Ils s’ajoutent aux 200 milliards qu’il devait déjà." },
        { q: "Pourquoi la dette d’un pays peut-elle devenir soudain dangereuse ?",
          o: ["Parce que les prêteurs perdent confiance et demandent un taux plus élevé", "Parce que la loi oblige tous les pays à rembourser leur dette le même jour", "Parce que la dette ne peut jamais dépasser la production d’une année", "Parce que les habitants doivent alors rembourser chacun leur part"], c: 0,
          e: "Si les prêteurs doutent, ils demandent un taux plus élevé. L’État paie plus d’intérêts, sa situation se dégrade, et d’autres prêteurs s’inquiètent à leur tour." }
      ],
      duree: 5,
      html: `
<h3>D’où vient la dette publique ?</h3>
<p>Imaginons un pays où l’État reçoit 100 milliards d’impôts en une année. Il paie les écoles, les hôpitaux, les retraites et les routes, et il dépense en tout 110 milliards. Il lui manque donc 10 milliards. On parle d’un <b>déficit</b>.</p>
<p>L’État emprunte ces 10 milliards. S’il devait déjà 200 milliards, il en doit maintenant 210. C’est sa <b>dette</b>. Le déficit concerne une seule année, alors que la dette additionne tout ce qui n’a pas encore été remboursé.</p>
${flux}
<h3>Une dette de 100 % du PIB, est-ce grave ?</h3>
<p>Pour juger une dette, on la compare au PIB, c’est-à-dire à tout ce que le pays produit en un an. En 2025, elle représente 24 % du PIB en Estonie, 63 % en Allemagne et 116 % en France.</p>
<p>Un chiffre élevé ne veut pas dire que le pays est en faillite. Une famille peut acheter une maison qui vaut cinq ans de salaire, si elle a le temps de la payer. Il faut aussi regarder le taux d’intérêt. Une grosse dette à 1 % peut coûter moins cher qu’une petite dette à 8 %.</p>
<h3>L’État doit-il tout rembourser ?</h3>
<p>Il rembourse chaque prêteur à la date prévue. Mais il emprunte en général à quelqu’un d’autre pour le faire. Une personne ne pourrait pas continuer ainsi toute sa vie. Un État le peut, parce qu’il recevra encore des impôts dans cinquante ans.</p>
<h3>Quand cela tourne-t-il mal ?</h3>
<p>Tout dépend de la confiance. Si les prêteurs doutent d’un pays, ils demandent un taux plus élevé. L’État paie alors plus d’intérêts, et sa situation devient encore plus difficile.</p>
<p>C’est pire quand le pays doit des dollars. En 2022, le Sri Lanka n’en avait presque plus. Il a arrêté de rembourser sa dette étrangère, et les habitants ont manqué d’essence et de médicaments. Le Japon a une dette bien plus élevée, mais il emprunte dans sa propre monnaie.</p>
<h3>À retenir</h3>
<p>La dette publique est l’argent que l’État a emprunté et n’a pas encore remboursé. Elle peut servir à construire des choses utiles ou à protéger les gens pendant une crise. Elle devient dangereuse quand les intérêts coûtent trop cher ou quand les prêteurs n’ont plus confiance.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "La France doit plus que ce qu’elle produit en un an. Est-ce grave ?",
      raisonnement: "Sept questions, du déficit d’une année aux solutions d’un pays trop endetté.",
      preuves: "Les dettes européennes, le coût pour les pays pauvres, la crise britannique de 2022.",
      cas: "Haïti en 1825, le Royaume-Uni après la guerre, le Sri Lanka en 2022.",
      objections: "La comparaison avec une famille, la facture des enfants, la limite de 90 % et les règles.",
      ecoles: "Hume, Ricardo, Keynes, Buchanan, Blanchard, Kelton et Summers.",
      source: "En 1752, Hume compare les ministres à un fils prodigue.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Six lectures classées par niveau."
    }
  };
})();
