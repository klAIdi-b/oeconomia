/* Œconomia — notices longues, lot 2 (c) : r > g, biens communs */
(function () {
  const T = 'style="fill:var(--ink); font:600 13px Geist, sans-serif"';
  const S = 'style="fill:var(--ink-soft); font:500 11.5px Geist, sans-serif"';
  const M = 'style="fill:var(--ink-soft); font:500 11px \'Geist Mono\', monospace"';
  const fig = (h, body, caption, label) => `<figure class="schema"><svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;

  /* =====================================================================
     9. r > g (PIKETTY)
     ===================================================================== */
  const compound = fig(320, (() => {
    const L = 70, R = 600, B = 260, Tp = 40, years = 50, max = 1200;
    const sx = (t) => L + (t / years) * (R - L), sy = (v) => B - (v / max) * (B - Tp);
    let s = "";
    for (let v = 0; v <= max; v += 200) s += `<line x1="${L}" x2="${R}" y1="${sy(v)}" y2="${sy(v)}" style="stroke:var(--line)"/><text x="${L - 8}" y="${sy(v) + 4}" text-anchor="end" ${M}>${v}</text>`;
    for (let t = 0; t <= years; t += 10) s += `<text x="${sx(t)}" y="${B + 18}" text-anchor="middle" ${M}>${t} ans</text>`;
    const curve = (rate, col, dash) => { const p = []; for (let t = 0; t <= years; t++) p.push(sx(t) + "," + sy(100 * Math.pow(1 + rate, t))); return `<polyline points="${p.join(" ")}" style="fill:none; stroke:var(--${col}); stroke-width:2.5${dash ? "; stroke-dasharray:6 4" : ""}"/>`; };
    s += curve(0.05, "serial") + curve(0.03, "gold", true) + curve(0.015, "note");
    const end = (rate) => Math.round(100 * Math.pow(1 + rate, years));
    s += `<text x="${R - 4}" y="${sy(end(0.05)) - 8}" text-anchor="end" style="fill:var(--serial); font:600 12px Geist, sans-serif">Patrimoine entièrement réinvesti à r = 5 % : ${end(0.05)}</text>`;
    s += `<text x="${R - 4}" y="${sy(end(0.03)) - 8}" text-anchor="end" style="fill:var(--gold); font:600 12px Geist, sans-serif">Patrimoine dont on consomme 2 points : ${end(0.03)}</text>`;
    s += `<text x="${R - 4}" y="${sy(end(0.015)) + 18}" text-anchor="end" style="fill:var(--note); font:600 12px Geist, sans-serif">Revenus du travail, g = 1,5 % : ${end(0.015)}</text>`;
    s += `<text x="${L}" y="22" ${T}>Indice 100 au départ, sur cinquante ans (calcul exact)</text>`;
    return s;
  })(), "Illustration arithmétique de r > g. Même en consommant une partie de ses revenus, un patrimoine qui rapporte plus que la croissance de l’économie grossit plus vite que les salaires. Les taux choisis sont des ordres de grandeur historiques retenus par Piketty, non des données.", "Trois courbes de croissance composée sur cinquante ans");

  OEC.notices["r-g"] = {
    essentiel: [
      "Notons r le rendement moyen du capital (loyers, dividendes, intérêts, plus-values) et g le taux de croissance de l’économie. Quand r dépasse durablement g, les patrimoines existants croissent plus vite que les revenus du travail, et les fortunes héritées pèsent de plus en plus.",
      "Thomas Piketty soutient, à partir de séries fiscales couvrant plus d’un siècle, que r > g a été la norme historique. Le XXe siècle, où les inégalités ont fortement baissé, serait une exception due aux guerres, à l’inflation et à l’impôt progressif.",
      "Cette thèse a relancé le débat sur les inégalités de patrimoine et la fiscalité, mais elle est discutée : la hausse du capital tient beaucoup au logement, et d’autres économistes jugent que les institutions et la politique expliquent davantage que l’écart r − g."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : le monde de Balzac revient-il ?", html: `
<p>Dans <i>Le Père Goriot</i> (1835), l’ancien bagnard Vautrin tient au jeune Rastignac un discours sans illusions. Jamais il ne fera fortune par l’étude et le travail, puisque même un brillant avocat ne gagnera qu’une fraction de ce que rapporte un beau mariage avec une héritière. Dans la France du XIXe siècle, le patrimoine compte davantage que le mérite, et la meilleure manière de devenir riche est d’hériter ou d’épouser un héritage.</p>
<p><a href="#eco-piketty">Thomas Piketty</a> fait de cette scène un fil rouge du <i>Capital au XXIe siècle</i> (2013), où il commente longuement « le discours de Vautrin ». Au milieu du XXe siècle, constate-t-il, le monde de Vautrin avait largement disparu. Les classes moyennes accédaient à la propriété, les salaires progressaient vite, l’héritage pesait moins. Mais depuis les années 1980, les patrimoines augmentent plus vite que les revenus, et la part de la richesse héritée remonte. D’où une question simple. S’agit-il d’un accident, ou d’un retour à la norme du capitalisme ?</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Deux grandeurs simples</h4>
<p>Le rendement du capital, r, est le revenu annuel que rapporte un patrimoine, rapporté à sa valeur. Un immeuble d’un million de francs qui rapporte 40 000 francs de loyers nets, une fois payés l’entretien et les frais, a ainsi un rendement de 4 %. Le taux de croissance, g, mesure de son côté la progression annuelle du revenu national, soit l’ensemble des revenus gagnés dans le pays en une année. C’est lui qui détermine, en moyenne, celle des salaires. Piketty estime que r a historiquement tourné autour de 4 à 5 % par an, tandis que g, hors périodes exceptionnelles de reconstruction ou de rattrapage, est plus faible, de l’ordre de 1 à 2 %.</p>
<h4>2. L’arithmétique de l’accumulation</h4>
<p>Prenons un patrimoine qui rapporte 5 %. Si son détenteur en consomme une partie mais réinvestit le reste, par exemple 3 points sur 5, ce patrimoine croît de 3 % par an, plus vite qu’une économie qui progresse de 1,5 %. Année après année, les patrimoines accumulés dans le passé pèsent donc de plus en plus lourd face aux revenus du travail. Plus l’écart r − g est grand, plus la concentration des patrimoines tend à être forte et à se perpétuer par l’héritage.</p>
${compound}
<h4>3. Le rapport capital sur revenu</h4>
<p>Piketty mesure l’importance du capital par le rapport β entre la valeur du patrimoine privé et le revenu national annuel. Il le relie à l’épargne et à la croissance par une relation de long terme, β = s / g. Ici, s désigne le taux d’épargne, la part du revenu national mise de côté chaque année. D’où vient cette formule ? Chaque année, l’épargne ajoute au patrimoine une somme égale à s fois le revenu. Pour que le rapport β reste stable, le patrimoine doit croître au même rythme que le revenu, soit g ; il faut donc que s / β = g, d’où β = s / g. Avec une épargne de 10 % et une croissance de 2 %, le patrimoine finit par représenter cinq années de revenu national. Que la croissance tombe à 1 %, et il en représente dix, deux fois plus. Une croissance faible, du fait de la démographie et du ralentissement de la productivité, conduit donc à un poids du capital plus élevé.</p>
<h4>4. La part du capital dans le revenu</h4>
<p>La part des revenus du capital dans le revenu national est le produit du rendement par le rapport capital sur revenu : α = r × β. Si β augmente sans que r baisse beaucoup, la part du revenu national qui va aux détenteurs de capital s’accroît, au détriment des salaires. Avec un rendement de 5 % et un patrimoine égal à six années de revenu, les revenus du capital représentent ainsi 30 % du revenu national. Or le capital est bien plus concentré que les revenus du travail. L’inégalité globale augmente donc.</p>
<h4>5. Pourquoi le XXe siècle a été différent</h4>
<p>Entre 1914 et 1945, les patrimoines européens sont laminés. Les guerres détruisent les biens, l’inflation ruine les détenteurs d’obligations, puis s’ajoutent les faillites de 1929, les nationalisations et les expropriations des avoirs à l’étranger. Surtout, une fiscalité progressive frappe les revenus et les successions, avec des taux marginaux supérieurs (le taux qui frappe la tranche la plus élevée des revenus) souvent compris entre 70 et 90 % aux États-Unis et au Royaume-Uni. Le rendement net du capital tombe, tandis que la reconstruction et la croissance démographique portent g à des niveaux exceptionnels. Pour Piketty, la baisse des inégalités de cette période doit plus aux chocs et à la politique qu’à une tendance spontanée du développement, contrairement à ce que suggérait la <a href="#c-courbe-kuznets">courbe de Kuznets</a>.</p>
<h4>6. La proposition</h4>
<p>Piketty en tire une recommandation. Il propose un impôt progressif mondial sur le capital, à des taux modestes pour les patrimoines moyens et plus élevés pour les très grandes fortunes, accompagné d’une transparence financière internationale. Il la qualifie lui-même d’« utopie utile ». Dans Capital et idéologie (2019), il élargit le propos. Chaque société, selon lui, justifie ses inégalités par un récit politique, et ces récits peuvent changer.</p>` },
      { id: "preuves", titre: "Ce que disent les données", html: `
<h4>La courbe en U des inégalités</h4>
<p>Les séries construites par Piketty, Emmanuel Saez, Anthony Atkinson, Facundo Alvaredo, Gabriel Zucman et de nombreux collègues, rassemblées dans la World Inequality Database, utilisent les archives fiscales disponibles depuis la création de l’impôt sur le revenu. Dans la plupart des pays riches, elles dessinent une courbe en U. La concentration des revenus et des patrimoines est forte avant 1914, chute brutalement entre 1914 et 1950, reste stable jusqu’aux années 1970, puis remonte. Aux États-Unis, la part du revenu national avant impôt reçue par le 1 % le plus aisé passe d’environ 10 % vers 1980 à près de 20 % dans les années 2010, soit presque un doublement. En Europe continentale, la remontée est bien plus modérée.</p>
<h4>Le retour du capital</h4>
<p>Avec Gabriel Zucman (2014), Piketty a suivi en Europe le rapport entre patrimoine privé et revenu national. Selon leurs estimations, il représentait environ six à sept années de revenu avant 1914, était tombé à deux ou trois années vers 1950, puis est remonté à cinq ou six années dans les années 2010. Une grande partie de cette remontée tient à la hausse des prix de l’immobilier.</p>
<h4>Paris à la Belle Époque</h4>
<p>Les archives successorales parisiennes, étudiées par Piketty, Gilles Postel-Vinay et Jean-Laurent Rosenthal (2006), montrent qu’à la veille de 1914, environ 1 % des Parisiens décédés détenaient environ deux tiers de la richesse léguée, et que la majorité de la population mourait sans patrimoine notable. Le monde de Vautrin n’était pas qu’une fiction.</p>` }
    ],
    cas: [
      { titre: "Les États-Unis depuis 1980", html: `
<p>Les États-Unis sont le pays riche où les inégalités ont le plus augmenté. Le taux marginal supérieur de l’impôt fédéral sur le revenu, de 70 % en 1980, est abaissé à 28 % en 1988 ; il remonte ensuite partiellement. Les salaires des dirigeants explosent, les revenus du capital se concentrent. Piketty et Saez insistent sur le rôle de la baisse des impôts progressifs, qui a rendu plus attractive la négociation de très hautes rémunérations. Mais le cas montre aussi les limites de r > g comme explication unique. Une grande partie de la hausse initiale des inégalités américaines vient en effet des très hauts salaires, et non des revenus du capital hérité.</p>` },
      { titre: "L’Europe et le poids de l’héritage", html: `
<p>En France, Piketty estime que le flux annuel d’héritages et de donations, qui représentait environ 20 % du revenu national au début du XXe siècle, était tombé à moins de 5 % dans les années 1950, avant de remonter vers 15 % au début des années 2010. Dans une société vieillissante à croissance lente, une part croissante des patrimoines provient de la transmission plutôt que de l’épargne accumulée au cours d’une vie. Ce retour de l’héritage est au cœur des débats européens sur la fiscalité des successions, souvent très impopulaire, y compris parmi ceux qui n’ont pas grand-chose à transmettre.</p>` },
      { titre: "La Suisse, l’impôt sur la fortune et les successions", html: `
<p>La Suisse est l’un des rares pays de l’OCDE à conserver un impôt annuel sur la fortune, prélevé par les cantons et les communes à des taux modestes, généralement inférieurs à 1 %. Les successions en ligne directe sont en revanche exonérées dans la plupart des cantons. Le patrimoine y est très concentré, en partie parce que le pays attire de grandes fortunes. La Jeunesse socialiste a voulu aller plus loin. Son initiative populaire proposait un impôt fédéral de 50 % sur les successions dépassant 50 millions de francs, pour financer la politique climatique ; elle a été très largement rejetée en votation le 30 novembre 2025. Le cas suisse montre qu’on peut taxer la fortune existante tout en ménageant la transmission, et que la fiscalité du capital dépend autant de l’acceptabilité politique que de l’analyse économique.</p>` }
    ],
    objections: `
<h4>1. Le capital, c’est surtout le logement</h4>
<p>En 2015, l’étudiant du MIT Matthew Rognlie montre que la hausse de la part du capital dans le revenu des pays riches tient presque entièrement au logement. Or le logement suit une logique particulière, liée à la rareté du foncier dans les villes et aux règles d’urbanisme, plus qu’à une accumulation générale du capital. La réponse pourrait passer par la construction et l’urbanisme davantage que par la fiscalité du capital.</p>
<h4>2. r baisse quand le capital s’accumule</h4>
<p>Dans la théorie standard, plus il y a de capital, plus son rendement baisse, ce qui freine le mécanisme décrit par Piketty. Celui-ci répond que l’élasticité de substitution entre capital et travail est suffisamment élevée. Ce terme mesure la facilité avec laquelle les entreprises remplacent du travail par des machines. Si elle est grande, le capital supplémentaire trouve facilement un emploi, r baisse moins vite que β n’augmente, et la part du capital α = r × β augmente. La plupart des études trouvent toutefois une élasticité plus faible que celle que suppose Piketty, et la question reste discutée. Per Krusell et Anthony Smith (2015) contestent aussi sa relation β = s / g quand la croissance devient très faible. La formule donne alors un patrimoine démesuré, alors que, selon eux, les ménages cesseraient d’épargner autant.</p>
<h4>3. Les fortunes ne se perpétuent pas mécaniquement</h4>
<p>Gregory Mankiw (2015) rappelle que les héritiers consomment, que les fortunes se divisent entre enfants, et que les impôts réduisent le rendement net. Les listes de grandes fortunes montrent d’ailleurs un renouvellement important. Dans le classement Forbes, la part des fortunes « créées » plutôt qu’héritées a augmenté depuis les années 1980.</p>
<h4>4. Ce sont les institutions qui comptent</h4>
<p>Daron <a href="#eco-acemoglu">Acemoglu</a> et James Robinson (2015) contestent l’idée de « lois générales du capitalisme ». Selon eux, l’évolution des inégalités dépend des institutions politiques et économiques, qui diffèrent d’un pays à l’autre, bien plus que d’un écart arithmétique entre r et g.</p>
<h4>5. Les mesures elles-mêmes</h4>
<p>Gerald Auten et David Splinter estiment, en traitant différemment les revenus non déclarés et les transferts, que la hausse de la part du 1 % américain après impôts et transferts est bien plus faible que dans les séries de Piketty et Saez. Le débat méthodologique se poursuit.</p>`,
    ecoles: `
<p><b><a href="#eco-ricardo">Ricardo</a></b> craignait que la rente foncière n’absorbe une part croissante du produit ; Piketty cite volontiers cette intuition, que la hausse des prix immobiliers rend à nouveau actuelle.</p>
<p><b><a href="#eco-marx">Marx</a></b> annonçait une accumulation sans limite du capital ; Piketty rejette sa théorie de la valeur mais reprend la question de la répartition.</p>
<p><b>Simon Kuznets</b> pensait que la croissance finirait par réduire les inégalités ; Piketty voit dans sa courbe le produit d’une période exceptionnelle.</p>
<p><b><a href="#eco-pareto">Pareto</a></b> avait mis en évidence, dès 1896, la forme stable de la répartition des hauts revenus ; les outils statistiques de Piketty prolongent cette tradition.</p>
<p><b><a href="#eco-hayek">Hayek</a></b> jugeait que la « justice sociale » n’a pas de sens dans un ordre de marché ; les libéraux contemporains contestent la légitimité d’une fiscalité confiscatoire.</p>
<p><b><a href="#eco-sen">Sen</a></b> rappelle que l’inégalité de revenu ou de patrimoine n’est qu’une dimension parmi d’autres. Ce qui compte, à ses yeux, ce sont les libertés réelles des personnes.</p>`,
    source: {
      titre: "Thomas Piketty, Le Capital au XXIe siècle, 2013, introduction",
      texte: "Lorsque le taux de rendement du capital dépasse durablement le taux de croissance de la production et du revenu, […] le capitalisme produit mécaniquement des inégalités insoutenables, arbitraires, remettant radicalement en cause les valeurs méritocratiques sur lesquelles se fondent nos sociétés démocratiques.",
      notes: `
<p><b>Le mot « mécaniquement ».</b> C’est le terme le plus discuté. Piketty présente r > g comme une force qui agit d’elle-même, sauf si des chocs ou des politiques la contrarient. Ses critiques objectent que rien n’est mécanique, puisque l’épargne, la consommation, la division des héritages et la fiscalité interviennent.</p>
<p><b>Le registre moral.</b> Avec « insoutenables », « arbitraires » ou « valeurs méritocratiques », Piketty n’écrit pas seulement en statisticien. Il défend l’idée que des inégalités héritées, sans lien avec le mérite, menacent la démocratie elle-même.</p>
<p><b>Ce que la phrase ne dit pas.</b> Elle n’affirme pas que r > g suffit à expliquer toutes les inégalités. Dans le livre, Piketty consacre aussi de longues pages aux très hauts salaires, qui relèvent d’une autre logique.</p>`
    },
    quiz: [
      { q: "Que désignent r et g chez Piketty ?",
        o: ["Le taux d’intérêt réel et le taux de croissance de la population", "Le rendement du capital et le taux de croissance de l’économie", "Les recettes fiscales de l’État et le niveau de sa dette publique", "Le taux de change de la monnaie et le niveau du PIB par habitant"], c: 1,
        e: "r est le rendement annuel moyen du patrimoine, g la croissance du revenu national. Quand r > g, le capital croît plus vite que l’économie." },
      { q: "Avec un taux d’épargne de 12 % et une croissance de 2 %, quel rapport capital sur revenu β = s / g obtient-on à long terme ?",
        o: ["2,4", "6", "10", "24"], c: 1,
        e: "β = 0,12 / 0,02 = 6 : le patrimoine représente six années de revenu national." },
      { q: "Pourquoi les inégalités de patrimoine ont-elles fortement baissé entre 1914 et 1950 selon Piketty ?",
        o: ["Grâce à la croissance spontanée de l’économie et au progrès technique", "À cause des guerres, de l’inflation, des faillites et de l’impôt progressif", "Grâce à la hausse des prix de l’immobilier, qui a enrichi les ménages modestes", "À cause du libre-échange, qui a fait baisser les revenus du capital"], c: 1,
        e: "Les chocs de la période ont détruit ou réduit les grands patrimoines, et la fiscalité progressive a limité leur reconstitution." },
      { q: "Quelle est l’objection principale de Matthew Rognlie ?",
        o: ["r est inférieur à g dans tous les pays depuis la fin du XIXe siècle", "La hausse de la part du capital tient presque entièrement au logement", "Les données fiscales utilisées sont trop anciennes pour être comparées", "L’héritage a presque disparu et ne pèse plus sur les patrimoines"], c: 1,
        e: "Si le phénomène vient du logement, il s’explique par la rareté du foncier et l’urbanisme, ce qui appelle d’autres réponses qu’un impôt général sur le capital." },
      { q: "Que reprochent Acemoglu et Robinson à Piketty ?",
        o: ["D’ignorer les données historiques disponibles sur les revenus et les patrimoines depuis 1900", "De présenter des « lois générales » alors que les institutions comptent davantage", "De proposer un impôt mondial sur le capital trop faible pour être efficace", "De sous-estimer la hausse récente des inégalités aux États-Unis et en Chine"], c: 1,
        e: "Pour eux, ce sont les institutions politiques et économiques, différentes selon les pays, qui déterminent la répartition, plus qu’un écart arithmétique." }
    ],
    transfert: { q: "Dans un pays, les patrimoines rapportent 5 % par an et l’économie croît de 1 % par an pendant des décennies, sans impôt progressif. Que prévoit Piketty ?",
      o: ["Les grandes fortunes, surtout héritées, prennent une place de plus en plus grande", "Les inégalités de patrimoine diminuent d’elles-mêmes, grâce à la croissance", "Les salaires rattrapent bientôt les revenus du capital dans le revenu national", "Rien ne change dans la répartition, les patrimoines évoluant comme les salaires"], c: 0,
      e: "Avec r largement supérieur à g, le patrimoine accumulé croît plus vite que le revenu national." },
    ouverte: {
      q: "Faut-il taxer davantage les successions, plutôt que la fortune ou le revenu, si l’on veut limiter le mécanisme décrit par Piketty ?",
      r: "Plusieurs arguments plaident pour la taxation des successions. Elle frappe une richesse que l’héritier n’a pas gagnée par son mérite, ce qui la rend compatible avec l’idéal méritocratique, y compris pour des libéraux comme John Stuart Mill ; elle décourage moins le travail et l’épargne que l’impôt sur le revenu ; et elle s’attaque directement à la transmission des inégalités. Mais elle est souvent très impopulaire, y compris parmi les ménages modestes ; elle peut inciter les grandes fortunes à s’installer ailleurs ; et elle pose des difficultés pour les entreprises familiales, dont la transmission pourrait obliger à vendre. L’impôt suisse sur la fortune, annuel et modeste, illustre une autre voie, de même que les droits de succession élevés de pays comme la France ou le Royaume-Uni. Le choix dépend autant des valeurs politiques que de l’efficacité économique."
    },
    lectures: [
      ["Accessible", "Thomas Piketty, Une brève histoire de l’égalité, 2021. Une synthèse courte et optimiste de ses travaux."],
      ["Accessible", "Branko Milanovic, Inégalités mondiales, 2016, sur la « courbe de l’éléphant » des revenus mondiaux."],
      ["Intermédiaire", "Thomas Piketty, Le Capital au XXIe siècle, 2013, introduction et parties II et III."],
      ["Intermédiaire", "Heather Boushey, J. Bradford DeLong et Marshall Steinbaum (dir.), After Piketty, 2017, un recueil de critiques et de prolongements."],
      ["Recherche", "Thomas Piketty et Gabriel Zucman, « Capital is Back », Quarterly Journal of Economics, 2014 ; Matthew Rognlie, « Deciphering the Fall and Rise in the Net Capital Share », Brookings Papers, 2015 ; Daron Acemoglu et James Robinson, « The Rise and Decline of General Laws of Capitalism », Journal of Economic Perspectives, 2015."]
    ],
    decouvrir: {
      questions: [
        { q: "Que veut montrer le conseil de Vautrin à Rastignac, dans le roman de Balzac ?",
          o: ["Qu’au XIXe siècle, l’héritage comptait plus que le travail pour s’enrichir", "Que le travail était très bien payé et menait rapidement à la fortune dans toutes les classes", "Que les impôts sur les successions étaient trop élevés à cette époque", "Que les mariages entre classes sociales étaient interdits par la loi"], c: 0,
          e: "Piketty se demande si ce monde où l’héritage domine est en train de revenir." },
        { q: "Pourquoi les inégalités de patrimoine remontent-elles quand r est plus grand que g ?",
          o: ["Parce qu’un patrimoine réinvesti grossit plus vite que les salaires", "Parce que les salaires augmentent plus vite que les patrimoines", "Parce que l’inflation détruit la valeur des patrimoines financiers", "Parce que la croissance est trop forte et enrichit surtout les salariés"], c: 0,
          e: "Le rendement du patrimoine dépasse la croissance de l’économie, donc des revenus du travail." }
      ],
      duree: 5,
      html: `
<h3>Le conseil de Vautrin</h3>
<p>Dans un roman de Balzac, un personnage explique au jeune Rastignac qu’il ne deviendra jamais riche en travaillant, et que mieux vaut épouser une héritière. Au XIXe siècle, l’héritage comptait plus que le travail. L’économiste <a href="#eco-piketty">Thomas Piketty</a> se demande si ce monde est en train de revenir.</p>
<h3>Une inégalité simple</h3>
<p>Piketty compare deux nombres. <b>r</b>, ce que rapporte chaque année un patrimoine (loyers, dividendes, intérêts), souvent 4 à 5 %. <b>g</b>, la croissance de l’économie, souvent 1 à 2 %. Quand r est plus grand que g, un patrimoine qui réinvestit assez de ses revenus grossit plus vite que les salaires. Les grandes fortunes, surtout héritées, prennent alors de plus en plus de place.</p>
${compound}
<h3>Un XXe siècle exceptionnel</h3>
<p>Entre 1914 et 1950, les guerres, l’inflation, la crise de 1929 et des impôts très progressifs ont réduit les grandes fortunes. Les inégalités ont fortement baissé, et beaucoup ont cru que c’était définitif. Depuis 1980, elles remontent, surtout aux États-Unis.</p>
<h3>À retenir, et à discuter</h3>
<p>Piketty propose un impôt progressif sur les grandes fortunes. Ses critiques rappellent que la hausse du patrimoine vient surtout des prix de l’immobilier, que les fortunes se renouvellent, et que les institutions comptent davantage qu’une formule. La notice complète présente les données et ces débats.</p>`,
      quiz: [0, 2]
    },
    resumes: {
      depart: "Vautrin, Rastignac et le retour possible d’une société d’héritiers.",
      raisonnement: "Six étapes : r et g, accumulation, β = s / g, α = r × β, l’exception du XXe siècle, la proposition.",
      preuves: "La courbe en U, le retour du capital, les successions parisiennes de la Belle Époque.",
      cas: "Les États-Unis depuis 1980, le poids de l’héritage en Europe, la Suisse et ses impôts.",
      objections: "Le logement, la baisse de r, le renouvellement des fortunes, les institutions, les mesures.",
      ecoles: "Ricardo, Marx, Kuznets, Pareto, Hayek, Sen.",
      source: "Piketty, 2013 : des inégalités « mécaniquement » produites.",
      quiz: "Six questions corrigées, dont un calcul, et une question sur la fiscalité des successions.",
      lectures: "Cinq lectures classées par niveau."
    }
  };

  /* =====================================================================
     10. BIENS COMMUNS
     ===================================================================== */
  const regen = fig(310, (() => {
    const L = 70, R = 600, B = 250, Tp = 50, K = 1000, r = 0.4, maxG = r * K / 4;
    const sx = (st) => L + (st / K) * (R - L), sy = (g) => B - (g / (maxG * 1.25)) * (B - Tp);
    let s = `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" style="stroke:var(--line)"/><line x1="${L}" y1="${B}" x2="${L}" y2="${Tp - 10}" style="stroke:var(--line)"/>`;
    const p = []; for (let st = 0; st <= K; st += 10) p.push(sx(st) + "," + sy(r * st * (1 - st / K)));
    s += `<polyline points="${p.join(" ")}" style="fill:none; stroke:var(--note); stroke-width:2.5"/>`;
    s += `<line x1="${sx(500)}" y1="${sy(maxG)}" x2="${sx(500)}" y2="${B}" style="stroke:var(--gold); stroke-dasharray:4 4"/><circle cx="${sx(500)}" cy="${sy(maxG)}" r="6" style="fill:var(--gold)"/>`;
    s += `<text x="${sx(500)}" y="${sy(maxG) - 28}" text-anchor="middle" style="fill:var(--gold); font:700 12px Geist, sans-serif">rendement maximal durable</text>`;
    const effort = (E) => { const pts = []; for (let st = 0; st <= K; st += 50) pts.push(sx(st) + "," + sy(E * st)); return pts.join(" "); };
    s += `<polyline points="${effort(0.1)}" style="fill:none; stroke:var(--plum); stroke-width:1.8; stroke-dasharray:6 4"/>`;
    s += `<polyline points="${effort(0.35)}" style="fill:none; stroke:var(--serial); stroke-width:1.8; stroke-dasharray:6 4"/>`;
    s += `<text x="${sx(1000) - 4}" y="${sy(100) - 6}" text-anchor="end" style="fill:var(--plum); font:600 11.5px Geist, sans-serif">pêche modérée</text>`;
    s += `<text x="${sx(300) + 6}" y="${sy(105) - 4}" style="fill:var(--serial); font:600 11.5px Geist, sans-serif">pêche intensive</text>`;
    s += `<text x="${R}" y="${B + 20}" text-anchor="end" ${M}>stock de poissons →</text>`;
    s += `<text x="${L - 6}" y="${Tp - 18}" ${M}>renouvellement annuel</text>`;
    s += `<text x="${L}" y="${B + 44}" ${S}>Le stock se stabilise là où la prise (droites) égale le renouvellement (courbe).</text>`;
    return s;
  })(), "Modèle logistique d’une ressource renouvelable (courbe calculée). Le renouvellement est maximal à mi-capacité ; une pêche trop intensive fait converger le stock vers un niveau très bas, voire vers l’effondrement. Un simulateur du site reprend ce modèle.", "Courbe de renouvellement d’un stock et droites de prélèvement");

  const principes = fig(330, (() => {
    const P = [["1", "Limites claires", "qui a droit à quoi"], ["2", "Règles adaptées", "aux conditions locales"], ["3", "Décisions collectives", "les usagers fixent les règles"], ["4", "Surveillance", "par des responsables"], ["5", "Sanctions graduées", "légères d’abord"], ["6", "Règlement des conflits", "rapide et peu coûteux"], ["7", "Reconnaissance", "par les autorités"], ["8", "Niveaux emboîtés", "pour les grands systèmes"]];
    let s = `<text x="20" y="24" ${T}>Les huit principes d’Ostrom (La Gouvernance des biens communs, 1990)</text>`;
    P.forEach(([n, a, b], i) => {
      const col = i % 4, row = Math.floor(i / 4), x = 20 + col * 152, y = 44 + row * 136;
      s += `<rect x="${x}" y="${y}" width="140" height="122" rx="10" style="fill:var(--card); stroke:var(--note)"/>`;
      s += `<text x="${x + 14}" y="${y + 34}" style="fill:var(--gold); font:400 30px 'Geist Serif', Georgia, serif">${n}</text>`;
      s += `<text x="${x + 14}" y="${y + 70}" ${T}>${a}</text><text x="${x + 14}" y="${y + 92}" ${S}>${b}</text>`;
    });
    return s;
  })(), "Les principes de conception communs aux institutions qui ont géré durablement des ressources communes. Ostrom les a dégagés en comparant des cas de réussite et d’échec dans le monde entier ; la numérotation suit son livre.", "Grille des huit principes d’Ostrom");

  OEC.notices["biens-communs"] = {
    essentiel: [
      "Un bien commun est une ressource dont il est difficile d’exclure qui que ce soit, mais dont l’usage par l’un réduit ce qui reste aux autres : une pêcherie, un pâturage, une nappe phréatique, une forêt.",
      "Garrett Hardin a soutenu en 1968 que de telles ressources sont condamnées à la surexploitation (la « tragédie des communs »), sauf à les privatiser ou à les confier à l’État.",
      "Elinor Ostrom a montré, à partir de centaines de cas, que des communautés d’usagers savent souvent les gérer durablement par leurs propres règles, et a dégagé les conditions de ces réussites. Il n’y a pas de solution unique : ni le marché, ni l’État, ni la communauté ne sont des panacées."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : la morue de Terre-Neuve", html: `
<p>Pendant près de cinq siècles, les bancs de Terre-Neuve, au large du Canada, comptent parmi les zones de pêche les plus riches du monde. Les marins basques, bretons et portugais y pêchent la morue depuis le XVIe siècle. Puis arrivent, dans les années 1960, de grands chalutiers-usines venus d’Europe et d’Union soviétique, qui multiplient les prises. Le Canada étend sa zone économique à 200 milles en 1977 et développe sa propre flotte. Les scientifiques signalent un déclin inquiétant, mais les quotas restent élevés. En juillet 1992, le stock s’est effondré, et le gouvernement canadien décrète un moratoire sur la pêche à la morue du nord. Environ 30 000 à 40 000 personnes perdent leur emploi à Terre-Neuve. Plus de trente ans plus tard, le stock ne s’est que partiellement reconstitué.</p>
<p>Comment des pêcheurs dont la survie dépendait de la ressource ont-ils pu la détruire ? Pour le biologiste Garrett Hardin, la réponse tient à la structure même de la situation. Quand une ressource est ouverte à tous, chacun a intérêt à prélever le plus possible avant les autres. Pour <a href="#eco-ostrom">Elinor Ostrom</a>, cette conclusion est trop rapide, car d’autres pêcheurs, ailleurs, ont su éviter la catastrophe. Reste à comprendre pourquoi.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Une catégorie de biens à part</h4>
<p>Les économistes classent les biens selon deux critères. Un bien est <b>rival</b> si son usage par l’un réduit ce qui reste aux autres ; il est <b>excluable</b> si l’on peut empêcher quelqu’un d’en profiter. Les biens privés (une pomme) sont rivaux et excluables ; les <a href="#c-bien-public">biens publics</a> (un phare) ne sont ni l’un ni l’autre. Les biens communs se situent entre les deux. Ils sont rivaux mais difficilement excluables, puisque chaque poisson pêché manque aux autres alors qu’il est coûteux d’interdire l’accès à la mer.</p>
<h4>2. La logique de la tragédie</h4>
<p>En 1954, l’économiste H. Scott Gordon analyse la pêche en accès libre. Tant que la pêche rapporte plus qu’elle ne coûte, de nouveaux bateaux arrivent, et ils continuent d’arriver jusqu’à ce qu’elle ne rapporte plus rien de plus que ses coûts. Le profit que la ressource aurait pu procurer durablement, ce que Gordon appelle la rente, est alors entièrement dissipé, et le stock est surexploité. Hardin popularise l’argument en 1968 dans la revue Science, avec une image restée célèbre, celle d’un pâturage ouvert à tous. Si dix bergers s’y partagent l’herbe, celui qui ajoute une vache en garde tout le bénéfice, mais ne supporte qu’un dixième de l’appauvrissement du pâturage, partagé entre tous. Chacun ajoute donc des vaches, et le pâturage est détruit. On reconnaît la structure du <a href="#c-dilemme-prisonnier">dilemme du prisonnier</a>, où ce qui est rationnel pour chacun est désastreux pour tous.</p>
<h4>3. Le renouvellement de la ressource</h4>
<p>Une ressource renouvelable, comme un stock de poissons, se reconstitue le plus vite quand il en reste une quantité moyenne. Quand il reste trop peu de poissons, ils se reproduisent peu ; quand il y en a trop, ils manquent de nourriture. Il existe donc un niveau de prélèvement qui peut être maintenu indéfiniment, le « rendement maximal durable ». Au-delà, le stock diminue, et chaque année de pêche excessive se paie par des prises plus maigres les années suivantes (<a href="#labo" data-lab="4">tester ce mécanisme avec le simulateur</a>).</p>
${regen}
<h4>4. Les deux solutions classiques</h4>
<p>Hardin ne voit que deux issues. La première est la propriété privée, qui donne au propriétaire intérêt à préserver sa ressource ; la seconde, la gestion par l’État, qui impose des quotas et les fait respecter. Il parle d’une « coercition mutuelle, mutuellement consentie ». Les deux solutions ont été largement appliquées, avec des succès et des échecs. En pêche, ce sont par exemple les quotas individuels transférables, où chaque pêcheur reçoit une part de la prise totale qu’il peut vendre ou louer. Pour les forêts, ce sont les nationalisations décidées dans de nombreux pays en développement.</p>
<h4>5. La troisième voie d’Ostrom</h4>
<p>Ostrom observe que les communautés réelles ne ressemblent pas aux bergers de Hardin, qui ne se parlent jamais et ne peuvent pas changer les règles. Les vrais usagers, eux, se connaissent, discutent, fixent des règles, se surveillent et sanctionnent les tricheurs. Elle étudie des dispositifs qui fonctionnent depuis des siècles, des alpages de Törbel en Valais aux huertas de Valence, en passant par les forêts villageoises du Japon et les réseaux d’irrigation des Philippines. Elle les compare à des échecs, comme certaines pêcheries de Turquie ou du Sri Lanka, et en tire des principes communs.</p>
${principes}
<h4>6. Pas de panacée</h4>
<p>Ostrom ne prétend pas que l’autogestion fonctionne toujours. Elle échoue quand le groupe est trop grand ou instable, quand la ressource est mal connue, quand les usagers n’ont pas de perspective de long terme, ou quand l’État ne reconnaît pas leurs règles. Sa leçon est ailleurs. Il faut adapter les institutions à chaque ressource et à chaque communauté, et se méfier des solutions uniques imposées d’en haut, qu’elles viennent du marché ou de l’État.</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Des centaines de cas de terrain</h4>
<p>Ostrom et ses collègues de l’université de l’Indiana ont constitué des bases de données rassemblant des centaines d’études de cas de pêcheries, de systèmes d’irrigation et de forêts dans le monde entier. Elles montrent que l’autogestion par les usagers n’est pas une curiosité locale, mais une forme d’organisation répandue, souvent plus durable que les gestions imposées. Dans certains pays, la nationalisation des forêts a même détruit des systèmes communautaires qui fonctionnaient. Dépossédés, les villageois perdaient tout intérêt à protéger une ressource qui ne leur appartenait plus.</p>
<h4>Le pouvoir de la parole en laboratoire</h4>
<p>Avec James Walker et Roy Gardner (1992), Ostrom reproduit le dilemme en laboratoire. Des étudiants y « pêchent » dans une ressource commune et gagnent de l’argent réel. Sans communication, ils surexploitent la ressource comme le prédit Hardin. Quand ils peuvent discuter, même brièvement et sans engagement contraignant, la surexploitation diminue fortement. Quand ils peuvent en outre se sanctionner mutuellement, à leurs propres frais, ils s’approchent de la gestion optimale. Le titre de leur article résume le résultat : des « engagements sans épée » peuvent fonctionner.</p>
<h4>Les pêcheurs de homard du Maine</h4>
<p>Dans les années 1980, l’anthropologue James Acheson décrit les « gangs du homard » des côtes du Maine. Sans aucune base légale, les pêcheurs de chaque port se partagent des territoires, en excluent les étrangers en coupant leurs casiers et respectent des règles de taille et de protection des femelles porteuses d’œufs. Leurs zones sont mieux préservées que les zones en accès libre. L’État du Maine a ensuite reconnu officiellement une forme de cogestion par zones.</p>` }
    ],
    cas: [
      { titre: "Törbel et les alpages valaisans", html: `
<p>Le village valaisan de Törbel, étudié par l’anthropologue Robert Netting puis par Ostrom, gère en commun ses alpages, ses forêts et ses canaux d’irrigation depuis le Moyen Âge, et ses archives remontent à 1224. En 1483, les habitants fondent une association pour administrer ces biens. Une règle de 1517 interdit d’envoyer à l’alpage plus de vaches qu’on ne peut en nourrir l’hiver avec son propre foin, ce qui ajuste automatiquement la charge des pâturages aux ressources de chacun. Un responsable élu contrôle, des amendes sanctionnent les infractions, l’assemblée des propriétaires décide des travaux communs. Les alpages n’ont pas été surexploités. On retrouve des institutions semblables dans toute la Suisse alpine, comme les consortages qui entretiennent les bisses du Valais.</p>` },
      { titre: "L’Islande et les quotas individuels transférables", html: `
<p>Face à l’épuisement de ses stocks de hareng puis de morue, l’Islande généralise en 1990 un système de quotas individuels transférables. Chaque année, l’État fixe la prise totale autorisée selon les avis scientifiques, et chaque navire reçoit une part de ce total, qu’il peut vendre ou louer. C’est une solution de marché à la Hardin. Les stocks se sont globalement mieux portés et la pêche est devenue plus rentable. Mais les quotas se sont concentrés entre les mains de quelques grandes entreprises, des villages côtiers ont perdu leur flotte, et la question de la propriété de cette ressource nationale est devenue un sujet politique majeur. Le cas montre qu’une solution efficace peut poser de lourdes questions de répartition.</p>` },
      { titre: "Les communs de la connaissance", html: `
<p>Dans ses dernières années, Ostrom s’est intéressée avec Charlotte Hess aux communs de la connaissance : bibliothèques, archives scientifiques, logiciels libres, encyclopédies collaboratives. Ces ressources ne sont pas rivales comme les poissons, puisqu’un texte lu par l’un reste disponible pour les autres, mais elles posent des problèmes semblables de contribution, de qualité et de règles. Wikipédia, par exemple, repose sur des règles écrites, des procédures de résolution des conflits, des rôles de surveillance et des sanctions graduées qui rappellent étonnamment les principes d’Ostrom.</p>` }
    ],
    objections: `
<h4>1. Ce qui marche dans un village marche-t-il pour la planète ?</h4>
<p>Les réussites étudiées par Ostrom concernent des communautés stables de quelques centaines ou milliers de personnes, qui se connaissent et vivent sur place. Rien de tel pour l’atmosphère, les océans ou la biodiversité mondiale, qui impliquent des milliards d’usagers, des États souverains et des générations futures. Ostrom proposait une gouvernance « polycentrique », à plusieurs niveaux, mais la difficulté reste immense.</p>
<h4>2. Les communs peuvent être excluants</h4>
<p>Les règles qui protègent une ressource excluent souvent les étrangers, les nouveaux venus ou les plus pauvres. Les « gangs du homard » coupent les casiers des intrus ; les communautés villageoises réservaient l’accès aux familles anciennes. Une gestion durable n’est pas forcément une gestion équitable.</p>
<h4>3. Les incitations de marché restent puissantes</h4>
<p>Les défenseurs des droits de propriété soulignent que les quotas transférables, en Islande ou en Nouvelle-Zélande, ont permis de rétablir des stocks là où les règles communautaires n’existaient pas ou avaient échoué. Pour eux, l’autogestion est une solution parmi d’autres, adaptée à certaines situations seulement.</p>
<h4>4. Une liste de conditions plutôt qu’une théorie ?</h4>
<p>Certains critiques jugent que les huit principes décrivent les réussites sans permettre de prédire lesquelles réussiront. Ostrom a développé de son côté un cadre d’analyse des institutions (IAD, de l’anglais Institutional Analysis and Development), qui décrit de façon systématique les usagers, la ressource et les règles. Elle a aussi multiplié les études comparatives, mais la question de la généralisation reste ouverte.</p>`,
    ecoles: `
<p><b><a href="#eco-aristote">Aristote</a></b> notait déjà que « ce qui est commun au plus grand nombre fait l’objet des soins les moins attentifs », intuition reprise par Hardin.</p>
<p><b>H. Scott Gordon</b> (1954) et Anthony Scott (1955) ont fondé l’économie de la pêche en montrant comment l’accès libre dissipe la rente.</p>
<p><b>Garrett Hardin</b> (1968) a popularisé la tragédie et la nécessité d’une coercition mutuelle (<a href="#controverses" data-debat="ostrom-hardin">voir son débat avec Ostrom</a>).</p>
<p><b>Ronald Coase</b> rappelait que la définition des droits de propriété est la clé ; Ostrom montre que ces droits peuvent être collectifs.</p>
<p><b><a href="#eco-hayek">Hayek</a></b> aurait reconnu dans les règles villageoises un « ordre spontané », issu de l’expérience plutôt que d’un plan.</p>
<p><b>Les mouvements des communs</b> contemporains (logiciels libres, coopératives, jardins partagés) se réclament d’Ostrom, parfois au-delà de ce qu’elle affirmait elle-même.</p>`,
    source: {
      titre: "Garrett Hardin, « The Tragedy of the Commons », Science, 1968",
      texte: "La ruine est la destination vers laquelle tous les hommes se précipitent, chacun poursuivant son propre intérêt dans une société qui croit à la liberté des communs. La liberté dans un commun apporte la ruine à tous.",
      notes: `
<p><b>Le contexte.</b> Hardin est biologiste, et son article porte d’abord sur la croissance démographique, qu’il juge impossible à contrôler par l’appel à la conscience. Le pâturage n’est qu’une illustration ; c’est pourtant elle qui est restée.</p>
<p><b>Un texte qui a fait école.</b> L’article est l’un des plus cités de l’histoire de la revue Science. Il a servi à justifier des privatisations comme des nationalisations de ressources naturelles dans le monde entier.</p>
<p><b>La correction de Hardin lui-même.</b> En 1998, Hardin reconnaît qu’il aurait dû intituler son article « La tragédie des communs non gérés ». C’est précisément la distinction qu’Ostrom avait mise au centre de son œuvre. Un commun n’est pas un accès libre, mais une ressource partagée sous des règles.</p>`
    },
    quiz: [
      { q: "Qu’est-ce qui caractérise un bien commun ?",
        o: ["Il est non rival et non excluable", "Il est rival mais difficilement excluable", "Il appartient toujours à l’État", "Il est non rival mais excluable"], c: 1,
        e: "Chaque usage réduit ce qui reste aux autres (rivalité), mais il est coûteux d’interdire l’accès (non-excluabilité). D’où le risque de surexploitation." },
      { q: "Quelles solutions Hardin propose-t-il en 1968 ?",
        o: ["La gestion par les usagers eux-mêmes", "La privatisation ou la gestion par l’État", "Une gestion confiée aux organisations internationales", "L’appel à la conscience des usagers"], c: 1,
        e: "Hardin ne voit que la propriété privée ou la coercition publique ; il juge l’appel à la conscience inefficace." },
      { q: "Qu’ont montré les expériences de laboratoire d’Ostrom, Walker et Gardner ?",
        o: ["Que la communication entre participants ne change rien au comportement", "Que la simple possibilité de discuter réduit fortement la surexploitation", "Que seules les amendes imposées par l’État font baisser la surexploitation", "Que les participants coopèrent dès le début, sans avoir besoin de discuter"], c: 1,
        e: "Sans communication, les participants surexploitent ; avec quelques minutes de discussion, et plus encore avec des sanctions mutuelles, la gestion s’améliore nettement." },
      { q: "Quelle règle de Törbel ajuste la charge des alpages aux ressources de chacun ?",
        o: ["Un tirage au sort chaque année qui attribue à chaque famille ses pâturages d’altitude", "L’interdiction d’envoyer plus de vaches à l’alpage qu’on n’en nourrit l’hiver", "Un impôt annuel versé à la commune pour chaque vache envoyée à l’alpage", "La vente aux enchères des alpages au plus offrant chaque printemps"], c: 1,
        e: "La règle de 1517 lie le droit d’usage estival à la capacité de chacun à nourrir ses bêtes en hiver avec son propre foin." },
      { q: "Quelle limite le cas islandais des quotas transférables illustre-t-il ?",
        o: ["Les stocks de poissons se sont effondrés malgré l’introduction des quotas", "Une solution efficace peut concentrer les droits et créer des inégalités", "Les quotas ont été interdits par le Parlement après quelques années", "Les quotas n’ont eu aucun effet notable sur l’état des stocks de poissons"], c: 1,
        e: "Les stocks et la rentabilité se sont améliorés, mais les quotas se sont concentrés et certains villages ont perdu leur pêche." }
    ],
    transfert: { q: "Dans une ville, tout le monde peut se garer gratuitement dans le centre, et les places sont toujours occupées. De quel problème s’agit-il, et quelle réponse en découle ?",
      o: ["D’une ressource en libre accès surexploitée, qu’on règle par un tarif ou des règles", "D’un bien public pur, que seul l’État peut produire et financer par l’impôt", "D’une externalité positive, qu’il faut encourager par des subventions publiques ciblées", "D’un monopole de fait sur les places, qu’il faut briser par la concurrence"], c: 0,
      e: "Chaque conducteur prend une place sans tenir compte de la gêne pour les autres ; un prix ou une règle limite l’usage." },
    ouverte: {
      q: "Les glaciers et les ressources en eau des montagnes, des Alpes à l’Himalaya, sont-ils des biens communs ? Comment les principes d’Ostrom pourraient-ils s’appliquer à leur gestion face au réchauffement ?",
      r: "L’eau des montagnes présente bien les caractéristiques d’un commun : rivale (l’eau prélevée pour l’irrigation, la neige artificielle ou l’hydroélectricité manque aux autres usages) et difficile à exclure. Des institutions anciennes s’approchent des principes d’Ostrom, comme les consortages des bisses en Valais ou les systèmes d’irrigation communautaires du Népal, qu’Ostrom a étudiés. À plus grande échelle, le traité de l’Indus, signé en 1960 entre l’Inde et le Pakistan, partage les eaux d’un bassin alimenté par les glaciers de l’Himalaya ; sa fragilité est apparue en avril 2025, quand l’Inde l’a suspendu après un attentat au Cachemire. Le réchauffement modifie toutefois les conditions : la fonte des glaciers augmente les débits à court terme puis les réduira, et les conflits d’usage entre agriculture, énergie, villes et écosystèmes vont s’intensifier. Les principes suggèrent des droits d’eau clairs, des règles révisées par les usagers eux-mêmes, une surveillance partagée et des mécanismes de résolution des conflits emboîtés, du village à l’échelle internationale. Mais une partie du problème, le climat lui-même, dépasse toute gestion locale."
    },
    lectures: [
      ["Accessible", "Elinor Ostrom, La Gouvernance des biens communs (1990), traduction française 2010. Le livre fondateur, riche en études de cas."],
      ["Accessible", "Benjamin Coriat (dir.), Le Retour des communs, 2015, sur les prolongements contemporains."],
      ["Intermédiaire", "Garrett Hardin, « The Tragedy of the Commons », Science, 1968, et son « Extensions of “The Tragedy of the Commons” », Science, 1998."],
      ["Intermédiaire", "Elinor Ostrom, « Au-delà des marchés et des États », discours du prix Nobel, 2009."],
      ["Recherche", "Elinor Ostrom, James Walker et Roy Gardner, « Covenants with and without a Sword: Self-Governance Is Possible », American Political Science Review, 1992 ; H. Scott Gordon, « The Economic Theory of a Common-Property Resource: The Fishery », Journal of Political Economy, 1954."]
    ],
    decouvrir: {
      questions: [
        { q: "Dans l’image du pâturage de Hardin, pourquoi chaque berger ajoute-t-il des vaches ?",
          o: ["Parce qu’il garde le profit de sa vache et partage les dégâts avec tous", "Parce que l’herbe repousse très vite et ne risque pas de manquer", "Parce que l’État l’y oblige afin d’augmenter la production de viande", "Parce que les vaches coûtent très peu et ne demandent aucun entretien"], c: 0,
          e: "Le gain est privé, le coût est collectif : c’est la tragédie des communs." },
        { q: "Qu’a découvert Elinor Ostrom en étudiant des centaines de cas réels ?",
          o: ["Que de nombreuses communautés gèrent leurs ressources grâce à des règles communes", "Que seule la privatisation des ressources permet de les protéger durablement", "Que seul l’État est capable de gérer une ressource commune de façon durable", "Que les ressources communes finissent par disparaître, quelles que soient les règles"], c: 0,
          e: "Règles communes, surveillance mutuelle et sanctions progressives sont les clés du succès." }
      ],
      duree: 5,
      html: `
<h3>La morue disparue</h3>
<p>Au large du Canada, la pêche à la morue a nourri des générations de pêcheurs pendant cinq siècles. En 1992, le stock s’effondre et la pêche est interdite, emportant des dizaines de milliers d’emplois. Comment des pêcheurs qui vivaient de cette ressource ont-ils pu la détruire ?</p>
<h3>La tragédie des communs</h3>
<p>En 1968, le biologiste Garrett Hardin propose une explication. Imaginez un pâturage ouvert à tous. Chaque berger qui ajoute une vache en garde tout le profit, mais les dégâts du surpâturage sont partagés entre tous. Chacun ajoute donc des vaches, et le pâturage est détruit. Pour Hardin, il n’y a que deux solutions : diviser la ressource en propriétés privées, ou la confier à l’État.</p>
<h3>La réponse d’Ostrom</h3>
<p><a href="#eco-ostrom">Elinor Ostrom</a>, prix Nobel 2009, a étudié des centaines de cas réels. Elle a découvert que de nombreuses communautés gèrent très bien leurs ressources communes depuis des siècles, sans privatisation ni État. À Törbel, en Valais, les villageois gèrent leurs alpages depuis le Moyen Âge : personne ne peut y envoyer plus de vaches qu’il ne peut en nourrir l’hiver. Leur secret, ce sont des règles décidées ensemble, une surveillance mutuelle et des sanctions progressives.</p>
${principes}
<h3>À retenir</h3>
<p>Les ressources partagées ne sont pas condamnées, mais elles ont besoin de règles adaptées. Il n’existe pas de solution unique : selon les cas, la communauté, le marché ou l’État peuvent être les mieux placés. La notice complète présente les preuves et les débats.</p>`,
      quiz: [0, 3]
    },
    resumes: {
      depart: "L’effondrement de la morue de Terre-Neuve en 1992.",
      raisonnement: "Six étapes : définition, tragédie, renouvellement, solutions classiques, troisième voie, pas de panacée.",
      preuves: "Des centaines de cas de terrain, les expériences de laboratoire, les gangs du homard.",
      cas: "Törbel et les alpages valaisans, l’Islande et ses quotas, les communs de la connaissance.",
      objections: "Changer d’échelle, communs excluants, efficacité des marchés, portée des principes.",
      ecoles: "Aristote, Gordon et Scott, Hardin, Coase, Hayek, les mouvements des communs.",
      source: "Hardin, 1968, et sa propre correction de 1998.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
})();
