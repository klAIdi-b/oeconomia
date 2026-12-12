/* Œconomia — notices longues, lot 4 (a) : valeur-travail, prix naturel */
(function () {
  const T = 'style="fill:var(--ink); font:600 13px Geist, sans-serif"';
  const S = 'style="fill:var(--ink-soft); font:500 11.5px Geist, sans-serif"';
  const M = 'style="fill:var(--ink-soft); font:500 11px \'Geist Mono\', monospace"';
  const fig = (h, body, caption, label) => `<figure class="schema"><svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;

  /* =====================================================================
     17. VALEUR-TRAVAIL
     ===================================================================== */
  const incorporé = fig(250, `
    <rect x="20" y="40" width="170" height="60" rx="10" style="fill:var(--card); stroke:var(--gold)"/>
    <text x="105" y="66" text-anchor="middle" ${T}>Travail passé</text><text x="105" y="86" text-anchor="middle" ${S}>forger le filet : 6 h</text>
    <rect x="20" y="140" width="170" height="60" rx="10" style="fill:var(--card); stroke:var(--gold)"/>
    <text x="105" y="166" text-anchor="middle" ${T}>Usure du filet</text><text x="105" y="186" text-anchor="middle" ${S}>1/10 par journée = 0,6 h</text>
    <rect x="235" y="90" width="170" height="60" rx="10" style="fill:var(--card); stroke:var(--note)"/>
    <text x="320" y="116" text-anchor="middle" ${T}>Travail direct</text><text x="320" y="136" text-anchor="middle" ${S}>une journée de pêche : 8 h</text>
    <rect x="450" y="80" width="170" height="80" rx="10" style="fill:var(--note-soft); stroke:var(--note)"/>
    <text x="535" y="108" text-anchor="middle" ${T}>Valeur du poisson</text><text x="535" y="130" text-anchor="middle" style="fill:var(--note); font:700 14px 'Geist Mono', monospace">8 + 0,6 = 8,6 h</text>
    <line x1="190" y1="170" x2="232" y2="128" style="stroke:var(--ink-soft); stroke-width:1.5"/>
    <line x1="405" y1="120" x2="447" y2="120" style="stroke:var(--ink-soft); stroke-width:1.5"/>
    <line x1="105" y1="100" x2="105" y2="138" style="stroke:var(--line); stroke-dasharray:4 3"/>
    <text x="20" y="232" ${S}>Chez Ricardo, un bien incorpore le travail direct et la part usée du travail passé contenu dans les outils.</text>`,
    "Le calcul de la valeur-travail incorporée, sur un exemple simple inspiré de Ricardo (chiffres illustratifs).",
    "Schéma du travail direct et indirect incorporé dans un poisson");

  const transfo = fig(300, (() => {
    const rows = [["Industrie I", 80, 20], ["Industrie II", 50, 50], ["Industrie III", 20, 80]];
    let s = `<text x="20" y="24" ${T}>Le problème de la transformation (exemple chiffré, taux de plus-value de 100 %)</text>`;
    const cols = ["Branche", "Capital constant", "Salaires", "Plus-value", "Valeur", "Prix de prod."];
    const xs = [24, 150, 260, 350, 450, 540];
    s += `<rect x="16" y="40" width="608" height="30" rx="6" style="fill:var(--paper-2)"/>`;
    cols.forEach((c, i) => (s += `<text x="${xs[i]}" y="60" ${T}>${c}</text>`));
    let C = 0, V = 0;
    rows.forEach(([n, c, v], k) => {
      const y = 98 + k * 34, val = c + v + v; C += c; V += v;
      s += `<text x="${xs[0]}" y="${y}" ${T}>${n}</text>`;
      [c, v, v, val, (c + v) * 1.5].forEach((x, i) => (s += `<text x="${xs[i + 1]}" y="${y}" style="fill:${i === 4 ? "var(--plum)" : i === 3 ? "var(--note)" : "var(--ink-soft)"}; font:600 12.5px 'Geist Mono', monospace">${x}</text>`));
    });
    s += `<line x1="16" y1="182" x2="624" y2="182" style="stroke:var(--line)"/>`;
    s += `<text x="${xs[0]}" y="206" ${T}>Total</text>`;
    [C, V, V, C + 2 * V, (C + V) * 1.5].forEach((x, i) => (s += `<text x="${xs[i + 1]}" y="206" style="fill:var(--ink); font:700 12.5px 'Geist Mono', monospace">${x}</text>`));
    s += `<text x="20" y="244" ${S}>Taux de profit moyen = plus-value totale / capital total = 150 / 300 = 50 %. La concurrence égalise les profits :</text>`;
    s += `<text x="20" y="262" ${S}>chaque branche vend à (capital + salaires) × 1,5 : les prix (150) s’écartent des valeurs (120 à 180),</text>`;
    s += `<text x="20" y="280" ${S}>mais la somme des prix égale la somme des valeurs (450) et la somme des profits égale celle des plus-values (150).</text>`;
    return s;
  })(), "Exemple construit sur le modèle du livre III du Capital. C’est cette « transformation » des valeurs en prix de production que Böhm-Bawerk jugera contradictoire en 1896.", "Tableau en trois branches comparant valeurs et prix de production");

  OEC.notices["valeur-travail"] = {
    essentiel: [
      "La théorie de la valeur-travail affirme que la valeur d’échange d’un bien dépend de la quantité de travail nécessaire pour le produire, y compris le travail passé incorporé dans les outils et les matières.",
      "Esquissée par Locke et Smith, systématisée par Ricardo, elle devient chez Marx le fondement d’une théorie de l’exploitation. Elle se heurte cependant à une difficulté majeure : les prix réels ne sont pas proportionnels aux quantités de travail quand les industries utilisent des proportions différentes de capital.",
      "La révolution marginaliste l’a remplacée dans l’économie dominante par une théorie fondée sur l’utilité et la rareté. Elle reste discutée chez les économistes marxistes et sraffaiens, et la question qu’elle posait, ce que vaut le travail, n’a pas disparu."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : le castor et le daim", html: `
<p>Au chapitre 6 de la Richesse des nations, Adam <a href="#eco-smith">Smith</a> imagine une nation de chasseurs. S’il faut ordinairement deux fois plus de travail pour tuer un castor que pour tuer un daim, un castor devrait naturellement s’échanger contre deux daims. Personne, en effet, ne céderait un castor contre un seul daim, puisqu’il lui suffirait de chasser lui-même le daim pour l’obtenir à moindre peine. Dans une société simple, sans capital ni propriété foncière, le travail semble donc la mesure naturelle de la valeur des choses.</p>
<p>L’idée n’est pas neuve. Dès 1690, John Locke justifie la propriété par le travail. En mêlant son travail à la terre, explique-t-il, l’homme en fait sa propriété. William Petty cherchait déjà une mesure commune de la valeur dans le travail et la terre. Mais c’est l’économie politique classique, de Smith à Ricardo, qui fait du travail le principe central de la valeur, avant que <a href="#eco-marx">Marx</a> n’en tire les conséquences les plus radicales.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Deux définitions chez Smith</h4>
<p>Smith hésite entre deux idées. Tantôt la valeur d’un bien est la quantité de travail <i>incorporée</i> dans sa production ; tantôt c’est la quantité de travail qu’il permet de <i>commander</i>, c’est-à-dire d’acheter. Dans une société de chasseurs, les deux coïncident. Mais dès que le capital et la terre sont appropriés, le produit doit aussi payer un profit à celui qui a avancé le capital et une rente au propriétaire de la terre. Le bien vaut alors davantage que le travail qu’il a coûté. Smith en conclut que la valeur-travail ne vaut que pour l’« état primitif ». Pour la société moderne, il lui préfère une théorie du coût de production, où le prix additionne salaire, profit et rente.</p>
<h4>2. Ricardo : le travail incorporé, direct et indirect</h4>
<p>Au chapitre 1 de ses Principes (1817), <a href="#eco-ricardo">Ricardo</a> rejette cette conclusion. Pour lui, la valeur d’un bien dépend de la quantité totale de travail nécessaire pour le produire, y compris le travail passé contenu dans les outils, les machines et les bâtiments. Ceux-ci transmettent leur valeur au produit peu à peu, à mesure qu’ils s’usent. Ainsi, le pêcheur qui utilise un filet incorpore dans son poisson à la fois son travail du jour et une part du travail qui a servi à fabriquer le filet.</p>
${incorporé}
<h4>3. La difficulté du capital</h4>
<p>Ricardo voit pourtant surgir un problème. Supposons deux industries qui emploient autant de travail l’une que l’autre, mais la première avec beaucoup de machines durables, la seconde presque sans. Or la concurrence égalise les taux de profit. Les capitaux quittent les branches peu rentables pour les plus rentables, jusqu’à ce que chaque franc investi rapporte à peu près autant partout. L’industrie qui utilise beaucoup de machines doit donc vendre plus cher pour rémunérer son capital, plus important et plus longtemps immobilisé. Les prix s’écartent alors des quantités de travail. Ricardo juge ces écarts faibles en pratique. En 1958, l’économiste George Stigler parlera d’une « théorie de la valeur-travail à 93 % », manière de dire que, selon Ricardo lui-même, le travail explique l’essentiel des prix. Sur le plan théorique, en revanche, Ricardo n’a jamais trouvé de solution, et il cherchait encore une « mesure invariable de la valeur » au moment de sa mort.</p>
<h4>4. Marx : le travail socialement nécessaire</h4>
<p>Marx reprend la théorie en la précisant. Un producteur maladroit ne crée pas plus de valeur en y passant plus de temps. Ce qui compte, c’est le travail « socialement nécessaire », c’est-à-dire réalisé dans les conditions moyennes de productivité de l’époque. Le travail qualifié compte comme un multiple du travail simple. Et surtout, Marx distingue le travail de la <a href="#c-plus-value">force de travail</a>, c’est-à-dire la capacité de travailler, que le salarié vend pour un jour ou un mois. Le salaire paie cette capacité, mais le salarié travaille plus longtemps qu’il ne faut pour produire l’équivalent de son salaire. Le profit s’explique alors, chez Marx, comme du travail non payé.</p>
<h4>5. Le problème de la transformation</h4>
<p>Au livre III du Capital, Marx affronte à son tour la difficulté qu’avait vue Ricardo. Pour lui, seul le travail vivant, celui des salariés, crée de la plus-value, par opposition au travail passé contenu dans les machines. Les industries qui emploient beaucoup de salariés et peu de machines devraient donc être plus rentables, ce qui contredit l’égalisation des taux de profit. Sa réponse est que les marchandises ne se vendent pas à leur valeur, mais à des « prix de production », égaux au coût plus un profit moyen. La plus-value totale est redistribuée entre branches au prorata du capital avancé, c’est-à-dire des sommes engagées en machines, matières et salaires. Au total, la somme des prix égale la somme des valeurs, et la somme des profits celle des plus-values.</p>
${transfo}
<h4>6. La controverse</h4>
<p>En 1896, l’Autrichien Eugen von Böhm-Bawerk publie « Karl Marx et la clôture de son système ». Il y soutient que, si les prix s’écartent des valeurs, la valeur ne sert plus à expliquer les prix, et que le livre III contredit le livre I. En 1907, Ladislaus von Bortkiewicz montre que Marx a oublié de transformer aussi les coûts des intrants, les biens achetés pour produire comme l’acier ou l’énergie. Marx les compte à leur valeur alors qu’ils sont eux-mêmes achetés à leur prix de production. Bortkiewicz propose une correction mathématique, mais une fois le calcul corrigé, les deux égalités de Marx ne peuvent plus, en général, être vérifiées en même temps. Le débat traverse tout le XXe siècle. En 1971, Paul <a href="#eco-samuelson">Samuelson</a> conclut que le détour par les valeurs est inutile pour expliquer les prix. Les défenseurs contemporains de Marx proposent d’autres interprétations, dites « temporelles » ou « nouvelle interprétation ».</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Prix et quantités de travail</h4>
<p>Les tableaux entrées-sorties décrivent ce que chaque branche achète aux autres. Ils permettent donc de calculer la quantité totale de travail, direct et indirect, incorporée dans la production de chaque secteur, et de la comparer aux prix. Plusieurs économistes, comme Anwar Shaikh ou Paul Cockshott et Allin Cottrell, trouvent une corrélation très élevée entre ces quantités de travail et les prix observés, souvent supérieure à 0,9 (sur une échelle de 0, aucun lien, à 1, un lien parfait). Leurs critiques répondent que cette corrélation est en partie artificielle, car les grandes branches ont à la fois des prix totaux et des quantités de travail élevés ; une fois cet effet de taille corrigé, la relation est beaucoup moins nette.</p>
<h4>Le retour de Ricardo par Sraffa</h4>
<p>En 1960, Piero Sraffa, ancien ami de Keynes et éditeur des œuvres de Ricardo, publie Production de marchandises par des marchandises. Il montre qu’on peut déterminer les prix et la répartition à partir des seules conditions techniques de production et d’une variable de répartition (le salaire ou le taux de profit), sans recourir ni à l’utilité ni à la valeur-travail. Il construit une « marchandise étalon », réponse au vieux rêve ricardien d’une mesure invariable. Son livre ouvre une tradition néo-ricardienne qui critique à la fois l’économie marginaliste et la théorie de la valeur de Marx.</p>
<h4>Ce que retient l’économie dominante</h4>
<p>Depuis les années 1870, l’économie dominante explique les prix par l’offre et la demande, la valeur par l’<a href="#c-utilite-marginale">utilité marginale</a> et la rareté, et la rémunération du travail par sa productivité marginale. Le travail y devient un facteur de production parmi d’autres, sans statut particulier dans la formation de la valeur.</p>` }
    ],
    cas: [
      { titre: "Les bons de travail de Robert Owen", html: `
<p>En 1832, le réformateur gallois Robert Owen ouvre à Londres la « National Equitable Labour Exchange ». Les artisans y déposent leurs produits, estimés en heures de travail, et reçoivent en échange des bons de travail avec lesquels ils peuvent acheter d’autres produits déposés. L’idée applique directement la valeur-travail : échanger les biens selon le temps qu’ils ont coûté, sans profit ni intermédiaire. L’expérience attire d’abord du monde, puis s’effondre en 1834. Les produits demandés partent vite, les produits peu demandés s’accumulent, et le temps nécessaire à chaque fabrication se révèle très difficile à évaluer. Marx jugera ces tentatives utopiques, car selon lui le problème n’est pas la monnaie, mais les rapports de production.</p>` },
      { titre: "La Zeitvorsorge de Saint-Gall", html: `
<p>Les banques de temps, apparues dans de nombreux pays depuis les années 1980, reprennent une idée voisine : chaque heure de service rendu vaut une heure de service reçu, quelle que soit sa nature. À Saint-Gall, la Zeitvorsorge, soutenue par la ville depuis 2012, permet à des retraités en bonne santé d’aider des personnes âgées dans leurs tâches quotidiennes. Ils accumulent ainsi des heures qu’ils pourront utiliser plus tard, le jour où ils auront eux-mêmes besoin d’aide. Ces dispositifs fonctionnent pour des services de proximité, où le temps est une mesure acceptée de tous. Mais ils montrent aussi les limites de l’idée, car on les applique rarement à des services très qualifiés, dont l’heure vaudrait beaucoup plus sur le marché.</p>` },
      { titre: "La planification soviétique", html: `
<p>Les économies planifiées de type soviétique se réclamaient de Marx, mais elles n’ont jamais fixé leurs prix selon la valeur-travail. Les prix étaient fixés administrativement, souvent selon le coût moyen plus une marge, avec des subventions massives pour les biens de première nécessité et des prix élevés pour les biens jugés de luxe. Dans les années 1960, les débats des économistes soviétiques, autour de Leonid Kantorovitch, prix Nobel 1975, portent au contraire sur l’introduction de prix reflétant la rareté des ressources. Ces prix ressemblent davantage aux « prix fictifs » de l’économie marginaliste, calculés pour refléter la rareté des ressources en l’absence de marché, qu’à la théorie de Marx.</p>` }
    ],
    objections: `
<h4>1. La valeur sans rareté</h4>
<p>Une bouteille de vin qui vieillit en cave prend de la valeur sans travail supplémentaire ; un tableau de maître se vend des millions bien qu’il n’ait coûté que quelques mois de travail ; une perle trouvée par hasard vaut autant qu’une perle cherchée longtemps. Les marginalistes en concluent que la valeur dépend du désir et de la rareté, non du travail.</p>
<h4>2. Le travail hétérogène</h4>
<p>Pour ramener une heure de chirurgien et une heure de manœuvre à une même unité, il faut un taux de conversion. Marx propose de compter le travail qualifié comme un multiple du travail simple, mais ce multiple semble devoir être déduit des salaires, c’est-à-dire des prix que la théorie devait expliquer.</p>
<h4>3. La transformation</h4>
<p>Le problème de la transformation reste la principale difficulté logique : si les prix ne sont pas proportionnels aux valeurs, à quoi sert le détour par les valeurs ? Les défenseurs de la théorie y voient une question de niveau d’analyse. Selon eux, la valeur explique la répartition globale plutôt que les prix individuels.</p>
<h4>4. Le temps et le capital</h4>
<p>Böhm-Bawerk insiste sur le rôle du temps : un bien disponible aujourd’hui vaut plus qu’un bien disponible demain. Pour lui, le profit rémunère cette attente, indépendamment de toute exploitation. Les marxistes répondent que l’attente ne produit rien par elle-même.</p>`,
    ecoles: `
<p><b>John Locke</b> fonde la propriété sur le travail (1690), ce qui donne à la valeur-travail une dimension morale.</p>
<p><b><a href="#eco-smith">Smith</a></b> l’esquisse pour l’état primitif et adopte ensuite une théorie du coût de production.</p>
<p><b><a href="#eco-ricardo">Ricardo</a></b> la systématise et en voit les limites.</p>
<p><b><a href="#eco-marx">Marx</a></b> en fait le fondement d’une théorie de l’exploitation et des crises.</p>
<p><b><a href="#eco-say">Say</a></b> et les marginalistes, Jevons, Menger, <a href="#eco-walras">Walras</a>, fondent la valeur sur l’utilité et la rareté.</p>
<p><b>Piero Sraffa</b> renoue avec les classiques sans passer par la valeur-travail et nourrit la critique de <a href="#eco-robinson">Joan Robinson</a>.</p>`,
    source: {
      titre: "Adam Smith, La Richesse des nations, 1776, livre I, chapitre 6",
      texte: "Dans cet état primitif de la société qui précède l’accumulation des capitaux et l’appropriation du sol, la seule circonstance qui puisse fournir quelque règle pour les échanges paraît être la quantité de travail nécessaire pour acquérir les différents objets. Si, par exemple, dans une nation de chasseurs, il en coûte habituellement deux fois plus de travail pour tuer un castor que pour tuer un daim, naturellement un castor s’échangera contre deux daims.",
      notes: `
<p><b>Le contexte.</b> Le passage ouvre le chapitre sur les « parties constituantes du prix ». Smith commence par une société imaginaire, sans capital ni propriété foncière, pour mieux montrer ce qui change ensuite.</p>
<p><b>La restriction décisive.</b> « Cet état primitif » : pour Smith, la règle du travail ne vaut que dans cette société. Dès que le capital et la terre sont appropriés, le prix doit aussi payer profit et rente. C’est exactement ce que Ricardo contestera.</p>
<p><b>Un exemple devenu célèbre.</b> Le castor et le daim sont repris par Ricardo, puis par Marx et par tous les manuels d’histoire de la pensée. L’exemple montre aussi la limite de la théorie : il suppose un seul facteur de production, et des chasseurs libres de choisir leur gibier.</p>`
    },
    quiz: [
      { q: "Dans l’exemple de Smith, pourquoi un castor s’échange-t-il contre deux daims ?",
        o: ["Parce que les castors sont plus utiles aux chasseurs que les daims", "Parce qu’il faut deux fois plus de travail pour tuer un castor", "Parce que les daims sont plus nombreux que les castors dans la forêt", "Parce que la viande de castor est plus rare sur les marchés de la colonie"], c: 1,
        e: "Dans une société sans capital ni rente, les biens s’échangent selon le travail nécessaire pour les obtenir ; personne n’accepterait un échange moins favorable que ce qu’il obtiendrait en chassant lui-même." },
      { q: "Qu’ajoute Ricardo à la définition de Smith ?",
        o: ["La valeur dépend avant tout de l’utilité qu’en retire l’acheteur", "La valeur inclut aussi le travail passé incorporé dans les outils", "La valeur dépend de la rente versée au propriétaire de la terre", "La valeur dépend de l’offre et de la demande à chaque instant sur le marché"], c: 1,
        e: "Le bien incorpore le travail direct et la part de travail indirect transmise par l’usure des moyens de production." },
      { q: "Qu’est-ce que le « travail socialement nécessaire » chez Marx ?",
        o: ["Le travail que l’État impose pour les besoins de toute la société", "Le travail requis dans les conditions moyennes de productivité de l’époque", "Le travail effectué dans les services publics et financé par l’impôt", "Le temps de travail que le salarié fournit sans être payé"], c: 1,
        e: "Un producteur lent ne crée pas plus de valeur : seul compte le temps moyen nécessaire avec les techniques courantes." },
      { q: "En quoi consiste le problème de la transformation ?",
        o: ["Expliquer comment le travail des ouvriers se transforme en capital productif", "Expliquer comment des valeurs-travail deviennent des prix qui égalisent les profits", "Expliquer comment convertir les valeurs d’une monnaie en celles d’une autre", "Expliquer comment un pays passe d’une économie agricole à une économie industrielle"], c: 1,
        e: "Si seul le travail crée de la plus-value mais que les profits s’égalisent, les prix doivent s’écarter des valeurs ; la cohérence de ce passage est contestée depuis Böhm-Bawerk." },
      { q: "Pourquoi la National Equitable Labour Exchange d’Owen a-t-elle échoué ?",
        o: ["Parce que la police l’a fermée après des plaintes de commerçants de Londres", "Parce que les produits peu demandés s’accumulaient, sans demande pour les acheter", "Parce que les bons de travail étaient falsifiés et ne valaient plus rien", "Parce que les produits échangés étaient surtout des denrées périssables"], c: 1,
        e: "Évaluer les biens en heures de travail ignore la demande : les produits recherchés disparaissaient vite, les autres s’entassaient." }
    ],
    transfert: { q: "Un tableau peint en deux heures se vend aux enchères beaucoup plus cher qu’une table qui a demandé quarante heures de travail. Qu’en conclurait un économiste marginaliste ?",
      o: ["Que le prix du tableau est une erreur du marché qu’il faudrait corriger", "Que la valeur dépend du désir qu’on a du bien et de sa rareté, non du travail", "Que le travail du peintre vaut vingt fois plus que celui du menuisier", "Que la table aurait dû être vendue vingt fois plus cher que le tableau"], c: 1,
      e: "C’est l’une des raisons pour lesquelles la plupart des économistes ont abandonné la valeur-travail à partir des années 1870." },
    ouverte: {
      q: "Une heure d’infirmière, d’enseignante et de banquier d’affaires sont rémunérées très différemment dans la plupart des pays. La théorie de la valeur-travail permet-elle de dire si ces écarts sont justes ?",
      r: "La valeur-travail, au sens de Marx, compterait le travail qualifié comme un multiple du travail simple, en fonction notamment du temps de formation ; elle pourrait justifier certains écarts, mais difficilement ceux observés, qui dépassent de loin les différences de formation. L’économie marginaliste répond que les salaires reflètent la productivité marginale et la rareté des compétences, ce qui expliquerait les écarts sans juger de leur justice. Plusieurs économistes contemporains objectent que les salaires dépendent aussi du pouvoir de négociation, des institutions et de la valeur sociale du travail, que le marché mesure mal, comme l’a montré la pandémie en révélant l’importance de métiers peu payés. Aucune théorie de la valeur ne tranche à elle seule la question morale ; elles aident à distinguer ce qui relève de la productivité, de la rareté et du rapport de force."
    },
    lectures: [
      ["Accessible", "Robert Heilbroner, Les Grands Économistes, chapitres sur Smith, Ricardo et Marx."],
      ["Accessible", "Karl Marx, Salaire, prix et profit, 1865, l’exposé le plus simple de sa théorie de la valeur."],
      ["Intermédiaire", "David Ricardo, Principes de l’économie politique et de l’impôt (1817), chapitre 1."],
      ["Intermédiaire", "Mark Blaug, La Pensée économique, chapitres sur Ricardo et Marx."],
      ["Recherche", "Eugen von Böhm-Bawerk, Karl Marx and the Close of His System, 1896 ; Piero Sraffa, Production de marchandises par des marchandises, 1960 ; Paul Samuelson, « Understanding the Marxian Notion of Exploitation », Journal of Economic Literature, 1971."]
    ],
    decouvrir: {
      questions: [
        { q: "Selon Ricardo, que contient un poisson, en plus du travail du pêcheur ?",
          o: ["Une part de la valeur de la mer où le poisson a grandi", "Une part du travail qui a servi à fabriquer son filet", "Une part du prix que le marché fixera lors de la vente", "Rien d’autre que le travail du pêcheur le jour de la pêche"], c: 1,
          e: "Tout bien incorpore du travail direct et du travail passé." },
        { q: "Quelle difficulté la théorie de la valeur-travail rencontre-t-elle avec les prix réels ?",
          o: ["Ils varient avec les modes et les goûts, ce qui rend le travail sans importance", "Ils s’écartent des quantités de travail, car le capital doit aussi être rémunéré", "Ils sont fixés par l’État et ne reflètent donc pas le travail fourni", "Ils changent trop vite pour qu’on puisse mesurer le travail qu’ils contiennent"], c: 1,
          e: "Les entreprises qui utilisent beaucoup de machines doivent aussi verser un profit sur leur capital." }
      ],
      duree: 5,
      html: `
<h3>Le castor et le daim</h3>
<p>Imaginez une tribu de chasseurs. S’il faut deux fois plus de temps pour attraper un castor qu’un daim, personne n’échangera un castor contre un seul daim : il vaudrait mieux chasser le daim soi-même. Un castor vaudra donc deux daims. Cet exemple d’Adam <a href="#eco-smith">Smith</a> résume une idée centrale de l’économie classique : la valeur d’un bien dépend du <b>travail</b> qu’il a fallu pour le produire.</p>
<h3>Le travail visible et le travail caché</h3>
<p>David <a href="#eco-ricardo">Ricardo</a> précise l’idée. Un poisson ne contient pas seulement le travail du pêcheur, mais aussi une part du travail qui a servi à fabriquer son filet. Tout bien incorpore du travail direct et du travail passé.</p>
${incorporé}
<h3>De Ricardo à Marx</h3>
<p>Karl <a href="#eco-marx">Marx</a> utilise cette théorie pour expliquer le profit : si seul le travail crée de la valeur, le profit du patron vient du travail que l’ouvrier fournit sans être payé. Mais une difficulté apparaît : les prix réels ne correspondent pas exactement aux quantités de travail, car les entreprises qui utilisent beaucoup de machines doivent aussi rémunérer leur capital.</p>
<h3>À retenir</h3>
<p>À partir des années 1870, la plupart des économistes abandonnent cette théorie : pour eux, la valeur dépend du désir qu’on a d’un bien et de sa rareté. Mais la question posée par la valeur-travail, ce que vaut le travail et comment on le rémunère, reste au cœur des débats. La notice complète présente le raisonnement et les controverses.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "Le castor et le daim de Smith, et la propriété selon Locke.",
      raisonnement: "Six étapes, de Smith à Ricardo, Marx et le problème de la transformation.",
      preuves: "Prix et quantités de travail, le retour de Ricardo par Sraffa, l’économie dominante.",
      cas: "Les bons de travail d’Owen, la Zeitvorsorge de Saint-Gall, la planification soviétique.",
      objections: "La rareté, le travail hétérogène, la transformation, le temps et le capital.",
      ecoles: "Locke, Smith, Ricardo, Marx, les marginalistes, Sraffa et Robinson.",
      source: "Smith, 1776 : la règle du travail dans l’état primitif.",
      quiz: "Six questions corrigées et une question sur les écarts de salaires.",
      lectures: "Cinq lectures classées par niveau."
    }
  };

  /* =====================================================================
     18. PRIX NATUREL ET PRIX DE MARCHÉ
     ===================================================================== */
  const gravitation = fig(290, (() => {
    const L = 60, R = 610, mid = 150, amp = 90;
    let s = `<line x1="${L}" y1="${mid}" x2="${R}" y2="${mid}" style="stroke:var(--gold); stroke-width:2; stroke-dasharray:7 5"/>`;
    s += `<text x="${R}" y="${mid + 30}" text-anchor="end" style="fill:var(--gold); font:700 12px Geist, sans-serif">prix naturel (coût de production)</text>`;
    const p = []; for (let x = 0; x <= 1; x += 0.005) { const y = mid - amp * Math.exp(-2.2 * x) * Math.sin(x * 18); p.push((L + x * (R - L)) + "," + y); }
    s += `<polyline points="${p.join(" ")}" style="fill:none; stroke:var(--note); stroke-width:2.5"/>`;
    s += `<text x="${L + 50}" y="${mid - 82}" style="fill:var(--note); font:600 12px Geist, sans-serif">prix de marché</text>`;
    s += `<text x="${L + 160}" y="${mid - 98}" ${S}>pénurie : profits élevés,</text><text x="${L + 160}" y="${mid - 84}" ${S}>les capitaux affluent</text>`;
    s += `<text x="${L + 170}" y="${mid + 96}" ${S}>excès d’offre : pertes,</text><text x="${L + 170}" y="${mid + 110}" ${S}>les capitaux se retirent</text>`;
    s += `<text x="${L}" y="24" ${T}>La gravitation du prix de marché autour du prix naturel (schéma)</text>`;
    s += `<text x="${R}" y="${mid + 125}" text-anchor="end" ${M}>temps →</text>`;
    return s;
  })(), "Schéma sans données de la gravitation décrite par Smith. Quand le prix dépasse le coût, l’offre augmente ; quand il passe en dessous, elle diminue. Les écarts se réduisent si les capitaux se déplacent librement et si les coûts restent constants.", "Courbe oscillante qui converge vers une ligne horizontale");

  OEC.notices["prix-naturel"] = {
    essentiel: [
      "Chez Adam Smith, le prix d’un bien observé un jour donné, son prix de marché, dépend du rapport entre la quantité offerte et la demande. Mais il fluctue autour d’un prix naturel, qui couvre tout juste les salaires, les profits et les rentes aux taux ordinaires.",
      "Le mécanisme de rappel est la concurrence : si le prix dépasse le prix naturel, les profits élevés attirent capitaux et travailleurs, l’offre augmente et le prix baisse ; dans le cas inverse, ils se retirent.",
      "Cette idée de gravitation a été reprise par Ricardo et Marx, puis transformée par Marshall en équilibre de longue période. Elle suppose la libre circulation des capitaux et des coûts stables, conditions que les monopoles, les rendements croissants et les cycles de production viennent souvent contredire."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : le deuil public et le prix du drap noir", html: `
<p>Au chapitre 7 de la Richesse des nations, Adam <a href="#eco-smith">Smith</a> prend un exemple précis. Lors d’un deuil public, après la mort d’un membre de la famille royale, chacun a besoin de drap noir en même temps, et son prix monte brusquement. Les marchands qui en possèdent des stocks font de beaux profits ; les tailleurs, très demandés, voient leurs salaires augmenter. Mais l’embellie ne dure pas. Quelques mois plus tard, le deuil terminé, le prix du drap noir revient à son niveau habituel, et c’est celui du drap de couleur qui a baissé pendant ce temps.</p>
<p>Derrière ces secousses de court terme, Smith discerne un niveau de référence vers lequel les prix reviennent toujours, et qu’il appelle le « prix naturel ». Qu’est-ce qui fixe ce niveau, et comment les prix y reviennent-ils ? C’est l’un des premiers grands problèmes de la science économique.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Les taux naturels</h4>
<p>Dans chaque société et à chaque époque, observe Smith, il existe un taux ordinaire de salaire, de profit et de rente (ce que touche le propriétaire d’une terre). Ce taux dépend de l’état général de l’économie, c’est-à-dire de la richesse ou de la pauvreté du pays, de son progrès ou de son déclin, et de ses institutions. S’il les appelle « naturels », c’est au sens où ils sont habituels, et non au sens d’une loi de la nature.</p>
<h4>2. Le prix naturel</h4>
<p>Le prix naturel d’une marchandise est celui qui suffit à payer, aux taux naturels, le salaire du travail, le profit du capital et la rente de la terre employés à la produire et à l’amener sur le marché. À ce prix, le producteur ne gagne ni plus ni moins que ce qu’il gagnerait ailleurs. Il n’a donc aucune raison d’augmenter sa production, ni de la réduire.</p>
<h4>3. Le prix de marché et la demande effective</h4>
<p>Le prix de marché est celui auquel le bien se vend effectivement. Il dépend du rapport entre la quantité offerte et la « demande effective », c’est-à-dire la demande de ceux qui sont prêts à payer le prix naturel. Un mendiant peut bien désirer un carrosse à six chevaux, mais faute de pouvoir le payer, sa demande n’est pas effective. Si l’offre est inférieure à la demande effective, les acheteurs se font concurrence et le prix monte ; si elle est supérieure, il baisse.</p>
${gravitation}
<h4>4. La gravitation</h4>
<p>Quand le prix de marché dépasse le prix naturel, les producteurs gagnent plus qu’ailleurs ; le capital et le travail affluent vers cette activité, l’offre augmente, et le prix redescend. Quand il est inférieur, ils se retirent, l’offre diminue, et le prix remonte. Le prix naturel est ainsi, selon Smith, « le prix central vers lequel gravitent continuellement les prix de toutes les marchandises ». Le verbe vient tout droit de la physique de Newton, que Smith admirait.</p>
<h4>5. Les obstacles</h4>
<p>Smith sait aussi que la gravitation peut être empêchée. Un monopole peut maintenir le prix durablement au-dessus du prix naturel en limitant l’offre. Les corporations, les lois qui restreignent l’accès aux métiers, les secrets de fabrication ont le même effet. Certains biens rares, comme les vins de terroirs exceptionnels, peuvent se vendre durablement au-dessus de leur coût. Pour Smith, le rôle de la politique économique est d’abord de supprimer ces obstacles pour laisser jouer la concurrence.</p>
<h4>6. De Ricardo à Marshall</h4>
<p><a href="#eco-ricardo">Ricardo</a> reprend la distinction et précise que le prix naturel dépend des coûts de production sur la terre la moins fertile (<a href="#c-rente">voir la rente différentielle</a>). <a href="#eco-marx">Marx</a> en fait ses « prix de production », qui égalisent les taux de profit entre branches. <a href="#eco-marshall">Marshall</a> transforme l’idée en distinguant les prix de courte période, dominés par la demande, et les prix « normaux » de longue période, où les entreprises peuvent entrer et sortir du marché. En concurrence parfaite, où de nombreuses entreprises vendent le même produit sans pouvoir influencer son prix, le prix de longue période égale le coût moyen minimal de production. Le coût moyen est le coût total divisé par la quantité produite, et la concurrence pousse chaque entreprise à produire là où il est le plus bas. On tient là la version moderne du prix naturel.</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Les cycles du porc et le théorème de la toile d’araignée</h4>
<p>Dans les années 1920, l’économiste allemand Arthur Hanau étudie le marché du porc et y observe des cycles réguliers. Quand le prix est élevé, les éleveurs augmentent leurs élevages ; un an plus tard, l’offre abondante fait chuter le prix, ils réduisent alors leur production, et le prix remonte. En 1930, l’Italien Umberto Ricci, le Néerlandais Jan Tinbergen et l’Américain Henry Schultz formalisent ce mécanisme chacun de leur côté. Le nom de « théorème de la toile d’araignée », qui vient de la forme du graphique des prix et des quantités successifs, est en général attribué à Nicholas Kaldor (1934). En 1938, l’Américain Mordecai Ezekiel en fait la synthèse. Quand la production réagit avec retard aux prix, la gravitation peut produire des oscillations persistantes, voire croissantes, au lieu d’une convergence.</p>
<h4>L’égalisation des taux de profit</h4>
<p>La gravitation suppose que les taux de profit tendent à s’égaliser entre secteurs. Les études empiriques montrent des écarts persistants : certaines industries, protégées par des brevets, des économies d’échelle (des coûts unitaires qui baissent avec la taille) ou des marques, restent durablement plus rentables. Plusieurs travaux récents, dont ceux de Jan De Loecker, Jan Eeckhout et Gabriel Unger (2020), documentent une hausse des marges des entreprises au-dessus de leurs coûts aux États-Unis. Selon eux, le prix moyen des entreprises cotées dépassait leur coût marginal d’environ 21 % en 1980 et de 61 % en 2016. Les auteurs y voient un affaiblissement de la concurrence. D’autres économistes l’expliquent surtout par la hausse des coûts fixes, comme la recherche ou les logiciels.</p>
<h4>Les grands cycles des matières premières</h4>
<p>Les marchés des matières premières offrent des illustrations spectaculaires. Entre 2021 et 2022, le prix du carbonate de lithium, indispensable aux batteries, est multiplié par plus de dix. La demande de batteries pour voitures électriques s’envole, et l’offre des mines ne suit qu’avec retard. De nouvelles mines ouvrent alors en Australie, en Amérique du Sud et en Chine. En 2023, la demande chinoise ralentit, les stocks débordent, et le prix s’effondre de plus des trois quarts. La gravitation existe, mais elle passe par des excès dans les deux sens.</p>` }
    ],
    cas: [
      { titre: "Le fret maritime pendant la pandémie", html: `
<p>En 2021, la reprise brutale de la demande de biens, les fermetures de ports en Chine et la pénurie de conteneurs font exploser le prix du transport maritime. Le coût d’un conteneur de quarante pieds entre l’Asie et l’Europe est multiplié par cinq à dix selon les routes. Les armateurs réalisent des profits records et commandent massivement de nouveaux navires. En 2023, la demande s’est calmée, la capacité a augmenté, et les tarifs sont revenus près de leur niveau d’avant la crise. On retrouve presque trait pour trait le drap noir de Smith, cette fois à l’échelle mondiale.</p>` },
      { titre: "Le prix des montres de luxe", html: `
<p>Certaines montres suisses de prestige se revendent bien au-dessus de leur prix de catalogue sur le marché secondaire, celui de la revente entre particuliers ou par des marchands d’occasion. Et les listes d’attente durent des années. Le prix de catalogue dépasse déjà largement le prix naturel au sens de Smith, c’est-à-dire le coût de fabrication avec un profit ordinaire, et le prix de revente le dépasse encore, sans que l’offre augmente pour autant. Les fabricants limitent volontairement leur production, car la rareté fait partie de la valeur de la marque. On retrouve ici les exceptions que Smith signalait déjà : le monopole et la rareté. Les biens de luxe illustrent aussi l’analyse de Veblen sur la <a href="#c-consommation-ostentatoire">consommation ostentatoire</a>.</p>` },
      { titre: "L’insuline aux États-Unis", html: `
<p>L’insuline, découverte en 1921, est un médicament ancien dont la fabrication coûte peu. Pourtant, son prix a fortement augmenté aux États-Unis dans les années 2010. Selon une étude de la RAND Corporation publiée en 2020, les prix des fabricants y étaient en 2018 environ huit fois plus élevés que dans 32 autres pays de l’OCDE, et encore près de quatre fois plus élevés une fois les remises probables déduites. Trois fabricants dominent le marché, les brevets successifs sur de nouvelles formes du produit freinent l’arrivée de copies, et des intermédiaires négocient des remises opaques. Le prix de marché reste ainsi durablement très au-dessus du prix naturel, faute d’une concurrence suffisante. Les pouvoirs publics ont fini par intervenir. Depuis 2023, ce que paient les retraités couverts par l’assurance publique est plafonné à 35 dollars par mois.</p>` }
    ],
    objections: `
<h4>1. Les rendements croissants</h4>
<p>Si les coûts baissent quand la production augmente, il n’existe plus de prix naturel unique. L’entreprise qui grandit le plus vite peut réduire ses prix et évincer les autres, si bien que le marché tend vers la concentration. En 1926, Piero Sraffa montre que la théorie de la concurrence de Marshall s’accorde mal avec les rendements croissants.</p>
<h4>2. Le pouvoir de marché</h4>
<p>Les marchés réels sont souvent dominés par quelques entreprises qui fixent leurs prix au-dessus du coût. La gravitation vers le prix naturel suppose une concurrence que la réalité ne garantit pas (<a href="#c-concurrence-imparfaite">voir monopole et oligopole</a>).</p>
<h4>3. Le temps de l’ajustement</h4>
<p>Comme le montrent les cycles du porc ou du lithium, l’ajustement peut prendre des années et produire des oscillations. Pendant ce temps, des entreprises font faillite et des travailleurs perdent leur emploi. Or la convergence à long terme ne dit rien des coûts du chemin.</p>
<h4>4. La demande compte aussi</h4>
<p>Chez Smith et Ricardo, le prix naturel dépend des coûts, et la demande ne joue que sur les écarts temporaires. Les marginalistes objectent que les coûts eux-mêmes dépendent de la demande, par l’intermédiaire du prix des facteurs de production. Si la demande de vin augmente, les vignobles deviennent plus chers à louer, et le coût du vin monte. <a href="#eco-marshall">Marshall</a> réconcilie les deux points de vue avec l’image des ciseaux, où l’offre et la demande sont les deux lames qui coupent ensemble.</p>
<h4>5. L’école autrichienne</h4>
<p>Pour <a href="#eco-hayek">Hayek</a> et les Autrichiens, l’équilibre n’est jamais atteint. Les prix y sont des signaux dans un processus permanent de découverte, et parler d’un prix naturel fixe masquerait l’essentiel, la manière dont les acteurs apprennent et corrigent leurs erreurs.</p>`,
    ecoles: `
<p><b>Les scolastiques</b> discutaient du « juste prix », que les plus subtils rattachaient déjà à l’estimation commune du marché.</p>
<p><b>Richard Cantillon</b> distinguait vers 1730 la « valeur intrinsèque » d’un bien, fondée sur la terre et le travail, et son prix de marché.</p>
<p><b><a href="#eco-smith">Smith</a></b> formule la théorie de la gravitation.</p>
<p><b><a href="#eco-ricardo">Ricardo</a> et <a href="#eco-marx">Marx</a></b> la reprennent sous les noms de prix naturel et de prix de production.</p>
<p><b><a href="#eco-marshall">Marshall</a></b> la transforme en équilibre de longue période.</p>
<p><b><a href="#eco-walras">Walras</a></b> remplace la gravitation par l’équilibre simultané de tous les marchés, atteint par tâtonnement, un processus imaginaire où les prix s’ajustent avant tout échange.</p>`,
    source: {
      titre: "Adam Smith, La Richesse des nations, 1776, livre I, chapitre 7",
      texte: "Le prix naturel est donc, pour ainsi dire, le prix central vers lequel gravitent continuellement les prix de toutes les marchandises. Différentes circonstances accidentelles peuvent quelquefois les tenir un certain temps élevés au-dessus, et quelquefois les forcer à descendre un peu au-dessous de ce prix. Mais, quels que soient les obstacles qui les empêchent de se fixer dans ce centre de repos et de permanence, ils tendent constamment vers lui.",
      notes: `
<p><b>Le vocabulaire de Newton.</b> « Graviter », « centre de repos » : Smith, qui a écrit une histoire de l’astronomie, emprunte le langage de la mécanique céleste. L’économie se présente comme la découverte d’un ordre caché derrière le désordre apparent des prix.</p>
<p><b>« Quels que soient les obstacles ».</b> Smith ne prétend pas que les prix soient toujours à leur niveau naturel ; il affirme seulement une tendance. La suite du chapitre est consacrée à ces obstacles, monopoles et privilèges.</p>
<p><b>Un héritage durable.</b> L’idée d’un équilibre vers lequel tend l’économie structure encore la plupart des modèles. Ses critiques, de Keynes aux Autrichiens, contestent justement que cette tendance soit assez forte et assez rapide pour guider l’analyse.</p>`
    },
    quiz: [
      { q: "Qu’est-ce que le prix naturel chez Smith ?",
        o: ["Le prix que fixe l’État pour protéger les consommateurs et les producteurs", "Le prix qui couvre salaires, profits et rentes aux taux ordinaires", "Le prix le plus bas auquel un producteur accepte de vendre ses biens", "Le prix moyen observé sur les marchés au cours de l’année écoulée"], c: 1,
        e: "C’est le prix qui permet de payer tous les facteurs de production à leur rémunération habituelle, sans gain ni perte exceptionnels." },
      { q: "Que se passe-t-il quand le prix de marché dépasse durablement le prix naturel dans un marché concurrentiel ?",
        o: ["Les producteurs quittent ce marché, ce qui fait encore monter le prix", "Les capitaux et le travail affluent, l’offre augmente et le prix baisse", "La demande s’effondre parce que les consommateurs refusent de payer", "L’État fixe un prix plafond pour empêcher les profits trop élevés"], c: 1,
        e: "Les profits supérieurs à la normale attirent de nouveaux producteurs jusqu’à ce que le prix revienne vers le prix naturel." },
      { q: "Qu’est-ce que la « demande effective » chez Smith ?",
        o: ["Toute envie d’un bien, même quand on n’a pas les moyens de l’acheter", "La demande de ceux qui sont prêts à payer le prix naturel", "La demande des administrations publiques pour leurs propres besoins", "La demande totale de l’économie, au sens que lui donne Keynes"], c: 1,
        e: "Le désir sans les moyens de payer ne compte pas : l’homme très pauvre qui rêve d’un carrosse à six chevaux n’exprime pas une demande effective." },
      { q: "Que montre le théorème de la toile d’araignée ?",
        o: ["Que les prix se rapprochent de leur niveau d’équilibre dès la première année", "Qu’une production qui réagit avec retard fait osciller les prix", "Que les prix agricoles sont fixés par l’État et ne bougent pas", "Que l’offre s’ajuste immédiatement aux variations des prix du marché"], c: 1,
        e: "Les éleveurs produisent selon le prix de l’année précédente, ce qui crée des cycles de surproduction et de pénurie." },
      { q: "Pourquoi certaines montres de luxe se vendent-elles durablement au-dessus de leur prix de catalogue ?",
        o: ["Parce que leurs coûts de production augmentent fortement d’une année à l’autre", "Parce que les fabricants limitent l’offre et que la rareté fait partie de leur valeur", "Parce que leur prix de catalogue n’a pas suivi l’inflation des dernières années", "Parce que les fabricants produisent davantage chaque année pour répondre à la demande"], c: 1,
        e: "C’est l’exception que Smith signalait : un monopole ou une rareté entretenue empêchent l’offre d’augmenter et le prix de redescendre." }
    ],
    transfert: { q: "Pendant une pénurie, le prix des puces électroniques s’envole et les fabricants font des profits exceptionnels. Que prévoit le raisonnement de Smith, si la concurrence joue ?",
      o: ["Les prix restent élevés, car les fabricants limitent leur production", "De nouvelles usines sont construites, l’offre augmente et les prix baissent", "La demande disparaît parce que les acheteurs renoncent aux appareils", "Les fabricants ferment leurs usines pour faire monter les prix encore plus"], c: 1,
      e: "Les profits exceptionnels attirent de nouveaux producteurs, comme dans le transport maritime après 2021." },
    ouverte: {
      q: "Pourquoi un même produit, un smartphone, un médicament ou une voiture, coûte-t-il souvent beaucoup plus cher dans certains pays que chez leurs voisins ?",
      r: "Une partie de l’écart correspond à un prix naturel plus élevé : salaires, loyers, impôts et coûts logistiques diffèrent d’un pays à l’autre, et les services liés à la vente entrent dans le prix final. Mais la gravitation vers un prix commun est freinée par plusieurs obstacles que Smith aurait reconnus : des fabricants qui fixent des prix différents selon les pays et organisent leur distribution pour empêcher les revendeurs d’acheter là où c’est moins cher, des normes ou des homologations nationales, et des droits de douane. Les médicaments en sont un exemple frappant : leur prix est souvent bien plus élevé aux États-Unis qu’en Europe, où il est négocié par les pouvoirs publics. Les importations parallèles et les achats transfrontaliers jouent le rôle de la concurrence ; le marché unique européen et des règles comme celles adoptées en Suisse en 2022 contre les prix imposés par des fournisseurs puissants cherchent à les faciliter. Le débat porte sur la part respective des coûts réels et des obstacles à la concurrence."
    },
    lectures: [
      ["Accessible", "Adam Smith, La Richesse des nations (1776), livre I, chapitre 7, un chapitre court et limpide."],
      ["Accessible", "Bernard Guerrien, Dictionnaire d’analyse économique, articles « prix naturel » et « équilibre »."],
      ["Intermédiaire", "Alfred Marshall, Principes d’économie (1890), livre V."],
      ["Intermédiaire", "Mordecai Ezekiel, « The Cobweb Theorem », Quarterly Journal of Economics, 1938."],
      ["Recherche", "Piero Sraffa, « The Laws of Returns under Competitive Conditions », Economic Journal, 1926 ; Jan De Loecker, Jan Eeckhout et Gabriel Unger, « The Rise of Market Power and the Macroeconomic Implications », Quarterly Journal of Economics, 2020."]
    ],
    decouvrir: {
      questions: [
        { q: "Pourquoi le prix du drap noir montait-il brusquement à la mort d’un membre de la famille royale ?",
          o: ["Parce que le coût de production du drap noir augmentait beaucoup d’un coup", "Parce que tout le monde portait le deuil en même temps, d’où une demande soudaine", "Parce que le roi fixait lui-même le prix du drap noir pour tout le royaume", "Parce que les tisserands étaient en grève et produisaient moins de drap"], c: 1,
          e: "Le prix de marché s’écartait du prix naturel, puis y revenait." },
        { q: "Qu’est-ce qui ramène le prix vers son niveau naturel quand un produit se vend plus cher qu’il ne coûte ?",
          o: ["L’État intervient en fixant un prix plafond pour tous les vendeurs", "De nouveaux producteurs se lancent, l’offre augmente et le prix redescend", "Les consommateurs se mettent d’accord pour ne plus acheter ce produit", "Les producteurs déjà en place baissent leurs prix pour fidéliser leurs clients"], c: 1,
          e: "C’est la « gravitation » du prix de marché autour du prix naturel." }
      ],
      duree: 5,
      html: `
<h3>Le drap noir</h3>
<p>Quand un membre de la famille royale mourait, tout le monde devait porter le deuil en même temps, et le prix du drap noir montait brusquement. Quelques mois plus tard, il revenait à son niveau habituel. Adam <a href="#eco-smith">Smith</a> se demande en 1776 ce qu’est ce « niveau habituel » vers lequel les prix reviennent toujours.</p>
<h3>Prix de marché et prix naturel</h3>
<p>Smith distingue deux prix. Le <b>prix de marché</b> est celui qu’on observe un jour donné ; il monte quand le produit manque, baisse quand il abonde. Le <b>prix naturel</b> est celui qui couvre tout juste ce que coûte la production : salaires, profits normaux et loyers. C’est le niveau autour duquel le prix de marché tourne.</p>
${gravitation}
<h3>Le retour vers l’équilibre</h3>
<p>Si un produit se vend plus cher que ce qu’il coûte, ceux qui le fabriquent gagnent beaucoup, et d’autres se lancent à leur tour ; l’offre augmente, et le prix redescend. Si le prix tombe sous le coût, des producteurs abandonnent, l’offre diminue, et le prix remonte. En 2021, le prix du transport maritime a été multiplié par cinq ou plus ; deux ans plus tard, après la construction de nouveaux navires, il était revenu presque à la normale.</p>
<h3>À retenir</h3>
<p>Cette « gravitation » ne fonctionne que si la concurrence joue. Un monopole, une rareté organisée ou des obstacles au commerce peuvent maintenir les prix durablement trop hauts. La notice complète présente les exemples et les limites de cette idée.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "Le deuil public et le prix du drap noir.",
      raisonnement: "Six étapes : taux naturels, prix naturel, demande effective, gravitation, obstacles, de Ricardo à Marshall.",
      preuves: "Les cycles du porc, l’égalisation des profits, les grands cycles des matières premières.",
      cas: "Le fret maritime, les montres de luxe, l’insuline aux États-Unis.",
      objections: "Rendements croissants, pouvoir de marché, temps de l’ajustement, demande, école autrichienne.",
      ecoles: "Scolastiques, Cantillon, Smith, Ricardo et Marx, Marshall, Walras.",
      source: "Smith, 1776 : le prix central vers lequel gravitent les prix.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
})();
