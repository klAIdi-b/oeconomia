/* Œconomia — notices longues, lot 2 (a) : instabilité financière, plus-value */
(function () {
  const T = 'style="fill:var(--ink); font:600 13px Geist, sans-serif"';
  const S = 'style="fill:var(--ink-soft); font:500 11.5px Geist, sans-serif"';
  const M = 'style="fill:var(--ink-soft); font:500 11px \'Geist Mono\', monospace"';
  const fig = (h, body, caption, label) => `<figure class="schema"><svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;

  /* =====================================================================
     5. INSTABILITÉ FINANCIÈRE (MINSKY)
     ===================================================================== */
  const regimes = fig(250, `
    ${[["Couvert", "Les revenus remboursent", "intérêts et capital", "note", 20], ["Spéculatif", "Les revenus paient les intérêts ;", "le capital doit être refinancé", "gold", 225], ["Ponzi", "Il faut emprunter ou vendre", "pour payer les intérêts", "serial", 430]].map(([a, b, c, col, x]) => `
      <rect x="${x}" y="30" width="190" height="96" rx="10" style="fill:var(--card); stroke:var(--${col}); stroke-width:1.5"/>
      <text x="${x + 95}" y="58" text-anchor="middle" style="fill:var(--${col}); font:700 15px Geist, sans-serif">${a}</text>
      <text x="${x + 95}" y="84" text-anchor="middle" ${S}>${b}</text><text x="${x + 95}" y="100" text-anchor="middle" ${S}>${c}</text>`).join("")}
    <line x1="30" y1="160" x2="610" y2="160" style="stroke:var(--ink-soft); stroke-width:1.5"/>
    <path d="M600,154 L610,160 L600,166" style="fill:none; stroke:var(--ink-soft); stroke-width:1.5"/>
    <text x="30" y="184" ${T}>Années calmes, confiance croissante, marges de sécurité qui s’amenuisent</text>
    <text x="30" y="206" ${S}>Un choc modeste (taux, prix des actifs) provoque alors des ventes forcées en cascade :</text>
    <text x="30" y="224" style="fill:var(--serial); font:700 12.5px Geist, sans-serif">le « moment Minsky ».</text>`,
    "Les trois régimes de financement de Minsky. Plus la période de stabilité dure, plus la part des positions spéculatives et Ponzi augmente dans l’économie.",
    "Schéma des trois régimes de financement couvert, spéculatif et Ponzi");

  const sawtooth = fig(260, (() => {
    const L = 50, R = 610, B = 210, pts = [];
    const ys = [0.25, 0.32, 0.42, 0.55, 0.7, 0.86, 0.3, 0.36, 0.45, 0.58, 0.74, 0.9, 0.35];
    ys.forEach((v, i) => pts.push([L + i * ((R - L) / (ys.length - 1)), B - v * 160]));
    let s = `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" style="stroke:var(--line)"/><line x1="${L}" y1="40" x2="${L}" y2="${B}" style="stroke:var(--line)"/>`;
    s += `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" style="fill:none; stroke:var(--plum); stroke-width:2.5"/>`;
    [5, 11].forEach((i) => { s += `<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="6" style="fill:var(--serial)"/><text x="${pts[i][0]}" y="${pts[i][1] - 12}" text-anchor="middle" style="fill:var(--serial); font:700 12px Geist, sans-serif">crise</text>`; });
    s += `<text x="${L + 6}" y="48" ${M}>fragilité</text><text x="${R}" y="${B + 22}" text-anchor="end" ${M}>temps</text>`;
    s += `<text x="${L + 10}" y="32" ${T}>Profil illustratif d’un cycle financier selon Minsky</text>`;
    return s;
  })(), "Schéma illustratif, sans données : la fragilité financière (endettement, prise de risque) monte progressivement pendant les années calmes, puis chute brutalement lors de la crise, avant de recommencer.", "Schéma en dents de scie de la fragilité financière au fil du temps");

  OEC.notices["instabilite-financiere"] = {
    essentiel: [
      "Pour Hyman Minsky, les crises financières ne viennent pas de chocs extérieurs à un système stable : elles naissent du fonctionnement normal d’une économie où l’on investit à crédit.",
      "Les périodes de calme rendent prêteurs et emprunteurs confiants ; ils s’endettent davantage, avec des marges de sécurité plus faibles, jusqu’à ce que l’économie devienne fragile. La stabilité est déstabilisante.",
      "Ces idées, longtemps marginales, sont devenues après 2008 une référence pour les banques centrales, qui cherchent désormais à freiner le crédit pendant les booms, et non seulement à réparer après les krachs."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : pourquoi les crises surprennent-elles toujours ?", html: `
<p>En 2004, Ben Bernanke, alors gouverneur de la Réserve fédérale, consacre un discours à la « grande modération ». Depuis le milieu des années 1980, observe-t-il, la production et l’inflation fluctuent nettement moins dans les pays riches. Les banques centrales semblent avoir appris à piloter l’économie. Un an plus tôt, en 2003, <a href="#eco-lucas">Robert Lucas</a> affirmait que le problème central de la prévention des dépressions était résolu. Quatre ans après cette déclaration commence la plus grave crise financière depuis 1929.</p>
<p>Comment des économistes aussi compétents ont-ils pu se tromper à ce point ? Un économiste peu connu, <a href="#eco-minsky">Hyman Minsky</a>, avait proposé une réponse bien avant. Selon lui, c’est précisément parce que tout semblait stable que la crise se préparait. Les années calmes ne prouvent pas la solidité du système ; c’est au contraire pendant ces années que la fragilité s’accumule.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Une économie de dettes</h4>
<p>Minsky part d’une observation que les modèles dominants négligeaient. Dans une économie capitaliste moderne, l’investissement est financé à crédit. L’entreprise qui construit une usine, le ménage qui achète un logement, la banque qui prête prennent tous des engagements de paiement futurs, adossés à des revenus futurs incertains. L’économie forme ainsi un réseau de bilans, ces comptes qui recensent ce que chacun possède et ce qu’il doit. Et chaque mois, chaque acteur doit trouver de quoi honorer ses dettes.</p>
<h4>2. Trois manières de se financer</h4>
<p>Minsky classe ensuite les emprunteurs selon leur capacité à faire face à leurs engagements. En financement <b>couvert</b>, les revenus attendus suffisent à rembourser intérêts et capital. En financement <b>spéculatif</b>, ils ne couvrent que les intérêts. Le capital doit alors être refinancé à l’échéance, c’est-à-dire remplacé par un nouvel emprunt quand le premier arrive à son terme, ce qui suppose que les prêteurs restent disposés à prêter. En financement <b>Ponzi</b>, du nom d’un escroc des années 1920, les revenus ne couvrent même pas les intérêts ; pour payer, il faut emprunter davantage ou compter sur la hausse du prix des actifs. Prenons l’achat d’un logement. L’acheteur dont le salaire paie les intérêts et le remboursement est couvert, celui qui ne peut payer que les intérêts est spéculatif, et celui qui compte sur la revente du logement plus cher est en position Ponzi.</p>
${regimes}
<h4>3. La stabilité est déstabilisante</h4>
<p>Juste après une crise, les souvenirs sont frais. Prêteurs et emprunteurs restent prudents, et le financement couvert domine. Puis les années passent sans incident, les défauts de paiement se font rares, les prix des actifs montent. Les banques assouplissent leurs critères, car leurs concurrents le font et leurs modèles de risque, fondés sur le passé récent, signalent peu de danger. Les emprunteurs s’endettent davantage, puisque l’endettement a été payant, et la part des positions spéculatives et Ponzi augmente. Chacun agit de façon rationnelle compte tenu de l’expérience récente ; c’est l’ensemble qui devient fragile.</p>
<h4>4. Le moment Minsky</h4>
<p>Il suffit alors d’un choc modeste, une hausse des taux d’intérêt ou un retournement du marché immobilier, pour que les emprunteurs en financement Ponzi ne puissent plus payer. Ils doivent vendre leurs actifs, et les prix baissent. Les emprunteurs spéculatifs, qui comptaient sur le refinancement, voient à leur tour leurs prêteurs se retirer, et les ventes forcées se multiplient. La spirale rejoint la « déflation par la dette » décrite par <a href="#eco-fisher">Irving Fisher</a> en 1933. En vendant pour rembourser, chacun fait baisser les prix, alors que les dettes restent fixées en monnaie ; elles deviennent donc plus lourdes pour tous. Quant à l’expression « moment Minsky », l’analyste Paul McCulley l’a forgée en 1998, à propos de la crise russe.</p>
${sawtooth}
<h4>5. Le rôle de l’État</h4>
<p>Minsky en tire deux conclusions. La première est qu’une économie capitaliste avancée a besoin d’un « gros gouvernement », dont les déficits soutiennent les revenus et les profits pendant la crise. Elle a aussi besoin d’une « grosse banque centrale », prête à agir en <a href="#c-preteur-dernier-ressort">prêteur en dernier ressort</a>, c’est-à-dire à prêter aux banques quand plus personne ne veut le faire, pour éviter l’effondrement. La seconde est que ces interventions ont un coût. En sauvant le système, elles valident les comportements risqués et préparent la prochaine phase d’euphorie. D’où l’importance de la régulation pendant les années calmes, et non seulement après la crise.</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Les booms de crédit annoncent les crises</h4>
<p>En 2012, Moritz Schularick et Alan Taylor publient les séries de crédit qu’ils ont reconstituées pour quatorze pays riches depuis 1870. Ils montrent qu’une croissance rapide du crédit bancaire est le meilleur signal annonciateur des crises financières, bien plus que la dette publique ou l’inflation. Avec Òscar Jordà, ils établissent ensuite que les récessions précédées d’un boom de crédit, surtout immobilier, sont plus profondes et plus longues que les autres. L’intuition de Minsky reçoit là une confirmation statistique directe.</p>
<h4>Huit siècles de folie financière</h4>
<p>Dans Cette fois, c’est différent (2009), Carmen Reinhart et Kenneth Rogoff recensent les crises bancaires, de change et de dette sur huit siècles et dans des dizaines de pays. Leur titre résume un constat. À chaque époque, les acteurs se persuadent que les règles anciennes ne s’appliquent plus, grâce à une innovation financière, à une politique monétaire plus habile ou à une « nouvelle économie ». Et pourtant, les mêmes enchaînements se reproduisent.</p>
<h4>L’apport de Kindleberger</h4>
<p>Dans Manias, Panics, and Crashes (1978), l’historien Charles Kindleberger s’appuie sur Minsky pour décrire une séquence commune aux bulles. Tout commence par un « déplacement » qui ouvre de nouvelles opportunités. Viennent ensuite un essor alimenté par le crédit, l’euphorie, la vente des initiés qui encaissent leurs gains, puis la panique (<a href="#crises">voir l’anatomie des krachs</a>).</p>` }
    ],
    cas: [
      { titre: "La crise immobilière suisse des années 1990", html: `
<p>À la fin des années 1980, les prix de l’immobilier suisse s’envolent, portés par des taux bas, une vive concurrence entre banques et l’anticipation de hausses continues. Les banques régionales et cantonales prêtent largement en se fondant sur la valeur des immeubles. En 1989-1990, la Banque nationale relève fortement ses taux pour combattre l’inflation. Les prix immobiliers se retournent et baissent pendant plusieurs années. De nombreux emprunteurs ne peuvent plus payer, et les garanties qui couvraient leurs prêts perdent leur valeur. Plusieurs banques régionales disparaissent, dont la Spar- und Leihkasse de Thoune, fermée en 1991. Au cours de la décennie, les pertes du secteur bancaire se chiffrent en dizaines de milliards de francs. On reconnaît la séquence de Minsky : endettement croissant pendant le boom, hausse des taux, ventes forcées, chute des prix.</p>` },
      { titre: "Le Japon de la bulle et de la « décennie perdue »", html: `
<p>Dans la seconde moitié des années 1980, les prix des actions et des terrains japonais atteignent des niveaux extraordinaires, nourris par un crédit bancaire abondant garanti par l’immobilier. Fin décembre 1989, l’indice Nikkei culmine près de 39 000 points. Le resserrement monétaire de 1989-1990 fait éclater la bulle. Les banques se retrouvent chargées de créances douteuses, ces prêts qui risquent de ne jamais être remboursés. Pour éviter d’enregistrer des pertes, elles tardent à les reconnaître et continuent de prêter à des entreprises insolvables, incapables de payer leurs dettes. Le Japon entre alors dans une longue période de croissance faible et de baisse des prix. Le cas montre la seconde moitié du cycle de Minsky : quand les bilans sont endommagés, la reprise peut prendre une décennie.</p>` },
      { titre: "Les subprimes et la faillite de Lehman", html: `
<p>Les crédits immobiliers américains des années 2000 suivent presque à la lettre la typologie de Minsky. Aux prêts traditionnels, remboursés par le revenu de l’emprunteur, s’ajoutent des prêts à taux d’appel, très bas les premières années puis bien plus élevés. Viennent ensuite des prêts sans apport ni vérification de revenus, qui ne peuvent être remboursés que si les prix continuent de monter et permettent un refinancement. Les banques financent ces portefeuilles avec de la dette à très court terme. Quand les prix baissent en 2006-2007, l’édifice s’effondre (<a href="#crises" data-crisis="subprimes">voir la crise</a>). Les économistes et les journalistes redécouvrent alors Minsky, mort en 1996 ; ses livres, épuisés, sont réédités.</p>` }
    ],
    objections: `
<h4>1. Une théorie difficile à tester</h4>
<p>Minsky décrit un enchaînement, mais il ne dit ni quand la crise survient ni quelle ampleur elle aura. Les économistes de la tradition dominante lui ont longtemps reproché de ne pas proposer de modèle formel capable de prédictions précises. Depuis, des chercheurs comme Steve Keen ou Gennaro Zezza ont construit des modèles « minskiens », sans qu’un consensus se dégage.</p>
<h4>2. Toutes les périodes calmes ne finissent pas en crise</h4>
<p>Beaucoup de booms de crédit se terminent sans crise grave. Gary Gorton et Guillermo Ordoñez distinguent ainsi les « bons » et les « mauvais » booms, selon que la productivité progresse ou non en même temps que le crédit. Reste à la théorie d’expliquer pourquoi certains cycles basculent et d’autres non.</p>
<h4>3. L’aléa moral des sauvetages</h4>
<p>Si la banque centrale et l’État interviennent systématiquement, comme le recommande Minsky, les acteurs financiers apprennent qu’ils seront sauvés, et cette assurance encourage la prise de risque. Minsky voyait le problème, mais ses critiques jugent qu’il le sous-estimait.</p>
<h4>4. La réponse macroprudentielle est-elle suffisante ?</h4>
<p>Depuis 2008, les régulateurs ont développé des instruments pour freiner le crédit pendant les booms. On les dit macroprudentiels, parce qu’ils visent la solidité du système entier et non celle d’une seule banque. Mais la finance se déplace vers des acteurs moins régulés, comme les fonds d’investissement, les assureurs ou les plateformes, ce que l’on appelle la « finance de l’ombre ». La chute de Credit Suisse, rachetée en urgence par UBS en 2023, a montré que même une grande banque soumise aux règles renforcées peut perdre la confiance en quelques jours.</p>`,
    ecoles: `
<p><b><a href="#eco-keynes">Keynes</a></b> est la source principale de Minsky, qui le lit comme un théoricien de l’incertitude et de la finance, contre la version simplifiée qu’en donnait la synthèse néoclassique enseignée après 1945.</p>
<p><b>Irving Fisher</b> a décrit en 1933 la déflation par la dette, que Minsky intègre comme phase finale de son cycle.</p>
<p><b><a href="#eco-schumpeter">Schumpeter</a></b>, son premier directeur de thèse, voyait dans le crédit un moteur de l’innovation et des cycles.</p>
<p><b><a href="#eco-hayek">Hayek</a></b> et l’école autrichienne attribuent aussi les crises au crédit excessif, mais ils en rendent responsables la banque centrale et le système bancaire, qui maintiennent les taux sous leur niveau naturel ; Minsky, lui, voit dans l’instabilité une propriété du marché lui-même.</p>
<p><b><a href="#eco-friedman">Friedman</a></b> partage avec Minsky la conviction qu’il faut un prêteur en dernier ressort, mais pas sa méfiance envers les marchés financiers.</p>
<p><b>Ben Bernanke</b>, Douglas Diamond et Philip Dybvig, Nobel 2022, ont montré par d’autres voies le rôle central des banques et des paniques dans les crises.</p>`,
    source: {
      titre: "Hyman Minsky, « The Financial Instability Hypothesis », 1992",
      texte: "Au cours de périodes de prospérité prolongées, l’économie passe de relations financières qui la rendent stable à des relations financières qui la rendent instable.",
      notes: `
<p><b>Le contexte.</b> Ce texte de quelques pages, rédigé à la fin de sa carrière pour le Levy Economics Institute, résume en termes simples l’œuvre de toute une vie. Il paraît dans l’indifférence quasi générale de la profession.</p>
<p><b>Le mot clé : « prolongées ».</b> Ce n’est pas la prospérité qui est dangereuse, mais sa durée. Plus elle dure, plus la mémoire des crises s’efface et plus les marges de sécurité diminuent.</p>
<p><b>Une économie qui change de nature.</b> Minsky ne parle pas d’un choc qui frappe un système stable, mais d’un système dont la structure financière se transforme de l’intérieur. C’est ce qui distingue sa théorie des modèles où les crises viennent de l’extérieur.</p>`
    },
    quiz: [
      { q: "Qu’est-ce qui distingue un financement « spéculatif » au sens de Minsky ?",
        o: ["L’emprunteur utilise l’argent emprunté pour acheter des actions en Bourse", "Les revenus couvrent les intérêts, mais le capital doit être refinancé", "L’emprunteur ne paie aucun intérêt et attend la revente de son actif", "Les revenus couvrent à la fois les intérêts et le remboursement du capital"], c: 1,
        e: "En financement spéculatif, l’emprunteur dépend de la disposition des prêteurs à refinancer le capital à l’échéance." },
      { q: "Pourquoi, selon Minsky, la stabilité est-elle déstabilisante ?",
        o: ["Parce que les banques centrales relèvent les taux pendant les périodes calmes", "Parce que la confiance pousse à s’endetter davantage avec des marges plus faibles", "Parce que les prix stables empêchent les entreprises de s’adapter aux chocs de la conjoncture", "Parce que le calme prolongé fait monter l’inflation et érode les profits"], c: 1,
        e: "Les années sans incident encouragent prêteurs et emprunteurs à prendre plus de risques, ce qui accroît la fragilité de l’ensemble." },
      { q: "Qu’ont montré Schularick et Taylor sur 14 pays depuis 1870 ?",
        o: ["Que la hausse de la dette publique est le meilleur signal avancé des crises", "Qu’une forte croissance du crédit bancaire est le meilleur signal des crises", "Que les crises surviennent au hasard, sans signal annonciateur dans les données", "Que la hausse de l’inflation précède la plupart des krachs financiers"], c: 1,
        e: "Le boom du crédit précède la plupart des crises financières ; des travaux ultérieurs montrent qu’il les rend plus graves, surtout le crédit immobilier." },
      { q: "Que désigne l’expression « moment Minsky » ?",
        o: ["Le début d’une longue période d’euphorie où les prix des actifs s’envolent", "Quand des emprunteurs trop endettés doivent vendre leurs actifs en masse", "Le moment où la banque centrale baisse ses taux pour relancer le crédit", "La fin d’une récession, lorsque l’emploi et le crédit repartent ensemble"], c: 1,
        e: "Forgée par Paul McCulley en 1998, l’expression désigne le basculement d’un boom fondé sur la dette en ventes forcées et en effondrement des prix." },
      { q: "Quelle est la principale critique adressée aux recommandations de Minsky ?",
        o: ["Elles ignorent presque entièrement le rôle des banques dans le financement du crédit", "Les sauvetages systématiques encouragent la prise de risque (aléa moral)", "Elles accordent un rôle trop faible à la politique budgétaire de l’État", "Elles supposent des agents parfaitement rationnels et bien informés"], c: 1,
        e: "Si l’État et la banque centrale sauvent toujours le système, les acteurs financiers anticipent ce soutien et prennent davantage de risques." }
    ],
    transfert: { q: "Pendant dix ans, les prix des logements montent chaque année dans un pays, et les banques acceptent des prêts de plus en plus élevés par rapport aux revenus. Que dirait Minsky ?",
      o: ["Le risque de crise augmente justement parce que la période a été calme", "Le marché est sûr, puisque les prix montent depuis dix ans sans interruption", "Les banques sont devenues plus prudentes, ce qui protège le système", "Seule une brusque hausse des salaires pourrait encore provoquer une crise"], c: 0,
      e: "La confiance accumulée pousse à s’endetter davantage avec des marges plus faibles." },
    ouverte: {
      q: "Depuis la crise de 2008, de nombreux pays peuvent obliger leurs banques à détenir plus de fonds propres, l’argent apporté par leurs actionnaires qui absorbe les pertes, quand le crédit s’emballe. C’est le « volant anticyclique de fonds propres » prévu par les accords de Bâle III. En quoi cet outil s’inspire-t-il de Minsky, et quelles sont ses limites ?",
      r: "L’outil est directement minskien : il agit pendant la phase de confiance, quand la fragilité s’accumule, en rendant le crédit un peu plus coûteux et en constituant des réserves qui serviront lors du retournement. Plusieurs pays l’ont activé, comme le Royaume-Uni, la Suède ou la Suisse, et beaucoup l’ont relâché en mars 2020 pour que les banques continuent de prêter pendant la pandémie. Ses limites sont toutefois réelles : il est difficile de savoir quand une hausse des prix devient une bulle ; un supplément de fonds propres de quelques pourcents ne suffit pas à arrêter un emballement nourri par des taux très bas ; enfin, le crédit peut passer par des prêteurs non bancaires, fonds d’investissement, assurances ou caisses de pension, qui ne sont pas concernés. L’outil réduit le risque sans supprimer le cycle."
    },
    lectures: [
      ["Accessible", "Charles Kindleberger et Robert Aliber, Manias, Panics, and Crashes, 7e éd., 2015. Le grand récit des crises financières, nourri par Minsky."],
      ["Accessible", "Carmen Reinhart et Kenneth Rogoff, Cette fois, c’est différent : huit siècles de folie financière, 2009."],
      ["Intermédiaire", "Hyman Minsky, « The Financial Instability Hypothesis », 1992, une dizaine de pages accessibles en ligne."],
      ["Intermédiaire", "Hyman Minsky, Stabilizing an Unstable Economy, 1986, rééd. 2008."],
      ["Recherche", "Moritz Schularick et Alan Taylor, « Credit Booms Gone Bust », American Economic Review, 2012 ; Òscar Jordà, Moritz Schularick et Alan Taylor, « When Credit Bites Back », Journal of Money, Credit and Banking, 2013."]
    ],
    decouvrir: {
      questions: [
        { q: "Parmi les trois types d’emprunteurs de Minsky, lequel est le plus fragile ?",
          o: ["Celui qui ne paie même pas les intérêts et parie sur la hausse des prix", "Celui dont les revenus couvrent à la fois les intérêts et le capital", "Celui qui paie les intérêts avec ses revenus courants et refinance le capital emprunté", "Tous sont aussi fragiles, car tous dépendent du même taux d’intérêt"], c: 0,
          e: "Il dépend entièrement de la hausse des prix de ce qu’il a acheté." },
        { q: "Selon la notice, quel événement peut faire basculer une économie très endettée ?",
          o: ["Une hausse des taux d’intérêt ou une baisse des prix de l’immobilier", "Une baisse des impôts qui laisse davantage de revenu aux ménages", "Une hausse des salaires qui permet aux ménages de rembourser plus vite", "Une bonne récolte qui fait baisser les prix des produits agricoles"], c: 0,
          e: "Les emprunteurs fragiles doivent vendre, les prix chutent, et la panique se propage." }
      ],
      duree: 5,
      html: `
<h3>Le calme avant la tempête</h3>
<p>En 2004, les économistes se félicitent : depuis vingt ans, les crises semblent devenues rares. Trois ans plus tard éclate la plus grave crise financière depuis 1929. L’économiste américain <a href="#eco-minsky">Hyman Minsky</a> avait expliqué pourquoi bien avant : c’est justement quand tout va bien que les crises se préparent.</p>
<h3>Trois manières d’emprunter</h3>
<p>Minsky distingue trois types d’emprunteurs. Ceux qui peuvent tout rembourser avec leurs revenus. Ceux qui ne peuvent payer que les intérêts et comptent sur un nouveau prêt pour rembourser le reste. Et ceux qui ne peuvent même pas payer les intérêts, et parient sur la hausse des prix de ce qu’ils ont acheté pour s’en sortir.</p>
${regimes}
<h3>Pourquoi la confiance devient dangereuse</h3>
<p>Après une crise, tout le monde est prudent. Puis les années passent, les prix montent, les défauts de paiement sont rares. Les banques prêtent plus facilement, les emprunteurs s’endettent davantage. Petit à petit, la part des emprunteurs fragiles augmente. Il suffit alors d’une hausse des taux ou d’une baisse des prix de l’immobilier pour que tout bascule : ceux qui ne peuvent plus payer vendent, les prix chutent, et la panique se propage.</p>
<h3>À retenir</h3>
<p>« La stabilité est déstabilisante. » Cette idée a été redécouverte après la crise de 2008 et inspire aujourd’hui les règles qui obligent les banques à mettre de l’argent de côté quand le crédit s’emballe. La notice complète présente les preuves historiques et les débats.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "La « grande modération » et la crise que personne n’avait vue venir.",
      raisonnement: "Cinq étapes : dettes, trois régimes de financement, stabilité déstabilisante, moment Minsky, rôle de l’État.",
      preuves: "Les booms de crédit depuis 1870, huit siècles de crises, l’anatomie de Kindleberger.",
      cas: "La crise immobilière suisse des années 1990, la bulle japonaise, les subprimes.",
      objections: "Une théorie difficile à tester, les bons booms, l’aléa moral, la finance de l’ombre.",
      ecoles: "Keynes, Fisher, Schumpeter, Hayek, Friedman, Bernanke, Diamond et Dybvig.",
      source: "Minsky, 1992 : comment la prospérité prolongée transforme la structure financière.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Cinq lectures classées par niveau."
    }
  };

  /* =====================================================================
     6. PLUS-VALUE (MARX)
     ===================================================================== */
  const journee = fig(250, (() => {
    const L = 40, W = 560, y = 70, h = 46, hour = W / 12;
    let s = `<text x="${L}" y="34" ${T}>La journée de travail de 12 heures dans l’exemple de Marx</text>`;
    s += `<rect x="${L}" y="${y}" width="${hour * 6}" height="${h}" rx="6" style="fill:var(--note-soft); stroke:var(--note)"/>`;
    s += `<rect x="${L + hour * 6}" y="${y}" width="${hour * 6}" height="${h}" rx="6" style="fill:color-mix(in srgb, var(--serial) 14%, transparent); stroke:var(--serial)"/>`;
    s += `<text x="${L + hour * 3}" y="${y + 29}" text-anchor="middle" ${T}>Travail nécessaire : 6 h</text>`;
    s += `<text x="${L + hour * 9}" y="${y + 29}" text-anchor="middle" ${T}>Surtravail : 6 h</text>`;
    for (let i = 0; i <= 12; i += 2) s += `<text x="${L + i * hour}" y="${y + h + 18}" text-anchor="middle" ${M}>${i} h</text>`;
    s += `<text x="${L + hour * 3}" y="${y + h + 44}" text-anchor="middle" ${S}>produit l’équivalent du salaire</text>`;
    s += `<text x="${L + hour * 9}" y="${y + h + 44}" text-anchor="middle" ${S}>produit la plus-value</text>`;
    s += `<text x="${L}" y="226" ${S}>Taux de plus-value = surtravail / travail nécessaire = 6 / 6 = 100 %.</text><text x="${L}" y="242" ${S}>Allonger la journée ou réduire le travail nécessaire l’augmente.</text>`;
    return s;
  })(), "Schéma de l’exemple de Marx (Le Capital, livre I). Le salaire paie la valeur de la force de travail ; la valeur produite au-delà revient au capitaliste.", "Barre représentant une journée de 12 heures divisée en travail nécessaire et surtravail");

  const deux = fig(230, `
    <rect x="20" y="30" width="290" height="180" rx="10" style="fill:var(--card); stroke:var(--note)"/>
    <text x="165" y="58" text-anchor="middle" style="fill:var(--note); font:700 14px Geist, sans-serif">Plus-value absolue</text>
    <text x="165" y="86" text-anchor="middle" ${S}>On allonge la journée de travail</text>
    <rect x="50" y="110" width="140" height="22" rx="4" style="fill:var(--note-soft)"/><rect x="190" y="110" width="70" height="22" rx="4" style="fill:color-mix(in srgb, var(--serial) 14%, transparent)"/>
    <rect x="50" y="146" width="140" height="22" rx="4" style="fill:var(--note-soft)"/><rect x="190" y="146" width="100" height="22" rx="4" style="fill:color-mix(in srgb, var(--serial) 20%, transparent)"/>
    <text x="165" y="196" text-anchor="middle" ${S}>Limite : la fatigue, la loi, la résistance ouvrière</text>
    <rect x="330" y="30" width="290" height="180" rx="10" style="fill:var(--card); stroke:var(--plum)"/>
    <text x="475" y="58" text-anchor="middle" style="fill:var(--plum); font:700 14px Geist, sans-serif">Plus-value relative</text>
    <text x="475" y="86" text-anchor="middle" ${S}>Les biens de l’ouvrier deviennent moins chers</text>
    <rect x="360" y="110" width="140" height="22" rx="4" style="fill:var(--note-soft)"/><rect x="500" y="110" width="70" height="22" rx="4" style="fill:color-mix(in srgb, var(--serial) 14%, transparent)"/>
    <rect x="360" y="146" width="95" height="22" rx="4" style="fill:var(--note-soft)"/><rect x="455" y="146" width="115" height="22" rx="4" style="fill:color-mix(in srgb, var(--serial) 20%, transparent)"/>
    <text x="475" y="196" text-anchor="middle" ${S}>Moteur : le progrès technique et la productivité</text>`,
    "Les deux manières d’accroître la plus-value. En vert, le travail nécessaire ; en rouge, le surtravail. À gauche, la journée s’allonge ; à droite, elle garde la même durée mais le travail nécessaire se réduit.",
    "Comparaison schématique de la plus-value absolue et de la plus-value relative");

  OEC.notices["plus-value"] = {
    essentiel: [
      "Pour Marx, le profit ne vient pas d’un échange inégal sur le marché, mais de la production : l’ouvrier vend sa force de travail à sa valeur, mais travaille plus longtemps qu’il ne faut pour produire l’équivalent de son salaire.",
      "Ce surtravail produit la plus-value, que le capitaliste s’approprie. Elle augmente si l’on allonge la journée (plus-value absolue) ou si le progrès technique rend moins chers les biens que consomme l’ouvrier (plus-value relative).",
      "La théorie repose sur la valeur-travail, que l’économie dominante a abandonnée ; mais la question qu’elle pose, celle du partage de la valeur ajoutée entre salaires et profits, reste au cœur des débats économiques."
    ],
    sections: [
      { id: "depart", titre: "La question de départ : d’où vient le profit, si tout s’échange à sa valeur ?", html: `
<p>Un fabricant de fil achète du coton, loue des machines, embauche des ouvriers. Il paie chacun au prix du marché, le coton à son cours, les machines à leur valeur, les ouvriers au salaire courant. Il vend ensuite son fil, lui aussi au prix du marché. Et pourtant, il termine l’année avec plus d’argent qu’il n’en avait avancé. D’où vient ce surplus ?</p>
<p>Des économistes de son temps, comme Jean-Baptiste Say ou Nassau Senior, l’attribuaient à la « productivité du capital », ou y voyaient la récompense de l’abstinence d’un capitaliste qui renonce à consommer. <a href="#eco-marx">Marx</a> juge ces réponses insuffisantes. Si chacun achète et vend à la valeur, l’échange ne peut pas créer de valeur nouvelle, puisque ce que l’un gagne, l’autre le perd. Le profit doit donc naître ailleurs, dans la production elle-même. La réponse que Marx donne au livre I du Capital (1867) porte un nom, la plus-value, et elle est au cœur de toute sa théorie.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Travail et force de travail</h4>
<p>Marx reprend à <a href="#eco-ricardo">Ricardo</a> l’idée que la valeur d’une marchandise dépend du travail nécessaire à sa production. Il la précise en parlant de <a href="#c-valeur-travail">travail socialement nécessaire</a>, c’est-à-dire du temps qu’il faut en moyenne pour la fabriquer avec les techniques courantes de l’époque. Il y ajoute une distinction décisive. L’ouvrier ne vend pas son travail, qui n’existe pas encore au moment de l’embauche ; il vend sa <b>force de travail</b>, c’est-à-dire sa capacité à travailler pendant une journée. Comme toute marchandise, cette force de travail a une valeur. C’est celle des biens nécessaires pour la produire et la reproduire, autrement dit pour nourrir, loger et entretenir l’ouvrier et sa famille, selon les normes sociales de l’époque.</p>
<h4>2. Une marchandise qui crée plus de valeur qu’elle n’en coûte</h4>
<p>Or la force de travail a une propriété unique, puisque son usage, le travail, crée de la valeur. Supposons que les biens dont l’ouvrier a besoin pour une journée représentent six heures de travail. Le capitaliste paie donc l’équivalent de six heures. Mais il a acheté la force de travail pour une journée entière, disons douze heures. Pendant les six premières, l’ouvrier produit l’équivalent de son salaire ; c’est le <b>travail nécessaire</b>. Pendant les six suivantes, il produit une valeur supplémentaire, que le capitaliste s’approprie sans rien payer. C’est le <b>surtravail</b>, d’où naît la plus-value.</p>
${journee}
<h4>3. Capital constant et capital variable</h4>
<p>Marx distingue ensuite deux parts du capital. Le capital <b>constant</b> (c) sert à acheter machines et matières premières ; il transmet sa valeur au produit sans l’accroître. Le capital <b>variable</b> (v) sert à acheter la force de travail, et c’est la seule partie qui crée une valeur nouvelle, supérieure à son coût. La valeur du produit s’écrit donc c + v + pl, où pl est la plus-value. Le rapport pl/v est le <b>taux de plus-value</b>, ou taux d’exploitation ; le rapport pl/(c + v) est le <b>taux de profit</b>. Un exemple chiffré rend la différence visible. Si un fabricant avance 60 en coton et en usure des machines (c) et 20 en salaires (v), et que ses ouvriers produisent une plus-value de 20, le fil vaut 100. Le taux de plus-value atteint alors 20/20 = 100 %, mais le taux de profit seulement 20/80 = 25 %.</p>
<h4>4. Plus-value absolue et relative</h4>
<p>Le capitaliste dispose de deux moyens pour accroître la plus-value. Le premier consiste à allonger la journée de travail ; c’est la plus-value <b>absolue</b>. Marx consacre un long chapitre aux luttes menées en Angleterre autour de la durée du travail, des journées de quinze heures dans les filatures jusqu’à la loi des dix heures de 1847. Le second consiste à réduire, à durée égale, le temps de travail nécessaire. Si le progrès technique fait baisser le prix du pain, des vêtements et du logement, la valeur de la force de travail diminue, et le surtravail augmente. C’est la plus-value <b>relative</b>, liée à la productivité.</p>
${deux}
<h4>5. De la plus-value aux crises</h4>
<p>La concurrence pousse chaque capitaliste à introduire des machines pour réduire ses coûts. Mais, pour Marx, les machines ne créent pas de plus-value ; seul le travail vivant, celui des ouvriers à l’ouvrage, en crée. À mesure que la part du capital constant augmente, la plus-value se rapporte à un capital total de plus en plus grand. Si le taux de plus-value ne change pas, le taux de profit tend donc à baisser. C’est la « loi de la baisse tendancielle du taux de profit », exposée au livre III. Marx y voit l’une des sources des crises récurrentes du capitalisme, tout en énumérant de nombreuses « causes contraires », comme la baisse du prix des machines ou l’intensification du travail.</p>
<h4>6. Le problème de la transformation</h4>
<p>Une difficulté surgit alors. Si seul le travail crée de la plus-value, les industries qui emploient beaucoup de travailleurs et peu de machines devraient être plus rentables que les autres. Or la concurrence égalise les taux de profit entre secteurs. Au livre III, Marx avance une réponse. Les marchandises ne s’échangent plus à leur valeur mais à des « prix de production », qui redistribuent la plus-value totale entre secteurs selon le capital avancé, de sorte que chaque secteur obtient le même taux de profit. En 1896, Eugen von Böhm-Bawerk juge cette solution contradictoire, et la controverse sur ce « problème de la transformation » dure encore.</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Le partage de la valeur ajoutée</h4>
<p>La théorie de la plus-value ne se teste pas directement, mais la question qu’elle pose se mesure. Quelle part de la valeur ajoutée, c’est-à-dire de la richesse créée par les entreprises une fois payés leurs achats aux fournisseurs, revient aux salaires, et quelle part aux profits ? Pendant longtemps, la part des salaires a semblé remarquablement stable dans les pays riches, autour des deux tiers. En 1961, l’économiste Nicholas Kaldor en avait fait l’un de ses « faits stylisés », ces régularités observées sur une longue période. Depuis les années 1980, pourtant, elle a baissé dans de nombreux pays. Loukas Karabarbounis et Brent Neiman (2014) estiment ce recul à environ cinq points de pourcentage au niveau mondial. Ils l’attribuent en partie à la baisse du prix des équipements, qui pousse à remplacer le travail par du capital.</p>
<h4>Les entreprises « superstars »</h4>
<p>David Autor et ses coauteurs (2020) montrent que la baisse de la part salariale aux États-Unis vient surtout de l’essor de grandes entreprises très productives, qui emploient relativement peu de salariés au regard de leur chiffre d’affaires. Une lecture marxiste y voit une illustration de la concentration du capital. Les économistes contemporains l’expliquent plutôt par le numérique, les effets de réseau et la concurrence imparfaite.</p>
<h4>Le théorème d’Okishio</h4>
<p>En 1961, l’économiste japonais Nobuo Okishio, sympathisant marxiste, démontre qu’une innovation, adoptée par des capitalistes parce qu’elle réduit leurs coûts, ne peut pas faire baisser le taux de profit général tant que le pouvoir d’achat des salaires ne change pas. Ce théorème a fragilisé la loi de la baisse tendancielle et suscité un long débat parmi les économistes marxistes eux-mêmes.</p>` }
    ],
    cas: [
      { titre: "La bataille pour la journée de dix heures", html: `
<p>Au début du XIXe siècle, dans les filatures anglaises, des enfants de sept ou huit ans travaillent souvent douze à quatorze heures par jour. Créés par la loi de 1833, les inspecteurs des fabriques décrivent ces conditions dans des rapports que Marx exploite abondamment. Il faut des décennies de mobilisation ouvrière et philanthropique pour qu’une loi, en 1847, limite à dix heures par jour le travail des femmes et des adolescents dans le textile. Marx y voit la première victoire de l’économie politique de la classe ouvrière sur celle de la bourgeoisie. C’est aussi, à ses yeux, la preuve que la durée de la journée, donc la plus-value absolue, se décide dans un rapport de force et n’a rien d’une donnée naturelle.</p>` },
      { titre: "Ford et la journée à cinq dollars", html: `
<p>En janvier 1914, Henry Ford annonce qu’il va presque doubler le salaire de ses ouvriers, porté à cinq dollars par jour, et ramener la journée à huit heures. Introduite l’année précédente, la chaîne de montage a fait chuter le temps de fabrication d’une Ford T. Mais le travail y est si pénible que les ouvriers démissionnent en masse et qu’il faut sans cesse les remplacer. Pour une lecture marxiste, le cas illustre la plus-value relative. La productivité permet à la fois des salaires plus élevés et des profits considérables, tandis que la baisse du prix de l’automobile en fait un bien accessible aux ouvriers eux-mêmes. Le marxiste italien Antonio Gramsci analyse ce « <dfn data-g=mode-regulation>fordisme</dfn> » dans ses <i>Cahiers de prison</i>. Plus tard, l’école française de la régulation y verra un compromis entre production de masse et consommation de masse.</p>` },
      { titre: "La part des salaires depuis 1980", html: `
<p>Dans la plupart des pays riches, la part des salaires dans la valeur ajoutée a reculé depuis les années 1980, de façon particulièrement nette aux États-Unis à partir des années 2000. Les explications avancées sont multiples. On cite notamment le progrès technique favorable au capital, la mondialisation et la concurrence des pays à bas salaires, l’affaiblissement des syndicats, la concentration des marchés et la financiarisation, c’est-à-dire le poids croissant de la finance et des actionnaires dans la conduite des entreprises. Les héritiers de Marx y voient une hausse du taux d’exploitation. La plupart des économistes y voient plutôt un ensemble de causes que l’on peut analyser sans recourir à la théorie de la valeur-travail. Beaucoup s’accordent toutefois à dire que la répartition, que les classiques plaçaient au centre de l’économie politique, est redevenue une question majeure.</p>` }
    ],
    objections: `
<h4>1. La théorie de la valeur-travail</h4>
<p>Toute la construction repose sur l’idée que seul le travail crée de la valeur. Les marginalistes, qui raisonnent sur la dernière unité consommée ou produite, ont fondé la valeur sur l’utilité et la rareté. À leur suite, la théorie moderne explique les prix par l’offre et la demande de tous les facteurs, sans privilégier le travail. Dans ce cadre, le profit rémunère le capital, le risque et le temps, et la notion de surtravail perd son sens.</p>
<h4>2. Le problème de la transformation</h4>
<p>Le passage des valeurs aux prix observés reste controversé. Des économistes comme Paul Samuelson (1971) ont jugé que les valeurs étaient un « détour inutile » pour expliquer les prix. Les marxistes ont proposé de nombreuses solutions, sans consensus.</p>
<h4>3. Le rôle de l’entrepreneur et du risque</h4>
<p><a href="#eco-schumpeter">Schumpeter</a> et l’école autrichienne objectent que le profit récompense l’innovation, la coordination et la prise de risque. Selon eux, la théorie de Marx ignore ces fonctions ou les réduit à du travail de supervision.</p>
<h4>4. Les prédictions démenties</h4>
<p>Marx annonçait une paupérisation croissante de la classe ouvrière. Les salaires réels ont pourtant fortement augmenté dans les pays industrialisés depuis le milieu du XIXe siècle. Ses défenseurs répondent qu’il parlait de paupérisation relative, c’est-à-dire d’un retard croissant des salaires sur les revenus du capital, ou que ces hausses sont le fruit des luttes sociales et non d’une tendance spontanée.</p>`,
    ecoles: `
<p><b><a href="#eco-smith">Smith</a> et <a href="#eco-ricardo">Ricardo</a></b> ont fourni à Marx la théorie de la valeur-travail ; Ricardo voyait déjà le conflit de répartition entre salaires et profits.</p>
<p><b>Les « socialistes ricardiens »</b>, comme Thomas Hodgskin dans les années 1820, avaient tiré de Ricardo l’idée que le travailleur devrait recevoir tout le produit de son travail.</p>
<p><b>Les marginalistes</b>, notamment John Bates Clark (1899), soutiennent que dans un marché concurrentiel chaque facteur est payé selon sa productivité marginale, c’est-à-dire ce qu’ajoute à la production la dernière unité employée. Il n’y aurait donc pas d’exploitation.</p>
<p><b><a href="#eco-robinson">Joan Robinson</a></b> réinterprète l’exploitation comme l’écart entre salaire et productivité dû au pouvoir de marché des employeurs, sans recourir à la valeur-travail.</p>
<p><b>Piero Sraffa</b> (1960) reconstruit une théorie des prix à partir des conditions de production, qui renoue avec les classiques sans passer par les valeurs-travail.</p>
<p><b><a href="#eco-piketty">Piketty</a></b> reprend la question de la répartition entre capital et travail, avec des données historiques et sans la théorie de la plus-value.</p>`,
    source: {
      titre: "Karl Marx, Le Capital, livre I, 1867, section sur la journée de travail",
      texte: "Le capital est du travail mort qui, semblable au vampire, ne s’anime qu’en suçant le travail vivant, et sa vie est d’autant plus allègre qu’il en pompe davantage.",
      notes: `
<p><b>Le contexte.</b> La phrase figure dans les premières pages du chapitre sur la journée de travail, le plus empirique du livre, nourri des rapports officiels anglais, ceux des inspecteurs des fabriques et des commissions d’enquête, et de la presse, sur les enfants des filatures, les boulangers épuisés, les couturières mortes de surmenage.</p>
<p><b>Ce que dit l’image.</b> Le « travail mort », ce sont les machines et matières premières, fruit du travail passé. Elles ne produisent rien par elles-mêmes ; il leur faut du travail vivant pour transmettre leur valeur, et seul ce travail en crée une nouvelle. Le capital a donc intérêt à absorber le plus de travail vivant possible, c’est-à-dire à allonger la journée.</p>
<p><b>Le style de Marx.</b> Le Capital mêle démonstration abstraite, histoire sociale et images littéraires. Cette écriture explique en partie son influence bien au-delà du cercle des économistes. Elle explique aussi les critiques de ceux qui lui reprochent de mêler analyse et indignation morale.</p>`
    },
    quiz: [
      { q: "Selon Marx, que vend l’ouvrier au capitaliste ?",
        o: ["Son travail, payé selon la quantité exacte qu’il produit", "Sa force de travail, pour une durée donnée et un salaire", "Le produit fini de son travail, qu’il cède au patron", "Son temps libre, qu’il échange chaque jour contre un salaire"], c: 1,
        e: "La distinction entre travail et force de travail est la clé : le capitaliste paie la valeur de la force de travail, mais utilise celle-ci pour produire davantage de valeur." },
      { q: "Si le travail nécessaire est de 4 heures et la journée de 10 heures, quel est le taux de plus-value ?",
        o: ["40 %", "60 %", "150 %", "250 %"], c: 2,
        e: "Le surtravail est de 10 − 4 = 6 heures. Taux de plus-value = 6 / 4 = 150 %." },
      { q: "Qu’est-ce que la plus-value relative ?",
        o: ["La plus-value obtenue en allongeant la durée de la journée de travail", "La plus-value obtenue en réduisant le temps de travail nécessaire par la productivité", "La plus-value réalisée sur les marchés étrangers plutôt que dans le pays", "La part de la plus-value qui est versée aux actionnaires sous forme de dividendes"], c: 1,
        e: "Si les biens de l’ouvrier deviennent moins chers à produire, la valeur de sa force de travail baisse, et le surtravail augmente à journée constante." },
      { q: "Pourquoi le capital constant ne crée-t-il pas de plus-value selon Marx ?",
        o: ["Parce qu’il est financé par l’emprunt plutôt que par les profits passés", "Parce que machines et matières premières ne font que transmettre leur valeur", "Parce que les machines remplacent peu à peu les ouvriers dans l’atelier", "Parce qu’il s’use trop vite pour dégager un profit avant d’être remplacé par de nouvelles machines"], c: 1,
        e: "Seul le travail vivant crée une valeur nouvelle. Les machines transmettent au produit la valeur qu’elles ont coûtée, au fur et à mesure de leur usure." },
      { q: "Quelle est la principale objection de l’économie dominante à la théorie de la plus-value ?",
        o: ["Elle ignore complètement le rôle des machines et du capital dans la production", "Elle repose sur la valeur-travail, alors que l’offre et la demande fixent les prix", "Elle surestime le niveau des salaires que les entreprises peuvent verser", "Elle sous-estime le rôle des syndicats dans la fixation des salaires ouvriers"], c: 1,
        e: "Depuis la révolution marginaliste, la valeur n’est plus rattachée au seul travail ; le profit est vu comme la rémunération du capital, du risque et du temps." }
    ],
    transfert: { q: "Un pays ramène la journée de travail de 12 à 8 heures sans changer les salaires, qui correspondent toujours à six heures de travail. Selon le raisonnement de Marx, qu’arrive-t-il à la plus-value par ouvrier ?",
      o: ["Elle diminue, car le surtravail passe de six heures à deux heures par jour", "Elle augmente, car la journée plus courte rend l’ouvrier plus productif", "Elle ne change pas, car le salaire reste le même qu’avant la réduction", "Elle disparaît, car huit heures de travail suffisent désormais à payer le salaire"], c: 0,
      e: "C’est pourquoi la durée de la journée a été au cœur des luttes ouvrières du XIXe siècle." },
    ouverte: {
      q: "Dans les économies de services, où une grande partie de la valeur vient de la banque, de la pharmacie ou du conseil, la notion de plus-value garde-t-elle un sens ?",
      r: "On peut défendre les deux positions. Un marxiste soulignera que le salarié d’une banque ou d’un laboratoire produit aussi plus de valeur qu’il n’en reçoit, et que la part élevée des profits dans ces secteurs illustre l’appropriation du surtravail ; il notera aussi que certains pays, places financières ou centres de négoce, captent une partie de la valeur produite ailleurs. Un critique répondra que la valeur d’un médicament tient à la recherche, aux brevets, au capital investi et au risque, et qu’il est impossible de la mesurer en heures de travail ; la notion de plus-value devient alors une métaphore plus qu’un outil. Entre les deux, beaucoup d’économistes retiennent la question posée par Marx, le partage de la valeur ajoutée entre salaires et profits, tout en la mesurant avec d’autres outils."
    },
    lectures: [
      ["Accessible", "Karl Marx, Salaire, prix et profit, 1865. Une conférence devant des ouvriers, l’introduction la plus claire à sa théorie."],
      ["Accessible", "David Harvey, A Companion to Marx’s Capital, 2010. Un guide de lecture du livre I, chapitre par chapitre."],
      ["Intermédiaire", "Karl Marx, Le Capital, livre I (1867), sections III à V."],
      ["Intermédiaire", "Gareth Stedman Jones, Karl Marx: Greatness and Illusion, 2016, pour situer l’œuvre dans son époque."],
      ["Recherche", "Loukas Karabarbounis et Brent Neiman, « The Global Decline of the Labor Share », Quarterly Journal of Economics, 2014 ; Nobuo Okishio, « Technical Changes and the Rate of Profit », 1961."]
    ],
    decouvrir: {
      questions: [
        { q: "Selon Marx, l’ouvrier produit l’équivalent de son salaire en six heures et travaille douze heures. Que produit-il pendant les six autres ?",
          o: ["Une valeur que le patron garde sans la payer, appelée plus-value", "Rien de plus, puisque son salaire correspond déjà à tout ce qu’il produit", "Un second salaire, que le patron lui verse en fin de journée", "Une valeur qui revient à l’État sous forme d’impôts sur le travail"], c: 0,
          e: "C’est le surtravail, source du profit selon Marx." },
        { q: "Selon la notice, quelle question posée par Marx reste centrale aujourd’hui ?",
          o: ["Comment la richesse produite se partage entre salaires et profits", "Comment fixer le prix de l’or et des autres métaux précieux sur les marchés", "Comment supprimer la monnaie pour revenir à l’échange direct", "Comment augmenter la population pour accroître la production"], c: 0,
          e: "Depuis les années 1980, la part des salaires a baissé dans de nombreux pays." }
      ],
      duree: 5,
      html: `
<h3>D’où vient le profit ?</h3>
<p>Un patron achète du coton, des machines et le travail de ses ouvriers au prix du marché. Il vend son fil au prix du marché. Pourtant, il gagne de l’argent. Pour <a href="#eco-marx">Karl Marx</a>, ce profit ne peut pas venir du commerce, puisque tout s’y échange à sa valeur. Il doit venir du travail lui-même.</p>
<h3>Le surtravail</h3>
<p>Marx distingue le travail et la <b>force de travail</b>, c’est-à-dire la capacité de travailler. Le salaire paie ce qu’il faut à l’ouvrier pour vivre. Supposons que cela corresponde à six heures de travail. Mais l’ouvrier travaille douze heures. Pendant les six premières, il produit l’équivalent de son salaire ; pendant les six suivantes, il produit une valeur que le patron garde sans la payer. C’est la <b>plus-value</b>.</p>
${journee}
<h3>Deux façons de l’augmenter</h3>
<p>Le patron peut allonger la journée de travail, ce qui a provoqué au XIXe siècle de longues luttes pour la limiter à dix, puis huit heures. Il peut aussi, grâce aux machines, rendre moins chers les produits que consomme l’ouvrier : son salaire couvre alors ses besoins en moins d’heures, et le reste de la journée produit davantage de plus-value.</p>
<h3>À retenir, et à discuter</h3>
<p>Cette théorie repose sur une idée que la plupart des économistes ont abandonnée, celle que seul le travail crée de la valeur. Mais la question qu’elle pose reste centrale : comment se partage la richesse produite entre les salaires et les profits ? Depuis les années 1980, la part des salaires a baissé dans de nombreux pays. La notice complète présente le raisonnement et les débats.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "Si tout s’échange à sa valeur, d’où vient le profit du fabricant ?",
      raisonnement: "Six étapes, de la force de travail au problème de la transformation.",
      preuves: "Le partage salaires-profits, les entreprises superstars, le théorème d’Okishio.",
      cas: "La loi des dix heures de 1847, la journée à cinq dollars de Ford, la part des salaires depuis 1980.",
      objections: "La valeur-travail, la transformation, l’entrepreneur et le risque, les prédictions démenties.",
      ecoles: "Smith et Ricardo, les socialistes ricardiens, Clark, Robinson, Sraffa, Piketty.",
      source: "Marx et l’image du capital vampire.",
      quiz: "Six questions corrigées, dont un calcul, et une question de réflexion.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
})();
