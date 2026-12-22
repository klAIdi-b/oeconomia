/* Œconomia — notices longues, lot 12 (a) : inflation */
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
     INFLATION
     ===================================================================== */
  /* ce que 100 euros gardés dix ans dans un tiroir permettent encore d’acheter */
  const tiroir = fig(270, (() => {
    const L = 200, E = 3.6, cas = [[0, 100], [2, 82], [5, 61], [10, 39]];
    let s = `<text x="20" y="22" ${T}>Ce que valent encore 100 euros oubliés dix ans dans un tiroir</text>`;
    cas.forEach(([i, v], k) => {
      const y = 48 + k * 48;
      s += `<text x="${L - 14}" y="${y + 20}" text-anchor="end" ${S}>${i === 0 ? "prix stables" : `inflation de ${i} % par an`}</text>`;
      s += `<rect x="${L}" y="${y}" width="${100 * E}" height="30" rx="6" style="fill:var(--line)"/><rect x="${L}" y="${y}" width="${v * E}" height="30" rx="6" style="fill:var(--gold)"/>`;
      s += `<text x="${L + 100 * E + 10}" y="${y + 20}" ${T}>${v} €</text>`;
    });
    s += `<text x="20" y="258" ${S}>Valeur en euros d’aujourd’hui, c’est-à-dire en pouvoir d’achat.</text>`;
    return s;
  })(), "Le billet ne change pas, mais il achète de moins en moins de choses. Calcul : 100 divisé par (1 + taux d’inflation) à la puissance dix, arrondi à l’euro.", "Barres : après dix ans, 100 euros valent 82 euros avec 2 % d’inflation par an, 61 avec 5 % et 39 avec 10 %");

  /* les déclencheurs et ce qui fait durer */
  const causes = fig(330, (() => {
    let s = `<text x="20" y="22" ${T}>Ce qui déclenche l’inflation, et ce qui la fait durer</text>`;
    s += box(20, 48, 180, 58, "La demande", "plus d’achats que de biens", "var(--gold)");
    s += box(20, 136, 180, 58, "Les coûts", "énergie, pénuries, importations", "var(--gold)");
    s += box(20, 224, 180, 58, "La monnaie", "créée plus vite que les biens", "var(--gold)");
    s += box(262, 136, 130, 58, "Les prix", "montent", "var(--ink)");
    s += arrow(202, 80, 268, 132) + arrow(202, 165, 258, 165) + arrow(202, 252, 268, 198);
    s += box(462, 60, 160, 58, "Les salaires", "suivent les prix", "var(--plum)");
    s += box(462, 212, 160, 58, "Les entreprises", "relèvent leurs tarifs", "var(--plum)");
    s += arrow(384, 134, 458, 96, "var(--plum)") + arrow(542, 120, 542, 208, "var(--plum)") + arrow(460, 236, 384, 198, "var(--plum)");
    s += `<text x="520" y="169" text-anchor="end" ${S}>chacun s’attend</text><text x="520" y="185" text-anchor="end" ${S}>à la hausse</text>`;
    s += `<text x="110" y="310" text-anchor="middle" ${S}>le déclencheur</text><text x="542" y="310" text-anchor="middle" ${S}>la boucle qui l’entretient</text>`;
    return s;
  })(), "Schéma simplifié. À gauche, les trois déclencheurs les plus souvent invoqués, qui se combinent dans la réalité. À droite, la boucle des anticipations, qui peut prolonger l’inflation une fois le choc initial passé.", "Schéma : demande, coûts et monnaie font monter les prix, puis salaires et tarifs se poursuivent dans une boucle");

  OEC.notices["inflation"] = {
    essentiel: [
      "L’inflation est une hausse générale et durable des prix. Quand elle s’installe, chaque billet achète un peu moins de choses qu’avant. Un seul produit qui renchérit, même fortement, ne suffit pas à en faire une.",
      "Elle peut partir d’une demande trop forte, de coûts qui grimpent ou d’une création de monnaie excessive. Elle dure surtout quand chacun finit par s’y attendre, car salaires et prix se courent alors après.",
      "Elle ne touche pas tout le monde de la même façon. Elle allège les dettes, ronge l’épargne et pèse sur ceux dont le revenu ne suit pas. Presque toutes les grandes banques centrales visent environ 2 % par an, et non zéro."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : pourquoi le même argent achète-t-il moins ?", html: `
<p>En octobre 2022, un Estonien et un Français paient avec les mêmes billets. Pourtant, en un an, les prix ont monté de 22,5 % chez le premier et de 7,1 % chez le second. Pour l’ensemble de la zone euro, la hausse atteint 10,6 %, un record depuis la création de la monnaie unique. Comment une même monnaie peut-elle fondre trois fois plus vite d’un pays à l’autre ? Et d’abord, pourquoi fond-elle ?</p>
<p>Il faut dire que nous avions perdu l’habitude de nous poser la question. Dans les pays riches, la génération qui a commencé à travailler après 1990 n’avait presque jamais connu d’inflation forte. Ses parents, eux, s’en souviennent très bien, puisqu’en 1980, les prix augmentaient de 13,5 % aux États-Unis, de 13,6 % en France et de 18 % au Royaume-Uni.</p>
<p>L’inflation est peut-être le sujet économique que nous connaissons le mieux par expérience, à la caisse du supermarché, et le plus mal par ses causes. Est-ce la faute de l’État qui dépense trop, des entreprises qui gonflent leurs marges, des salaires, du pétrole, de la banque centrale ? Chacun a son coupable. Avant de le désigner, voyons de quoi l’on parle.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Une hausse générale, et qui dure</h4>
<p>Quand le café renchérit parce qu’il a gelé au Brésil, ce n’est pas de l’inflation. Un prix monte, d’autres baissent peut-être au même moment, et ces mouvements ont leur utilité, puisqu’ils signalent ce qui devient rare. On parle d’<b>inflation</b> lorsque la hausse touche l’ensemble des prix et qu’elle se poursuit. En d’autres termes, ce ne sont plus les biens qui deviennent chers, c’est la monnaie qui perd de sa valeur.</p>
<p>Trois mots voisins prêtent à confusion. La <b>désinflation</b> est un ralentissement, les prix montant toujours, mais moins vite. La <b>déflation</b> est une baisse générale des prix. Quant à l’<b>hyperinflation</b>, on la fait souvent commencer à 50 % de hausse par mois, un seuil proposé par l’économiste Phillip Cagan en 1956. À ce rythme, un prix est multiplié par près de 130 en un an.</p>
<h4>2. Comment on la mesure</h4>
<p>Pour la mesurer, les statisticiens suivent chaque mois un panier de biens et de services qui ressemble aux dépenses d’un ménage moyen, du loyer au litre de lait. L’évolution du prix de ce panier donne l’<b>indice des prix à la consommation</b>, et sa variation sur un an donne le taux d’inflation. Le problème, c’est que personne ne vit exactement comme le ménage moyen. Par exemple, une famille qui se chauffe au gaz et une autre qui se chauffe au bois n’ont pas vécu la même année 2022 (la situation <a href="#vq-mon-inflation">Mon inflation à moi</a> permet de calculer la sienne).</p>
<h4>3. Ce que l’on perd vraiment</h4>
<p>Un taux de 2 % par an, qui paraît négligeable, fait pourtant doubler les prix en trente-cinq ans, soit moins qu’une vie de travail. À 7 %, il suffit d’un peu plus de dix ans.</p>
${tiroir}
<p>Cependant, une hausse des prix n’appauvrit que si le revenu ne suit pas. Prenons l’exemple d’un salarié augmenté de 3 % l’année où les prix montent de 5 %. Sa fiche de paie affiche un chiffre plus élevé, mais son <b>salaire réel</b>, celui qui se mesure en choses que l’on peut acheter, a baissé d’environ 2 %. S’il avait été augmenté de 5 %, il n’aurait rien perdu ; il n’aurait rien gagné non plus.</p>
<h4>4. D’où vient l’étincelle ?</h4>
<p>Une première inflation vient de la <b>demande</b>. Lorsque ménages, entreprises et État veulent acheter plus que l’économie ne peut produire, les vendeurs relèvent leurs prix, puisque les clients se pressent. C’est ce que l’on redoute d’une relance trop forte dans une économie qui tourne déjà à plein régime.</p>
<p>Une autre vient des <b>coûts</b>. Si le pétrole double, transporter une tomate, chauffer une serre ou fabriquer du plastique coûte plus cher, et la hausse se diffuse de proche en proche, comme dans les années 1970, qui en restent l’exemple le plus connu. Une monnaie qui se déprécie produit un effet semblable, car tout ce qui est importé renchérit (voir <a href="#c-taux-de-change">le taux de change</a>).</p>
<p>Reste la <b>monnaie</b>. Si la quantité d’argent augmente beaucoup plus vite que la quantité de biens, chaque unité finit par valoir moins. Sur ce point, les grandes hyperinflations ne laissent guère de doute, et derrière elles on retrouve presque toujours un État qui finance ses dépenses en créant de la monnaie. Pour les inflations ordinaires, le lien est bien plus discuté (voir la <a href="#c-theorie-quantitative">théorie quantitative de la monnaie</a>).</p>
<h4>5. Pourquoi elle dure</h4>
<p>Un choc, à lui seul, ne devrait faire monter les prix qu’une fois. Si le pétrole passe de 50 à 100 dollars puis s’y maintient, l’inflation devrait retomber au bout d’un an. Or, elle s’accroche parfois pendant une décennie. Pourquoi ? Parce que chacun s’y prépare. Le salarié qui s’attend à 8 % de hausse des prix demande 8 % d’augmentation ; son employeur, qui prévoit de la payer, relève ses tarifs d’autant. L’inflation arrive alors parce que tout le monde l’attendait.</p>
${causes}
<p>C’est pourquoi les banques centrales surveillent les <b>anticipations</b> autant que les prix eux-mêmes. Tant que le public croit à un retour au calme, un choc reste un choc ; une fois cette confiance perdue, il faut souvent beaucoup de temps, et beaucoup de chômage, pour la regagner.</p>
<h4>6. Des gagnants et des perdants</h4>
<p>L’inflation ne détruit pas seulement du pouvoir d’achat, elle en déplace. Imaginons un ménage qui a emprunté 200 000 euros à taux fixe. Si les prix et son salaire montent de 30 % en quelques années, sa mensualité, elle, n’a pas bougé, et elle pèse donc bien moins lourd dans son budget. Quant à celui qui lui a prêté, il est remboursé avec une monnaie qui vaut moins. L’emprunteur gagne ce que le prêteur perd.</p>
<p>Le premier emprunteur d’un pays étant souvent l’État, celui-ci fait partie des gagnants, du moins tant que les prêteurs n’exigent pas des taux plus élevés. À l’inverse, le petit épargnant dont l’argent dort sur un compte et le retraité dont la pension n’est pas indexée figurent parmi les perdants. Tout dépend aussi de la surprise. En effet, une inflation que chacun a prévue est déjà inscrite dans les taux d’intérêt et les contrats ; une inflation inattendue, elle, redistribue les cartes.</p>
<h4>7. Pourquoi viser 2 %, et pas zéro ?</h4>
<p>Si l’inflation fait des dégâts, pourquoi ne pas viser des prix parfaitement stables ? La Nouvelle-Zélande a ouvert la voie en 1990, avec une cible de 0 à 2 %. Depuis, la Banque centrale européenne, la Réserve fédérale et la Banque du Japon se sont fixé 2 %. Cette petite marge sert de protection contre la déflation, plus difficile à combattre, car lorsque les prix baissent, les dettes pèsent de plus en plus lourd, et l’on reporte volontiers un achat qui sera moins cher demain. En outre, une banque centrale ne peut guère descendre ses taux très en dessous de zéro ; un peu d’inflation lui laisse donc de la place pour agir en cas de récession.</p>
<p>Pour ramener l’inflation vers sa cible, elle relève son taux d’intérêt, ce qui freine le crédit et les dépenses (voir <a href="#c-politique-monetaire">la politique monétaire</a>). Le remède est efficace, mais il n’est pas indolore.</p>
<p class="ex-revoir">Fiches méthode : <a href="#methode-reel">Passer du nominal au réel</a> et <a href="#methode-indices">Lire et calculer un indice</a></p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>La vague de 2021-2023</h4>
<p>Après trente ans de calme, l’inflation revient presque partout en même temps. En moyenne annuelle, elle atteint en 2022 8 % aux États-Unis et 8,4 % dans la zone euro, mais 2,8 % en Suisse et 2,5 % au Japon. Qui avait raison, ceux qui accusaient les plans de relance ou ceux qui accusaient les pénuries ? Ben Bernanke et Olivier Blanchard ont décomposé l’épisode américain. Selon eux, la plus grande part de la poussée initiale vient de l’énergie, de l’alimentation et des pénuries, alors que la tension du marché du travail joue d’abord un rôle modeste, mais aux effets plus durables. La relance a compté, elle aussi, surtout parce qu’elle a gonflé la demande de biens que l’on n’arrivait plus à livrer.</p>
<h4>Le prix d’une désinflation</h4>
<p>En 1979, Paul Volcker prend la tête de la Réserve fédérale avec la ferme intention de casser l’inflation. Les taux dépassent 15 %, le crédit se bloque, l’économie plonge. L’inflation américaine passe de 13,5 % en 1980 à 3,2 % en 1983, mais le chômage grimpe jusqu’à 10,8 % à la fin de 1982, du jamais vu depuis la Grande Dépression. Quarante ans plus tard, le scénario se répète à moitié seulement. L’inflation retombe de 8 % en 2022 à 2,9 % en 2024, alors que le chômage reste proche de 4 %.</p>
<h4>La spirale, plus rare qu’on ne le croit</h4>
<p>La course entre prix et salaires fait peur, à juste titre si l’on pense aux années 1970. Des économistes du Fonds monétaire international ont pourtant recensé 79 épisodes où prix et salaires s’accélèrent ensemble dans les pays avancés depuis les années 1960, et rares sont ceux qui ont débouché sur une accélération durable. Le plus souvent, l’inflation se stabilise et les salaires rattrapent peu à peu le terrain perdu.</p>` }
    ],
    cas: [
      { titre: "Le Brésil de 1994, ou comment vaincre une habitude", html: `
<p>En juin 1994, les prix brésiliens augmentent de 47 % en un seul mois. Les gouvernements ont déjà tout essayé, ou presque, en commençant par bloquer les prix en 1986, et à chaque fois, l’inflation est repartie de plus belle. Des économistes comme Pérsio Arida et André Lara Resende avancent alors une explication originale, selon laquelle une bonne part de cette inflation n’a plus d’autre cause que celle de la veille, car loyers, salaires et tarifs sont ajustés sans cesse sur la hausse passée.</p>
<p>Le remède est aussi surprenant que le diagnostic. À partir de mars 1994, les prix sont affichés dans une unité fictive, l’URV, dont la valeur reste stable, tandis que l’on continue de payer dans la vieille monnaie, qui fond chaque jour. Les Brésiliens réapprennent ainsi à penser en prix stables. Le 1er juillet, l’unité fictive devient une monnaie bien réelle, le real. La hausse des prix tombe à moins de 7 % en juillet, puis à moins de 2 % en décembre. De plus de 2 000 % sur l’année 1994, l’inflation passe à 66 % en 1995 et à 3,2 % en 1998.</p>
<p>L’astuce n’aurait sans doute pas suffi seule. Le plan s’accompagnait d’un effort budgétaire, de taux d’intérêt très élevés et d’une monnaie forte, qui a pénalisé les exportateurs et que le pays a dû laisser filer en janvier 1999.</p>` },
      { titre: "Le Japon, où les prix ne montaient plus", html: `
<p>Peut-on souffrir de l’absence d’inflation ? De 1999 à 2012, les prix japonais stagnent ou reculent onze années sur quatorze. La baisse est légère, rarement plus de 1 % par an, mais elle s’installe dans les têtes, si bien que les entreprises n’osent plus augmenter leurs tarifs et que les salaires restent figés. En janvier 2013, la Banque du Japon se fixe une cible de 2 % et rachète des titres en quantités énormes. L’inflation, elle, refuse de venir.</p>
<p>Ce que des années de politique monétaire n’ont pas obtenu, le renchérissement de l’énergie et la chute du yen l’apportent en 2022. L’inflation dépasse 2 % chaque année depuis, et la banque centrale abandonne ses taux négatifs en mars 2024. Pour les ménages, dont les salaires ont tardé à suivre, la victoire a un goût amer. L’inflation souhaitée par la banque centrale n’est pas toujours celle que les gens désirent.</p>` },
      { titre: "Une même monnaie, dix-neuf inflations", html: `
<p>Revenons à notre Estonien et à notre Français. En 2022, dix-neuf pays partagent l’euro et la même banque centrale. Si l’inflation ne dépendait que de la monnaie, elle devrait être à peu près la même partout. Or, en octobre, elle va de 7,1 % en France à 22,5 % en Estonie.</p>
<p>L’énergie explique une grande partie de l’écart. Elle pèse plus lourd dans le budget des Estoniens, qui avaient souvent choisi des contrats d’électricité à prix variable, si bien que la flambée des prix de gros est arrivée tout de suite sur leurs factures. En France, l’État a plafonné la hausse des tarifs du gaz et de l’électricité. Sans ce bouclier et les aides sur le carburant, l’inflation y aurait été plus forte d’environ 3 points au printemps 2022, selon l’Insee. La facture n’a pas disparu pour autant, puisqu’elle est passée en partie du ménage au contribuable.</p>
<p>L’énergie n’est pas seule en cause. En Estonie, les revenus et la demande progressaient aussi très vite. Le cas rappelle aussi la difficulté d’une politique monétaire unique, trop douce pour les uns et trop dure pour les autres.</p>` }
    ],
    objections: `
<h4>1. « Toujours et partout un phénomène monétaire » ?</h4>
<p>La formule est de Milton <a href="#eco-friedman">Friedman</a>. Pour lui, un choc pétrolier peut renchérir l’essence, mais aucune hausse générale ne dure si la monnaie ne l’alimente pas. Ses critiques lui répondent que la monnaie suit souvent les prix plus qu’elle ne les précède, puisque les banques en créent en accordant des crédits à des entreprises dont les coûts ont déjà grimpé (voir <a href="#c-monnaie-endogene">la monnaie endogène</a>). Les faits donnent raison à Friedman pour les hyperinflations. Pour une inflation de quelques pour cent, le débat reste ouvert.</p>
<h4>2. La faute aux profits ?</h4>
<p>En 2023, Isabella Weber et Evan Wasner décrivent une « inflation des vendeurs ». Lors d’une pénurie que tout le monde connaît, les grandes entreprises peuvent augmenter leurs prix ensemble, sans craindre de perdre leurs clients. Une étude du FMI semble aller dans leur sens, puisque les profits représentent environ 45 % de la hausse des prix dans la zone euro depuis le début de 2022, et les importations 40 %. Cependant, d’autres économistes invitent à la prudence, car une telle décomposition dit où est allé l’argent, non ce qui a provoqué la hausse, et des marges qui gonflent peuvent aussi être le signe d’une demande trop forte.</p>
<h4>3. Et si 2 % était un mauvais chiffre ?</h4>
<p>Aucune théorie ne démontre qu’il faut viser 2 % plutôt que 1 ou 4. En 2010, Olivier Blanchard et deux collègues du FMI suggèrent de réfléchir à 4 %, pour laisser plus de marge aux banques centrales en temps de crise. Leurs adversaires craignent qu’une cible déplacée une fois ne soit plus crue par personne, tandis que d’autres trouvent que l’on fait payer trop cher aux chômeurs le dernier point d’inflation.</p>
<h4>4. Le public se trompe-t-il ?</h4>
<p>Beaucoup d’économistes jugent qu’une inflation modérée coûte peu si les salaires suivent ; le public, lui, la déteste. Robert Shiller lui a posé la question en 1997, Stefanie Stantcheva l’a reprise en 2024, et la réponse principale est restée la même, à savoir que les salaires prennent du retard sur les prix. Les gens voient souvent dans une augmentation la récompense de leur travail, tandis que l’inflation, elle, leur est infligée. Ont-ils tort ? Pas toujours. Au début de 2023, selon l’OCDE, les salaires réels reculaient sur un an dans 30 des 34 pays étudiés.</p>`,
    ecoles: `
<p><b>Irving <a href="#eco-fisher">Fisher</a></b> relie la monnaie aux prix dans une équation restée célèbre (1911), et distingue le taux d’intérêt affiché du taux réel, celui qui reste une fois l’inflation déduite.</p>
<p><b>John Maynard <a href="#eco-keynes">Keynes</a></b> voit surtout dans l’inflation un excès de demande. En 1940, il propose de financer la guerre par une épargne obligatoire plutôt que par la hausse des prix, qui frappe d’abord les plus modestes.</p>
<p><b>Milton <a href="#eco-friedman">Friedman</a></b> et les monétaristes en font une affaire de monnaie, et donc de banque centrale.</p>
<p><b>Robert <a href="#eco-lucas">Lucas</a></b> et les nouveaux classiques insistent sur les <a href="#c-anticipations-rationnelles">anticipations</a>. Pour eux, une politique crédible peut faire baisser l’inflation à moindre coût.</p>
<p><b>Friedrich <a href="#eco-hayek">Hayek</a></b> et l’école autrichienne s’inquiètent moins du niveau général des prix que des prix relatifs, que la monnaie nouvelle déforme en entrant dans l’économie.</p>
<p><b>Les post-keynésiens</b>, de Nicholas Kaldor à Robert Rowthorn, y lisent un conflit. Salariés et entreprises réclament ensemble plus que le revenu disponible, et la hausse des prix arbitre entre eux.</p>
<p><b>Stephanie <a href="#eco-kelton">Kelton</a></b> et la théorie monétaire moderne font de l’inflation la vraie limite des dépenses d’un État qui émet sa monnaie. La plupart des macroéconomistes contestent cette théorie.</p>`,
    source: {
      titre: "John Maynard Keynes, Les Conséquences économiques de la paix, 1919, chapitre 6 (notre traduction)",
      texte: "Par un processus continu d’inflation, les gouvernements peuvent confisquer, secrètement et sans être vus, une part importante de la richesse de leurs citoyens. Par cette méthode, ils ne font pas que confisquer, ils confisquent arbitrairement ; et, tandis que le procédé appauvrit beaucoup de gens, il en enrichit en fait quelques-uns.",
      notes: `
<p><b>Le contexte.</b> Keynes vient de quitter la délégation britannique à la conférence de la paix. Les pays d’Europe sortent de la guerre couverts de dettes, et beaucoup ont réglé une partie de leurs dépenses en créant de la monnaie. L’hyperinflation allemande n’a pas encore eu lieu.</p>
<p><b>Un impôt qui ne dit pas son nom.</b> Personne n’a voté cette confiscation, et peu de gens la voient, ce qui la distingue d’un impôt ordinaire, que l’on discute au Parlement et qui figure sur une facture.</p>
<p><b>Le mot qui compte est « arbitrairement ».</b> L’inflation prend aux uns et donne aux autres sans égard au mérite ni au besoin. Pour Keynes, c’est ce désordre, plus que la perte elle-même, qui détruit la confiance dans une société. On oublie souvent que l’économiste de la relance a écrit l’une des pages les plus dures contre l’inflation.</p>`
    },
    quiz: [
      { q: "Le prix du café double après une mauvaise récolte, et les autres prix ne bougent pas. Est-ce de l’inflation ?",
        o: ["Oui, puisque le café fait partie du panier des ménages", "Non, car seule la hausse d’un prix isolé est en cause", "Oui, puisque le pouvoir d’achat des buveurs de café baisse", "Non, car les produits importés ne comptent pas dans l’indice"], c: 1,
        e: "L’inflation est une hausse générale et durable. Ici, un prix relatif change. L’indice montera un peu, une seule fois, à cause du poids du café dans le panier." },
      { q: "L’inflation passe de 6 % à 3 % en un an. Que font les prix ?",
        o: ["Ils baissent de 3 % en moyenne", "Ils reviennent à leur niveau d’avant", "Ils montent encore, mais moins vite", "Ils restent stables toute l’année"], c: 2,
        e: "C’est une désinflation. Les prix augmentent encore de 3 %, et la hausse passée n’est pas effacée. Une baisse générale des prix s’appelle une déflation." },
      { q: "Qui profite d’une inflation forte que personne n’avait prévue ?",
        o: ["Un ménage endetté à taux fixe dont le salaire suit les prix", "Une retraitée dont la pension reste la même chaque année", "Un épargnant qui garde ses économies sur un compte courant", "Une banque qui a prêté sur vingt ans à un taux fixe et bas"], c: 0,
        e: "Sa mensualité ne change pas alors que son salaire augmente. Le prêteur, l’épargnant et la retraitée sans indexation reçoivent une monnaie qui vaut moins." },
      { q: "Pourquoi les banques centrales surveillent-elles les anticipations d’inflation ?",
        o: ["Parce que les sondages remplacent l’indice des prix", "Parce que la loi leur interdit d’agir sur les salaires", "Parce que le public prévoit mieux que les experts", "Parce qu’une hausse attendue par tous tend à se réaliser"], c: 3,
        e: "Celui qui attend 8 % d’inflation demande 8 % d’augmentation ou relève ses tarifs d’autant, ce qui entretient la hausse." },
      { q: "Pourquoi la plupart des banques centrales visent-elles environ 2 % plutôt que zéro ?",
        o: ["Pour que l’État puisse rembourser plus vite sa dette", "Pour garder une marge face à la déflation et aux récessions", "Pour que les salaires augmentent moins vite que les prix", "Pour rendre les produits exportés plus chers à l’étranger"], c: 1,
        e: "La déflation alourdit les dettes et retarde les achats. Un peu d’inflation permet aussi de baisser davantage les taux réels quand l’économie va mal." }
    ],
    transfert: { q: "Une salariée reçoit 4 % d’augmentation l’année où les prix montent de 6 %. Son prêt immobilier est à taux fixe. Que peut-on dire de sa situation ?",
      o: ["Elle gagne sur les deux tableaux, son salaire et sa dette", "Rien ne change, car le salaire et le prêt se compensent", "Son salaire réel baisse, mais sa dette pèse un peu moins", "Son salaire réel monte de 4 %, et sa dette aussi"], c: 2,
      e: "Son salaire achète environ 2 % de choses en moins. Sa mensualité, fixe, représente pourtant une part plus faible d’un salaire qui a augmenté de 4 %. Une même personne peut donc perdre d’un côté et gagner de l’autre." },
    ouverte: {
      q: "Faut-il préférer une inflation de 4 % avec peu de chômage à une inflation de 1 % avec davantage de chômage ?",
      r: "Le chômage frappe durement une minorité, alors que l’inflation touche tout le monde un peu. Ceux qui privilégient l’emploi rappellent que perdre son travail coûte bien plus que quelques points de pouvoir d’achat, et que des salaires indexés limitent les dégâts de l’inflation. Leurs contradicteurs répondent que cet arbitrage ne dure pas. Si chacun s’habitue à 4 %, il faudra 5, puis 6 % pour obtenir le même effet, comme l’ont soutenu Friedman et Phelps (voir la courbe de Phillips), et il faudra un jour payer la désinflation, comme en 1982. Ils ajoutent que l’inflation pèse surtout sur ceux qui ne peuvent pas négocier leur revenu. La réponse dépend donc de deux questions de nature différente. L’une porte sur les faits et consiste à savoir si l’arbitrage est durable ; l’autre porte sur les valeurs, et demande qui doit supporter l’effort."
    },
    lectures: [
      ["Accessible", "Banque centrale européenne, « Qu’est-ce que l’inflation ? », page pédagogique en ligne."],
      ["Accessible", "John Maynard Keynes, Les Conséquences économiques de la paix, 1919, chapitre 6."],
      ["Intermédiaire", "Milton Friedman, Inflation et systèmes monétaires, Calmann-Lévy, 1969."],
      ["Intermédiaire", "Stefanie Stantcheva, « Why Do We Dislike Inflation? », Brookings Papers on Economic Activity, 2024."],
      ["Recherche", "Ben Bernanke et Olivier Blanchard, « What Caused the US Pandemic-Era Inflation? », American Economic Journal: Macroeconomics, 2025."],
      ["Recherche", "Isabella Weber et Evan Wasner, « Sellers’ inflation, profits and conflict », Review of Keynesian Economics, 2023."],
      ["Recherche", "Jorge Alvarez et al., « Wage-price spirals: What is the historical evidence? », Economica, 2024."],
      ["Recherche", "Niels-Jakob Hansen, Frederik Toscani et Jing Zhou, « Euro Area Inflation after the Pandemic and Energy Shock », document de travail du FMI, 2023."]
    ],
    decouvrir: {
      questions: [
        { q: "Un salaire augmente de 3 % et les prix de 5 %. Que devient le pouvoir d’achat ?",
          o: ["Il augmente d’environ 3 %", "Il reste à peu près stable", "Il baisse d’environ 2 %", "Il baisse d’environ 8 %"], c: 2,
          e: "Le salaire affiché monte, mais moins vite que les prix. Il permet donc d’acheter environ 2 % de choses en moins." },
        { q: "Pourquoi une inflation peut-elle durer après le choc qui l’a déclenchée ?",
          o: ["Parce que chacun s’y attend et relève son prix ou son salaire", "Parce que les statisticiens corrigent leur indice avec retard", "Parce que les magasins n’ont pas le droit de baisser les prix", "Parce que les billets usés sont remplacés par des neufs"], c: 0,
          e: "Le salarié demande une hausse, l’employeur relève ses tarifs, et la boucle s’entretient." }
      ],
      duree: 5,
      html: `
<h3>Une augmentation qui appauvrit</h3>
<p>Imaginez que votre salaire augmente de 3 %. Bonne nouvelle ? Tout dépend de ce qui se passe au supermarché. Si les prix ont monté de 5 % entre-temps, votre fiche de paie affiche un chiffre plus élevé, mais elle remplit un chariot plus petit. Vous avez été augmenté, et vous vous êtes appauvri.</p>
<p>C’est tout le piège de l’<b>inflation</b>, une hausse des prix qui touche presque tout et qui dure. Si seul le café renchérit, on parle d’un produit plus cher ; quand tout renchérit, c’est l’argent lui-même qui perd de sa valeur. Et même lente, l’usure finit par se voir.</p>
${tiroir}
<h3>D’où vient-elle ?</h3>
<p>Elle peut naître d’une ruée sur des biens trop rares, d’un pétrole qui flambe ou d’un État qui paie ses factures en créant de la monnaie. Ces causes se mêlent souvent. En 2022, la reprise après la pandémie, les pénuries et la guerre en Ukraine se sont additionnées, et les prix de la zone euro ont augmenté de 8,4 % en moyenne sur l’année.</p>
<p>Le plus délicat vient ensuite. Si chacun s’attend à ce que les prix montent, le salarié réclame davantage et le commerçant relève ses tarifs. L’inflation se nourrit alors d’elle-même, et c’est pour casser cette habitude que les banques centrales augmentent leurs taux d’intérêt.</p>
<h3>Est-ce toujours une mauvaise nouvelle ?</h3>
<p>Pas pour tout le monde. Celui qui rembourse un prêt à taux fixe voit sa dette s’alléger si son salaire suit les prix ; celui qui a mis de l’argent de côté le voit fondre. D’ailleurs, les banques centrales ne visent pas zéro, mais environ 2 % par an, car des prix qui baissent posent eux aussi de sérieux problèmes.</p>
<h3>À retenir</h3>
<p>Un prix qui monte, c’est un produit qui devient cher ; tous les prix qui montent, c’est la monnaie qui perd de sa valeur. Reste à savoir qui paie la différence.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "En 2022, avec les mêmes billets, les prix montent trois fois plus vite en Estonie qu’en France.",
      raisonnement: "Sept étapes, de la mesure des prix à la cible de 2 %.",
      preuves: "La vague de 2021-2023, le prix payé en 1982, la spirale prix-salaires.",
      cas: "Le Brésil de 1994, le Japon sans inflation, les dix-neuf inflations de l’euro.",
      objections: "La monnaie, les profits, le choix de 2 %, ce qu’en pense le public.",
      ecoles: "Fisher, Keynes, Friedman, Lucas, Hayek, les post-keynésiens et Kelton.",
      source: "Keynes décrit en 1919 une confiscation que personne ne voit.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Huit lectures classées par niveau."
    }
  };
})();
