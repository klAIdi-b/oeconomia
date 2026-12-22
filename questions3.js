/* Œconomia, dixième grande question : la théorie des jeux et la coopération (29.11.2026).
   Dossier complet. Les notices liées (dilemme du prisonnier, jeux répétés, coordination, menace crédible, enchères, ultimatum) sont dans notices-lot11*.js. */
(function () {
  const { T, S, M, fig } = OEC.pfx;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const essentiel = (pts) => `<div class="essentiel"><span>L’essentiel</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const B = (c) => `style="fill:${c}; font:700 13px Geist, sans-serif"`;

  /* Glossaire de secours, si la notice correspondante n’est pas encore chargée */
  const G = OEC.glossaire = OEC.glossaire || {};
  const g = (k, nom, def) => { if (!G[k]) G[k] = [nom, def]; };
  g("equilibre-nash", "Équilibre de Nash", "Situation où aucun joueur ne peut améliorer son sort en changeant seul de stratégie, compte tenu de ce que font les autres.");
  g("dilemme-prisonnier", "Dilemme du prisonnier", "Jeu où chacun a intérêt à ne pas coopérer, quoi que fasse l’autre, si bien que tous finissent moins bien lotis que s’ils avaient coopéré.");
  g("jeux-repetes", "Jeux répétés et coopération", "Quand les mêmes joueurs se retrouvent souvent, la crainte de représailles et le souci de la réputation peuvent rendre la coopération durable.");
  g("coordination", "Coordination et point focal", "Jeu où tous gagnent à faire le même choix. Un point focal est la solution qui s’impose naturellement à l’esprit de chacun.");
  g("menace-credible", "Menace crédible et induction à rebours", "Une menace n’est crédible que si son auteur aurait intérêt à l’exécuter le moment venu. On le vérifie en raisonnant depuis la fin du jeu.");
  g("encheres", "Enchères", "Mécanismes de vente où les acheteurs font des offres. Leurs règles influencent le prix payé et les stratégies des enchérisseurs.");
  g("ultimatum", "Jeux de l’ultimatum et du dictateur", "Expériences de partage qui montrent que beaucoup de gens tiennent à l’équité, même quand cela leur coûte.");

  /* =====================================================================
     Figure 1. La matrice du dilemme du prisonnier
     ===================================================================== */
  const figMatrice = fig(300, (() => {
    const X0 = 200, Y0 = 70, W = 190, H = 90;
    const cell = (i, j, a, b, mark) => {
      const x = X0 + j * W, y = Y0 + i * H;
      const st = mark === "nash" ? "stroke:var(--gold); stroke-width:3" : mark === "opt" ? "stroke:var(--note); stroke-width:2.5; stroke-dasharray:6 4" : "stroke:var(--line); stroke-width:1.5";
      return `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="6" style="fill:var(--card); ${st}"/>`
        + `<text x="${x + W / 2 - 34}" y="${y + 52}" text-anchor="middle" ${B("var(--plum)")}>${a}</text>`
        + `<text x="${x + W / 2}" y="${y + 52}" text-anchor="middle" ${S}>et</text>`
        + `<text x="${x + W / 2 + 34}" y="${y + 52}" text-anchor="middle" ${B("var(--serial)")}>${b}</text>`;
    };
    let s = `<text x="20" y="24" ${T}>Le dilemme du prisonnier, en points gagnés par chaque joueur</text>`;
    s += `<text x="${X0 + W}" y="50" text-anchor="middle" ${B("var(--serial)")}>Joueur B</text>`;
    s += `<text x="${X0 + W / 2}" y="64" text-anchor="middle" ${S}>coopère</text><text x="${X0 + W * 1.5}" y="64" text-anchor="middle" ${S}>trahit</text>`;
    s += `<text x="60" y="${Y0 + H}" text-anchor="middle" ${B("var(--plum)")}>Joueur A</text>`;
    s += `<text x="190" y="${Y0 + H / 2 + 4}" text-anchor="end" ${S}>coopère</text><text x="190" y="${Y0 + H * 1.5 + 4}" text-anchor="end" ${S}>trahit</text>`;
    s += cell(0, 0, 3, 3, "opt") + cell(0, 1, 0, 5) + cell(1, 0, 5, 0) + cell(1, 1, 1, 1, "nash");
    s += `<text x="${X0 + W * 1.5}" y="${Y0 + 2 * H + 22}" text-anchor="middle" style="fill:var(--gold); font:700 12px Geist, sans-serif">Équilibre de Nash (1 et 1)</text>`;
    s += `<text x="${X0 + W / 2}" y="${Y0 + 2 * H + 22}" text-anchor="middle" style="fill:var(--note); font:700 12px Geist, sans-serif">Mieux pour les deux (3 et 3)</text>`;
    return s;
  })(), "Le premier chiffre de chaque case est le gain du joueur A, le second celui du joueur B. Si B coopère, A gagne 5 en trahissant au lieu de 3. Si B trahit, A gagne 1 en trahissant au lieu de 0. Trahir est donc toujours plus avantageux pour A, et il en va de même pour B. Les deux trahissent et gagnent 1 chacun, alors qu’ils auraient gagné 3 chacun en coopérant.", "Tableau à quatre cases donnant les gains des deux joueurs selon qu’ils coopèrent ou trahissent");

  /* =====================================================================
     Figure 2. L’arbre d’un jeu séquentiel : la menace de guerre des prix
     ===================================================================== */
  const figArbre = fig(320, (() => {
    const nd = (x, y, t, c) => `<circle cx="${x}" cy="${y}" r="7" style="fill:${c}"/><text x="${x}" y="${y - 14}" text-anchor="middle" ${B(c)}>${t}</text>`;
    const br = (x1, y1, x2, y2, lab, lx, ly, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--ink-soft); stroke-width:2${dash ? "; stroke-dasharray:5 4" : ""}"/><text x="${lx}" y="${ly}" text-anchor="middle" ${S}>${lab}</text>`;
    const fin = (x, y, a, b, c) => `<rect x="${x - 62}" y="${y}" width="124" height="44" rx="8" style="fill:var(--card); stroke:${c || "var(--line)"}; stroke-width:${c ? 3 : 1.5}"/><text x="${x}" y="${y + 18}" text-anchor="middle" ${M}>nouveau ${a}</text><text x="${x}" y="${y + 35}" text-anchor="middle" ${M}>en place ${b}</text>`;
    let s = `<text x="20" y="24" ${T}>Un jeu en deux temps, entrer sur le marché puis réagir</text>`;
    s += nd(140, 90, "Le nouveau venu", "var(--plum)");
    s += br(140, 90, 140, 200, "reste dehors", 92, 150);
    s += fin(140, 210, 0, 10);
    s += br(140, 90, 380, 150, "entre", 270, 108);
    s += nd(380, 150, "L’entreprise en place", "var(--serial)");
    s += br(380, 150, 300, 240, "guerre des prix", 296, 200, true);
    s += br(380, 150, 500, 240, "partage le marché", 500, 196);
    s += fin(300, 250, -2, 1);
    s += fin(500, 250, 4, 5, "var(--gold)");
    s += `<text x="560" y="74" text-anchor="end" style="fill:var(--gold); font:700 12px Geist, sans-serif">En raisonnant depuis la fin,</text>`;
    s += `<text x="560" y="92" text-anchor="end" style="fill:var(--gold); font:700 12px Geist, sans-serif">la menace ne tient pas</text>`;
    return s;
  })(), "Gains en points, exemple fictif. L’entreprise en place menace de déclencher une guerre des prix si un concurrent s’installe. Mais si le concurrent entre vraiment, elle gagne 5 en partageant le marché et seulement 1 en faisant la guerre. Elle n’a donc pas intérêt à exécuter sa menace. Le nouveau venu, qui le sait, entre et gagne 4 au lieu de 0.", "Arbre de décision à deux étapes, avec les gains de chaque issue");

  /* =====================================================================
     Figure 3. Les contributions dans un jeu de bien public
     ===================================================================== */
  const figBienPublic = fig(290, (() => {
    const X = (t) => 80 + (t - 1) * 52, Y = (v) => 240 - v * 1.8;
    const sans = [48, 44, 40, 36, 32, 28, 24, 20, 16, 12], avec = [52, 58, 64, 70, 74, 78, 80, 82, 84, 85];
    let s = `<text x="20" y="24" ${T}>Ce que les joueurs versent au pot commun, manche après manche</text>`;
    s += `<line x1="70" y1="50" x2="70" y2="240" style="stroke:var(--line); stroke-width:1.5"/><line x1="70" y1="240" x2="610" y2="240" style="stroke:var(--line); stroke-width:1.5"/>`;
    [25, 50, 75, 100].forEach((v) => { s += `<line x1="70" y1="${Y(v)}" x2="610" y2="${Y(v)}" style="stroke:var(--line); stroke-width:0.6; stroke-dasharray:3 4"/><text x="62" y="${Y(v) + 4}" text-anchor="end" ${M}>${v} %</text>`; });
    for (let t = 1; t <= 10; t++) s += `<text x="${X(t)}" y="258" text-anchor="middle" ${M}>${t}</text>`;
    s += `<text x="606" y="276" text-anchor="end" ${M}>manche →</text>`;
    s += `<polyline points="${sans.map((v, i) => `${X(i + 1)},${Y(v)}`).join(" ")}" style="fill:none; stroke:var(--serial); stroke-width:2.5"/>`;
    s += `<polyline points="${avec.map((v, i) => `${X(i + 1)},${Y(v)}`).join(" ")}" style="fill:none; stroke:var(--gold); stroke-width:2.5"/>`;
    s += `<text x="${X(10)}" y="${Y(12) - 10}" text-anchor="end" style="fill:var(--serial); font:700 12px Geist, sans-serif">sans sanction possible</text>`;
    s += `<text x="${X(10)}" y="${Y(85) - 12}" text-anchor="end" style="fill:var(--gold); font:700 12px Geist, sans-serif">avec sanction possible</text>`;
    return s;
  })(), "Schéma stylisé, d’après l’allure des résultats d’Ernst Fehr et Simon Gächter (2000). Les chiffres sont arrondis et servent à montrer la tendance. Sans possibilité de sanctionner, les contributions démarrent autour de la moitié de la dotation puis s’effritent. Quand chacun peut punir à ses frais ceux qui versent peu, elles se maintiennent à un niveau élevé.", "Deux courbes sur dix manches, l’une qui baisse, l’autre qui monte");

  /* =====================================================================
     LE DOSSIER
     ===================================================================== */
  OEC.questions.push({
    id: "cooperation", titre: "Comment coopérer quand chacun pense d’abord à soi ?", court: "La coopération",
    chapo: "Deux entreprises qui fixent leurs prix, deux pays qui négocient sur le climat, des pêcheurs qui partagent un lac, des automobilistes qui choisissent leur côté de la route. Qu’ont-ils en commun ? Chaque fois, ce que l’un gagne dépend de ce que font les autres. C’est le terrain de la théorie des jeux, qui explique pourquoi la poursuite de l’intérêt de chacun mène parfois au désastre commun, et comment les êtres humains parviennent malgré tout à coopérer.",
    auteurs: ["ostrom", "smith", "keynes", "stiglitz", "kahneman"],
    liens: { lab: 4 },
    html: `
${essentiel([
  "Un <b>jeu</b>, au sens des économistes, est une situation où le résultat de chacun dépend aussi des choix des autres. La théorie des jeux, née en 1944 et transformée par John Nash en 1950, cherche ce que des joueurs raisonnables vont faire.",
  "Le <b>dilemme du prisonnier</b> montre que l’intérêt de chacun peut conduire à un résultat mauvais pour tous. C’est la logique de la course aux armements, des guerres de prix ou de la surpêche.",
  "La coopération reste pourtant possible quand le jeu se répète, quand des règles et des sanctions existent, ou quand on peut s’engager de façon crédible. Et les expériences montrent que les êtres humains tiennent davantage à l’équité que ne le suppose la théorie."
])}
<h3>Un jeu, c’est quoi ?</h3>
<p>Quand vous achetez du pain, votre décision ne dépend que de vos goûts, de votre budget et du prix affiché ; le boulanger ne change pas son prix parce que vous hésitez. Mais tout change quand une station-service fixe son prix face à celle d’en face, ou quand un joueur d’échecs avance un pion. Chacun doit alors se demander ce que l’autre va faire, en sachant que l’autre se pose exactement la même question. C’est cette interdépendance que les économistes appellent un <b>jeu</b>.</p>
<p>Pour décrire un jeu, il faut d’abord savoir qui sont les <b>joueurs</b> : des personnes, des entreprises ou des États. Il faut ensuite connaître leurs <b>stratégies</b>, c’est-à-dire les choix possibles de chacun, et leurs <b>gains</b>, soit ce que chaque joueur obtient pour chaque combinaison de choix, en argent, en points ou en satisfaction. Ces trois éléments suffisent. Quand il y a deux joueurs et peu de stratégies, on range les gains dans un tableau à double entrée, la <b>matrice des gains</b>. Quand les joueurs jouent l’un après l’autre, on dessine plutôt un arbre, comme nous le verrons plus loin.</p>
<p>Le mot « jeu » ne doit pas tromper, car la théorie s’applique à des questions très sérieuses, de la fixation des prix aux négociations salariales, de la dissuasion nucléaire aux accords sur le climat. Les jeux de société n’en sont qu’un cas particulier.</p>

<h3>D’où vient la théorie des jeux</h3>
<p>L’histoire commence bien avant le mot. En 1838, le mathématicien français Antoine Augustin Cournot étudie deux propriétaires de sources d’eau minérale, dont chacun choisit la quantité qu’il vend en tenant compte de celle de l’autre. C’est l’un des premiers raisonnements de ce type. Cournot met ainsi le doigt sur la situation où aucun des deux n’a intérêt à changer, sans lui donner encore de nom général.</p>
<p>La discipline naît vraiment en 1944, quand le mathématicien John von Neumann et l’économiste Oskar Morgenstern publient <i>Theory of Games and Economic Behavior</i>. Ils traitent surtout des jeux où ce que l’un gagne, l’autre le perd, comme le poker ou les échecs, et que l’on appelle jeux à somme nulle. Or, la plupart des situations économiques ne sont pas à somme nulle : un échange peut enrichir les deux parties ; une guerre des prix peut les appauvrir toutes les deux.</p>
<p>Le tournant vient en 1950. John Nash, un étudiant de 21 ans à Princeton, propose une notion d’équilibre valable pour tous les jeux, à somme nulle ou non, qui deviendra l’outil central de la discipline. Le prix Nobel d’économie de 1994 récompense Nash, John Harsanyi et Reinhard Selten pour leurs travaux sur ces équilibres. Celui de 2005 va à Robert Aumann et à Thomas Schelling, « pour avoir amélioré notre compréhension du conflit et de la coopération ».</p>

<h3>Meilleure réponse et équilibre de Nash</h3>
<p>Plaçons-nous dans la peau d’un des joueurs. Pour chaque choix possible de l’autre, il peut chercher ce qui lui rapporte le plus : c’est sa <b>meilleure réponse</b>. Si la station d’en face baisse son prix, sa meilleure réponse est peut-être de baisser le sien ; si elle le garde élevé, c’est peut-être de le garder aussi. Parfois, un choix est meilleur pour lui quoi que fasse l’autre. On parle alors de <b>stratégie dominante</b>, et la décision devient facile.</p>
<p>Un <dfn data-g="equilibre-nash">équilibre de Nash</dfn> est une combinaison de choix où chacun joue sa meilleure réponse aux choix des autres. Personne ne peut améliorer son sort en changeant seul de stratégie. La situation est donc stable, au sens où aucun joueur n’a de regret une fois qu’il connaît ce qu’ont fait les autres. Nash démontre qu’un tel équilibre existe dans tout jeu comportant un nombre fini de joueurs et de stratégies. Il faut seulement autoriser les joueurs à choisir au hasard entre plusieurs options, comme un tireur de penalty qui varie ses tirs pour ne pas être deviné.</p>
<p>Stable ne veut pourtant pas dire bon pour tous. C’est toute la différence avec la « main invisible » d’<a href="#eco-smith">Adam Smith</a>, selon laquelle la poursuite de l’intérêt de chacun peut, dans certaines conditions, servir l’intérêt général. Ces conditions, la théorie des jeux le montre, ne vont pas de soi.</p>

<h3>Le dilemme du prisonnier</h3>
<p>En 1950, deux chercheurs du centre de recherche américain RAND, Merrill Flood et Melvin Dresher, imaginent un jeu dont le résultat les intrigue. Le mathématicien Albert Tucker l’habille la même année d’une histoire qui lui donne son nom.</p>
<p>Deux complices sont arrêtés et interrogés dans des pièces séparées, sans pouvoir se concerter. Chacun peut se taire ou dénoncer l’autre. Si les deux se taisent, ils écopent d’une peine légère ; si l’un dénonce et l’autre se tait, le dénonciateur est libéré et l’autre lourdement condamné ; si les deux se dénoncent, ils sont tous deux condamnés à une peine moyenne. Que feriez-vous à leur place ? La figure traduit ces peines en points, si bien que plus le nombre est élevé, mieux le joueur s’en sort.</p>
${figMatrice}
<p>Le raisonnement de chacun est implacable. Si l’autre se tait, j’ai intérêt à le dénoncer pour sortir libre. S’il me dénonce, j’ai encore intérêt à le dénoncer pour éviter la peine la plus lourde. Dénoncer, ou trahir, est donc une stratégie dominante. Résultat, les deux trahissent, et se retrouvent moins bien lotis que s’ils s’étaient tus. Le <dfn data-g="dilemme-prisonnier">dilemme du prisonnier</dfn> montre ainsi qu’un équilibre de Nash peut être collectivement désastreux, alors même que chacun raisonne correctement.</p>
<p>Une fois que l’on a compris ce schéma, on le retrouve partout. Deux pays rivaux s’arment chacun par crainte de l’autre, et finissent tous deux plus pauvres sans être plus en sécurité. Deux entreprises se livrent une guerre de la publicité qui annule ses propres effets. Des cyclistes se dopent parce qu’ils craignent que les autres le fassent, et des pays membres d’un cartel pétrolier produisent plus que leur quota, ce qui fait baisser le prix pour tous. Quant aux pêcheurs d’un lac commun, chacun a intérêt à pêcher davantage, jusqu’à ce qu’il n’y ait plus de poissons. Les économistes parlent de tragédie des <dfn data-g="biens-communs">biens communs</dfn>.</p>
<p>Pour le vivre de l’intérieur, le simulateur « Dilemme du prisonnier » vous fait affronter, tour après tour, un adversaire dont vous devez deviner la stratégie (<a href="#labo" data-lab="6">essayer le simulateur</a>).</p>

<h3>Quand le jeu se répète</h3>
<p>Sommes-nous donc condamnés à nous trahir ? Pas forcément, car le dilemme change de nature quand les mêmes joueurs se retrouvent souvent. Trahir aujourd’hui rapporte un gain immédiat, mais expose à des représailles demain. Le politologue Robert Axelrod appelle cela « l’ombre du futur » : plus on a de chances de se revoir, plus cette ombre s’allonge, et plus la coopération devient intéressante.</p>
<p>Pour savoir quelle conduite réussit le mieux, Axelrod organise en 1979 et 1980 deux tournois par ordinateur. Des chercheurs de plusieurs disciplines envoient des programmes qui jouent au dilemme du prisonnier les uns contre les autres pendant de nombreux tours. La quinzaine de stratégies du premier tournoi, puis la soixantaine du second, vont des plus naïves aux plus retorses. Et pourtant, les deux fois, c’est la plus simple qui l’emporte.</p>
<p>Proposée par le psychologue Anatol Rapoport, elle s’appelle « donnant-donnant » : elle commence par coopérer, puis copie simplement ce que l’autre a fait au tour précédent. Axelrod lui trouve quatre qualités. Elle est <b>bienveillante</b>, car elle ne trahit pas la première. Elle <b>riposte</b>, pour ne pas être exploitée, mais elle <b>pardonne</b>, en revenant à la coopération dès que l’autre le fait. Enfin, elle est <b>claire</b>, pour que l’autre comprenne vite à qui il a affaire. Ce succès dépend toutefois du milieu : quand des erreurs se glissent dans les coups, des stratégies plus indulgentes font mieux.</p>
<p>Axelrod rapporte aussi un exemple frappant, tiré des tranchées de la Première Guerre mondiale. Dans certains secteurs, des unités ennemies qui se faisaient face pendant des mois en venaient à éviter de se tirer dessus aux heures des repas. Sans aucun accord en bonne et due forme, une trêve tacite du « vivre et laisser vivre » s’installait.</p>
<p>Les <dfn data-g="jeux-repetes">jeux répétés</dfn> éclairent aussi le rôle de la <b>réputation</b>. Un commerçant honnête avec ses clients, une banque centrale qui tient ses promesses ou un vendeur bien noté sur une plateforme en ligne protègent un capital précieux. Mais la coopération reste fragile quand la fin du jeu approche. Si chacun sait que la partie s’arrête au dixième tour, la tentation de trahir au dernier tour est forte, puisqu’il n’y aura plus de représailles, et elle peut remonter de proche en proche jusqu’au premier tour. Nous retrouverons plus loin ce raisonnement, qui part de la fin.</p>

<h3>Se coordonner</h3>
<p>Dans d’autres jeux, personne ne s’oppose vraiment. Il n’y a pas de conflit d’intérêts, seulement un problème d’accord. Peu importe que l’on roule à droite ou à gauche, pourvu que tout le monde roule du même côté. La Suède, qui roulait à gauche, est passée à droite le 3 septembre 1967, en une seule nuit, justement pour que personne ne reste en décalage. De même, il vaut mieux que tout le monde utilise le même format de prise électrique ou le même logiciel de traitement de texte. Ces <dfn data-g="coordination">jeux de coordination</dfn> ont plusieurs équilibres, et tout l’art consiste à tomber tous sur le même.</p>
<p>Le philosophe Jean-Jacques Rousseau en avait donné une image célèbre en 1755. Des chasseurs peuvent ensemble attraper un cerf, une grosse prise qui exige que chacun tienne son poste. Mais si un lièvre passe à portée de l’un d’eux, il peut être tenté de l’attraper seul, et le cerf s’échappe. Chasser le cerf rapporte plus, à condition de faire confiance aux autres. La « chasse au cerf » est devenue le modèle des situations où la coopération est la meilleure solution, mais aussi la plus risquée.</p>
<p>Comment se coordonne-t-on sans se parler ? En 1960, dans <i>La Stratégie du conflit</i>, Thomas Schelling pose la question à ses étudiants. Vous devez retrouver quelqu’un à New York demain, sans avoir convenu ni du lieu ni de l’heure. Où allez-vous ? Une grande partie d’entre eux donne la même réponse : la gare de Grand Central, à midi. Schelling appelle <b>point focal</b> la solution qui s’impose à chacun parce qu’il pense qu’elle s’imposera aux autres. Les traditions, les conventions et les symboles jouent souvent ce rôle.</p>

<p>Pour essayer de vous accorder sans vous parler, le simulateur « Jeux de stratégie » propose un jeu de coordination en cinq questions (<a href="#labo" data-lab="7">jouer à la coordination</a>).</p>
<h3>Menaces, promesses et engagement</h3>
<p>Dans beaucoup de situations, les joueurs ne décident pas en même temps, mais l’un après l’autre, et on représente alors le jeu par un arbre. Pour le résoudre, on part de la fin et on remonte, en se demandant à chaque étape ce que le joueur concerné aura intérêt à faire le moment venu. Cette méthode s’appelle l’<b>induction à rebours</b>. Reinhard Selten en a tiré en 1965 un raffinement de l’équilibre de Nash, qui écarte les menaces creuses, et l’a généralisé en 1975.</p>
${figArbre}
<p>L’exemple de la figure le montre : une menace n’est <dfn data-g="menace-credible">crédible</dfn> que si son auteur aurait vraiment intérêt à l’exécuter le moment venu. Sinon, l’autre joueur peut tranquillement l’ignorer. D’où un paradoxe que Schelling a souvent souligné. Il peut être avantageux de se lier les mains, de renoncer volontairement à certaines options pour rendre sa menace ou sa promesse crédible. Ulysse se fait attacher au mât pour résister au chant des sirènes. Une entreprise construit une usine immense pour montrer qu’elle ne reculera pas.</p>
<p>Un gouvernement peut faire de même, en confiant la politique monétaire à une banque centrale indépendante, pour que sa promesse de stabilité des prix soit prise au sérieux. En 1977, Finn Kydland et Edward Prescott ont en effet montré qu’un gouvernement libre de changer d’avis à tout moment est peu crédible, un travail qui compte parmi ceux que le Nobel a récompensés en 2004. D’autres économistes en ont tiré l’idée d’une banque centrale indépendante.</p>
<p>Le jeu de la <b>poule mouillée</b> illustre la même logique. Deux conducteurs foncent l’un vers l’autre. Le premier qui donne un coup de volant passe pour un lâche, mais si aucun ne cède, la collision est catastrophique pour les deux. Chacun a donc intérêt à convaincre l’autre qu’il ne cédera pas. La crise des missiles de Cuba, en octobre 1962, est souvent analysée ainsi. Les États-Unis imposent à Cuba un blocus naval, qu’ils appellent « quarantaine ». L’Union soviétique finit par retirer ses missiles, tandis que Washington s’engage à ne pas envahir l’île et, plus discrètement, à retirer ses propres missiles de Turquie.</p>

<h3>Quand l’un en sait plus que l’autre</h3>
<p>Dans bien des jeux, les joueurs ne disposent pas de la même information. Le vendeur connaît son produit mieux que l’acheteur ; le candidat connaît ses capacités mieux que l’employeur. À la fin des années 1960, John Harsanyi a montré comment traiter ces jeux, dits à information incomplète. Ils prolongent la question de l’<dfn data-g="asymetrie-information">asymétrie d’information</dfn>, étudiée notamment par <a href="#eco-stiglitz">Joseph Stiglitz</a>.</p>
<p>Celui qui en sait plus cherche souvent à le faire savoir, en envoyant un <b>signal</b> crédible. En 1973, Michael Spence montre qu’un diplôme peut servir de signal, même s’il n’apprenait rien d’utile, parce qu’il est plus facile à obtenir pour les candidats les plus capables. Une garantie de cinq ans sur une voiture joue le même rôle, car le fabricant ne la proposerait pas s’il doutait de la fiabilité de ses modèles. Dans tous les cas, la règle est la même : le signal ne vaut que s’il coûte plus cher à imiter pour celui qui n’a pas la qualité annoncée.</p>

<h3>Ce que les expériences révèlent</h3>
<p>La théorie suppose souvent des joueurs qui ne pensent qu’à leur gain et calculent sans erreur. Mais nous comportons-nous vraiment ainsi ? Depuis les années 1950, et surtout depuis les années 1980, l’économie expérimentale met ces hypothèses à l’épreuve, en faisant jouer de vraies personnes pour de vrais gains. Et les résultats ont fortement nuancé la théorie.</p>
<p>Dans le <dfn data-g="ultimatum">jeu de l’ultimatum</dfn>, étudié par Werner Güth et ses collègues en 1982, un joueur propose un partage d’une somme, et l’autre accepte ou refuse. S’il refuse, personne ne gagne rien. Sur le papier, un joueur purement intéressé devrait accepter n’importe quelle somme, même minime, puisque c’est mieux que rien. Le proposeur, qui le sait, devrait donc offrir presque rien.</p>
<p>En réalité, les offres les plus fréquentes se situent entre 40 et 50 % de la somme, soit 40 à 50 francs sur 100, et les offres très basses sont souvent refusées. Ces moyennes varient certes d’une société à l’autre, d’environ un quart à plus de la moitié de la somme. Mais le constat demeure : beaucoup préfèrent ne rien gagner plutôt que d’accepter un partage jugé injuste.</p>
<p>Dans le jeu du <dfn data-g="bien-public">bien public</dfn>, chaque joueur reçoit des jetons et décide combien verser dans un pot commun, qui est ensuite multiplié et partagé à parts égales. Tout le monde gagnerait à tout verser, mais chacun a intérêt à garder ses jetons en profitant des versements des autres. C’est le problème du passager clandestin, celui qui voyage sans payer son billet. Les expériences montrent que les joueurs versent d’abord environ la moitié de leurs jetons, puis de moins en moins.</p>
<p>Ernst Fehr et Simon Gächter ont montré en 2000 que tout change quand on peut sanctionner, à ses frais, ceux qui versent peu. Beaucoup de joueurs acceptent de payer pour punir, et la coopération se maintient. Dans certains pays toutefois, des joueurs punis se vengent sur ceux qui ont joué le jeu, et la sanction perd une partie de son effet.</p>
${figBienPublic}
<p>Le <b>concours de beauté</b> de <a href="#eco-keynes">Keynes</a> fournit une autre leçon. Au chapitre 12 de la Théorie générale, en 1936, Keynes compare la Bourse à un concours de journal où il faut désigner, parmi des photographies, les visages que les autres participants trouveront les plus jolis. Il ne s’agit plus de choisir ce que l’on trouve beau, mais d’anticiper ce que les autres anticipent.</p>
<p>La version de laboratoire demande à chacun d’écrire un nombre entre 0 et 100, et gagne celui qui s’approche le plus des deux tiers de la moyenne. Si les autres choisissent au hasard, la moyenne sera proche de 50, et il vaut mieux écrire 33. Mais si tous font ce calcul, il vaut mieux écrire 22, puis 15, et ainsi de suite. Poussé jusqu’au bout, ce raisonnement mène à zéro. Dans l’expérience publiée par Rosemarie Nagel en 1995, la moyenne de la première manche est pourtant bien plus élevée, autour de 37, car la plupart des joueurs ne raisonnent qu’à un ou deux niveaux. Elle se rapproche ensuite de zéro au fil des manches.</p>
<p>Enfin, l’<b>enchère du dollar</b>, imaginée par Martin Shubik en 1971, montre comment on peut s’enfermer dans l’escalade. On met aux enchères un billet d’un dollar, mais le deuxième plus offrant paie aussi son offre sans rien recevoir. Chacun préfère alors surenchérir plutôt que perdre sa mise, si bien que les offres dépassent souvent la valeur du billet. Ces résultats rejoignent ceux de <a href="#eco-kahneman">Daniel Kahneman</a> sur les biais de jugement et l’<a href="#c-aversion-pertes">aversion aux pertes</a>.</p>
${table(["Jeu", "Ce que prévoit la théorie, avec des joueurs purement intéressés", "Ce qu’on observe le plus souvent"], [
  ["Ultimatum", "Offre minimale, acceptée faute de mieux", "Offres le plus souvent de 40 à 50 %, offres très basses souvent refusées"],
  ["Bien public", "Personne ne verse rien", "Versements élevés au début, qui s’effritent, sauf si l’on peut sanctionner"],
  ["Concours de beauté", "Tout le monde choisit zéro", "Moyenne nettement au-dessus de zéro, qui baisse au fil des manches"],
  ["Enchère du dollar", "On s’arrête avant de payer plus que la valeur", "Escalade fréquente au-delà de la valeur du billet"]
])}

<p>Le même simulateur « Jeux de stratégie » permet de jouer seul au concours de beauté et au jeu de l’ultimatum, contre des joueurs simulés (<a href="#labo" data-lab="7">jouer au concours ou à l’ultimatum</a>).</p>
<h3>La théorie des jeux au travail</h3>
<p>La théorie des jeux aide à comprendre le monde ; elle aide aussi à en concevoir les règles. Les <dfn data-g="encheres">enchères</dfn> en sont l’exemple le plus spectaculaire. Depuis 1994, les États-Unis attribuent les fréquences de téléphonie mobile par des enchères conçues avec l’aide de Paul Milgrom et Robert Wilson. Au Royaume-Uni, l’enchère des licences de troisième génération, conçue par Ken Binmore et Paul Klemperer, rapporte en 2000 environ 22,5 milliards de livres. Milgrom et Wilson reçoivent le Nobel en 2020.</p>
<p>La théorie s’est aussi illustrée dans les <b>appariements</b>, quand il faut associer des personnes sans recourir aux prix. En 1962, David Gale et Lloyd Shapley proposent une méthode pour former des couples stables, où personne n’a intérêt à rompre pour s’associer ailleurs. Alvin Roth montre que le système qui répartit depuis les années 1950 les jeunes médecins entre les hôpitaux américains repose sur la même idée. Il le perfectionne, puis l’applique aux élèves des lycées de New York et aux échanges de reins entre donneurs et malades incompatibles. Roth et Shapley reçoivent le Nobel en 2012.</p>
<p>Les négociations sur le climat, elles, sont un immense dilemme du prisonnier à près de deux cents joueurs. Chaque pays gagnerait à ce que tous réduisent leurs émissions, mais chacun est tenté de laisser l’effort aux autres. Le protocole de Kyoto, en 1997, impose des objectifs chiffrés aux seuls pays industrialisés. L’accord de Paris, en 2015, mise plutôt sur des engagements nationaux publics et des revues régulières, sans sanctions fortes.</p>
<p>La coopération n’a pourtant pas toujours besoin d’un traité. À partir de centaines de cas réels, <a href="#eco-ostrom">Elinor Ostrom</a>, Nobel 2009, a montré que des communautés savent gérer durablement des pâturages, des forêts ou des pêcheries, en inventant leurs propres règles, leurs systèmes de surveillance et leurs sanctions graduées. Le simulateur « Tragédie des communs » permet d’en faire l’expérience (<a href="#labo" data-lab="4">tenter l’expérience</a>).</p>

<h3>Les limites de la théorie</h3>
<p>La théorie des jeux éclaire beaucoup, mais elle ne prédit pas tout. Elle suppose souvent des joueurs très rationnels, capables de calculs que personne ne fait vraiment. Herbert Simon parlait de « rationalité limitée » pour décrire des décideurs qui cherchent une solution satisfaisante plutôt que la meilleure. Beaucoup de jeux ont aussi plusieurs équilibres, et la théorie seule ne dit pas lequel sera atteint. Ce sont alors l’histoire, la culture ou le hasard qui tranchent.</p>
<p>Les résultats dépendent enfin beaucoup de la manière de poser le problème, car changer légèrement les gains, l’information disponible ou la possibilité de communiquer peut transformer l’issue. C’est une force, puisque cela montre où agir pour favoriser la coopération ; c’est aussi une limite, car le modèle n’est jamais qu’une simplification. Les économistes s’en servent comme d’une loupe, pour isoler un mécanisme, plutôt que comme d’une boule de cristal.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>John von Neumann et Oskar Morgenstern, Theory of Games and Economic Behavior, 1944 ; Antoine Augustin Cournot, Recherches sur les principes mathématiques de la théorie des richesses, 1838.</li>
<li>John Nash, « Equilibrium points in n-person games », Proceedings of the National Academy of Sciences, 1950 (${src("https://doi.org/10.1073/pnas.36.1.48", "lire")}).</li>
<li>Thomas Schelling, The Strategy of Conflict, 1960 ; Jean-Jacques Rousseau, Discours sur l’origine et les fondements de l’inégalité parmi les hommes, 1755.</li>
<li>Robert Axelrod, The Evolution of Cooperation, 1984 ; Robert Axelrod et William Hamilton, article du même titre, Science, 1981 (${src("https://doi.org/10.1126/science.7466396", "lire")}).</li>
<li>Finn Kydland et Edward Prescott, « Rules Rather than Discretion: The Inconsistency of Optimal Plans », Journal of Political Economy, 1977 (${src("https://doi.org/10.1086/260580", "lire")}).</li>
<li>Michael Spence, « Job Market Signaling », The Quarterly Journal of Economics, 1973 (${src("https://doi.org/10.2307/1882010", "lire")}).</li>
<li>Werner Güth, Rolf Schmittberger et Bernd Schwarze, « An experimental analysis of ultimatum bargaining », Journal of Economic Behavior and Organization, 1982 (${src("https://doi.org/10.1016/0167-2681(82)90011-7", "lire")}).</li>
<li>Joseph Henrich et coauteurs, « In Search of Homo Economicus: Behavioral Experiments in 15 Small-Scale Societies », American Economic Review, 2001 (${src("https://doi.org/10.1257/aer.91.2.73", "lire")}).</li>
<li>Ernst Fehr et Simon Gächter, « Cooperation and Punishment in Public Goods Experiments », American Economic Review, 2000 (${src("https://doi.org/10.1257/aer.90.4.980", "lire")}) ; Benedikt Herrmann, Christian Thöni et Simon Gächter, « Antisocial Punishment Across Societies », Science, 2008 (${src("https://doi.org/10.1126/science.1153808", "lire")}).</li>
<li>Fondation Nobel, communiqués des prix d’économie ${src("https://www.nobelprize.org/prizes/economic-sciences/1994/press-release/", "1994")} (Nash, Harsanyi, Selten), ${src("https://www.nobelprize.org/prizes/economic-sciences/2004/press-release/", "2004")} (Kydland, Prescott) et ${src("https://www.nobelprize.org/prizes/economic-sciences/2005/press-release/", "2005")} (Aumann, Schelling).</li>
<li>Département d’État des États-Unis, Office of the Historian, « The Cuban Missile Crisis, October 1962 » (${src("https://history.state.gov/milestones/1961-1968/cuban-missile-crisis", "lire")}).</li>
</ul>

${retenir([
  "La théorie des jeux étudie les situations où le résultat de chacun dépend des choix des autres. Un équilibre de Nash est une situation où personne ne gagne à changer seul de stratégie.",
  "Le dilemme du prisonnier montre qu’un équilibre peut être mauvais pour tous. Il éclaire la course aux armements, les guerres de prix et la surexploitation des ressources communes.",
  "Ce qui rend la coopération possible, c’est la répétition du jeu, la réputation, les règles, les sanctions et les engagements crédibles.",
  "Les expériences montrent que les êtres humains tiennent à l’équité et acceptent parfois de payer pour punir les tricheurs. La théorie, elle, sert aussi à concevoir des enchères et des systèmes d’appariement."
], `<a href="#c-equilibre-nash">équilibre de Nash</a>, <a href="#c-dilemme-prisonnier">dilemme du prisonnier</a>, <a href="#c-jeux-repetes">jeux répétés et coopération</a>, <a href="#c-coordination">coordination et point focal</a>, <a href="#c-menace-credible">menace crédible et induction à rebours</a>, <a href="#c-encheres">enchères</a>, <a href="#c-ultimatum">jeux de l’ultimatum et du dictateur</a>, <a href="#c-biens-communs">biens communs</a>, <a href="#c-bien-public">bien public</a>, <a href="#c-concurrence-imparfaite">monopole, oligopole et monopsone</a>, <a href="#c-asymetrie-information">asymétrie d’information</a>, <a href="#c-politique-monetaire">politique monétaire</a>, et les portraits d’<a href="#eco-ostrom">Elinor Ostrom</a> et de <a href="#eco-keynes">Keynes</a>.`)}
`
  });
})();
