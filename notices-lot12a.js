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
  /* ce que l’on peut encore acheter avec 100 euros gardés dix ans dans un tiroir */
  const tiroir = fig(270, (() => {
    const L = 200, E = 3.6, cas = [[0, 100], [2, 82], [5, 61], [10, 39]];
    let s = `<text x="20" y="22" ${T}>Que peut-on encore acheter avec 100 euros gardés dix ans dans un tiroir ?</text>`;
    cas.forEach(([i, v], k) => {
      const y = 48 + k * 48;
      s += `<text x="${L - 14}" y="${y + 20}" text-anchor="end" ${S}>${i === 0 ? "prix stables" : `inflation de ${i} % par an`}</text>`;
      s += `<rect x="${L}" y="${y}" width="${100 * E}" height="30" rx="6" style="fill:var(--line)"/><rect x="${L}" y="${y}" width="${v * E}" height="30" rx="6" style="fill:var(--gold)"/>`;
      s += `<text x="${L + 100 * E + 10}" y="${y + 20}" ${T}>${v} €</text>`;
    });
    s += `<text x="20" y="258" ${S}>Montants en euros d’aujourd’hui.</text>`;
    return s;
  })(), "Avec 2 % d’inflation par an, on pourra acheter dans dix ans, avec 100 euros, ce que l’on achète aujourd’hui avec 82 euros. Calcul : 100 divisé par (1 + taux d’inflation) à la puissance dix, arrondi à l’euro.", "Barres : après dix ans, 100 euros permettent d’acheter ce que l’on a aujourd’hui pour 82 euros avec 2 % d’inflation par an, 61 euros avec 5 % et 39 euros avec 10 %");

  /* les causes et ce qui fait durer */
  const causes = fig(330, (() => {
    let s = `<text x="20" y="22" ${T}>Ce qui fait monter les prix, et ce qui prolonge la hausse</text>`;
    s += box(20, 48, 180, 58, "La demande", "supérieure à la production", "var(--gold)");
    s += box(20, 136, 180, 58, "Les coûts", "énergie, pénuries, importations", "var(--gold)");
    s += box(20, 224, 180, 58, "La monnaie", "créée en trop grande quantité", "var(--gold)");
    s += box(262, 136, 130, 58, "Les prix", "augmentent", "var(--ink)");
    s += arrow(202, 80, 268, 132) + arrow(202, 165, 258, 165) + arrow(202, 252, 268, 198);
    s += box(462, 60, 160, 58, "Les salariés", "demandent une hausse", "var(--plum)");
    s += box(462, 212, 160, 58, "Les entreprises", "augmentent leurs prix", "var(--plum)");
    s += arrow(384, 134, 458, 96, "var(--plum)") + arrow(542, 120, 542, 208, "var(--plum)") + arrow(460, 236, 384, 198, "var(--plum)");
    s += `<text x="110" y="310" text-anchor="middle" ${S}>les causes de départ</text><text x="542" y="310" text-anchor="middle" ${S}>ce qui prolonge la hausse</text>`;
    return s;
  })(), "Schéma simplifié. À gauche, les trois causes de départ les plus souvent citées. Dans la réalité, elles se combinent. À droite, la manière dont les salaires et les prix peuvent ensuite augmenter chacun leur tour.", "Schéma : la demande, les coûts et la monnaie font monter les prix, puis les salaires et les prix augmentent chacun leur tour");

  OEC.notices["inflation"] = {
    essentiel: [
      "On parle d’inflation quand la plupart des prix augmentent, et que cette hausse dure. Avec la même somme d’argent, on peut alors acheter moins de choses qu’avant. Si un seul produit devient plus cher, ce n’est pas de l’inflation.",
      "L’inflation peut avoir plusieurs causes. Parfois, les gens veulent acheter plus que ce que les entreprises produisent. Parfois, c’est la production qui coûte plus cher, par exemple quand le prix du pétrole augmente. Il arrive aussi qu’un État crée trop de monnaie.",
      "Tout le monde n’est pas touché de la même façon. Les personnes dont le salaire n’augmente pas perdent du pouvoir d’achat, et l’argent mis de côté perd de sa valeur. En revanche, une dette à taux fixe devient plus facile à rembourser si le salaire augmente avec les prix."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : pourquoi tout devient-il plus cher ?", html: `
<p>Presque tout le monde a déjà fait cette expérience. On remplit son chariot comme d’habitude, on arrive à la caisse, et la somme à payer est plus élevée que l’année précédente. On n’a pourtant rien acheté de plus.</p>
<p>En 2022, des millions d’Européens ont vécu cette situation. Dans les pays qui utilisent l’euro, les prix du mois d’octobre étaient en moyenne 10,6 % plus élevés qu’un an auparavant. Des courses qui coûtaient 100 euros en coûtaient donc près de 111. Une telle hausse ne s’était jamais produite depuis la création de l’euro, et beaucoup de gens la découvraient. Leurs parents, eux, avaient connu pire. En 1980, les prix augmentaient de plus de 13 % par an en France et aux États-Unis.</p>
<p>Quand les prix montent ainsi, chacun cherche un responsable. Certains accusent les entreprises, d’autres l’État, d’autres encore les hausses de salaire, le pétrole ou la banque centrale. Qui a raison ? Pour répondre, il faut d’abord comprendre ce qu’est l’inflation et comment elle commence.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Qu’est-ce que l’inflation ?</h4>
<p>Imaginons que le gel détruise une partie de la récolte de café au Brésil. Le café devient plus rare, et son prix augmente. C’est désagréable pour ceux qui en boivent, mais ce n’est pas de l’inflation, car un seul produit est concerné. On peut en acheter moins, ou boire du thé.</p>
<p>On parle d’<b>inflation</b> quand la plupart des prix augmentent en même temps et que la hausse continue pendant des mois ou des années. Il devient alors difficile d’y échapper, puisque le loyer, la nourriture, les vêtements et les transports coûtent tous plus cher. On dit dans ce cas que la monnaie perd de sa valeur, car il en faut davantage pour acheter les mêmes choses.</p>
<p>Trois mots ressemblent à « inflation » et sont souvent confondus.</p>
<ul>
<li>La <b>désinflation</b> est une inflation qui ralentit. Les prix augmentent encore, mais moins vite qu’avant.</li>
<li>La <b>déflation</b> est une baisse de la plupart des prix.</li>
<li>L’<b>hyperinflation</b> est une inflation devenue incontrôlable. On utilise souvent ce mot quand les prix augmentent de plus de 50 % en un seul mois.</li>
</ul>
<h4>2. Comment mesure-t-on l’inflation ?</h4>
<p>Il existe des millions de prix, et ils ne changent pas tous au même rythme. Pour s’y retrouver, les statisticiens établissent une liste de produits et de services que les ménages achètent couramment, comme le pain, le loyer, l’essence ou une coupe de cheveux. On appelle cette liste le panier de consommation. Chaque mois, ils relèvent les prix et calculent ce que coûte l’ensemble du panier. Si celui-ci coûtait 1000 euros il y a un an et qu’il en coûte 1030 aujourd’hui, l’inflation est de 3 %.</p>
<p>Ce chiffre est une moyenne, et personne ne dépense exactement comme la moyenne. En 2022, quand le prix du gaz a fortement augmenté, une famille qui se chauffait au gaz a vu ses dépenses monter bien plus vite qu’une famille qui se chauffait au bois. C’est pourquoi beaucoup de gens ont l’impression que le chiffre officiel ne correspond pas à leur vie (la page <a href="#vq-mon-inflation">Mon inflation à moi</a> permet de faire son propre calcul).</p>
<h4>3. Que perd-on quand les prix augmentent ?</h4>
<p>Une inflation de 2 % par an ne se remarque presque pas d’un mois à l’autre. Mais les hausses s’ajoutent année après année. Au bout de trente-cinq ans, les prix ont doublé. Avec une inflation de 7 %, il suffit d’un peu plus de dix ans.</p>
${tiroir}
<p>Ce que l’on perd dépend surtout de son revenu. Prenons une personne qui gagne 3000 euros par mois et qui obtient une augmentation de 3 %. Elle touche maintenant 3090 euros. Si les prix ont augmenté de 5 % pendant la même année, il lui faudrait pourtant 3150 euros pour vivre comme avant. Son salaire a augmenté, mais elle peut acheter moins de choses.</p>
<p>Pour distinguer les deux, les économistes parlent de salaire nominal et de salaire réel. Le <b>salaire nominal</b> est la somme inscrite sur la fiche de paie. Le <b>salaire réel</b> indique ce que cette somme permet d’acheter. Dans notre exemple, le salaire nominal a augmenté de 3 %, alors que le salaire réel a baissé d’environ 2 %.</p>
<h4>4. Pourquoi les prix augmentent-ils ?</h4>
<p>On cite en général trois causes, qui agissent souvent en même temps.</p>
<p><b>La demande est trop forte.</b> Supposons que l’État distribue de l’argent aux ménages alors que les usines et les restaurants tournent déjà au maximum. Les gens veulent acheter davantage, mais il n’y a pas plus de produits à vendre. Les vendeurs s’aperçoivent qu’ils peuvent augmenter leurs prix sans perdre leurs clients, et beaucoup le font.</p>
<p><b>La production coûte plus cher.</b> Quand le prix du pétrole double, il faut payer plus pour transporter les marchandises, chauffer les serres ou fabriquer du plastique. Les entreprises ajoutent une partie de cette dépense à leurs prix. C’est ce qui s’est passé dans les années 1970. Le même problème apparaît quand la monnaie d’un pays perd de sa valeur face aux autres, parce que les produits achetés à l’étranger coûtent alors plus cher (voir <a href="#c-taux-de-change">le taux de change</a>).</p>
<p><b>Il y a trop de monnaie.</b> Il arrive qu’un État n’ait plus assez d’argent pour payer ses dépenses et qu’il en fasse créer par sa banque centrale. Les habitants ont plus d’argent en main, mais les magasins n’ont pas plus de produits à vendre, et les prix montent. On retrouve cette situation dans presque toutes les hyperinflations. Quand l’inflation est faible, en revanche, les économistes ne sont pas d’accord sur le rôle de la monnaie (voir la <a href="#c-theorie-quantitative">théorie quantitative de la monnaie</a>).</p>
<h4>5. Pourquoi la hausse continue-t-elle parfois pendant des années ?</h4>
<p>Reprenons l’exemple du pétrole. Si son prix passe de 50 à 100 dollars et n’augmente plus ensuite, les autres prix devraient monter une fois, puis se stabiliser. Il arrive pourtant que l’inflation continue pendant des années. Que se passe-t-il ?</p>
<p>L’explication tient à ce que chacun prévoit. Si les salariés pensent que les prix vont augmenter de 8 % l’an prochain, ils demandent une augmentation de 8 % pour ne rien perdre. Leur employeur doit alors payer des salaires plus élevés, et il augmente ses propres prix. Les salariés constatent que la vie est devenue plus chère, et ils demandent une nouvelle augmentation. Les prix continuent ainsi de monter, même si le pétrole n’y est plus pour rien.</p>
${causes}
<p>Les économistes appellent <b>anticipations</b> ces prévisions que chacun fait sur les prix. Si les gens pensent que la hausse sera passagère, ils ne changent pas leurs habitudes, et l’inflation a de bonnes chances de retomber. S’ils pensent qu’elle va durer, elle devient beaucoup plus difficile à arrêter. C’est pour cette raison que les banques centrales répètent si souvent qu’elles feront baisser l’inflation. Elles ont besoin qu’on les croie.</p>
<h4>6. Qui y gagne et qui y perd ?</h4>
<p>On pense d’abord à ceux qui y perdent. C’est le cas d’un retraité dont la pension reste la même chaque année alors que tout devient plus cher. C’est aussi le cas d’une personne qui garde ses économies sur un compte sans intérêt. La somme inscrite sur le compte ne change pas, mais elle permet d’acheter de moins en moins de choses.</p>
<p>D’autres y gagnent, en particulier ceux qui ont une dette. Prenons une famille qui gagne 3000 euros par mois et qui rembourse 900 euros pour sa maison, à un taux fixe. Ce remboursement représente 30 % de son revenu. Si les prix et les salaires augmentent tous de 20 % en quelques années, la famille gagne 3600 euros, mais elle rembourse toujours 900 euros. Cela ne représente plus que 25 % de son revenu. La banque, de son côté, reçoit les sommes prévues, mais avec cet argent, elle peut acheter moins de choses que lorsqu’elle a accordé le prêt.</p>
<p>Pour la même raison, un État très endetté peut profiter de l’inflation. Cet avantage a toutefois une limite. Quand les prêteurs s’attendent à une forte inflation, ils demandent un taux d’intérêt plus élevé pour ne pas perdre d’argent. L’inflation avantage donc surtout les emprunteurs quand personne ne l’avait prévue.</p>
<h4>7. Pourquoi les banques centrales visent-elles 2 % et pas zéro ?</h4>
<p>Puisque l’inflation fait des perdants, on pourrait penser que l’idéal serait de ne pas en avoir du tout. Pourtant, la Banque centrale européenne, la Réserve fédérale des États-Unis et la Banque du Japon cherchent toutes à la maintenir autour de 2 % par an. Il y a deux raisons principales.</p>
<p>D’abord, elles veulent éviter la déflation. Une baisse générale des prix paraît agréable, mais elle peut faire beaucoup de dégâts. Les clients attendent avant d’acheter, puisque ce sera moins cher plus tard. Les entreprises vendent moins, baissent les salaires ou licencient. Quant aux personnes endettées, elles doivent rembourser la même somme avec un revenu plus faible. En visant 2 %, on garde une marge de sécurité.</p>
<p>Ensuite, une banque centrale aide l’économie en crise en baissant ses taux d’intérêt, pour que les crédits coûtent moins cher. Or, il est difficile de descendre très en dessous de zéro. Quand il y a un peu d’inflation, les taux sont habituellement un peu plus élevés, et la banque centrale a donc plus de place pour les baisser le jour où il le faut.</p>
<p>À l’inverse, quand l’inflation est trop forte, elle augmente ses taux. Les crédits deviennent plus chers, les ménages et les entreprises dépensent moins, et les prix montent moins vite (voir <a href="#c-politique-monetaire">la politique monétaire</a>). L’inconvénient, c’est que des entreprises qui vendent moins embauchent moins, et que le chômage peut augmenter.</p>
<p class="ex-revoir">Fiches méthode : <a href="#methode-reel">Passer du nominal au réel</a> et <a href="#methode-indices">Lire et calculer un indice</a></p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>D’où venait l’inflation de 2022 ?</h4>
<p>Pendant une trentaine d’années, l’inflation est restée faible dans la plupart des pays riches. Elle est revenue en 2021 et surtout en 2022. Cette année-là, les prix ont augmenté en moyenne de 8 % aux États-Unis et de 8,4 % dans la zone euro. La hausse a été bien plus faible en Suisse (2,8 %) et au Japon (2,5 %).</p>
<p>Aux États-Unis, deux explications s’opposaient. Pour les uns, l’État avait distribué trop d’argent pendant la pandémie. Pour les autres, le problème venait des usines à l’arrêt, des retards de livraison et du prix de l’énergie. Les économistes Ben Bernanke et Olivier Blanchard ont cherché à mesurer le poids de chaque cause. Selon eux, la hausse a surtout commencé avec l’énergie, l’alimentation et les pénuries. L’argent distribué a joué un rôle lui aussi, car les ménages ont voulu acheter beaucoup de produits au moment où ils manquaient. Enfin, les entreprises avaient du mal à recruter et ont dû augmenter les salaires. L’effet sur les prix a d’abord été faible, mais il a duré plus longtemps.</p>
<h4>Faire baisser l’inflation peut coûter cher</h4>
<p>En 1980, les prix augmentent de 13,5 % aux États-Unis. Paul Volcker, à la tête de la banque centrale depuis 1979, veut y mettre fin, même si le pays doit en souffrir. Les taux d’intérêt dépassent 15 %. Acheter une maison ou une voiture à crédit devient très difficile, les entreprises vendent moins et beaucoup licencient. En 1983, l’inflation est redescendue à 3,2 %. Mais à la fin de 1982, 10,8 % des actifs étaient au chômage, ce qui n’était plus arrivé depuis la crise des années 1930.</p>
<p>Cela ne se passe pas toujours aussi mal. Entre 2022 et 2024, l’inflation américaine est passée de 8 % à 2,9 %, et le chômage est resté proche de 4 %.</p>
<h4>Les salaires et les prix s’entraînent-ils toujours ?</h4>
<p>Nous avons vu que les salaires et les prix peuvent augmenter chacun leur tour pendant des années. On appelle cela la <b>spirale prix-salaires</b>, et elle inquiète beaucoup les gouvernements. Est-elle fréquente ? Des économistes du Fonds monétaire international (FMI) ont étudié les pays riches depuis les années 1960. Ils ont trouvé 79 périodes pendant lesquelles les prix et les salaires se sont mis à augmenter plus vite en même temps. Dans la plupart des cas, la hausse ne s’est pas emballée. L’inflation s’est stabilisée, puis les salaires ont peu à peu rattrapé leur retard.</p>` }
    ],
    cas: [
      { titre: "Comment le Brésil a mis fin à une inflation de 47 % par mois", html: `
<p>En juin 1994, les prix augmentent de 47 % en un mois au Brésil. Un article qui coûte 100 au début du mois en coûte près de 150 à la fin. Depuis des années, les gouvernements essaient d’arrêter la hausse, par exemple en interdisant aux magasins d’augmenter leurs prix. À chaque fois, l’inflation repart.</p>
<p>Quelques économistes brésiliens, dont Pérsio Arida et André Lara Resende, pensent que l’habitude joue un grand rôle. Les loyers, les salaires et les prix sont régulièrement augmentés pour suivre l’inflation du mois précédent. Les prix montent donc aujourd’hui parce qu’ils ont monté hier, et personne ne peut arrêter seul. Un commerçant qui garderait ses prix alors que tous les autres les augmentent perdrait de l’argent.</p>
<p>Leur solution est originale. À partir de mars 1994, le gouvernement crée une unité de compte appelée URV. Ce n’est pas une vraie monnaie, car aucun billet n’existe. Elle sert seulement à exprimer les prix et les salaires. Un pain qui vaut 1 URV en mars vaut encore à peu près 1 URV en mai. Pour payer, on convertit ce prix dans l’ancienne monnaie, selon un cours fixé chaque jour. Les Brésiliens s’habituent ainsi à voir des prix qui ne bougent presque plus.</p>
<p>Le 1er juillet, l’URV devient une vraie monnaie, le real, et remplace l’ancienne. En décembre, les prix augmentent de moins de 2 % par mois. En 1998, l’inflation n’est plus que de 3,2 % sur toute l’année.</p>
<p>Cette idée n’explique pas tout. Le gouvernement a aussi réduit son déficit, et les taux d’intérêt sont restés très élevés. La nouvelle monnaie était forte, ce qui rendait les produits brésiliens plus chers à l’étranger et gênait les entreprises exportatrices. En janvier 1999, le pays a dû la laisser perdre de sa valeur.</p>` },
      { titre: "Le Japon, où les prix n’augmentaient plus", html: `
<p>Que se passe-t-il quand il n’y a plus d’inflation du tout ? Le Japon en a fait l’expérience. Entre 1999 et 2012, les prix ont stagné ou légèrement baissé onze années sur quatorze.</p>
<p>Les consommateurs n’y ont pas gagné autant qu’on pourrait le croire. Habituées à des prix qui ne montaient jamais, les entreprises n’osaient plus augmenter les leurs, de peur de perdre des clients. Comme leurs recettes n’augmentaient pas, elles n’augmentaient presque pas les salaires non plus.</p>
<p>En 2013, la Banque du Japon décide de ramener l’inflation à 2 %. Elle crée énormément de monnaie pour acheter des titres financiers, surtout des emprunts de l’État, et garde des taux d’intérêt très bas. Pourtant, pendant près de dix ans, l’inflation reste presque toujours en dessous de l’objectif. Cet exemple montre qu’il ne suffit pas toujours de créer de la monnaie pour provoquer de l’inflation.</p>
<p>Elle finit par revenir en 2022, pour d’autres raisons. L’énergie coûte plus cher dans le monde entier, et la monnaie japonaise, le yen, perd beaucoup de sa valeur, ce qui augmente le prix des produits importés. L’objectif de 2 % est enfin dépassé, mais les ménages n’ont pas de quoi se réjouir. Les prix ont augmenté avant les salaires, et leur pouvoir d’achat a baissé.</p>` },
      { titre: "Pourquoi les prix ont-ils augmenté trois fois plus vite en Estonie qu’en France ?", html: `
<p>En octobre 2022, la France et l’Estonie utilisent la même monnaie, l’euro, et dépendent de la même banque centrale. Pourtant, les prix ont augmenté de 7,1 % en un an en France et de 22,5 % en Estonie. Si l’inflation dépendait seulement de la monnaie, les deux chiffres devraient être proches. Il faut donc chercher ailleurs.</p>
<p>La première différence concerne l’énergie. Les Estoniens y consacrent une plus grande part de leur budget. De plus, beaucoup d’entre eux avaient un contrat d’électricité dont le tarif suit les prix du marché. Quand ces prix ont explosé, leurs factures ont augmenté tout de suite.</p>
<p>En France, l’État a limité la hausse du gaz et de l’électricité, et il a payé une partie du carburant. Selon l’Insee, l’institut français de statistique, l’inflation aurait été plus élevée d’environ 3 points au printemps 2022 sans ces mesures. Mais elles n’étaient pas gratuites. Ce que les ménages n’ont pas payé sur leurs factures, l’État l’a payé en grande partie avec l’argent public.</p>
<p>La deuxième différence est que les revenus augmentaient vite en Estonie, et que les habitants dépensaient davantage. Cela aussi faisait monter les prix.</p>
<p>Cet exemple montre une difficulté de la zone euro. La Banque centrale européenne fixe les mêmes taux d’intérêt pour tous les pays, alors que leurs situations peuvent être très différentes.</p>` }
    ],
    objections: `
<h4>1. L’inflation vient-elle toujours de la monnaie ?</h4>
<p>L’économiste américain Milton <a href="#eco-friedman">Friedman</a> affirmait que l’inflation est « toujours et partout un phénomène monétaire ». Il ne niait pas qu’une hausse du pétrole rende l’essence plus chère. Mais selon lui, si la quantité de monnaie n’augmente pas, les gens qui dépensent plus pour l’essence dépensent moins pour le reste, et les prix ne peuvent pas tous continuer à monter.</p>
<p>D’autres économistes pensent que les choses se passent souvent dans l’ordre inverse. Quand les coûts d’une entreprise augmentent, elle demande un crédit plus important à sa banque. En accordant ce crédit, la banque crée de la monnaie. La quantité de monnaie augmente donc parce que les prix ont augmenté, et non l’inverse (voir <a href="#c-monnaie-endogene">la monnaie endogène</a>).</p>
<p>Pour les hyperinflations, l’explication de Friedman est largement acceptée. Pour une inflation de quelques pour cent, la discussion continue.</p>
<h4>2. Les entreprises en ont-elles profité ?</h4>
<p>En 2023, les économistes Isabella Weber et Evan Wasner ont défendu l’idée d’une « inflation des vendeurs ». D’habitude, une entreprise hésite à augmenter ses prix, car ses clients peuvent aller chez un concurrent. Mais quand tout le monde sait que les coûts augmentent, les grandes entreprises s’attendent à ce que leurs concurrents augmentent aussi leurs prix. Elles peuvent alors le faire sans craindre de perdre des clients, et parfois plus que nécessaire.</p>
<p>Une étude du FMI montre que la hausse des profits correspond à environ 45 % de la hausse des prix dans la zone euro depuis le début de 2022. Ce chiffre a fait beaucoup de bruit, mais il faut le lire avec prudence. Il indique qui a reçu l’argent, et non qui a provoqué l’inflation. Quand les clients sont très nombreux et les produits trop rares, les profits augmentent aussi, même si les entreprises ne sont pas à l’origine du problème.</p>
<h4>3. Pourquoi 2 % plutôt que 4 % ?</h4>
<p>Aucun calcul ne prouve que 2 % soit le meilleur chiffre. En 2010, Olivier Blanchard et deux autres économistes du FMI ont proposé de réfléchir à un objectif de 4 %. Les taux d’intérêt seraient alors plus élevés en temps normal, et les banques centrales pourraient les baisser davantage pendant une crise.</p>
<p>Ceux qui s’y opposent craignent une perte de confiance. Si l’on passe de 2 à 4 % aujourd’hui, pourquoi ne pas passer à 6 % demain ? D’autres économistes pensent surtout aux chômeurs. Quand l’inflation est déjà revenue à 3 %, faut-il freiner encore l’économie, et supprimer des emplois, pour atteindre exactement 2 % ?</p>
<h4>4. Les gens ont-ils tort de détester l’inflation ?</h4>
<p>Pour beaucoup d’économistes, une inflation modérée n’est pas très grave si les salaires augmentent autant que les prix. Le public, lui, y est très opposé. L’économiste Robert Shiller a demandé pourquoi à des Américains en 1997, et Stefanie Stantcheva a repris la question en 2024. La réponse la plus fréquente est restée la même. Les gens pensent que leur salaire augmente moins vite que les prix.</p>
<p>Les enquêtes montrent aussi que l’on considère volontiers une augmentation comme la récompense de son travail, alors que la hausse des prix est vécue comme une injustice. Quand l’inflation reprend cette augmentation, on a le sentiment d’avoir travaillé pour rien.</p>
<p>Ce sentiment correspond parfois à la réalité. Au début de 2023, selon l’OCDE, le salaire réel avait baissé en un an dans 30 des 34 pays étudiés.</p>`,
    ecoles: `
<p><b>Irving <a href="#eco-fisher">Fisher</a></b> a étudié le lien entre la quantité de monnaie et les prix, qu’il a résumé en 1911 dans une équation célèbre. Il a aussi montré qu’un taux d’intérêt ne se juge pas seul. Si un placement rapporte 3 % et que les prix augmentent de 2 %, on ne gagne réellement qu’environ 1 %.</p>
<p><b>John Maynard <a href="#eco-keynes">Keynes</a></b> explique surtout l’inflation par une demande trop forte. En 1940, l’État britannique dépense beaucoup pour la guerre, et les magasins ont peu à vendre. Keynes propose que chacun mette une partie de son salaire de côté et la récupère après la guerre. Il veut éviter une hausse des prix, qui toucherait d’abord les plus modestes.</p>
<p><b>Milton <a href="#eco-friedman">Friedman</a></b> et les monétaristes pensent que l’inflation dure quand la quantité de monnaie augmente trop vite. Pour eux, c’est donc à la banque centrale d’agir.</p>
<p><b>Robert <a href="#eco-lucas">Lucas</a></b> et les nouveaux classiques insistent sur les <a href="#c-anticipations-rationnelles">anticipations</a>. Si la banque centrale annonce qu’elle va faire baisser l’inflation et que tout le monde la croit, les salariés et les entreprises demandent tout de suite des hausses plus faibles. L’inflation peut alors baisser sans provoquer beaucoup de chômage.</p>
<p><b>Friedrich <a href="#eco-hayek">Hayek</a></b> et l’école autrichienne s’intéressent aux différences entre les prix. Quand on crée de la monnaie, les prix n’augmentent pas tous en même temps. Certains montent d’abord, et les entreprises risquent d’investir dans des activités qui paraissent rentables sans l’être vraiment.</p>
<p><b>Les post-keynésiens</b>, comme Nicholas Kaldor ou Robert Rowthorn, voient l’inflation comme un conflit sur le partage des revenus. Les salariés demandent de meilleurs salaires, les entreprises veulent garder leurs profits, et chacun essaie de rattraper l’autre.</p>
<p><b>Stephanie <a href="#eco-kelton">Kelton</a></b> et la théorie monétaire moderne estiment qu’un État qui crée sa propre monnaie peut toujours payer ses dépenses. Sa vraie limite est l’inflation, qui apparaît quand il dépense plus que ce que l’économie peut produire. La plupart des macroéconomistes contestent cette théorie.</p>`,
    source: {
      titre: "John Maynard Keynes, Les Conséquences économiques de la paix, 1919, chapitre 6 (notre traduction)",
      texte: "Par un processus continu d’inflation, les gouvernements peuvent confisquer, secrètement et sans être vus, une part importante de la richesse de leurs citoyens. Par cette méthode, ils ne font pas que confisquer, ils confisquent arbitrairement ; et, tandis que le procédé appauvrit beaucoup de gens, il en enrichit en fait quelques-uns.",
      notes: `
<p><b>Quand Keynes écrit-il ce texte ?</b> Nous sommes en 1919, juste après la Première Guerre mondiale. Keynes vient de quitter la délégation britannique qui négociait la paix. Les pays européens ont dépensé des sommes immenses pour la guerre, et beaucoup en ont payé une partie en créant de la monnaie. Les prix ont fortement augmenté.</p>
<p><b>Pourquoi parle-t-il de confiscation ?</b> Quand un État veut plus d’argent, il peut augmenter les impôts. Les citoyens le voient, et le Parlement en discute. S’il crée de la monnaie, personne ne reçoit de facture. Mais les prix montent, et l’argent que chacun possède perd de sa valeur. Pour Keynes, le résultat ressemble à un impôt que l’on n’aurait annoncé à personne.</p>
<p><b>Pourquoi « arbitrairement » ?</b> Un impôt suit des règles, et l’on sait qui doit payer. L’inflation, elle, appauvrit certains et enrichit d’autres par hasard, selon qu’ils avaient des économies ou des dettes. Keynes craint que les gens finissent par trouver la société injuste et par ne plus lui faire confiance.</p>`
    },
    quiz: [
      { q: "Le prix du café double après une mauvaise récolte, et les autres prix ne bougent pas. Est-ce de l’inflation ?",
        o: ["Oui, car le café fait partie des achats courants", "Non, car un seul produit est devenu plus cher", "Oui, car les buveurs de café dépensent davantage", "Non, car le café est un produit venu de l’étranger"], c: 1,
        e: "On parle d’inflation quand la plupart des prix augmentent et que la hausse dure. Ici, un seul produit est concerné. Le coût moyen du panier montera un peu, mais une seule fois." },
      { q: "L’inflation passe de 6 % à 3 % en un an. Que font les prix ?",
        o: ["Ils baissent de 3 % en moyenne", "Ils reviennent à leur niveau d’avant", "Ils montent encore, mais moins vite", "Ils restent stables toute l’année"], c: 2,
        e: "Les prix augmentent encore de 3 %. La hausse a seulement ralenti, et c’est ce que l’on appelle la désinflation. Si les prix baissaient, on parlerait de déflation." },
      { q: "Les prix augmentent beaucoup, et personne ne l’avait prévu. Qui y gagne ?",
        o: ["Une famille endettée à taux fixe dont le salaire suit les prix", "Une retraitée dont la pension reste la même chaque année", "Un épargnant qui garde ses économies sur un compte courant", "Une banque qui a prêté sur vingt ans à un taux fixe et bas"], c: 0,
        e: "Le salaire de la famille augmente, mais son remboursement reste le même. La retraitée, l’épargnant et la banque reçoivent ou gardent la même somme, avec laquelle ils peuvent acheter moins de choses." },
      { q: "Pourquoi les banques centrales s’intéressent-elles à ce que les gens prévoient pour les prix ?",
        o: ["Parce que ces prévisions remplacent la mesure des prix", "Parce que la loi leur interdit d’agir sur les salaires", "Parce que les gens prévoient mieux que les experts", "Parce que ces prévisions peuvent faire monter les prix"], c: 3,
        e: "Si les salariés s’attendent à 8 % d’inflation, ils demandent 8 % d’augmentation. Les entreprises augmentent alors leurs prix pour payer ces salaires, et l’inflation prévue finit par se produire." },
      { q: "Pourquoi beaucoup de banques centrales visent-elles 2 % d’inflation plutôt que zéro ?",
        o: ["Pour que l’État puisse rembourser plus vite sa dette", "Pour s’éloigner du risque d’une baisse générale des prix", "Pour que les salaires augmentent moins vite que les prix", "Pour rendre les produits exportés plus chers à l’étranger"], c: 1,
        e: "Quand la plupart des prix baissent, les clients attendent pour acheter, et les entreprises vendent moins. Viser 2 % laisse une marge de sécurité, et permet aussi de baisser davantage les taux d’intérêt pendant une crise." }
    ],
    transfert: { q: "Une salariée reçoit 4 % d’augmentation l’année où les prix montent de 6 %. Son prêt immobilier est à taux fixe. Que peut-on dire de sa situation ?",
      o: ["Elle est gagnante pour son salaire comme pour son prêt", "Rien ne change, car le salaire et le prêt se compensent", "Son salaire réel baisse, mais son prêt pèse un peu moins", "Son salaire réel augmente de 4 %, et son prêt aussi"], c: 2,
      e: "Avec son nouveau salaire, elle peut acheter environ 2 % de choses en moins qu’avant. En revanche, elle rembourse toujours la même somme chaque mois, alors qu’elle gagne 4 % de plus. Une même personne peut donc être perdante d’un côté et gagnante de l’autre." },
    ouverte: {
      q: "Vaut-il mieux 4 % d’inflation avec peu de chômage, ou 1 % d’inflation avec davantage de chômage ?",
      r: "Certains choisissent la première situation. Le chômage touche moins de monde que l’inflation, mais ses conséquences sont beaucoup plus dures. Perdre son emploi est plus grave que perdre quelques pour cent de pouvoir d’achat. De plus, si les salaires augmentent avec les prix, l’inflation fait moins de dégâts. D’autres pensent que ce choix n’est possible que pendant un temps. Si tout le monde s’habitue à 4 % d’inflation, chacun demande des hausses de 4 %, et le chômage remonte. Il faudrait alors accepter 5 %, puis 6 %, pour obtenir le même résultat. C’est ce qu’ont expliqué Friedman et Phelps (voir la courbe de Phillips). Ils rappellent aussi que l’inflation touche surtout ceux qui ne peuvent pas négocier leur salaire ou leur retraite. Une bonne réponse sépare donc deux questions. Peut-on vraiment réduire longtemps le chômage en acceptant plus d’inflation ? Les faits peuvent aider à répondre. Et qui doit faire l’effort, les chômeurs ou ceux dont le pouvoir d’achat baisse ? Cela dépend de ce que chacun trouve juste."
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
          e: "Le salaire a augmenté, mais les prix ont augmenté encore plus. On peut donc acheter environ 2 % de choses en moins qu’avant." },
        { q: "Pourquoi l’inflation peut-elle continuer quand sa cause de départ a disparu ?",
          o: ["Parce que les salaires et les prix augmentent chacun leur tour", "Parce que les statisticiens corrigent leurs chiffres en retard", "Parce que les magasins n’ont pas le droit de baisser les prix", "Parce que les billets usés sont remplacés par des billets neufs"], c: 0,
          e: "Les salariés demandent une augmentation pour suivre les prix, puis les entreprises augmentent leurs prix pour payer les salaires." }
      ],
      duree: 5,
      html: `
<h3>Une augmentation qui ne suffit pas</h3>
<p>Imaginons que vous gagniez 3000 euros par mois et que votre employeur vous augmente de 3 %. Vous touchez maintenant 3090 euros. Mais pendant la même année, les prix ont augmenté de 5 %. Ce que vous achetiez avec 3000 euros coûte désormais 3150 euros. Il vous manque donc 60 euros par mois pour vivre exactement comme avant, alors que votre salaire a augmenté.</p>
<p>C’est l’effet de l’<b>inflation</b>. On appelle ainsi une hausse des prix qui touche la plupart des produits et qui se prolonge dans le temps. Si seul le café devient plus cher, on ne parle pas d’inflation, et l’on peut toujours en boire moins ou le remplacer par du thé. Quand le loyer, la nourriture, l’essence et les vêtements augmentent en même temps, il devient beaucoup plus difficile d’y échapper.</p>
${tiroir}
<h3>Pourquoi les prix augmentent-ils ?</h3>
<p>Il y a trois grandes explications, qui se combinent souvent.</p>
<p>La première est que les gens veulent acheter plus que ce que les entreprises peuvent produire. Comme les clients sont nombreux et les produits trop rares, les vendeurs peuvent augmenter leurs prix.</p>
<p>La deuxième est que produire coûte plus cher. Quand le prix du pétrole monte, le transport des marchandises coûte davantage, et les magasins finissent par augmenter leurs prix eux aussi.</p>
<p>La troisième concerne la monnaie. Si un État crée beaucoup d’argent pour payer ses dépenses, alors qu’il n’y a pas plus de choses à acheter, les prix finissent par monter.</p>
<h3>Pourquoi la hausse peut-elle continuer ?</h3>
<p>Une fois que les prix ont beaucoup augmenté, chacun s’attend à ce qu’ils augmentent encore. Les salariés demandent donc une hausse de salaire pour ne pas perdre de pouvoir d’achat. Pour payer ces salaires, les entreprises augmentent leurs prix, ce qui pousse les salariés à demander une nouvelle hausse. L’inflation peut ainsi continuer, même quand sa cause de départ a disparu.</p>
<p>Pour l’arrêter, la banque centrale augmente les taux d’intérêt. Les crédits coûtent alors plus cher, les gens achètent moins, et les prix montent moins vite.</p>
<h3>Est-ce mauvais pour tout le monde ?</h3>
<p>Non. Prenons une famille qui rembourse 900 euros par mois pour sa maison, à un taux fixe. Si son salaire augmente avec les prix, elle rembourse toujours 900 euros, et cette somme devient plus facile à payer. En revanche, une personne qui a gardé 10 000 euros sur un compte sans intérêt possède toujours 10 000 euros, mais elle peut acheter moins de choses avec cette somme.</p>
<h3>À retenir</h3>
<p>Il y a inflation quand la plupart des prix augmentent et que cette hausse dure. Pour savoir si l’on s’appauvrit, il faut comparer la hausse des prix avec celle de son revenu.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "En 2022, dans la zone euro, des courses à 100 euros en coûtent près de 111 un an plus tard.",
      raisonnement: "Sept questions, de la mesure des prix à l’objectif de 2 %.",
      preuves: "L’inflation de 2022, celle des années 1980 et la spirale prix-salaires.",
      cas: "Le Brésil en 1994, le Japon sans inflation, la France et l’Estonie en 2022.",
      objections: "Le rôle de la monnaie, celui des entreprises, l’objectif de 2 % et l’avis du public.",
      ecoles: "Fisher, Keynes, Friedman, Lucas, Hayek, les post-keynésiens et Kelton.",
      source: "En 1919, Keynes compare l’inflation à une confiscation.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Huit lectures classées par niveau."
    }
  };
})();
