/* Œconomia — portraits longs, lot 10 (b) : Marilyn Waring, Stephanie Kelton */
(function () {
  const { T, S, M, fig, arrow, lifeline } = OEC.pfx;
  const LABELS = { cas: "Épisodes marquants", objections: "Critiques et adversaires", ecoles: "Héritiers et postérité" };
  const node = (x, y, w, h, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + h / 2 - 3}" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">${t}</text><text x="${x + w / 2}" y="${y + h / 2 + 15}" text-anchor="middle" ${S}>${sub}</text>`;

  /* =====================================================================
     MARILYN WARING
     ===================================================================== */
  const vieWaring = lifeline(1952, 2026, [
    [1952, "naissance en Nouvelle-Zélande", true], [1975, "élue députée à 23 ans", false], [1984, "élections anticipées", true], [1988, "Counting for Nothing", false],
    [1989, "doctorat", true], [1995, "film « Who’s Counting? »", false], [2018, "Still Counting", true]
  ], "Marilyn Waring, née en 1952", "Députée à vingt-trois ans, puis chercheuse, Waring a passé sa vie à demander ce que les statistiques économiques oublient de compter.");

  const compte = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>Même travail, compté ou non</text>`;
    s += node(30, 50, 270, 64, "Garder un enfant contre un salaire", "compté dans le PIB", "var(--note)");
    s += node(340, 50, 270, 64, "Garder son propre enfant", "invisible dans le PIB", "var(--serial)");
    s += node(30, 140, 270, 64, "Cuisiner dans un restaurant", "compté dans le PIB", "var(--note)");
    s += node(340, 140, 270, 64, "Cuisiner pour sa famille", "invisible dans le PIB", "var(--serial)");
    s += `<text x="320" y="240" text-anchor="middle" style="fill:var(--ink); font:700 13px Geist, sans-serif">Ce qui sépare les deux colonnes, ce n’est pas le travail, c’est le paiement.</text>`;
    s += `<text x="320" y="262" text-anchor="middle" ${S}>Et une forêt n’entre dans le PIB que lorsqu’on l’abat.</text>`;
    return s;
  })(), "D’après Counting for Nothing (1988), schéma. La comptabilité nationale ne compte que la production qui passe par un marché. Le travail domestique et les soins, assurés surtout par des femmes, restent hors des comptes, et donc souvent hors des politiques.", "Schéma comparant le travail payé et non payé dans le PIB");

  OEC.portraits["waring"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Marilyn Waring, née en 1952, ancienne députée néo-zélandaise devenue professeure, montre dans Counting for Nothing (1988) que la comptabilité nationale ignore le travail non payé, surtout celui des femmes, et la valeur de la nature.",
      "Pour elle, ce n’est pas un détail technique. Ce que les statistiques ne voient pas, les politiques publiques ne le voient pas non plus. Les budgets, les retraites et les priorités en sont faussés.",
      "Son livre est souvent tenu pour le texte fondateur de l’économie féministe, même si d’autres l’ont précédée, comme Margaret Reid, qui mesurait la production domestique dès 1934, et si la discipline s’organise surtout à partir de 1992 avec l’Association internationale pour l’économie féministe. Il a contribué à faire mesurer le travail non rémunéré dans de nombreux pays, dont la Suisse."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Marilyn Waring naît en 1952 en Nouvelle-Zélande et grandit dans la région agricole du Waikato. Diplômée en sciences politiques de l’université Victoria de Wellington en 1973, elle est élue au Parlement en 1975, à vingt-trois ans, sous l’étiquette du Parti national, de centre droit. Elle y préside la commission des dépenses publiques, et c’est là qu’elle découvre de près les comptes nationaux.</p>
<p>Députée indépendante d’esprit, elle soutient en 1984 une proposition de loi de l’opposition travailliste pour une Nouvelle-Zélande sans armes nucléaires. Le Premier ministre Robert Muldoon, qui ne dispose que d’une courte majorité, convoque alors des élections anticipées, et les perd. Waring, elle, quitte la politique.</p>
${vieWaring}
<p>Une seconde vie commence alors, dans la recherche. Elle publie en 1988 Counting for Nothing, paru aux États-Unis sous le titre If Women Counted, et obtient un doctorat en 1989. En 1995, l’Office national du film du Canada lui consacre un documentaire, « Who’s Counting? », qui fait voyager ses idées dans le monde entier. Professeure de politiques publiques à l’université de technologie d’Auckland, elle travaille aussi avec les Nations unies sur les droits humains et le travail de soin, et a siégé de 2021 à 2023 au Conseil de l’OMS sur l’économie de la santé pour tous.</p>` },
      { id: "epoque", titre: "Le monde qu’elle voulait comprendre", html: `
<p>Le système de comptabilité nationale des Nations unies, adopté en 1953 et révisé ensuite, sert à mesurer la production de tous les pays et à les comparer. C’est sur lui que s’appuient les gouvernements, les banques de développement et les organisations internationales pour fixer leurs priorités et répartir leurs aides (<a href="#c-pib">voir PIB</a>).</p>
<p>Dans les années 1970 et 1980, les mouvements féministes ont déjà dénoncé le travail domestique « invisible ». Waring prend la question par un autre bout. Elle ouvre le manuel des comptables et examine les règles elles-mêmes, ligne par ligne, pour montrer comment elles ont été écrites, par qui, et avec quelles conséquences.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. Ce que le PIB compte</h4>
<p><b>La question.</b> Que mesure vraiment le PIB ?</p>
<p><b>Son raisonnement.</b> Les comptes nationaux mesurent surtout la production vendue sur un marché, plus les services des administrations. Le travail domestique fait gratuitement pour sa famille n’y entre pas.</p>
<p><b>Un exemple.</b> Un exemple classique, dû à l’économiste Arthur Pigou, résume le problème. Qu’un homme épouse son employée de maison et qu’elle continue le même travail sans salaire, et le revenu national baisse, alors que rien n’a changé dans la maison. Marilyn Waring le reprend dans son livre If Women Counted (1988).</p>
<p><a href="#c-pib">Pour aller plus loin, la notice « PIB et ses limites » →</a></p>
<h4>2. Ce qu’il oublie</h4>
<p><b>La question.</b> Quel travail le PIB ignore-t-il ?</p>
<p><b>Son raisonnement.</b> Cuisiner, nettoyer, élever des enfants, soigner un parent malade… Ce travail, qui prend souvent plus d’heures que le travail payé, n’entre pas dans les comptes quand il est fait gratuitement pour sa famille. Et il repose en majorité sur des femmes. Quand Waring écrit, aller chercher l’eau et le bois en était aussi exclu en pratique. La révision des comptes nationaux de l’ONU, en 1993, l’a intégré, mais il reste souvent mal mesuré.</p>
<p><b>Un exemple.</b> En Suisse, l’Office fédéral de la statistique compte en 2020 plus d’heures de travail non rémunéré que de travail rémunéré.</p>
<p><a href="#c-travail-non-remunere">Pour aller plus loin, la notice « Travail non rémunéré » →</a></p>
${compte}
<h4>3. Ce qu’il compte à tort</h4>
<p><b>La question.</b> Tout ce qui augmente le PIB améliore-t-il la vie ?</p>
<p><b>Son raisonnement.</b> À l’inverse, le PIB augmente quand on abat une forêt, quand on répare les dégâts d’une marée noire ou quand on fabrique des armes. Il additionne sans les distinguer ce qui améliore la vie et ce qui la détruit, et traite la nature comme si elle ne coûtait rien.</p>
<p><b>Un exemple.</b> Après le naufrage du pétrolier Exxon Valdez en Alaska, en 1989, les milliards dépensés pour nettoyer les côtes s’ajoutent au PIB américain. La destruction de la faune et des plages, elle, n’est soustraite nulle part.</p>
<p><a href="#c-externalite">Pour aller plus loin, la notice « Externalité » →</a></p>
<h4>4. Invisible, donc absent des politiques</h4>
<p><b>La question.</b> Que devient ce qui n’est pas compté ?</p>
<p><b>Son raisonnement.</b> Pour Waring, ces conventions n’ont rien d’abstrait. Ce qui n’est pas compté ne pèse pas dans les décisions. Une coupe dans les services publics semble faire des économies, alors qu’elle reporte le travail sur les familles.</p>
<p><b>Un exemple.</b> Un puits creusé près d’un village peut épargner aux femmes des heures de marche chaque jour. Dans les comptes, ce temps gagné ne vaut rien, et le projet paraît moins rentable qu’une route qui transporte des marchandises vendues.</p>
<p><a href="#c-capabilites">Pour aller plus loin, la notice « Capabilités », qui mesure le développement autrement →</a></p>
<h4>5. Compter le temps</h4>
<p><b>La question.</b> Comment mesurer autrement l’activité humaine ?</p>
<p><b>Son raisonnement.</b> Plutôt que de coller un prix sur tout, Waring propose de mesurer le temps. Elle recommande des enquêtes sur l’emploi du temps de chacun, payé ou non, et des comptes qui suivent l’état des ressources naturelles. Le temps a un avantage, chacun dispose des mêmes vingt-quatre heures par jour, ce qui permet de comparer toutes les activités.</p>
<p><b>Un exemple.</b> En 1995, la conférence de l’ONU sur les femmes, à Pékin, recommande aux pays de mesurer le travail non rémunéré dans des comptes à part. De nombreux pays, dont la Suisse, publient aujourd’hui de tels « comptes satellites ».</p>
<p><a href="#c-travail-non-remunere">Pour aller plus loin, la notice « Travail non rémunéré » →</a></p>` },
      { id: "livres", titre: "Les livres et le film qui comptent", html: `
<p><b>Counting for Nothing (1988), publié aux États-Unis sous le titre If Women Counted.</b> Le livre fondateur, accessible et souvent drôle.</p>
<p><b>« Who’s Counting? Marilyn Waring on Sex, Lies and Global Economics » (1995).</b> Le documentaire de Terre Nash, produit par l’Office national du film du Canada, qui a diffusé ses idées dans le monde entier.</p>
<p><b>Three Masquerades (1996).</b> Ses réflexions sur la politique, l’économie et les droits humains.</p>
<p><b>Still Counting (2018).</b> Un retour, trente ans plus tard, sur ce qui a changé dans la mesure du travail et de la nature.</p>` }
    ],
    cas: [
      { titre: "Le Premier ministre et la loi antinucléaire", html: `
<p>En juin 1984, Waring annonce qu’elle votera une proposition de loi de l’opposition pour interdire les armes nucléaires en Nouvelle-Zélande. Le Premier ministre Robert Muldoon, qui ne dispose plus d’une majorité sûre, convoque des élections anticipées, et son parti les perd. Le nouveau gouvernement travailliste fera de la Nouvelle-Zélande un pays sans armes nucléaires. Waring quitte le Parlement la même année.</p>` },
      { titre: "La jeune fille et le puits", html: `
<p>Waring raconte souvent la journée d’une jeune fille d’Afrique australe qui marche des heures pour aller chercher l’eau, ramasse le bois, garde ses frères et sœurs et travaille aux champs. Selon les comptes nationaux, elle est « inactive ». Un militaire en exercice, lui, est compté comme producteur. Simple et frappant, l’exemple a beaucoup fait pour populariser sa critique.</p>` },
      { titre: "Les comptes satellites", html: `
<p>La révision du système de comptabilité nationale de 1993 élargit la production à certaines activités faites pour sa propre famille, comme aller chercher l’eau ou ramasser le bois de chauffage, et prévoit des « comptes satellites » pour le travail non rémunéré et l’environnement. Waring y voit un progrès réel, mais insuffisant. Ces comptes restent à côté du PIB, pas dedans. De nombreux offices statistiques, dont l’OFS en Suisse, publient désormais de tels comptes.</p>` }
    ],
    objections: `
<h4>1. Tout compter en argent ?</h4>
<p>Attribuer un prix au travail domestique pose des problèmes de méthode. Faut-il le valoriser au salaire d’une aide ménagère, ou au salaire que la personne aurait gagné ailleurs ? Selon la réponse, les résultats varient beaucoup. Waring elle-même préfère compter en temps.</p>
<h4>2. Le PIB n’a jamais prétendu tout mesurer</h4>
<p>Les comptables nationaux rappellent que le PIB mesure la production marchande, utile pour suivre la conjoncture et les recettes fiscales, et n’a jamais prétendu mesurer le bien-être. Mieux vaut, selon eux, construire d’autres indicateurs que modifier le PIB lui-même.</p>
<h4>3. Le risque de figer les rôles</h4>
<p>Certaines féministes craignent que rémunérer ou valoriser le travail domestique renforce l’idée qu’il revient aux femmes, au lieu d’encourager son partage. Ses défenseurs répondent qu’on ne peut guère partager un travail que personne ne mesure.</p>`,
    ecoles: `
<p><b>Les mouvements féministes des années 1970</b>, et la campagne pour un salaire du travail ménager, ont posé la question avant elle.</p>
<p><b>Amartya <a href="#eco-sen">Sen</a></b> et la commission Stiglitz-Sen-Fitoussi de 2009 reprennent la critique du PIB et recommandent de mesurer le travail domestique.</p>
<p><b>Nancy Folbre</b> et <b>Julie Nelson</b> développent l’économie féministe et l’économie du soin.</p>
<p><b>John Kenneth <a href="#eco-galbraith">Galbraith</a></b> salue son livre dès sa parution.</p>
<p><b>Les économistes écologiques</b> prolongent sa critique de la gratuité de la nature dans les comptes.</p>`,
    source: {
      titre: "Marilyn Waring, Counting for Nothing, 1988, sous-titre",
      texte: "Ce que les hommes valorisent et ce que valent les femmes.",
      notes: `
<p><b>Un titre programme.</b> Le sous-titre original, What Men Value and What Women Are Worth, joue sur deux sens de la valeur, ce que les règles comptables, écrites par des hommes, décident de valoriser, et ce que vaut réellement le travail des femmes.</p>
<p><b>Une question de pouvoir.</b> Pour Waring, la comptabilité nationale n’est pas une simple technique. Elle reflète les priorités de ceux qui l’ont conçue, pendant et après la Seconde Guerre mondiale, pour financer la guerre puis la reconstruction.</p>
<p><b>Ce qu’il en reste.</b> Les statistiques ont depuis fait une place au travail non rémunéré, mais à côté du PIB. Le débat sur ce que l’on compte, et donc sur ce que l’on finance, reste ouvert.</p>`
    },
    quiz: [
      { q: "Que reproche Waring à la comptabilité nationale ?",
        o: ["D’être trop compliquée pour être comprise par le public", "De compter deux fois les impôts dans le revenu national", "D’ignorer le travail non payé et la valeur de la nature", "De surestimer la production agricole des pays en développement"], c: 2,
        e: "Le travail domestique et les soins non payés n’y sont pas comptés." },
      { q: "Pourquoi le même travail peut-il être compté ou non dans le PIB ?",
        o: ["Selon le nombre d’heures effectuées", "Selon qu’il est rémunéré ou non", "Selon le pays où il est effectué", "Selon le secteur d’activité concerné"], c: 1,
        e: "Garder un enfant contre un salaire est compté, garder le sien ne l’est pas." },
      { q: "Que propose Waring pour mesurer ce qui est oublié ?",
        o: ["Ajouter au PIB une estimation unique du travail domestique", "Compter les exportations plutôt que la production intérieure", "Remplacer le PIB par le bonheur déclaré par les habitants", "Mesurer le temps passé à chaque activité et l’état de la nature"], c: 3,
        e: "Elle préfère compter en temps plutôt qu’en argent." },
      { q: "Quel événement politique a-t-elle provoqué en 1984 ?",
        o: ["Une réforme fiscale qui a bouleversé le budget de l’État", "Des élections anticipées, après son soutien à une loi antinucléaire", "Un référendum sur la monarchie, après son discours au Parlement", "La démission du gouverneur de la banque centrale, qu’elle a critiqué"], c: 1,
        e: "Le Premier ministre Muldoon a convoqué des élections anticipées." }
    ],
    ouverte: {
      q: "Selon l’OFS, on consacre en Suisse davantage d’heures au travail non rémunéré qu’au travail payé, et les femmes en assurent la plus grande part. Que révèle la critique de Waring sur les politiques suisses de la famille et des retraites ?",
      r: "Dans la logique de Waring, la Suisse fait partie des pays qui mesurent bien ce travail, grâce au compte satellite de production des ménages de l’OFS, mais qu’elle n’en tire pas toutes les conséquences. Le travail de soin non payé réduit le temps de travail rémunéré de beaucoup de femmes, souvent à temps partiel, ce qui pèse ensuite sur leur deuxième pilier et sur leur retraite. Les places d’accueil des enfants restent chères dans de nombreuses communes. La grève des femmes du 14 juin 1991, puis celle de 2019, ont mis ces questions sur la place publique. Sa démarche invite à partir des enquêtes sur l’emploi du temps pour évaluer chaque réforme. Une économie budgétaire qui reporte du travail sur les familles n’est pas une économie. On peut lui répondre que l’AVS tient déjà compte des années consacrées aux enfants par des bonifications pour tâches éducatives, et que le choix du temps partiel relève aussi de préférences personnelles. Le débat porte sur la part de choix et de contrainte dans ces décisions."
    },
    lectures: [
      ["Accessible", "Film « Who’s Counting? Marilyn Waring on Sex, Lies and Global Economics », Terre Nash, Office national du film du Canada, 1995."],
      ["Accessible", "OFS, « Compte satellite de production des ménages », dernière édition."],
      ["Intermédiaire", "Marilyn Waring, If Women Counted / Counting for Nothing, 1988."],
      ["Recherche", "Margunn Bjørnholt et Ailsa McKay (dir.), Counting on Marilyn Waring, 2014 ; Nancy Folbre, The Invisible Heart, 2001."]
    ],
    decouvrir: {
      questions: [
        { q: "Comment Marilyn Waring découvre-t-elle les limites des comptes nationaux ?",
          o: ["En présidant la commission des dépenses publiques du Parlement", "En travaillant comme économiste à la banque centrale du pays", "En étudiant l’économie à l’université de Harvard, aux États-Unis", "En dirigeant pendant dix ans une grande entreprise agricole"], c: 0,
          e: "Elle constate que les comptes ignorent une grande partie du travail qu’elle voit autour d’elle." },
        { q: "Selon Waring, pourquoi le travail domestique et les soins disparaissent-ils souvent des politiques ?",
          o: ["Parce qu’ils ne sont pas payés, donc pas comptés dans le PIB", "Parce qu’ils sont devenus inutiles avec les machines modernes", "Parce qu’ils sont déjà assurés par l’État et financés par l’impôt", "Parce qu’ils sont déjà très bien rémunérés sur le marché du travail"], c: 0,
          e: "Ce que l’on ne compte pas, on ne le voit pas, et on ne le finance pas." }
      ],
      duree: 5,
      html: `
<h3>Une députée qui lisait les comptes</h3>
<p>Marilyn Waring, née en 1952, est élue au Parlement néo-zélandais à vingt-trois ans. En présidant la commission des dépenses publiques, elle découvre que les comptes nationaux ignorent la plus grande partie du travail qu’elle voit autour d’elle.</p>
${vieWaring}
<h3>Ce que le PIB ne voit pas</h3>
<p>Le PIB ne compte que ce qui se paie. Garder un enfant contre un salaire est compté, garder le sien ne l’est pas. Le travail domestique et les soins, assurés surtout par des femmes, disparaissent des statistiques, et donc souvent des politiques.</p>
${compte}
<h3>Compter autrement</h3>
<p>Waring propose de mesurer le temps passé à chaque activité, payée ou non, et l’état de la nature. Son livre de 1988 est souvent tenu pour le texte fondateur de l’économie féministe.</p>
<h3>À retenir</h3>
<p>Ce que l’on ne compte pas, on ne le voit pas, et on ne le finance pas. Le portrait complet présente ses idées et les débats qu’elles suscitent.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      vie: "De la députée de vingt-trois ans à l’économie féministe.",
      epoque: "Les comptes nationaux et les mouvements féministes.",
      pensee: "Cinq étapes, de ce que le PIB compte à la mesure du temps.",
      livres: "De Counting for Nothing à Still Counting.",
      cas: "La loi antinucléaire, la jeune fille et le puits, les comptes satellites.",
      objections: "Tout compter en argent, le rôle du PIB, le risque de figer les rôles.",
      ecoles: "Les féministes des années 1970, Sen, Folbre et Nelson, Galbraith.",
      source: "Ce que les hommes valorisent et ce que valent les femmes.",
      quiz: "Quatre questions corrigées et une question sur le travail non payé en Suisse.",
      lectures: "Quatre lectures classées par niveau."
    }
  };

  /* =====================================================================
     STEPHANIE KELTON
     ===================================================================== */
  const vieKelton = lifeline(1969, 2026, [
    [1969, "naissance", true], [2001, "doctorat à la New School", false], [2015, "commission budgétaire du Sénat", true], [2016, "conseillère de Sanders", false],
    [2020, "Le Mythe du déficit", true], [2022, "retour de l’inflation", false]
  ], "Stephanie Kelton, née en 1969", "Professeure, conseillère au Sénat américain puis d’un candidat à la présidence, Kelton a fait sortir la théorie moderne de la monnaie des cercles universitaires.");

  const circuit = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>La dépense publique vue par la théorie moderne de la monnaie</text>`;
    s += node(230, 44, 180, 58, "L’État dépense", "il crée de la monnaie", "var(--note)");
    s += node(450, 140, 170, 58, "Ménages et entreprises", "revenus, épargne", "var(--gold)");
    s += node(230, 232, 180, 58, "L’impôt", "retire de la monnaie", "var(--note)");
    s += node(20, 140, 170, 58, "Vraie limite", "l’inflation, pas la dette", "var(--serial)");
    s += arrow(410, 84, 500, 136) + arrow(500, 202, 410, 248) + arrow(230, 258, 160, 202);
    s += `<text x="320" y="176" text-anchor="middle" ${S}>d’abord dépenser, ensuite prélever</text>`;
    return s;
  })(), "D’après Le Mythe du déficit (2020), schéma. Pour Kelton, un État qui émet sa propre monnaie ne collecte pas l’argent avant de le dépenser, comme le ferait un ménage. Il le crée en dépensant, puis en retire une partie par l’impôt pour éviter l’inflation.", "Schéma du circuit de la dépense publique selon la théorie moderne de la monnaie");

  OEC.portraits["kelton"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Stephanie Kelton, née en 1969, économiste américaine, est la figure la plus connue de la théorie moderne de la monnaie, en anglais Modern Monetary Theory.",
      "Elle soutient qu’un État qui émet sa propre monnaie ne peut pas être contraint à la faillite dans cette monnaie, et que la vraie limite de ses dépenses n’est pas la dette, mais l’inflation, quand l’économie n’a plus de ressources disponibles.",
      "Très écoutée après 2008 et pendant la pandémie, sa thèse est vivement critiquée par des économistes comme Larry Summers, et la forte inflation de 2021-2022 a relancé le débat sur ses limites."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Stephanie Kelton naît le 10 octobre 1969 aux États-Unis. Elle étudie à l’université d’État de Californie à Sacramento, puis à Cambridge, en Angleterre, et obtient son doctorat à la New School for Social Research de New York, foyer de la pensée économique hétérodoxe. Auparavant, une bourse obtenue à Cambridge lui permet de passer une année au Levy Economics Institute, dans l’État de New York, où elle découvre les travaux d’Hyman <a href="#eco-minsky">Minsky</a> et de L. Randall Wray.</p>
<p>Elle enseigne ensuite à l’université du Missouri à Kansas City, dont elle dirige le département d’économie et qu’elle contribue à faire connaître comme le centre de la théorie moderne de la monnaie. Fin 2014, elle devient économiste en chef de la minorité démocrate de la commission budgétaire du Sénat américain.</p>
${vieKelton}
<p>Elle quitte ce poste pour conseiller le sénateur Bernie Sanders pendant sa campagne pour l’investiture démocrate de 2016, puis de nouveau en 2020. Professeure à l’université de Stony Brook, dans l’État de New York, elle publie en juin 2020 The Deficit Myth, traduit en français sous le titre Le Mythe du déficit, qui devient un succès de librairie et fait d’elle l’une des économistes les plus médiatisées du moment.</p>` },
      { id: "epoque", titre: "Le monde qu’elle voulait comprendre", html: `
<p>Après la crise de 2008, les déficits publics explosent. Aux États-Unis comme en Europe, après un premier plan de relance, les gouvernements prennent dès 2010 le virage de l’austérité au nom de la dette, alors même que le chômage reste élevé et que les taux d’intérêt sont proches de zéro. Pour Kelton, cette peur de la dette repose sur une erreur, celle de raisonner sur l’État comme sur un ménage (<a href="#c-equivalence-ricardienne">voir équivalence ricardienne</a>).</p>
<p>La théorie moderne de la monnaie reprend des idées anciennes. Georg Friedrich Knapp soutenait dès 1905 que la monnaie est une création de l’État, qui l’impose en exigeant qu’on paie l’impôt avec elle. Abba Lerner proposait en 1943 une « finance fonctionnelle », qui juge la dépense publique à ses effets sur l’emploi et les prix, et non à l’équilibre du budget. Il faut attendre les années 1990 pour que l’investisseur Warren Mosler, l’économiste américain Randall Wray et l’Australien Bill Mitchell en tirent un ensemble cohérent.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. L’État n’est pas un ménage</h4>
<p><b>La question.</b> Un État doit-il gagner de l’argent avant de le dépenser ?</p>
<p><b>Son raisonnement.</b> Un ménage doit gagner de l’argent avant de le dépenser. Pour Kelton, un État qui émet sa propre monnaie est dans une tout autre situation, puisqu’il crée la monnaie en dépensant et que l’impôt la reprend ensuite. Il ne peut donc pas être forcé de faire défaut, c’est-à-dire de cesser de rembourser, sur une dette dans sa propre monnaie. Encore faut-il que sa monnaie ne soit pas attachée à une autre et que sa dette soit libellée dans cette monnaie. La Grèce dans la zone euro, ou un pays endetté en dollars, ne remplit pas ces conditions. Un État peut toutefois choisir de faire défaut, comme la Russie en 1998.</p>
<p><b>Un exemple.</b> Le Japon, dont la dette publique dépasse depuis des années deux fois sa production annuelle (dette brute d’environ 207 % en 2025 selon le FMI), emprunte à des taux longtemps restés très bas, notamment parce que sa dette est en yens. La Grèce, endettée en euros qu’elle ne pouvait pas créer, a dû restructurer sa dette en 2012.</p>
${circuit}
<h4>2. L’inflation, vraie limite</h4>
<p><b>La question.</b> Qu’est-ce qui limite vraiment les dépenses publiques ?</p>
<p><b>Son raisonnement.</b> Cela ne veut pas dire pour autant que l’État peut dépenser sans compter. S’il demande plus de travailleurs, de matériaux et d’énergie qu’il n’y en a de disponibles, les prix montent. La question à poser n’est donc pas « comment le payer ? », mais « avons-nous les ressources ? ».</p>
<p><b>Un exemple.</b> L’inflation de 2021-2022, après des dépenses publiques massives, a rappelé que cette limite est bien réelle. Les partisans de Kelton y voient une confirmation de leur critère, leurs critiques la preuve que la limite est atteinte plus vite qu’ils ne le disaient.</p>
<p><a href="#c-theorie-quantitative">Pour aller plus loin, la notice « Théorie quantitative de la monnaie », qui défend une autre vision →</a></p>
<h4>3. À quoi sert l’impôt</h4>
<p><b>La question.</b> À quoi sert l’impôt, si l’État crée la monnaie ?</p>
<p><b>Son raisonnement.</b> Dans cette vision, l’impôt ne sert pas d’abord à financer l’État. Il crée une demande pour la monnaie, puisqu’il faut en posséder pour payer ses impôts. Il retire aussi de la monnaie du circuit quand l’économie chauffe. Et il permet d’orienter les comportements, par exemple en taxant la pollution.</p>
<p><b>Un exemple.</b> Dans l’Afrique coloniale, les administrations imposaient des taxes payables uniquement dans leur monnaie, ce qui obligeait les habitants à travailler pour elles ou à leur vendre des produits pour en obtenir. Aujourd’hui, une taxe sur le carbone, comme celle de la Suède depuis 1991, sert surtout à modifier les comportements.</p>
<p><a href="#c-externalite">Pour aller plus loin, la notice « Externalité » →</a></p>
<h4>4. Leur déficit est notre excédent</h4>
<p><b>La question.</b> Le déficit public appauvrit-il le pays ?</p>
<p><b>Son raisonnement.</b> Quand l’État dépense plus qu’il ne prélève, la différence reste dans les poches des ménages et des entreprises. En comptabilité, le déficit public a donc pour contrepartie un excédent ailleurs, dans le secteur privé ou chez les partenaires étrangers. Réduire le déficit réduit l’épargne que le secteur privé peut accumuler.</p>
<p><b>Un exemple.</b> De 1998 à 2001, le budget fédéral américain affiche un excédent, pendant que les ménages américains s’endettent fortement. Pour Kelton, ce n’est pas une coïncidence. L’État retirait plus d’argent qu’il n’en injectait, et les ménages ont emprunté pour maintenir leurs dépenses.</p>
<p><a href="#c-equivalence-ricardienne">Pour aller plus loin, la notice « Équivalence ricardienne », qui propose une tout autre lecture du déficit →</a></p>
<h4>5. La garantie d’emploi</h4>
<p><b>La question.</b> L’État peut-il garantir un emploi à chacun ?</p>
<p><b>Son raisonnement.</b> Kelton propose que l’État offre un emploi à salaire fixe à toute personne qui en cherche un, dans des services utiles à la collectivité. Ce réservoir d’emplois se remplirait en récession et se viderait en période de croissance, ce qui en ferait, selon elle, une arme à la fois contre le chômage et contre l’inflation.</p>
<p><b>Un exemple.</b> Minsky en a donné une des premières formulations. L’Argentine en a tenté une version en 2002, après sa crise, avec un programme qui employait environ deux millions de chefs de famille dans des travaux d’intérêt collectif. Le programme a aussi été critiqué pour son clientélisme.</p>
<p><a href="#c-hysterese">Pour aller plus loin, la notice « Hystérèse du chômage », sur le coût du chômage de longue durée →</a></p>
<h4>6. La monnaie créée par le crédit</h4>
<p><b>La question.</b> Qui crée la monnaie ?</p>
<p><b>Son raisonnement.</b> Dans la vision des manuels anciens, la banque centrale fixe la quantité de monnaie, et les banques prêtent l’épargne qu’on leur a confiée. Kelton, comme les post-keynésiens, renverse le schéma. La monnaie naît quand l’État dépense et quand les banques accordent des crédits. La banque centrale fixe le prix de la monnaie, le taux d’intérêt, plutôt que sa quantité.</p>
<p><b>Un exemple.</b> En 2014, la Banque d’Angleterre l’a écrit noir sur blanc dans un article de son bulletin. Quand une banque accorde un prêt, elle crée en même temps un dépôt sur le compte de l’emprunteur, c’est-à-dire de la monnaie nouvelle.</p>
<p><a href="#c-monnaie-endogene">Pour aller plus loin, la notice « Monnaie endogène » →</a></p>` },
      { id: "livres", titre: "Les livres et articles qui comptent", html: `
<p><b>Le Mythe du déficit (2020).</b> Son livre grand public, qui démonte six « mythes » sur la dette et le déficit.</p>
<p><b>« Can Taxes and Bonds Finance Government Spending? » (1998, sous son nom de naissance, Stephanie Bell).</b> Son article de recherche sur le circuit de la dépense publique.</p>
<p><b>L. Randall Wray, Modern Money Theory (2012).</b> Le manuel de référence du courant, dont Kelton est proche.</p>` }
    ],
    cas: [
      { titre: "Le débat de 2019", html: `
<p>En 2019, de jeunes élus démocrates citent la théorie moderne de la monnaie pour financer un « Green New Deal ». Le débat quitte alors les amphithéâtres. En mars, Lawrence <a href="#eco-summers">Summers</a> publie dans le Washington Post une tribune intitulée « L’adhésion de la gauche à la MMT est la recette d’un désastre », où il juge la théorie fausse à plusieurs niveaux. Paul <a href="#eco-krugman">Krugman</a>, plus mesuré, en discute les hypothèses dans ses chroniques. Kelton répond dans la presse et sur les réseaux sociaux (<a href="#controverses" data-debat="kelton-summers">voir la controverse</a>).</p>` },
      { titre: "2020, l’année de tous les déficits", html: `
<p>Pendant la pandémie, les États-Unis votent des plans de soutien de plusieurs milliers de milliards de dollars, financés par l’emprunt et sans hausse d’impôts. Le Mythe du déficit paraît en juin 2020 et devient un succès de librairie. Pour ses partisans, les faits donnent raison à Kelton, puisque les marchés n’ont pas paniqué et que les taux sont restés bas.</p>` },
      { titre: "L’épreuve de l’inflation", html: `
<p>L’inflation américaine monte à partir de 2021 et dépasse 9 % en juin 2022. Pour ses critiques, c’est la preuve que les dépenses ont dépassé les capacités de l’économie, et qu’il est politiquement difficile d’augmenter les impôts à temps. Kelton répond que l’inflation venait surtout de chocs sur l’offre, comme la désorganisation des chaînes d’approvisionnement et la guerre en Ukraine, et qu’elle a reflué sans récession.</p>` }
    ],
    objections: `
<h4>1. La tentation politique</h4>
<p>Pour Lawrence <a href="#eco-summers">Summers</a> et de nombreux économistes, la théorie sous-estime la difficulté politique d’augmenter les impôts quand l’inflation monte. Les gouvernements, craignent-ils, dépenseraient trop et retireraient la monnaie trop tard. L’histoire des hyperinflations, de l’Allemagne de 1923 au Zimbabwe, sert de mise en garde.</p>
<h4>2. Les taux d’intérêt et la confiance</h4>
<p>Même un État souverain paie des intérêts sur sa dette. Si les investisseurs perdent confiance, les taux et la monnaie peuvent décrocher, comme au Royaume-Uni en septembre 2022, quand un budget non financé a provoqué une crise sur les marchés obligataires.</p>
<h4>3. Rien de vraiment nouveau</h4>
<p>Paul <a href="#eco-krugman">Krugman</a> et d’autres keynésiens jugent que la théorie redit en termes nouveaux ce que la macroéconomie sait déjà. En récession, avec des taux à zéro, les déficits ne posent guère de problème. Au plein emploi, si. Le désaccord porterait surtout sur le vocabulaire et sur l’indépendance de la banque centrale.</p>
<h4>4. Un modèle pour les grands pays</h4>
<p>La thèse vaut surtout pour les pays dont la monnaie est très demandée dans le monde, comme les États-Unis. Un petit pays émergent qui créerait massivement de la monnaie verrait vite son taux de change s’effondrer et ses importations renchérir.</p>`,
    ecoles: `
<p><b>Georg Friedrich Knapp</b> et sa théorie de la monnaie comme création de l’État (1905) sont la source lointaine du courant.</p>
<p><b>John Maynard <a href="#eco-keynes">Keynes</a></b> et <b>Abba Lerner</b>, avec la « finance fonctionnelle », sont ses références directes.</p>
<p><b>Hyman <a href="#eco-minsky">Minsky</a></b> lui inspire la garantie d’emploi et l’attention aux bilans.</p>
<p><b>Michał <a href="#eco-kalecki">Kalecki</a></b> lui fournit l’analyse des profits et des déficits.</p>
<p><b>L. Randall Wray</b>, <b>Warren Mosler</b> et <b>Bill Mitchell</b> ont fondé le courant dans les années 1990, et elle y a contribué dès ses débuts.</p>
<p><b>Lawrence <a href="#eco-summers">Summers</a></b> est l’un de ses contradicteurs les plus en vue.</p>`,
    source: {
      titre: "Stephanie Kelton, Le Mythe du déficit, 2020, titre du chapitre 4",
      texte: "Leur déficit est notre excédent.",
      notes: `
<p><b>Une identité comptable.</b> Dans une économie, les dépenses des uns sont les revenus des autres. Quand l’État dépense plus qu’il ne prélève, la différence se retrouve dans les comptes des ménages et des entreprises.</p>
<p><b>Ce qu’elle en tire.</b> Réduire le déficit public, c’est réduire l’épargne financière du secteur privé. Une politique d’austérité peut donc appauvrir les ménages au moment où ils ont besoin d’épargner.</p>
<p><b>Ce qu’on lui répond.</b> L’identité est exacte, mais elle ne dit rien de l’inflation ni des taux d’intérêt. Ses critiques jugent que tout le débat porte justement sur ces deux points.</p>`
    },
    quiz: [
      { q: "Selon la théorie moderne de la monnaie, quelle est la vraie limite de la dépense d’un État qui émet sa propre monnaie ?",
        o: ["Le niveau de la dette publique, qui ne doit pas dépasser le PIB", "L’inflation, quand les ressources sont pleinement utilisées", "Le taux de change fixe, qui oblige à défendre la monnaie", "Le budget de l’année précédente, reconduit chaque année"], c: 1,
        e: "La question n’est pas « comment le payer ? », mais « avons-nous les ressources ? »." },
      { q: "À quoi sert l’impôt dans cette vision ?",
        o: ["À financer les dépenses de l’État avant qu’il puisse les engager", "À créer une demande pour la monnaie et à contenir l’inflation", "À rembourser à la banque centrale la monnaie qu’elle a créée", "À rembourser la dette publique accumulée au fil des années"], c: 1,
        e: "L’État dépense d’abord, puis prélève. L’impôt oriente aussi les comportements." },
      { q: "Qu’est-ce que la garantie d’emploi proposée par Kelton ?",
        o: ["Une interdiction de licencier pendant les périodes de crise", "Un emploi public à salaire fixe offert à qui en cherche un", "Un revenu universel versé à chacun, sans contrepartie de travail", "Une subvention versée aux entreprises qui embauchent des chômeurs"], c: 1,
        e: "Le nombre de ces emplois varie avec la conjoncture." },
      { q: "Quel économiste a jugé en 2019 cette théorie « recette d’un désastre » ?",
        o: ["Paul Krugman", "Lawrence Summers", "Milton Friedman", "Joseph Stiglitz"], c: 1,
        e: "Dans une tribune du Washington Post, en mars 2019." }
    ],
    ouverte: {
      q: "La Suisse émet sa propre monnaie, a un taux de change flottant et s’endette en francs. Selon Kelton, elle pourrait donc dépenser davantage. Pourtant, elle applique depuis 2003 un frein à l’endettement. Comment la théorie de Kelton s’applique-t-elle à la Suisse, et que lui répondent les défenseurs du frein ?",
      r: "Dans la logique de Kelton, la Suisse remplit toutes les conditions de la souveraineté monétaire, et que sa vraie limite est l’inflation, très faible depuis des décennies. Le frein à l’endettement, en imposant l’équilibre sur le cycle, s’impose une contrainte qu’elle juge inutile. La Confédération pourrait investir davantage dans la transition énergétique, la formation ou les infrastructures sans risque de faillite. On peut aussi noter que la BNS verse une partie de ses bénéfices à la Confédération et aux cantons les années où elle le peut, ce qui illustre le lien entre monnaie et finances publiques. Les défenseurs du frein répondent que la Suisse a fait l’expérience de déficits durables dans les années 1990, que la confiance dans le franc tient aussi à la rigueur budgétaire, et que la BNS, indépendante, a pour mission la stabilité des prix, non le financement de l’État. Ils rappellent enfin que le frein a été approuvé par 85 % des votants en 2001. Le débat oppose deux idées de la prudence, éviter la dette ou éviter le sous-investissement."
    },
    lectures: [
      ["Accessible", "Stephanie Kelton, Le Mythe du déficit, 2020."],
      ["Intermédiaire", "Lawrence Summers, « The left’s embrace of modern monetary theory is a recipe for disaster », The Washington Post, mars 2019, pour la critique."],
      ["Intermédiaire", "L. Randall Wray, Modern Money Theory, 2012."],
      ["Recherche", "Abba Lerner, « Functional Finance and the Federal Debt », Social Research, 1943 ; Stephanie Bell, « Can Taxes and Bonds Finance Government Spending? », 1998."]
    ],
    decouvrir: {
      questions: [
        { q: "Selon Kelton, en quoi un État qui émet sa propre monnaie diffère-t-il d’un ménage ?",
          o: ["Il crée la monnaie qu’il dépense, donc il ne peut pas en manquer", "Il doit gagner de l’argent avant de pouvoir le dépenser, comme un ménage", "Il ne peut pas s’endetter, contrairement aux ménages et aux firmes", "Il dépend des banques privées pour obtenir la monnaie qu’il dépense"], c: 0,
          e: "C’est le point de départ de la théorie moderne de la monnaie." },
        { q: "Que reprochent ses critiques à la théorie défendue par Kelton ?",
          o: ["D’encourager les gouvernements à trop dépenser", "D’interdire toute dépense publique en période de crise", "De négliger le rôle de la monnaie dans l’économie", "De proposer de supprimer l’impôt sur les sociétés"], c: 0,
          e: "Elle répond qu’il faut surveiller l’inflation, pas la dette." }
      ],
      duree: 5,
      html: `
<h3>Une économiste au cœur du débat américain</h3>
<p>Stephanie Kelton, née en 1969, est professeure dans l’État de New York, ancienne économiste au Sénat américain et ancienne conseillère de Bernie Sanders. En 2020, son livre Le Mythe du déficit devient un succès de librairie.</p>
${vieKelton}
<h3>L’État n’est pas un ménage</h3>
<p>Un ménage doit gagner de l’argent avant de le dépenser. Un État qui émet sa propre monnaie, comme les États-Unis ou la Suisse, crée la monnaie en dépensant. Il ne peut pas faire faillite dans sa propre monnaie.</p>
${circuit}
<h3>La vraie limite, l’inflation</h3>
<p>L’État ne peut pas pour autant dépenser sans limite. S’il demande plus de travail et de ressources qu’il n’y en a, les prix montent. Pour Kelton, il faut surveiller l’inflation, pas la dette. Ses critiques jugent que cette idée encourage les gouvernements à trop dépenser. En 2019, Lawrence Summers juge même dans le Washington Post que l’adhésion à cette théorie est « la recette d’un désastre ».</p>
<h3>À retenir</h3>
<p>La théorie moderne de la monnaie déplace la question de la dette vers celle des ressources réelles. Le portrait complet présente ses arguments et ses critiques, de Summers à Krugman.</p>`,
      quiz: [0, 3]
    },
    resumes: {
      vie: "De Sacramento à Cambridge, Kansas City, le Sénat et Stony Brook.",
      epoque: "L’austérité après 2008 et les racines de la théorie.",
      pensee: "Six étapes, de l’État qui n’est pas un ménage à la monnaie de crédit.",
      livres: "De l’article de 1998 au Mythe du déficit.",
      cas: "Le débat de 2019, la pandémie, l’épreuve de l’inflation.",
      objections: "La tentation politique, la confiance, rien de nouveau, les grands pays.",
      ecoles: "Knapp, Keynes et Lerner, Minsky, Kalecki, Wray et Mosler, Summers.",
      source: "Leur déficit est notre excédent.",
      quiz: "Quatre questions corrigées et une question sur le frein à l’endettement.",
      lectures: "Quatre lectures classées par niveau."
    }
  };
})();
