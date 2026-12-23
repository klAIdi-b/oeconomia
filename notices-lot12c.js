/* Œconomia — notices longues, lot 12 (c) : taux d’intérêt */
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
     TAUX D'INTÉRÊT
     ===================================================================== */
  /* trois emprunteurs, trois taux (exemple imaginaire) */
  const troisTaux = fig(270, (() => {
    const L = [["Un État solide", 2, 0, 0], ["Une famille qui achète une maison", 2, 1, 0.5], ["Une personne sans garantie", 2, 2.5, 4.5]], X = 20, E = 50;
    let s = `<text x="20" y="22" ${T}>Pourquoi le taux change d’un emprunteur à l’autre</text>`;
    L.forEach((l, i) => {
      const y = 62 + i * 60, a = l[1] * E, b = l[2] * E, c = l[3] * E, t = l[1] + l[2] + l[3];
      s += `<text x="${X}" y="${y - 8}" ${S}>${l[0]}</text><rect x="${X}" y="${y}" width="${a}" height="24" style="fill:var(--gold)"/>`;
      if (b) s += `<rect x="${X + a}" y="${y}" width="${b}" height="24" style="fill:var(--ink-soft)"/><rect x="${X + a + b}" y="${y}" width="${c}" height="24" style="fill:var(--plum)"/>`;
      s += `<text x="${X + a + b + c + 10}" y="${y + 17}" ${T}>${String(t).replace(".", ",")} %</text>`;
    });
    s += `<rect x="20" y="236" width="14" height="14" style="fill:var(--gold)"/><text x="40" y="248" ${S}>attente et hausse des prix</text>`;
    s += `<rect x="230" y="236" width="14" height="14" style="fill:var(--ink-soft)"/><text x="250" y="248" ${S}>frais et bénéfice de la banque</text>`;
    s += `<rect x="460" y="236" width="14" height="14" style="fill:var(--plum)"/><text x="480" y="248" ${S}>risque</text>`;
    return s;
  })(), "Exemple imaginaire. La première partie du taux est la même pour tous. Le reste dépend surtout du risque que prend le prêteur.", "Trois barres : 2 % pour un État solide, 3,5 % pour une famille qui achète une maison, 9 % pour une personne sans garantie, à cause des frais et surtout du risque");

  /* 10 000 francs pendant vingt ans */
  const vingtAns = fig(230, (() => {
    const L = [["à 2 % par an", 14859, "14 859 fr."], ["à 5 % par an", 26533, "26 533 fr."], ["à 10 % par an", 67275, "67 275 fr."]], X = 130, E = 380 / 67275;
    let s = `<text x="20" y="22" ${T}>Une dette de 10 000 francs que l’on ne rembourse pas pendant vingt ans</text>`;
    L.forEach((l, i) => {
      const y = 52 + i * 52;
      s += `<text x="20" y="${y + 20}" ${S}>${l[0]}</text><rect x="${X}" y="${y}" width="${10000 * E}" height="30" style="fill:var(--gold)"/><rect x="${X + 10000 * E}" y="${y}" width="${(l[1] - 10000) * E}" height="30" style="fill:var(--plum)"/><text x="${X + l[1] * E + 10}" y="${y + 20}" ${T}>${l[2]}</text>`;
    });
    s += `<rect x="20" y="206" width="14" height="14" style="fill:var(--gold)"/><text x="40" y="218" ${S}>somme empruntée</text><rect x="190" y="206" width="14" height="14" style="fill:var(--plum)"/><text x="210" y="218" ${S}>intérêts</text>`;
    return s;
  })(), "Exemple calculé. Quand le taux double, les intérêts font beaucoup plus que doubler, parce qu’ils s’ajoutent chaque année à la dette.", "Trois barres : après vingt ans, une dette de 10 000 francs atteint 14 859 francs à 2 %, 26 533 francs à 5 % et 67 275 francs à 10 %");

  OEC.notices["taux-interet"] = {
    essentiel: [
      "Le taux d’intérêt indique combien il faut payer en plus de la somme empruntée. Si vous empruntez 10 000 francs pendant un an à 5 %, vous devez rendre 10 500 francs.",
      "Le prêteur demande un intérêt parce qu’il doit attendre avant de revoir son argent, et parce qu’il risque de ne jamais le revoir. Plus le risque lui paraît grand, plus le taux est élevé.",
      "Quand les taux montent, les crédits coûtent plus cher. Les ménages et les entreprises empruntent et dépensent moins. Les personnes qui ont de l’argent de côté, elles, peuvent recevoir davantage d’intérêts."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : pourquoi faut-il rendre plus que ce que l’on a emprunté ?", html: `
<p>Si une amie vous prête 50 francs jusqu’à la fin du mois, vous lui rendez 50 francs. Vous seriez sans doute surpris qu’elle vous en demande 52. Quand une banque vous prête 10 000 francs, elle en demande pourtant davantage en retour, et tout le monde trouve cela normal.</p>
<p>Pendant longtemps, cela n’a pas été le cas. Dans l’Antiquité, Aristote jugeait que l’argent ne devait pas servir à produire de l’argent. Au Moyen Âge, l’Église interdisait aux chrétiens de prêter avec intérêt. Aujourd’hui encore, beaucoup de musulmans évitent ce type de prêt pour des raisons religieuses.</p>
<p>Le taux d’intérêt joue maintenant un rôle dans presque toutes les grandes décisions. Il change le prix d’une maison, le coût des études, les projets des entreprises et le budget des États. Mais que paie-t-on exactement, et qui décide du montant ?</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Qu’est-ce qu’un taux d’intérêt ?</h4>
<p>Nadia veut ouvrir un atelier de réparation de vélos. Elle emprunte 10 000 francs à sa banque pour acheter des outils, et elle promet de tout rembourser dans un an. La banque lui demande 5 % d’intérêt. Dans un an, Nadia devra donc rendre les 10 000 francs, plus 500 francs.</p>
<p>Ces 500 francs sont l’<b>intérêt</b>. Le <b>taux d’intérêt</b> compare cette somme au montant emprunté, le plus souvent pour une durée d’un an. Il permet de comparer deux crédits, même quand les montants sont différents.</p>
<p>Le même taux peut aussi rapporter de l’argent. Quand vous laissez une somme sur un compte d’épargne, c’est vous qui prêtez à la banque, et c’est elle qui vous verse un intérêt. Elle demande en général un taux plus élevé à ses emprunteurs que celui qu’elle verse à ses épargnants. La différence sert à payer ses employés, à couvrir ses pertes et à faire un bénéfice.</p>
<h4>2. Pourquoi le prêteur demande-t-il un intérêt ?</h4>
<p>Il y a quatre raisons principales.</p>
<ul>
<li><b>Il doit attendre.</b> Pendant un an, il ne peut pas utiliser cet argent. Il aurait pu le dépenser, ou le placer ailleurs et gagner quelque chose (voir <a href="#c-cout-opportunite">le coût d’opportunité</a>).</li>
<li><b>Il prend un risque.</b> L’atelier de Nadia peut faire faillite, et elle ne pourrait alors plus rembourser.</li>
<li><b>Les prix peuvent monter.</b> Si tout coûte 2 % de plus dans un an, on pourra acheter moins de choses avec les 10 000 francs remboursés.</li>
<li><b>Il a des frais.</b> Il faut étudier le dossier, préparer le contrat et suivre les paiements.</li>
</ul>
<h4>3. Pourquoi les emprunteurs ne paient-ils pas tous le même taux ?</h4>
<p>Un État solide rembourse presque toujours ses dettes. Ceux qui lui prêtent se contentent donc d’un taux faible. Une famille qui achète une maison présente un peu plus de risques. Mais si elle ne paie plus, la banque peut faire vendre la maison et récupérer son argent. On dit que la maison sert de <b>garantie</b>.</p>
<p>Une personne qui emprunte pour partir en vacances n’a souvent rien à proposer en garantie. La banque sait qu’une partie de ces clients ne remboursera pas, et elle fait payer ce risque à tous les autres. De plus, un petit crédit demande presque autant de travail qu’un grand. C’est pourquoi un crédit à la consommation coûte beaucoup plus cher qu’un crédit immobilier.</p>
${troisTaux}
<p>Cette situation a une conséquence difficile à accepter. Les personnes qui ont peu d’argent paient souvent les taux les plus élevés, justement parce qu’elles risquent davantage de ne pas pouvoir rembourser.</p>
<h4>4. Pourquoi une dette peut-elle grossir si vite ?</h4>
<p>Supposons que Nadia ne rembourse rien. À la fin de la première année, elle doit 10 500 francs. La deuxième année, la banque calcule les 5 % sur 10 500 francs, et non plus sur 10 000. L’intérêt passe à 525 francs. L’année suivante, il augmente encore. On parle d’<b>intérêts composés</b>, car on paie des intérêts sur les intérêts.</p>
<p>Au début, la différence paraît minuscule. Au bout de vingt ans, la dette dépasse pourtant 26 000 francs. Avec un taux de 10 %, elle dépasse 67 000 francs.</p>
${vingtAns}
<p>Le même calcul fonctionne dans l’autre sens pour une personne qui épargne. C’est la raison pour laquelle on conseille souvent de commencer tôt, même avec de petites sommes.</p>
<h4>5. Que change la hausse des prix ?</h4>
<p>Imaginons que vous placiez 1000 francs à 3 %. Un an plus tard, vous avez 1030 francs. Si les prix n’ont pas bougé, vous pouvez acheter 3 % de choses en plus. Mais si les prix ont augmenté de 5 %, il vous faudrait 1050 francs pour acheter la même chose qu’avant. Vous avez plus d’argent sur votre compte, et pourtant vous avez perdu au change.</p>
<p>Le taux écrit sur le contrat s’appelle le <b>taux nominal</b>. Pour savoir ce que l’on gagne vraiment, on retire la hausse des prix. On obtient alors le <b>taux réel</b>, qui vaut ici environ 3 − 5 = −2 %. L’<a href="#c-inflation">inflation</a> est donc une mauvaise nouvelle pour l’épargnant. Elle aide au contraire la personne qui a emprunté à un taux fixe, surtout si son salaire augmente avec les prix.</p>
<h4>6. Qui décide du niveau des taux ?</h4>
<p>Une banque fixe ses taux elle-même, mais elle ne peut pas demander n’importe quoi. Si elle est trop chère, ses clients vont chez une concurrente. Trois éléments comptent surtout.</p>
<p>Le premier est la <b>banque centrale</b>, par exemple la Banque centrale européenne. Elle fixe le taux auquel les banques peuvent emprunter ou placer de l’argent pour une très courte durée. Quand elle augmente ce taux, l’argent coûte plus cher aux banques, et celles-ci augmentent à leur tour les taux de leurs crédits (voir <a href="#c-politique-monetaire">la politique monétaire</a>).</p>
<p>Le deuxième est ce que les gens attendent de l’avenir. Personne ne veut prêter pendant vingt ans à 2 % s’il pense que les prix vont augmenter de 4 % par an. Les taux des crédits très longs dépendent donc beaucoup de l’inflation prévue, et la banque centrale les contrôle moins bien.</p>
<p>Le troisième est la quantité d’argent disponible. Quand beaucoup de gens veulent épargner et que peu d’entreprises veulent emprunter, les prêteurs se font concurrence, et les taux baissent. Quand tout le monde veut emprunter en même temps, ils montent.</p>
<h4>7. Que se passe-t-il quand les taux montent ?</h4>
<p>Prenons une famille qui doit 300 000 francs pour son logement. À 1,5 %, elle paie 4500 francs d’intérêts par an. À 4 %, elle en paie 12 000. Il lui reste alors 7500 francs de moins pour tout le reste.</p>
<ul>
<li>Les ménages reportent l’achat d’une voiture ou d’une maison.</li>
<li>Les entreprises abandonnent certains projets. Une machine qui rapporte 3 % par an ne vaut plus la peine d’être achetée si le crédit coûte 5 %.</li>
<li>L’État paie plus cher ses nouveaux emprunts.</li>
<li>Les prix des logements ont tendance à baisser, parce que les acheteurs peuvent emprunter moins.</li>
<li>Les épargnants reçoivent davantage d’intérêts, quand leur banque veut bien augmenter le taux de leur compte.</li>
</ul>
<p>Comme on dépense moins, les prix finissent souvent par augmenter moins vite. En contrepartie, des entreprises vendent moins, et certaines licencient (voir <a href="#c-chomage">le chômage</a>). C’est pour cette raison qu’une hausse des taux provoque presque toujours des débats.</p>
<p class="ex-revoir">Pour aller plus loin : <a href="#vq-credit">un crédit et son vrai coût</a>. Fiche méthode : <a href="#methode-interets">Intérêts composés, actualisation, règle de 70</a></p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Emprunter coûte beaucoup moins cher qu’au Moyen Âge</h4>
<p>Des historiens de l’économie ont rassemblé des milliers de prêts anciens, accordés à des rois, à des villes ou à des marchands. Kenneth Rogoff, Barbara Rossi et Paul Schmelzing ont ainsi pu suivre les taux d’intérêt à long terme depuis le XIVe siècle, en retirant la hausse des prix.</p>
<p>Leur résultat est étonnant. Les taux ont baissé très lentement, d’un ou deux centièmes de point par an en moyenne, mais pendant des siècles. Les guerres et les crises les ont parfois fait remonter pendant des années, sans changer la direction générale. En revanche, cette baisse n’apparaît pas clairement quand on regarde seulement les 150 dernières années. Il serait donc risqué de s’en servir pour prévoir les taux de demain.</p>
<h4>Beaucoup de gens se trompent sur un calcul simple</h4>
<p>Voici une question posée dans de nombreux pays par les économistes Annamaria Lusardi et Olivia Mitchell. Vous avez 100 dollars sur un compte qui rapporte 2 % par an. Au bout de cinq ans, avez-vous plus de 102 dollars, exactement 102 dollars ou moins de 102 dollars ?</p>
<p>La bonne réponse est « plus de 102 dollars », puisque l’on reçoit déjà 2 dollars après un an. Selon des chiffres publiés en 2021, environ 69 % des Américains interrogés répondent correctement. Près d’un tiers se trompent donc ou ne savent pas répondre. Pourtant, la plupart des adultes devront un jour choisir un crédit ou un placement.</p>
<h4>Une hausse des taux peut faire tomber une banque</h4>
<p>En 2021, les taux américains sont très bas. La Silicon Valley Bank, en Californie, a reçu énormément d’argent de ses clients et achète des obligations, c’est-à-dire des prêts à l’État que l’on peut revendre. Puis les taux montent fortement à partir de 2022.</p>
<p>Imaginez que vous ayez une ancienne obligation de 1000 dollars qui rapporte 20 dollars par an. Les nouvelles en rapportent 40. Plus personne ne veut acheter la vôtre à 1000 dollars, et vous devez baisser son prix. C’est ce qui arrive à la banque. En mars 2023, elle annonce qu’elle a perdu 1,8 milliard de dollars en revendant des titres. Le lendemain, ses clients retirent 42 milliards de dollars en une seule journée. Elle est fermée le jour suivant. Selon la banque centrale américaine, ses dirigeants avaient mal géré ce risque, et la surveillance avait été trop faible.</p>` }
    ],
    cas: [
      { titre: "Danemark, 2019 : une banque prête à un taux négatif", html: `
<p>En août 2019, la banque danoise Jyske Bank propose un crédit immobilier sur dix ans à −0,5 %. Le taux est négatif. Avant les frais, le client rembourse donc un peu moins que ce qu’il a emprunté. Pour 100 000 couronnes, il en rend environ 99 500, selon les calculs publiés à l’époque.</p>
<p>La banque fait-elle un cadeau ? Pas vraiment. Elle trouve elle-même des investisseurs prêts à lui confier leur argent à un taux négatif. À ce moment-là, les banques centrales européennes maintiennent des taux très bas pour soutenir l’économie. De grands investisseurs doivent placer des sommes énormes, et ils ne peuvent pas garder des milliards dans un coffre. Ils préfèrent perdre un peu d’argent en échange d’un placement très sûr.</p>
<p>La banque ajoute aussi des frais, et de nombreux clients finissent par payer un peu plus que la somme empruntée. L’envers du décor concerne l’épargne. En septembre 2019, la même banque annonce qu’elle fera payer davantage de clients pour garder leur argent. La situation prend fin en 2022, quand les banques centrales augmentent leurs taux pour lutter contre l’inflation.</p>` },
      { titre: "États-Unis, 2021-2023 : des propriétaires qui n’osent plus déménager", html: `
<p>Aux États-Unis, la plupart des gens achètent leur maison avec un crédit dont le taux ne change pas pendant trente ans. En janvier 2021, ce taux tombe à 2,65 % en moyenne, le niveau le plus bas jamais enregistré. En octobre 2023, il atteint 7,79 %.</p>
<p>Prenons un crédit de 300 000 dollars. En janvier 2021, il coûte environ 1210 dollars par mois. En octobre 2023, il en coûte environ 2160, pour la même maison et la même durée. Une famille qui a signé en 2021 ne paie rien de plus, puisque son taux est fixe. Mais si elle déménage, elle doit rembourser son ancien crédit et en prendre un nouveau, beaucoup plus cher.</p>
<p>Beaucoup de propriétaires décident donc de rester chez eux, même quand ils aimeraient changer de région ou trouver un logement plus grand. En octobre 2023, les ventes de maisons déjà habitées sont au plus bas depuis 2010. Comme il y a peu de maisons à vendre, les prix restent élevés. On voit ici qu’une hausse des taux ne produit pas toujours l’effet attendu.</p>` },
      { titre: "Kenya, 2016-2019 : l’État limite les taux, et les petites entreprises en souffrent", html: `
<p>Au Kenya, les banques demandent des taux très élevés, et beaucoup de gens sont en colère. En septembre 2016, une loi leur interdit de dépasser de plus de 4 points le taux de la banque centrale. Le but est simple. Les familles et les petites entreprises doivent pouvoir emprunter moins cher.</p>
<p>Les banques réagissent d’une autre manière. Une petite entreprise peut faire faillite, et prêter à ce type de client devient moins intéressant si l’on ne peut plus faire payer le risque. Elles préfèrent donc prêter à l’État et aux grandes sociétés. Selon une étude du Fonds monétaire international, les crédits aux petites et moyennes entreprises diminuent d’environ 10 % en un an. La loi est abandonnée en novembre 2019.</p>
<p>Faut-il en conclure que toute limite est mauvaise ? Non. Le FMI demandait lui-même la suppression de cette loi, et le résultat dépend du niveau choisi. Une limite très basse exclut de nombreux emprunteurs. Une limite plus haute vise seulement les prêts les plus abusifs, comme en France ou en Suisse.</p>` }
    ],
    objections: `
<h4>1. Est-il juste de gagner de l’argent sans travailler ?</h4>
<p>C’est la plus ancienne des critiques. Pendant que Nadia répare des vélos, la personne qui lui a prêté de l’argent reçoit 500 francs sans rien faire. Pour l’Église du Moyen Âge, un tel gain revenait à vendre le temps, qui n’appartient qu’à Dieu.</p>
<p>Les défenseurs de l’intérêt répondent que le prêteur rend un service. Sans lui, l’atelier n’existerait pas. Il renonce à utiliser son argent et il peut tout perdre. La finance islamique propose une autre solution. Le prêteur n’exige pas de somme fixée à l’avance, mais il partage les bénéfices et les pertes du projet.</p>
<h4>2. La banque centrale peut-elle fixer les taux comme elle veut ?</h4>
<p>Elle contrôle bien les taux à très court terme. Mais si elle les garde trop bas alors que l’économie tourne à plein régime, les gens dépensent beaucoup, et les prix risquent de monter. Si elle les garde trop hauts, l’activité ralentit et le chômage augmente.</p>
<p>Beaucoup d’économistes pensent donc qu’elle doit suivre un certain niveau d’équilibre. Le problème, c’est que personne ne peut l’observer directement. On l’estime après coup, et les estimations diffèrent. D’autres économistes doutent même qu’un tel niveau existe.</p>
<h4>3. Des taux bas profitent-ils à tout le monde ?</h4>
<p>Ils aident les emprunteurs et les entreprises qui veulent investir. Ils permettent aussi de sauver des emplois pendant une crise, ce qui protège surtout les salariés les plus fragiles.</p>
<p>Mais ils font également monter le prix des logements et des actions. Les personnes qui en possèdent deviennent plus riches, alors que les jeunes locataires doivent dépenser davantage pour acheter leur premier logement. Quant aux petits épargnants, leur compte ne rapporte presque plus rien. Les études ne s’accordent pas sur l’effet total, qui dépend beaucoup de la manière dont on mesure les inégalités.</p>
<h4>4. Faut-il interdire les taux trop élevés ?</h4>
<p>Plusieurs pays fixent une limite. En Suisse, un prêt à la consommation ne peut pas dépasser 10 % par an en 2026. Une telle règle protège les personnes en difficulté, qui acceptent parfois n’importe quel contrat parce qu’elles ont besoin d’argent tout de suite.</p>
<p>Ses adversaires répondent, avec l’exemple du Kenya, que les clients les plus risqués ne trouvent alors plus de crédit. Certains se tournent vers des prêteurs illégaux. Ses partisans rappellent qu’un crédit à 30 % n’aide pas forcément une personne déjà endettée. Dans certains cas, mieux vaut un refus qu’un prêt impossible à rembourser.</p>`,
    ecoles: `
<p><b>Anne Robert Jacques Turgot</b>, au XVIIIe siècle, défend l’intérêt contre les interdictions religieuses. Pour lui, l’argent se prête comme une terre se loue, et son prix dépend du nombre de prêteurs et d’emprunteurs.</p>
<p><b>Karl <a href="#eco-marx">Marx</a></b> voit dans l’intérêt une partie de la richesse créée par les travailleurs. L’entrepreneur la verse au prêteur, mais ce sont les salariés qui l’ont produite.</p>
<p><b>Eugen von Böhm-Bawerk</b> part d’une observation simple. La plupart des gens préfèrent recevoir 100 francs aujourd’hui plutôt que dans un an. L’intérêt est ce qu’il faut leur donner pour qu’ils acceptent d’attendre.</p>
<p><b>Irving <a href="#eco-fisher">Fisher</a></b> distingue clairement le taux écrit sur le contrat et le taux réel, une fois la hausse des prix retirée.</p>
<p><b>John Maynard <a href="#eco-keynes">Keynes</a></b> n’est pas d’accord avec l’idée que l’intérêt récompense l’épargne. On peut très bien épargner et garder ses billets chez soi. Selon lui, l’intérêt récompense la personne qui accepte de se séparer de son argent disponible (voir <a href="#c-preference-liquidite">la préférence pour la liquidité</a>).</p>
<p><b>Friedrich <a href="#eco-hayek">Hayek</a></b> craint les taux maintenus trop bas. Les entreprises se lancent alors dans des projets qui ne sont pas rentables, et une crise éclate quand les taux remontent.</p>
<p><b>Larry <a href="#eco-summers">Summers</a></b> pense au contraire que des taux très bas peuvent être le signe d’une économie où l’on épargne trop et où l’on investit trop peu (voir <a href="#c-stagnation-seculaire">la stagnation séculaire</a>).</p>`,
    source: {
      titre: "Anne Robert Jacques Turgot, Réflexions sur la formation et la distribution des richesses, écrit en 1766, paragraphe 89",
      texte: "On peut regarder le prix de l’intérêt comme une espèce de niveau au-dessous duquel tout travail, toute culture, toute industrie, tout commerce cessent. C’est comme une mer répandue sur une vaste contrée : les sommets des montagnes s’élèvent au-dessus des eaux, et forment des îles fertiles et cultivées. Si cette mer vient à s’écouler, à mesure qu’elle descend, les terrains en pente, puis les plaines et les vallons, paraissent et se couvrent de productions de toute espèce.",
      notes: `
<p><b>Qui est l’auteur ?</b> Turgot est un haut fonctionnaire français. Il devient ministre des finances de Louis XVI en 1774. En 1766, il écrit ce texte pour expliquer l’économie à deux étudiants chinois qui rentrent dans leur pays.</p>
<p><b>Que veut dire cette image ?</b> La mer représente le taux d’intérêt, et les terres représentent les projets. Quand le taux est de 5 %, seuls les projets qui rapportent plus de 5 % valent la peine. Ce sont les sommets des montagnes. Si le taux descend à 3 %, d’autres projets deviennent possibles, comme les terres qui apparaissent quand l’eau se retire.</p>
<p><b>Est-ce encore vrai ?</b> Le raisonnement est toujours enseigné. Il a cependant une limite. Pendant une crise, une entreprise qui n’a plus de clients n’investit pas, même si le crédit est presque gratuit. L’eau s’est retirée, mais personne ne veut cultiver la terre (voir <a href="#c-trappe-liquidite">la trappe à liquidité</a>).</p>`
    },
    quiz: [
      { q: "Vous empruntez 2000 francs pendant un an à 6 %. Combien devez-vous rendre ?",
        o: ["2006 francs", "2060 francs", "2120 francs", "2600 francs"], c: 2,
        e: "L’intérêt représente 6 % de 2000 francs, soit 120 francs. Vous devez rendre la somme empruntée et l’intérêt, donc 2120 francs." },
      { q: "Pourquoi un crédit pour des vacances coûte-t-il plus cher qu’un crédit pour une maison ?",
        o: ["Parce que la banque peut moins facilement récupérer son argent", "Parce que la banque centrale interdit les crédits pour les loisirs", "Parce que les vacances durent moins longtemps que la maison", "Parce que les prix des voyages montent plus vite que les autres"], c: 0,
        e: "Si une famille ne paie plus, la banque peut faire vendre la maison. Avec un crédit pour des vacances, elle n’a rien à récupérer. Elle fait donc payer ce risque." },
      { q: "Votre compte rapporte 1 % et les prix augmentent de 3 %. Que se passe-t-il ?",
        o: ["Vous pouvez acheter environ 4 % de choses en plus", "Vous pouvez acheter environ 2 % de choses en plus", "Vous pouvez acheter autant de choses qu’avant", "Vous pouvez acheter environ 2 % de choses en moins"], c: 3,
        e: "Le taux réel vaut environ 1 − 3 = −2 %. Il y a un peu plus d’argent sur le compte, mais il ne suffit plus à acheter les mêmes choses." },
      { q: "Les taux montent. Que devient le prix d’une ancienne obligation qui rapporte peu ?",
        o: ["Il monte, car elle devient plus rare", "Il baisse, car les nouvelles rapportent plus", "Il ne bouge pas, car son intérêt est fixe", "Il tombe à zéro, car plus personne n’en veut"], c: 1,
        e: "Un acheteur a maintenant le choix entre votre ancienne obligation et une nouvelle qui rapporte davantage. Il n’achètera la vôtre que si elle est moins chère." },
      { q: "Que s’est-il passé au Kenya après la limitation des taux en 2016 ?",
        o: ["Les banques ont prêté davantage aux petites entreprises", "Les banques ont toutes quitté le pays en quelques mois", "Les banques ont moins prêté aux petites entreprises", "Les banques ont prêté aux familles à un taux négatif"], c: 2,
        e: "Les banques ne pouvaient plus faire payer le risque. Elles ont préféré prêter à l’État et aux grandes sociétés, qui remboursent plus sûrement." }
    ],
    transfert: { q: "Une boulangerie peut acheter un four qui lui rapporterait 4 % par an. Son crédit coûterait 6 %. Que devrait-elle faire si elle regarde seulement ces chiffres ?",
      o: ["Attendre, car le crédit coûte plus que le four ne rapporte", "Acheter, car un four rapporte toujours quelque chose", "Acheter, car les intérêts ne comptent que la première année", "Attendre, car une boulangerie ne doit jamais emprunter"], c: 0,
      e: "Le four rapporte 4 %, mais il faut payer 6 % pour l’acheter. La boulangerie perdrait de l’argent. Si le taux descendait à 3 %, le même projet deviendrait rentable. C’est ce que montrait déjà Turgot avec son image de la mer." },
    ouverte: {
      q: "Une banque centrale devrait-elle augmenter ses taux quand les prix montent, même si cela fait perdre des emplois ?",
      r: "Plusieurs arguments vont dans ce sens. Quand les prix montent vite, les personnes qui ont de petits revenus ont du mal à payer leur nourriture et leur loyer. Si l’on attend trop, chacun s’habitue à voir les prix augmenter, et il faut ensuite des taux encore plus élevés pour les calmer. D’autres arguments invitent à la prudence. Une hausse des taux met du temps à agir. Elle touche surtout les ménages endettés, les jeunes acheteurs et les salariés dont l’emploi est fragile. Elle est aussi peu efficace quand les prix montent à cause du pétrole ou d’une mauvaise récolte, puisqu’un taux plus élevé ne produit ni pétrole ni blé. On peut donc défendre une hausse modérée, accompagnée d’aides pour les personnes les plus touchées. La réponse dépend de la cause de l’inflation, et de l’importance que l’on donne à l’emploi et aux prix."
    },
    lectures: [
      ["Accessible", "Anne Robert Jacques Turgot, Réflexions sur la formation et la distribution des richesses, 1766, paragraphes 71 à 89, en accès libre sur Wikisource."],
      ["Accessible", "Annamaria Lusardi et Olivia Mitchell, « The Importance of Financial Literacy: Opening a New Field », Journal of Economic Perspectives, 2023."],
      ["Intermédiaire", "Réserve fédérale des États-Unis, Review of the Federal Reserve’s Supervision and Regulation of Silicon Valley Bank, avril 2023."],
      ["Intermédiaire", "Irving Fisher, The Theory of Interest, 1930."],
      ["Recherche", "Kenneth Rogoff, Barbara Rossi et Paul Schmelzing, « Long-Run Trends in Long-Maturity Real Rates, 1311-2022 », American Economic Review, 2024."],
      ["Recherche", "Fonds monétaire international, « Do Interest Rate Controls Work? Evidence from Kenya », document de travail, 2019."]
    ],
    decouvrir: {
      questions: [
        { q: "Nadia emprunte 10 000 francs pendant un an à 5 %. Combien doit-elle rendre ?",
          o: ["9500 francs", "10 005 francs", "10 050 francs", "10 500 francs"], c: 3,
          e: "L’intérêt représente 5 % de 10 000 francs, soit 500 francs. Nadia rend la somme empruntée et ces 500 francs." },
        { q: "Pourquoi les gens dépensent-ils souvent moins quand les taux montent ?",
          o: ["Parce que les magasins ferment plus tôt", "Parce que les crédits leur coûtent plus cher", "Parce que l’épargne ne rapporte plus rien", "Parce que les salaires baissent par la loi"], c: 1,
          e: "Une famille qui paie plus d’intérêts a moins d’argent pour le reste. D’autres renoncent à emprunter pour acheter une voiture ou une maison." }
      ],
      duree: 5,
      html: `
<h3>Que paie-t-on quand on emprunte ?</h3>
<p>Nadia veut ouvrir un atelier de réparation de vélos. Elle emprunte 10 000 francs à sa banque pour un an, à un taux de 5 %. À la fin de l’année, elle rend les 10 000 francs, plus 500 francs. Ces 500 francs sont l’<b>intérêt</b>.</p>
<p>Pourquoi la banque ne se contente-t-elle pas de récupérer son argent ? D’abord, elle ne peut pas l’utiliser pendant un an. Ensuite, elle prend un risque, car l’atelier peut faire faillite. Enfin, elle doit payer ses employés et tenir compte de la hausse des prix.</p>
<h3>Pourquoi certains paient-ils plus que d’autres ?</h3>
<p>Tout dépend surtout du risque. Si une famille ne peut plus payer sa maison, la banque peut la faire vendre et récupérer son argent. Si une personne a emprunté pour partir en voyage, il n’y a rien à vendre. La banque lui demande donc un taux plus élevé.</p>
${troisTaux}
<h3>Pourquoi une dette grossit-elle si vite ?</h3>
<p>Si Nadia ne rembourse rien, elle doit 10 500 francs après un an. L’année suivante, les 5 % sont calculés sur 10 500 francs. Elle paie donc des intérêts sur les intérêts. Après vingt ans, elle devrait plus de 26 000 francs. À 10 %, elle devrait plus de 67 000 francs.</p>
<h3>Que se passe-t-il quand les taux changent ?</h3>
<p>La banque centrale fixe un taux qui sert de repère aux banques. Quand elle l’augmente, les crédits deviennent plus chers. Une famille qui doit 300 000 francs paie 4500 francs d’intérêts par an à 1,5 %, mais 12 000 francs à 4 %. Elle dépense alors moins au restaurant ou dans les magasins.</p>
<p>Les entreprises aussi repoussent leurs projets. Comme tout le monde achète moins, les prix augmentent moins vite. Mais certaines entreprises vendent moins et suppriment des emplois. Une hausse des taux a donc un coût, même quand elle est utile.</p>
<h3>À retenir</h3>
<p>Le taux d’intérêt est le prix à payer pour utiliser l’argent de quelqu’un d’autre pendant un certain temps. Il dépend du risque, de la hausse des prix et des décisions de la banque centrale. Avant de signer un crédit, il faut regarder le taux, mais aussi la durée et les frais.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "Une amie vous prête 50 francs sans intérêt, mais une banque en demande toujours un.",
      raisonnement: "Sept questions, de l’atelier de Nadia aux effets d’une hausse des taux.",
      preuves: "Sept siècles de prêts, une question piège et la chute d’une banque.",
      cas: "Un crédit négatif au Danemark, des propriétaires bloqués aux États-Unis, une limite au Kenya.",
      objections: "La justice de l’intérêt, le pouvoir des banques centrales, les taux bas et les taux abusifs.",
      ecoles: "Turgot, Marx, Böhm-Bawerk, Fisher, Keynes, Hayek et Summers.",
      source: "En 1766, Turgot compare le taux d’intérêt au niveau de la mer.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Six lectures classées par niveau."
    }
  };
})();
