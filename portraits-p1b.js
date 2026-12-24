/* Œconomia — portraits longs, lot 1 (b) : Karl Marx, Friedrich Hayek */
(function () {
  const { T, S, M, fig, arrow, lifeline } = OEC.pfx;
  const LABELS = { cas: "Épisodes marquants", objections: "Critiques et adversaires", ecoles: "Héritiers et postérité" };
  const card = (x, y, w, h, t, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" style="fill:var(--ink); font:700 13px Geist, sans-serif">${t}</text>`;

  /* =====================================================================
     KARL MARX
     ===================================================================== */
  const vieMarx = lifeline(1818, 1883, [
    [1818, "naissance à Trèves", true], [1841, "doctorat de philosophie", false], [1844, "amitié avec Engels à Paris", true], [1848, "Manifeste du parti communiste", false],
    [1849, "exil à Londres", true], [1864, "Première Internationale", false], [1867, "Le Capital, livre I", true], [1883, "mort à Londres", false]
  ], "Karl Marx, 1818-1883", "Une vie d’exil et de pauvreté, de Trèves à Cologne, Paris, Bruxelles puis Londres, où Marx passe ses trente-quatre dernières années, en grande partie dans la salle de lecture du British Museum. Engels publiera après sa mort les livres II et III du Capital.");

  const circuits = fig(290, (() => {
    let s = `<text x="20" y="24" ${T}>Deux circuits de l’échange selon Marx</text>`;
    s += `<text x="160" y="58" text-anchor="middle" style="fill:var(--note); font:700 13px Geist, sans-serif">Vendre pour acheter : M – A – M</text>`;
    s += card(20, 76, 80, 44, "M", "var(--note)") + card(120, 76, 80, 44, "A", "var(--gold)") + card(220, 76, 80, 44, "M′", "var(--note)");
    s += arrow(102, 98, 118, 98) + arrow(202, 98, 218, 98);
    s += `<text x="160" y="146" text-anchor="middle" ${S}>Le tisserand vend sa toile pour acheter</text><text x="160" y="162" text-anchor="middle" ${S}>du pain : le but est la valeur d’usage.</text>`;
    s += `<text x="480" y="58" text-anchor="middle" style="fill:var(--serial); font:700 13px Geist, sans-serif">Acheter pour vendre : A – M – A′</text>`;
    s += card(340, 76, 80, 44, "A", "var(--gold)") + card(440, 76, 80, 44, "M", "var(--note)") + card(540, 76, 80, 44, "A′ > A", "var(--serial)");
    s += arrow(422, 98, 438, 98) + arrow(522, 98, 538, 98);
    s += `<text x="480" y="146" text-anchor="middle" ${S}>Le capitaliste avance de l’argent pour</text><text x="480" y="162" text-anchor="middle" ${S}>en récupérer davantage : c’est le capital.</text>`;
    s += `<rect x="20" y="190" width="600" height="72" rx="8" style="fill:var(--paper-2); stroke:var(--line)"/>`;
    s += `<text x="320" y="216" text-anchor="middle" style="fill:var(--ink); font:700 12.5px Geist, sans-serif">D’où vient le surplus A′ − A, si les échanges se font à leur valeur ?</text>`;
    s += `<text x="320" y="238" text-anchor="middle" ${S}>Réponse de Marx : d’une marchandise particulière, la force de travail,</text>`;
    s += `<text x="320" y="254" text-anchor="middle" ${S}>qui produit plus de valeur qu’elle n’en coûte. C’est la plus-value.</text>`;
    return s;
  })(), "M désigne la marchandise, A l’argent. Le Capital (livre I, chapitres 4 à 6) part de cette énigme : dans une économie où tout s’échange à sa valeur, comment l’argent peut-il s’accroître ? Marx en tire sa théorie de l’exploitation (voir plus-value).", "Deux circuits d’échange comparés");

  OEC.portraits["marx"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Karl Marx (1818-1883), philosophe, journaliste et économiste allemand, a voulu montrer que le capitalisme repose sur l’exploitation du travail salarié et qu’il est traversé de contradictions qui le conduiront à être dépassé. Le Capital (1867) en est l’œuvre centrale.",
      "Il reprend la théorie classique de la valeur-travail pour en tirer une théorie de la plus-value, et propose une conception matérialiste de l’histoire, où les rapports de production et les luttes de classes expliquent les transformations des sociétés.",
      "Son influence politique a été immense, des partis socialistes aux régimes communistes du XXe siècle. Ses prédictions centrales ont été démenties, mais son analyse de l’accumulation, de la concentration et des crises du capitalisme continue d’inspirer économistes et historiens."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Karl Marx naît le 5 mai 1818 à Trèves, en Rhénanie, alors prussienne, dans une famille juive convertie au protestantisme ; son père est avocat. Il étudie le droit à Bonn puis la philosophie à Berlin, où il fréquente les « jeunes hégéliens », disciples critiques du philosophe Hegel. Il obtient en 1841 un doctorat de philosophie sur Démocrite et Épicure, mais ses idées radicales lui ferment la carrière universitaire. Il se tourne alors vers le journalisme et devient rédacteur en chef de la Gazette rhénane, interdite en 1843.</p>
<p>Il épouse Jenny von Westphalen, fille d’un haut fonctionnaire, et s’installe avec elle à Paris. C’est là qu’il découvre l’économie politique et qu’il se lie en 1844 avec Friedrich Engels, croisé une première fois à Cologne en 1842, fils d’un industriel du textile, qui sera toute sa vie son ami, son collaborateur et son soutien financier. Expulsé de France, il gagne Bruxelles, où il rédige avec Engels le Manifeste du parti communiste, publié en février 1848, à la veille des révolutions qui secouent l’Europe.</p>
${vieMarx}
<p>Après l’échec des révolutions, il s’exile en 1849 à Londres, qu’il ne quittera plus. La famille y vit longtemps dans une grande pauvreté, entassée dans de petits logements de Soho, où trois de ses enfants meurent. Pour vivre, Marx écrit des articles pour le New York Daily Tribune ; ses journées, il les passe dans la salle de lecture du British Museum, penché sur sa critique de l’économie politique. En 1864, il participe à la fondation de l’Association internationale des travailleurs. Le premier livre du Capital paraît en 1867, mais Marx, malade, ne termine jamais les suivants. Il meurt le 14 mars 1883, quinze mois après sa femme, et est enterré au cimetière de Highgate.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Marx écrit au moment où la révolution industrielle transforme l’Angleterre, puis le continent. Les usines textiles de Manchester, que décrit Engels dans La Situation de la classe laborieuse en Angleterre (1845), emploient hommes, femmes et enfants pour des journées de douze à quatorze heures. Les villes industrielles grandissent dans l’insalubrité. Ces conditions, on les connaît notamment par les rapports des inspecteurs des fabriques britanniques, que Marx cite abondamment.</p>
<p>C’est aussi l’époque des premières crises industrielles périodiques, en 1825, 1836, 1847, 1857, et des premiers mouvements ouvriers, du chartisme anglais aux révoltes des canuts de Lyon et aux révolutions de 1848. Le socialisme n’a pas attendu Marx ; il existe déjà sous diverses formes, de Robert Owen à Saint-Simon et Fourier, que Marx critique comme « utopiques », sans oublier Proudhon, qu’il attaque dans Misère de la philosophie (1847).</p>
<p>Sur le plan intellectuel, Marx réunit trois sources, selon une formule que reprendra Lénine. Il puise dans la philosophie allemande, surtout chez Hegel et sa dialectique, dans l’économie politique anglaise de <a href="#eco-smith">Smith</a> et de <a href="#eco-ricardo">Ricardo</a>, et dans le socialisme français.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. Le matérialisme historique</h4>
<p><b>La question.</b> Qu’est-ce qui fait avancer l’histoire ?</p>
<p><b>Son raisonnement.</b> Pour Marx, tout part de la manière dont une société produit de quoi vivre. Il distingue les « forces productives », c’est-à-dire les outils, les machines et le savoir-faire, et les « rapports de production », c’est-à-dire qui possède ces moyens et qui travaille pour qui. Sur cette base, comme un édifice sur ses fondations, s’élèvent le droit, la politique, la religion et les idées. L’histoire apparaît alors comme une succession de modes de production, esclavagiste, féodal puis capitaliste, chacun traversé par des luttes entre classes.</p>
<p><b>Un exemple.</b> « Le moulin à bras vous donnera la société avec le suzerain ; le moulin à vapeur, la société avec le capitaliste industriel », écrit-il en 1847 dans Misère de la philosophie. Un an plus tard, le Manifeste proclame que « l’histoire de toute société jusqu’à nos jours est l’histoire de luttes de classes ».</p>
<p><a href="#c-mode-regulation">Pour aller plus loin, la notice « Mode de régulation », qui prolonge cette approche →</a></p>
<h4>2. La marchandise et la valeur</h4>
<p><b>La question.</b> Pourquoi des choses aussi différentes qu’un manteau et de la toile peuvent-elles s’échanger ?</p>
<p><b>Son raisonnement.</b> Le Capital (1867) s’ouvre sur la marchandise, qui a à la fois une valeur d’usage, son utilité, et une valeur d’échange. Reprenant Ricardo, Marx fonde la valeur sur le temps de travail socialement nécessaire pour la produire. Il analyse aussi le « fétichisme de la marchandise », par lequel les rapports entre des personnes apparaissent comme des rapports entre des choses.</p>
<p><b>Un exemple.</b> Si 20 aunes de toile s’échangent contre un habit, dit Marx, c’est qu’ils contiennent la même quantité de travail humain. Quant au fétichisme, on le pratique chaque jour sans y penser, quand on discute du prix du café en oubliant les personnes qui l’ont cultivé.</p>
<p><a href="#c-valeur-usage">Pour aller plus loin, la notice « Valeur d’usage et valeur d’échange » →</a></p>
<h4>3. La plus-value et l’exploitation</h4>
<p><b>La question.</b> D’où vient le profit, si chaque échange se fait à sa juste valeur ?</p>
<p><b>Son raisonnement.</b> Le salarié vend sa force de travail, sa capacité de travailler, à sa valeur, c’est-à-dire ce qu’il faut pour la reproduire. Mais sa journée dure plus longtemps que le temps nécessaire pour produire l’équivalent de son salaire, et ce surplus, la plus-value, revient au capitaliste. C’est l’exploitation, qui n’a rien d’un vol au sens juridique, puisqu’elle découle des règles mêmes de l’échange marchand.</p>
<p><b>Un exemple.</b> Si l’ouvrier produit en 6 heures l’équivalent de son salaire journalier, mais que la journée de travail dure 12 heures, les 6 heures restantes produisent la plus-value. On comprend alors pourquoi la durée du travail devient un champ de bataille, que Marx décrit longuement à partir des rapports des inspecteurs de fabrique anglais.</p>
<p><a href="#c-plus-value">Pour aller plus loin, la notice « Plus-value » →</a></p>
${circuits}
<h4>4. L’accumulation et l’armée de réserve</h4>
<p><b>La question.</b> Pourquoi le chômage ne disparaît-il pas avec la croissance ?</p>
<p><b>Son raisonnement.</b> La concurrence oblige chaque capitaliste à réinvestir ses profits et à mécaniser. Les machines remplacent des travailleurs, qui viennent grossir une « armée industrielle de réserve » de chômeurs, dont la présence pèse sur les salaires. Le capital se concentre dans des entreprises de plus en plus grandes.</p>
<p><b>Un exemple.</b> Marx décrit le sort des tisserands à la main anglais, ruinés dans la première moitié du XIXe siècle par les métiers à tisser mécaniques, une lente agonie qu’il juge sans égale. Le progrès technique enrichit la société, mais ceux qu’il remplace en paient le prix.</p>
<p><a href="#c-destruction-creatrice">Pour aller plus loin, la notice « Destruction créatrice », qui porte un autre regard sur le même phénomène →</a></p>
<h4>5. La baisse tendancielle du taux de profit</h4>
<p><b>La question.</b> Le profit peut-il baisser à mesure que le capital grandit ?</p>
<p><b>Son raisonnement.</b> Le taux de profit compare la plus-value à tout le capital engagé, machines comprises. Pour Marx, seul le travail humain, le « travail vivant », crée de la plus-value. Si les machines prennent une place croissante dans le capital, la plus-value grandit moins vite que le capital, et le rapport entre les deux baisse. Marx relève lui-même des contre-tendances qui freinent ce mouvement, comme une exploitation plus forte ou des machines moins chères, mais il voit dans cette baisse une source profonde des crises.</p>
<p><b>Un exemple.</b> Une usine qui remplace la moitié de ses ouvriers par des machines produit davantage, mais emploie moins de travail vivant pour chaque franc investi. La réalité de cette loi divise encore les économistes, et les chiffres disponibles ne permettent pas de trancher.</p>
<h4>6. Les crises</h4>
<p><b>La question.</b> Pourquoi le capitalisme connaît-il des crises à répétition ?</p>
<p><b>Son raisonnement.</b> Les capitalistes produisent au-delà de ce que les travailleurs, mal payés, peuvent acheter. S’y ajoute un grain de sable que la loi des débouchés de Say ignore. Celui qui vend n’est pas obligé d’acheter aussitôt, il peut garder l’argent. Les crises détruisent du capital, font baisser les salaires et rétablissent ainsi pour un temps la rentabilité, jusqu’au cycle suivant. Les commentateurs discutent du poids qu’il donne à cette sous-consommation, à côté de la baisse du taux de profit.</p>
<p><b>Un exemple.</b> Correspondant du New York Daily Tribune, Marx suit de près la crise de 1857, partie des États-Unis avant de gagner l’Europe. Il y voit la preuve que les crises sont devenues mondiales.</p>
<p><a href="#c-loi-debouches">Pour aller plus loin, la notice « Loi des débouchés » →</a></p>
<h4>7. Le dépassement du capitalisme</h4>
<p><b>La question.</b> Que viendra-t-il après le capitalisme ?</p>
<p><b>Son raisonnement.</b> Marx pense que ses contradictions conduiront à un mode de production collectif, où les travailleurs associés contrôleront la production. Il se garde pourtant de dessiner les plans de cette société future, à la différence des socialistes qu’il appelle « utopiques ».</p>
<p><b>Un exemple.</b> Dans la Critique du programme de Gotha (1875), il esquisse seulement deux phases. Dans la seconde, la société inscrirait sur ses drapeaux « De chacun selon ses capacités, à chacun selon ses besoins », une formule déjà employée par le socialiste français Louis Blanc. Les régimes du XXe siècle qui se réclameront de lui donneront à ces lignes des formes qu’il n’avait pas décrites.</p>` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>Manuscrits de 1844.</b> Publiés seulement en 1932, ils développent la théorie de l’aliénation du travail, selon laquelle le travailleur est séparé du produit de son travail, de son activité et des autres hommes. Ils ont inspiré une lecture humaniste de Marx au XXe siècle.</p>
<p><b>Manifeste du parti communiste (1848), avec Engels.</b> Un texte court et flamboyant, qui fait aussi un éloge saisissant de la puissance transformatrice de la bourgeoisie et de la mondialisation. C’est l’un des textes politiques les plus lus de l’histoire.</p>
<p><b>Le 18 Brumaire de Louis Bonaparte (1852).</b> Une analyse du coup d’État de Louis-Napoléon Bonaparte, qui commence par la formule célèbre sur l’histoire qui se répète, « la première fois comme tragédie, la seconde fois comme farce ».</p>
<p><b>Le Capital, livre I (1867).</b> L’œuvre centrale : marchandise, monnaie, plus-value, journée de travail, machinisme, accumulation. Les livres II (1885) et III (1894), édités par Engels à partir des brouillons, traitent de la circulation du capital et de la formation des prix et des profits.</p>
<p><b>Critique du programme de Gotha (1875).</b> Une lettre polémique où figure la formule « de chacun selon ses capacités, à chacun selon ses besoins », pour décrire une phase avancée du communisme.</p>` }
    ],
    cas: [
      { titre: "Genève 1866 et Saint-Imier 1872 : l’Internationale en Suisse", html: `
<p>Le premier congrès de l’Association internationale des travailleurs se tient à Genève en septembre 1866, sur la base de statuts rédigés par Marx. Terre d’asile pour de nombreux réfugiés politiques, la Suisse tient une place centrale dans l’histoire du mouvement ouvrier. Mais c’est aussi en Suisse que se forme l’opposition à Marx. Dans le Jura, les horlogers organisés dans la Fédération jurassienne se rallient à l’anarchiste russe Mikhaïl Bakounine. Après l’exclusion de Bakounine au congrès de La Haye en 1872, les anti-autoritaires se réunissent à Saint-Imier et fondent une Internationale rivale. Derrière la querelle s’affrontent deux visions du socialisme, l’action politique et l’État pour Marx, l’autonomie et le refus de l’État pour les anarchistes.</p>` },
      { titre: "La pauvreté de Soho", html: `
<p>Dans les années 1850, la famille Marx vit dans deux pièces au 28 Dean Street, à Soho. Le rapport d’un espion prussien décrit un logement délabré, encombré de manuscrits, où Marx reçoit pourtant ses visiteurs avec une grande cordialité. Trois des enfants du couple meurent en bas âge ou dans l’enfance. Marx survit grâce aux articles qu’il écrit pour la presse américaine et à l’argent qu’Engels lui envoie de Manchester, où son ami travaille dans l’entreprise familiale, qu’il déteste.</p>` },
      { titre: "La Commune de Paris, 1871", html: `
<p>Au printemps 1871, Paris se soulève et établit pendant deux mois un gouvernement révolutionnaire, la Commune, écrasé dans le sang lors de la « semaine sanglante ». Marx avait jugé l’insurrection imprudente. Il rédige pourtant pour l’Internationale La Guerre civile en France, où il voit dans la Commune la première forme de gouvernement de la classe ouvrière. Le texte rend Marx célèbre en Europe et fait de lui, aux yeux des gouvernements, le chef d’une conspiration mondiale.</p>` },
      { titre: "Le Capital et ses lecteurs", html: `
<p>Le succès se fait attendre. Le premier tirage allemand du Capital, de mille exemplaires, met quatre ans à s’écouler. La traduction russe, en 1872, est autorisée par la censure, qui la juge trop difficile pour être dangereuse. La traduction française, publiée en livraisons à partir de 1872, a été revue par Marx lui-même. Au XXe siècle, Le Capital devient l’un des livres les plus traduits au monde, souvent plus cité que lu.</p>` }
    ],
    objections: `
<h4>1. Le problème de la transformation</h4>
<p>En 1896, l’économiste autrichien Eugen von Böhm-Bawerk soutient que le livre III du Capital, où les prix s’écartent des valeurs, contredit la théorie de la valeur du livre I. Le débat sur la « transformation des valeurs en prix de production » durera tout le XXe siècle (<a href="#c-valeur-travail">voir valeur-travail</a>).</p>
<h4>2. Des prédictions démenties</h4>
<p>Marx prévoyait l’appauvrissement croissant des travailleurs et la polarisation de la société en deux classes. Dans les pays capitalistes, les salaires réels ont fortement augmenté depuis le XIXe siècle et une large classe moyenne s’est développée. Quant aux révolutions, elles ont éclaté dans des pays agricoles, comme la Russie et la Chine, et non dans les pays industriels avancés.</p>
<h4>3. La critique de Popper</h4>
<p>Le philosophe Karl Popper reproche au marxisme d’être devenu infalsifiable : ses défenseurs réinterprètent chaque fait contraire pour le rendre compatible avec la théorie. Il voit aussi dans la prétention à prédire le cours de l’histoire une erreur, qu’il appelle « historicisme ».</p>
<h4>4. Le calcul économique socialiste</h4>
<p>Ludwig von <a href="#eco-mises">Mises</a> et Friedrich <a href="#eco-hayek">Hayek</a> soutiennent qu’une économie sans propriété privée et sans prix de marché ne peut pas allouer rationnellement les ressources. L’échec économique des régimes communistes au XXe siècle est souvent présenté comme une confirmation, même si Marx n’avait guère décrit l’organisation d’une société socialiste.</p>`,
    ecoles: `
<p><b>Friedrich Engels</b> édite et diffuse son œuvre ; <b>Karl Kautsky</b> et la social-démocratie allemande en font une doctrine.</p>
<p><b>Lénine</b>, puis les partis communistes, en tirent une théorie de la révolution et de l’impérialisme ; <b>Rosa Luxemburg</b> en propose une lecture critique.</p>
<p><b><a href="#eco-schumpeter">Schumpeter</a></b> admire en lui le théoricien de la dynamique du capitalisme, tout en rejetant ses conclusions.</p>
<p><b><a href="#eco-robinson">Joan Robinson</a></b> et <b>Michał Kalecki</b> rapprochent Marx et Keynes ; <b>Sraffa</b> renouvelle la théorie de la valeur.</p>
<p><b>L’école de Francfort</b> et le marxisme occidental développent sa critique culturelle.</p>
<p><b><a href="#eco-piketty">Piketty</a></b>, sans être marxiste, reprend la question de l’accumulation et de la concentration du capital.</p>`,
    source: {
      titre: "Karl Marx, Thèses sur Feuerbach, 1845, thèse 11",
      texte: "Les philosophes n’ont fait qu’interpréter le monde de différentes manières ; ce qui importe, c’est de le transformer.",
      notes: `
<p><b>Un texte de jeunesse.</b> Les onze thèses sont des notes rédigées à Bruxelles en 1845, publiées par Engels en 1888. Elles critiquent le matérialisme du philosophe Ludwig Feuerbach, jugé trop contemplatif.</p>
<p><b>Le sens de la formule.</b> Marx ne rejette pas la pensée : il affirme que la théorie doit être liée à la pratique, et que la vérité d’une idée se vérifie dans l’action. C’est le programme de toute son œuvre, qui mêle science et engagement politique.</p>
<p><b>Une épitaphe.</b> La phrase est gravée sur sa tombe au cimetière de Highgate, à Londres, avec la dernière ligne du Manifeste : « Prolétaires de tous les pays, unissez-vous ! »</p>`
    },
    quiz: [
      { q: "Avec qui Marx rédige-t-il le Manifeste du parti communiste (1848) ?",
        o: ["Pierre-Joseph Proudhon", "Friedrich Engels", "Mikhaïl Bakounine", "Ferdinand Lassalle"], c: 1,
        e: "Engels est son ami, collaborateur et soutien financier." },
      { q: "D’où vient la plus-value selon Marx ?",
        o: ["D’un vol du capitaliste, qui paie le travail sous sa valeur", "De l’écart entre la valeur créée par le travail et le salaire versé", "Du commerce international, qui permet d’acheter bas et vendre haut", "De la rente foncière que les propriétaires prélèvent sur le produit"], c: 1,
        e: "L’exploitation découle des règles mêmes de l’échange marchand." },
      { q: "Qu’est-ce que l’« armée industrielle de réserve » ?",
        o: ["Une milice ouvrière que les syndicats arment en cas de grève", "Les chômeurs créés par la mécanisation, qui pèsent sur les salaires", "Les ouvriers les plus qualifiés, gardés en réserve par les patrons", "Les syndicats de métier, qui négocient les salaires pour tous"], c: 1,
        e: "Elle résulte de l’accumulation et de la mécanisation." },
      { q: "Où se tient le premier congrès de l’Association internationale des travailleurs, en 1866 ?",
        o: ["À Londres", "À Genève", "À Paris", "À Berlin"], c: 1,
        e: "La Suisse a joué un rôle central dans l’histoire de l’Internationale." },
      { q: "Quelle critique Böhm-Bawerk adresse-t-il au Capital en 1896 ?",
        o: ["Qu’il surestime le rôle de la monnaie dans la formation des prix", "Que le livre III, où les prix s’écartent des valeurs, contredit le livre I", "Qu’il néglige la concurrence entre capitalistes dans le livre III, pourtant essentielle", "Qu’il ignore le rôle de l’entrepreneur dans la production de valeur"], c: 1,
        e: "C’est le « problème de la transformation »." }
    ],
    ouverte: {
      q: "La « paix du travail » suisse, conclue en 1937 entre patronat et syndicats de la métallurgie, et la culture du compromis social démentent-elles l’analyse de Marx sur la lutte des classes ?",
      r: "La paix du travail, par laquelle syndicats et employeurs renoncent à la grève et au lock-out au profit de la négociation, et le partenariat social qui en a découlé ont effectivement conduit la Suisse à connaître très peu de conflits sociaux ouverts au XXe siècle. Pour les critiques de Marx, c’est la preuve que le capitalisme peut intégrer les travailleurs par la négociation, la hausse des salaires et la démocratie, au lieu de les pousser à la révolution. Une lecture marxiste répondrait que le conflit de répartition n’a pas disparu, mais qu’il a été institutionnalisé. Les salaires, la durée du travail et les retraites restent des enjeux de rapports de force, simplement réglés par la négociation et la démocratie directe plutôt que par la grève. Elle soulignerait aussi le rôle de la main-d’œuvre étrangère, longtemps soumise à des statuts précaires, dans cet équilibre. La grève générale de novembre 1918, une vingtaine d’années plus tôt, rappelle d’ailleurs que la Suisse n’a pas toujours échappé aux conflits de classes."
    },
    lectures: [
      ["Accessible", "Francis Wheen, Karl Marx, 1999, une biographie vivante."],
      ["Accessible", "Karl Marx et Friedrich Engels, Manifeste du parti communiste, 1848."],
      ["Intermédiaire", "Gareth Stedman Jones, Karl Marx: Greatness and Illusion, 2016."],
      ["Intermédiaire", "David Harvey, Pour lire Le Capital, 2012 (éd. originale 2010)."],
      ["Recherche", "Karl Marx, Le Capital, livre I (1867), sections 1 à 4 et chapitre 25 ; Eugen von Böhm-Bawerk, Karl Marx and the Close of His System, 1896."]
    ],
    decouvrir: {
      questions: [
        { q: "Selon Marx, à quoi la concurrence entre capitalistes conduit-elle ?",
          o: ["À mécaniser, ce qui crée du chômage et provoque des crises", "À relever les salaires pour attirer la main-d’œuvre qualifiée", "À supprimer les profits en faisant baisser tous les prix", "À abandonner les machines pour revenir au travail artisanal"], c: 0,
          e: "Marx y voit des contradictions qui transformeront la société." },
        { q: "Comment juge-t-on souvent aujourd’hui l’héritage de Marx ?",
          o: ["Immense mais contesté, car plusieurs prédictions étaient fausses", "Confirmé par l’histoire, car ses prédictions se sont réalisées", "Négligeable au XXe siècle, car les États l’ont écarté", "Limité à l’Allemagne, car ses idées n’ont pas traversé le Rhin"], c: 0,
          e: "Ses idées ont inspiré les partis socialistes et des révolutions aux résultats souvent tragiques." }
      ],
      duree: 6,
      html: `
<h3>Un habitué de la salle de lecture</h3>
<p>Au milieu du XIXe siècle, les employés du British Museum voient revenir presque chaque jour un exilé allemand, penché des heures durant sur des livres d’économie. Le soir, il retrouve à Soho le petit logement où s’entasse sa famille, si pauvre que trois de ses enfants y mourront. Karl Marx (1818-1883) prépare le livre qui doit expliquer le capitalisme, et si possible annoncer sa fin.</p>
<p>Rien ne le destinait à cette vie. Fils d’un avocat de Trèves, docteur en philosophie, il aurait pu devenir professeur, mais ses idées lui ferment les portes de l’université. Il devient journaliste, son journal est interdit, et il doit quitter un pays après l’autre. À Paris, il se lie avec Friedrich Engels, fils d’un industriel du textile, qui sera son ami, son coauteur et souvent son banquier. Ils publient ensemble le Manifeste du parti communiste en 1848. L’année suivante, Marx s’installe à Londres, qu’il ne quittera plus, et le premier livre du Capital paraît en 1867.</p>
${vieMarx}
<h3>D’où vient le profit ?</h3>
<p>C’est la question qui l’obsède. Selon Marx, un ouvrier produit au cours de sa journée plus de valeur qu’il n’en reçoit en salaire. La différence, la <a href="#c-plus-value">plus-value</a>, revient au patron, et c’est cela qu’il appelle l’exploitation. Le patron n’est pas forcément un méchant homme : s’il ne suit pas ses concurrents, il disparaît.</p>
<p>La concurrence l’oblige donc à acheter toujours plus de machines, qui remplacent des travailleurs et créent du chômage. Or des travailleurs sans emploi n’achètent pas grand-chose, et les crises reviennent. Marx en conclut que le système finira par céder la place à une société où les travailleurs contrôleraient la production.</p>
<h3>Un héritage encombrant</h3>
<p>Peu d’auteurs ont eu autant d’influence. Ses idées ont inspiré les partis socialistes, mais aussi les révolutions communistes du XXe siècle, dont les résultats ont souvent été tragiques. L’histoire a démenti plusieurs de ses prédictions, alors que ses analyses des crises et de la concentration du capital sont toujours discutées. La Suisse a sa petite place dans le récit, puisque c’est à Genève que l’Internationale ouvrière tient son premier congrès, en 1866.</p>
<h3>À retenir</h3>
<p>Marx a fait du conflit entre le capital et le travail le moteur de l’économie, et l’on se dispute encore à ce sujet.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      vie: "De Trèves à Londres : philosophe, journaliste, exilé, auteur du Capital.",
      epoque: "La révolution industrielle, les crises et les premiers mouvements ouvriers.",
      pensee: "Sept étapes, du matérialisme historique au dépassement du capitalisme.",
      livres: "Des Manuscrits de 1844 au Capital et à la Critique du programme de Gotha.",
      cas: "L’Internationale en Suisse, la pauvreté de Soho, la Commune, les lecteurs du Capital.",
      objections: "La transformation, les prédictions démenties, Popper, le calcul socialiste.",
      ecoles: "Engels, Lénine et Luxemburg, Schumpeter, Robinson et Kalecki, Francfort, Piketty.",
      source: "Thèses sur Feuerbach : interpréter ou transformer le monde.",
      quiz: "Cinq questions corrigées et une question sur la paix du travail.",
      lectures: "Cinq lectures classées par niveau."
    }
  };

  /* =====================================================================
     FRIEDRICH HAYEK
     ===================================================================== */
  const vieHayek = lifeline(1899, 1992, [
    [1899, "naissance à Vienne", true], [1931, "London School of Economics", false], [1944, "La Route de la servitude", true], [1947, "Mont-Pèlerin, Vaud", false],
    [1950, "Chicago", true], [1962, "Fribourg-en-Brisgau", false], [1974, "prix Nobel", true], [1992, "mort à Fribourg", false]
  ], "Friedrich Hayek, 1899-1992", "Une longue vie entre Vienne, Londres, Chicago, Fribourg-en-Brisgau et Salzbourg. Marginalisé pendant les années de domination keynésienne, Hayek retrouve une influence considérable après son prix Nobel de 1974.");

  const etain = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>L’exemple de l’étain (Hayek, 1945) : le prix comme signal</text>`;
    s += card(20, 50, 180, 50, "Une mine s’épuise", "var(--serial)");
    s += card(230, 50, 180, 50, "L’étain se raréfie", "var(--serial)");
    s += card(440, 50, 180, 50, "Son prix monte", "var(--gold)");
    s += arrow(202, 75, 228, 75) + arrow(412, 75, 438, 75);
    const users = [[20, "Le fabricant de boîtes", "passe à l’aluminium"], [230, "Le soudeur", "économise l’étain"], [440, "Un prospecteur", "rouvre une vieille mine"]];
    users.forEach(([x, a, b]) => (s += `<rect x="${x}" y="150" width="180" height="62" rx="10" style="fill:var(--card); stroke:var(--note); stroke-width:2"/><text x="${x + 90}" y="176" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">${a}</text><text x="${x + 90}" y="196" text-anchor="middle" ${S}>${b}</text>`));
    s += arrow(530, 102, 110, 148, "var(--gold)") + arrow(530, 102, 320, 148, "var(--gold)") + arrow(530, 102, 530, 148, "var(--gold)");
    s += `<text x="20" y="246" ${S}>Aucun d’eux ne sait pourquoi l’étain est devenu rare, et aucun n’a besoin de le savoir.</text>`;
    s += `<text x="20" y="264" ${S}>Le prix transmet l’information essentielle, et chacun agit dans le bon sens.</text>`;
    s += `<text x="20" y="282" ${S}>Aucun planificateur ne pourrait rassembler toute la connaissance dispersée nécessaire.</text>`;
    return s;
  })(), "Dans « L’utilisation de la connaissance dans la société » (1945), Hayek décrit le système des prix comme un mécanisme de communication. Il transmet à chacun, sous une forme condensée, l’information dont il a besoin pour ajuster ses décisions, sans que personne ne connaisse l’ensemble.", "Schéma de la transmission d’un signal de prix");

  OEC.portraits["hayek"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Friedrich Hayek (1899-1992), économiste et philosophe autrichien, a défendu toute sa vie le marché et l’État de droit contre la planification. Pour lui, les prix sont un système de communication qui coordonne une connaissance dispersée entre des millions de personnes, qu’aucune autorité centrale ne pourrait rassembler.",
      "Adversaire de Keynes dans les années 1930, auteur de La Route de la servitude (1944), fondateur de la Société du Mont-Pèlerin en Suisse en 1947, il reçoit le prix Nobel en 1974. Son œuvre s’étend de la théorie des cycles à la psychologie, au droit et à la philosophie politique.",
      "Marginalisé pendant les Trente Glorieuses, il inspire ensuite les politiques libérales de Margaret Thatcher et le renouveau du libéralisme. Il reste l’une des figures les plus admirées et les plus contestées du XXe siècle."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Friedrich August von Hayek naît à Vienne le 8 mai 1899, dans une famille de scientifiques et d’universitaires ; le philosophe Ludwig Wittgenstein est un cousin éloigné. À la fin de la Première Guerre mondiale, il sert dans l’artillerie austro-hongroise sur le front italien. De retour, il étudie le droit et les sciences politiques à l’université de Vienne, tout en s’intéressant de près à la psychologie. Il fréquente le séminaire privé de Ludwig von <a href="#eco-mises">Mises</a>, qui le convertit au libéralisme, et prend en 1927 la direction de l’Institut autrichien de recherche conjoncturelle.</p>
<p>En 1931, l’économiste Lionel Robbins l’invite à la London School of Economics, où ses conférences sur les prix et la production font sensation. Il y devient professeur et engage une controverse célèbre avec <a href="#eco-keynes">Keynes</a> sur les causes des crises. Mais en 1936, la Théorie générale de Keynes l’emporte largement, et Hayek perd une partie de son audience parmi les économistes.</p>
${vieHayek}
<p>Pendant la guerre, il publie La Route de la servitude (1944), qui devient un succès mondial, notamment dans sa version abrégée du Reader’s Digest aux États-Unis. En 1947, il réunit à l’hôtel du Parc, au Mont-Pèlerin, au-dessus de Vevey, près de quarante intellectuels libéraux pour fonder la Société du Mont-Pèlerin. Il enseigne ensuite à Chicago, au Comité de pensée sociale, puis à Fribourg-en-Brisgau en Allemagne et à Salzbourg. Le prix Nobel de 1974, partagé avec un économiste aux idées très opposées, le Suédois Gunnar Myrdal, relance sa carrière. Il meurt à Fribourg le 23 mars 1992, quelques mois après la dissolution de l’Union soviétique.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Hayek grandit dans la Vienne brillante et inquiète de la fin de l’Empire austro-hongrois. Après 1918, tout bascule. L’empire s’effondre, l’Autriche traverse une hyperinflation et se déchire dans des conflits politiques violents entre socialistes et conservateurs. Vienne la rouge, gouvernée par les sociaux-démocrates, construit de grands programmes de logements municipaux. Le débat sur la possibilité d’une économie socialiste est au cœur de la vie intellectuelle viennoise.</p>
<p>Les années 1930 et 1940 voient triompher la planification sous toutes ses formes, des plans quinquennaux soviétiques à l’économie dirigée nazie, du New Deal américain à l’économie de guerre britannique. Beaucoup d’intellectuels occidentaux pensent alors que l’avenir appartient à une économie planifiée et que le marché a fait faillite pendant la Grande Dépression.</p>
<p>Hayek écrit à contre-courant. Il est convaincu que le nazisme et le communisme, loin d’être opposés, partagent une même racine, la volonté de diriger consciemment toute la société selon un plan, qui conduit selon lui inévitablement à la concentration du pouvoir et à la perte des libertés.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. La théorie autrichienne des cycles</h4>
<p><b>La question.</b> D’où viennent les booms et les crises ?</p>
<p><b>Son raisonnement.</b> Dans Prix et production (1931), Hayek explique les crises par le crédit. Quand les banques prêtent à des taux plus bas que le « taux naturel », celui qui équilibrerait l’épargne et les besoins d’investissement, les entreprises lancent des projets qui mettent des années à produire, comme des mines ou des usines. Mais l’épargne réelle ne suffit pas à les mener à bien. Le boom est donc artificiel, et la crise est la liquidation nécessaire de ces erreurs. Pour Hayek, relancer la demande ne ferait que prolonger le déséquilibre.</p>
<p><b>Un exemple.</b> Une image de son maître Mises aide à le comprendre, celle d’un maître d’œuvre qui surestime les matériaux dont il dispose. Il creuse des fondations trop grandes, puis découvre en cours de chantier que les matériaux manquent pour achever la maison. Le chantier s’arrête, et une partie du travail est perdue. C’est le cœur du débat qui oppose Hayek à Keynes au début des années 1930.</p>
<p><a href="#c-cycles">Pour aller plus loin, la notice « Cycles économiques » →</a></p>
<h4>2. La connaissance dispersée</h4>
<p><b>La question.</b> Qui sait ce dont l’économie a besoin ?</p>
<p><b>Son raisonnement.</b> Dans un article de 1945, « L’utilisation de la connaissance dans la société », Hayek soutient que le problème économique central n’est pas de répartir des ressources connues. Il s’agit d’utiliser une connaissance éparpillée entre des millions de personnes, celle des circonstances particulières de temps et de lieu. Souvent impossible à mettre par écrit, ce savoir, personne ne peut le centraliser.</p>
<p><b>Un exemple.</b> Hayek cite l’affréteur qui gagne sa vie en remplissant des cargos qui, sans lui, navigueraient vides ou à moitié vides, ou l’agent immobilier qui connaît une occasion passagère. Leur savoir est précieux, et aucun bureau central ne pourrait le rassembler.</p>
<p><a href="#c-asymetrie-information">Pour aller plus loin, la notice « Asymétrie d’information », qui étudie d’autres effets d’une information inégalement répartie →</a></p>
<h4>3. Les prix comme système d’information</h4>
<p><b>La question.</b> Comment des millions de personnes coordonnent-elles leurs décisions sans plan ?</p>
<p><b>Son raisonnement.</b> Le système des prix résout ce problème. Un prix qui monte signale une rareté, et chacun ajuste ses décisions sans en connaître la cause. C’est pourquoi, pour Hayek, la planification centrale est condamnée à l’échec, puisqu’elle prive l’économie de ce moyen de communication.</p>
<p><b>Un exemple.</b> Hayek prend celui de l’étain. Si une mine ferme ou si un nouvel usage apparaît, le prix de l’étain monte. Des milliers d’utilisateurs l’économisent ou le remplacent, sans savoir pourquoi, et l’ensemble s’ajuste comme si quelqu’un l’avait organisé.</p>
<p><a href="#c-equilibre-general">Pour aller plus loin, la notice « Équilibre général », qui présente aussi le débat sur le calcul socialiste →</a></p>
<p><a href="#controverse-lange-hayek" data-debat="lange-hayek">Pour aller plus loin, la controverse avec Oskar Lange, « Un plan peut-il remplacer le marché ? » →</a></p>
${etain}
<h4>4. La route de la servitude</h4>
<p><b>La question.</b> La planification de l’économie menace-t-elle la liberté ?</p>
<p><b>Son raisonnement.</b> Dans son livre de 1944, Hayek soutient que la planification, même entreprise avec de bonnes intentions démocratiques, conduit à concentrer le pouvoir. Pour réaliser un plan, il faut imposer des priorités communes, ce qui oblige à restreindre les libertés et favorise ceux qui sont prêts à user de la contrainte. Hayek ne rejette pas pour autant toute intervention de l’État. Il accepte un revenu minimum, une assurance contre certains risques ou des règles sanitaires.</p>
<p><b>Un exemple.</b> Un plan doit décider combien construire de logements, de routes ou d’hôpitaux. Or les citoyens ne classent pas ces besoins dans le même ordre. Faute d’accord, la décision revient à une autorité, qui doit ensuite l’imposer à ceux qui ne partagent pas ses choix. C’est ce glissement, pas à pas, que Hayek redoute.</p>
<h4>5. L’ordre spontané</h4>
<p><b>La question.</b> Un ordre peut-il naître sans que personne ne l’organise ?</p>
<p><b>Son raisonnement.</b> Hayek distingue l’ordre construit, organisé par une volonté, comme une entreprise ou une armée, et l’ordre spontané, issu des actions de nombreux individus qui suivent des règles sans plan d’ensemble, comme le langage, le droit coutumier ou le marché. Selon lui, les sociétés complexes reposent sur des ordres spontanés, que la raison humaine ne peut pas maîtriser entièrement.</p>
<p><b>Un exemple.</b> Personne n’a inventé la langue française, et personne n’a tracé les sentiers qui traversent une prairie. Ils sont nés des pas de milliers de promeneurs, chacun prenant le chemin le plus commode.</p>
<h4>6. L’État de droit</h4>
<p><b>La question.</b> Que doit faire l’État pour préserver la liberté ?</p>
<p><b>Son raisonnement.</b> Dans La Constitution de la liberté (1960) et Droit, législation et liberté (1973-1979), Hayek défend un État de droit fondé sur des règles générales, abstraites et connues à l’avance, qui s’appliquent à tous, plutôt que sur des décisions au cas par cas. Il se méfie de la « justice sociale », qu’il juge vide de sens dans un ordre de marché, où les revenus ne résultent de la volonté de personne.</p>
<p><b>Un exemple.</b> Dès La Route de la servitude, Hayek compare les bonnes règles au code de la route. Celui-ci fixe des règles connues de tous sans dire à chacun où aller, alors qu’un plan indiquerait à chaque conducteur la route à prendre.</p>
<h4>7. La monnaie concurrentielle</h4>
<p><b>La question.</b> Faut-il que l’État ait le monopole de la monnaie ?</p>
<p><b>Son raisonnement.</b> Dans La Dénationalisation de la monnaie (1976), Hayek propose de supprimer le monopole des banques centrales et de laisser des banques privées émettre des monnaies concurrentes. Les plus stables s’imposeraient, puisque chacun préférerait être payé dans une monnaie qui garde sa valeur.</p>
<p><b>Un exemple.</b> L’idée, restée théorique pendant trente ans, est souvent citée par les partisans des cryptomonnaies apparues après 2009, même si la plupart d’entre elles sont loin d’offrir la stabilité que Hayek recherchait.</p>
<p><a href="#c-fonctions-monnaie">Pour aller plus loin, la notice « Fonctions de la monnaie » →</a></p>` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>Prix et production (1931).</b> Ses conférences de la London School of Economics, qui exposent la théorie autrichienne des cycles. Elles rendent Hayek célèbre parmi les économistes en l’espace d’un an.</p>
<p><b>La Route de la servitude (1944).</b> Un essai polémique écrit pour le grand public, dédié « aux socialistes de tous les partis ». Il a fait de Hayek une figure politique mondiale.</p>
<p><b>« L’utilisation de la connaissance dans la société » (1945).</b> Un article de quelques pages de l’American Economic Review, devenu l’un des plus cités de l’histoire de l’économie.</p>
<p><b>L’Ordre sensoriel (1952).</b> Un ouvrage de psychologie théorique sur le fonctionnement du cerveau, issu de ses travaux de jeunesse, qui anticipe certaines idées des neurosciences.</p>
<p><b>La Constitution de la liberté (1960).</b> Sa grande synthèse de philosophie politique libérale. Margaret Thatcher l’aurait un jour posé sur une table en déclarant : « Voici ce que nous croyons. »</p>
<p><b>Droit, législation et liberté (1973-1979).</b> Une trilogie sur l’ordre spontané, le droit et une constitution limitant les pouvoirs de la majorité.</p>
<p><b>La Présomption fatale (1988).</b> Son dernier livre, une critique du socialisme comme erreur intellectuelle, préparé avec l’aide de William Bartley.</p>` }
    ],
    cas: [
      { titre: "Mont-Pèlerin, avril 1947", html: `
<p>En avril 1947, Hayek réunit pendant dix jours à l’hôtel du Parc, au Mont-Pèlerin, au-dessus de Vevey, trente-neuf économistes, historiens et philosophes libéraux, dont Ludwig von <a href="#eco-mises">Mises</a>, Milton <a href="#eco-friedman">Friedman</a>, Karl Popper, Wilhelm Röpke, alors professeur à Genève, et Maurice Allais. Le financement est en partie assuré par des milieux d’affaires suisses. Ils fondent la Société du Mont-Pèlerin, pour défendre et renouveler le libéralisme dans un monde dominé par le keynésianisme et la planification. La société existe toujours. Elle a compté parmi ses membres de nombreux prix Nobel et a joué un rôle important dans la diffusion des idées libérales après les années 1970.</p>` },
      { titre: "La controverse avec Keynes", html: `
<p>En 1931, Hayek publie une critique sévère du Traité sur la monnaie de Keynes dans la revue Economica. Keynes répond vivement, et s’attaque au livre de Hayek, Prix et production. Le débat, où leurs élèves entrent à leur tour, oppose deux explications de la crise, l’excès de crédit et d’investissement pour Hayek, l’insuffisance de la demande pour Keynes. Quand Keynes publie la Théorie générale en 1936, Hayek ne répond pas en détail, ce qu’il regrettera. Les deux hommes restent pourtant en bons termes. Pendant la guerre, ils montent même ensemble la garde contre les incendies sur le toit du King’s College de Cambridge (<a href="#controverses">voir le débat Keynes-Hayek</a>).</p>` },
      { titre: "Le Chili de Pinochet", html: `
<p>Hayek se rend au Chili en 1977 et en 1981, sous la dictature militaire du général Pinochet, dont les politiques économiques sont inspirées par des économistes formés à Chicago. Dans un entretien au journal El Mercurio en 1981, il déclare préférer un dictateur libéral à un gouvernement démocratique sans libéralisme. Ces propos ont durablement terni son image auprès de nombreux critiques, qui y voient une contradiction avec sa défense de la liberté. Ses défenseurs, eux, soulignent qu’il voyait la dictature comme une transition provisoire.</p>` },
      { titre: "Thatcher et la Constitution de la liberté", html: `
<p>Selon un récit souvent rapporté, Margaret Thatcher, alors chef de l’opposition conservatrice dans les années 1970, aurait interrompu un exposé sur la voie du milieu en sortant de son sac La Constitution de la liberté et en déclarant : « Voici ce que nous croyons. » Devenue Première ministre en 1979, elle mène des privatisations, réduit le pouvoir des syndicats et le rôle de l’État dans l’économie. Hayek, qui la rencontre et correspond avec elle, devient une référence de la révolution conservatrice.</p>` }
    ],
    objections: `
<h4>1. Keynes et la Grande Dépression</h4>
<p>Pour <a href="#eco-keynes">Keynes</a> et ses héritiers, la théorie des cycles de Hayek recommandait de laisser la crise suivre son cours au moment où un quart de la population active américaine était au chômage. La liquidation prônée par les autrichiens aurait aggravé la dépression.</p>
<h4>2. La route de la servitude n’a pas eu lieu</h4>
<p>Les critiques, comme l’économiste Herman Finer ou plus tard Paul Samuelson, observent que les États-providence scandinaves et européens d’après-guerre, avec des interventions publiques massives, sont restés des démocraties libérales. La pente glissante décrite par Hayek ne s’est pas vérifiée.</p>
<h4>3. La justice sociale</h4>
<p>John Rawls, Amartya <a href="#eco-sen">Sen</a> et de nombreux philosophes rejettent l’idée que la justice sociale soit dénuée de sens. Même si les revenus de marché ne résultent de la volonté de personne, les règles qui les produisent, droit de propriété, fiscalité, héritage, sont des choix collectifs que l’on peut juger justes ou injustes.</p>
<h4>4. Les marchés aussi échouent</h4>
<p>L’économie de l’information, avec <a href="#c-asymetrie-information">Stiglitz et Akerlof</a>, fait valoir que les prix ne transmettent pas toujours l’information correctement, et les crises financières, comme celle de 2008, semblent montrer que les marchés peuvent se tromper massivement. Les héritiers de Hayek y voient plutôt l’effet d’un crédit trop abondant, comme le prévoit sa théorie des cycles. La confiance de Hayek dans les ordres spontanés serait excessive.</p>`,
    ecoles: `
<p><b>Carl Menger</b>, dont il lit les Principes avec passion, <b>Friedrich von Wieser</b>, son professeur à Vienne, et <b><a href="#eco-mises">Ludwig von Mises</a></b> sont ses maîtres dans l’école autrichienne.</p>
<p><b><a href="#eco-friedman">Milton Friedman</a></b> et l’école de Chicago partagent son libéralisme, mais non sa théorie des cycles.</p>
<p><b>James Buchanan</b> et la <a href="#c-choix-public">théorie des choix publics</a> prolongent sa méfiance envers l’action de l’État.</p>
<p><b>Les néo-autrichiens</b>, comme Israel Kirzner, développent sa théorie de l’entrepreneur et du processus de marché.</p>
<p><b><a href="#eco-ostrom">Elinor Ostrom</a></b> reprend, dans un autre esprit, son intérêt pour les ordres spontanés et les règles.</p>
<p><b>Vernon Smith</b>, prix Nobel 2002, cite Hayek comme une inspiration de l’économie expérimentale.</p>`,
    source: {
      titre: "Friedrich Hayek, La Présomption fatale, 1988, chapitre 5",
      texte: "La tâche curieuse de l’économie est de démontrer aux hommes combien ils savent peu de choses sur ce qu’ils s’imaginent pouvoir concevoir.",
      notes: `
<p><b>La connaissance limitée.</b> La phrase résume la pensée de Hayek. La société est trop complexe pour être conçue et dirigée par une intelligence, même collective. Le rôle de l’économiste est de montrer les limites de la raison planificatrice.</p>
<p><b>Le « constructivisme ».</b> Hayek appelle ainsi l’illusion selon laquelle les institutions humaines pourraient être conçues rationnellement de bout en bout. Il l’oppose à l’évolution culturelle, qui sélectionne les règles efficaces sans que personne les ait inventées.</p>
<p><b>Une phrase à double tranchant.</b> Les critiques de Hayek retournent la formule : les économistes libéraux qui ont conçu certaines réformes de marché rapides, comme dans la Russie des années 1990, auraient eux aussi surestimé ce qu’ils pouvaient concevoir.</p>`
    },
    quiz: [
      { q: "Où Hayek fonde-t-il la Société du Mont-Pèlerin en 1947 ?",
        o: ["À Vienne, la ville où il a fait ses études", "Au Mont-Pèlerin, au-dessus de Vevey, en Suisse", "À Chicago, où il enseignait alors à l’université", "À Londres, à la London School of Economics"], c: 1,
        e: "Trente-neuf intellectuels libéraux s’y réunissent pendant dix jours." },
      { q: "Quel est le rôle du système des prix selon Hayek ?",
        o: ["Garantir une répartition juste des revenus entre les citoyens", "Transmettre une information dispersée que personne ne peut centraliser", "Fixer le niveau des salaires de chaque métier de manière équitable", "Remplacer l’État dans ses fonctions de défense et de justice"], c: 1,
        e: "C’est l’argument de son article de 1945, avec l’exemple de l’étain." },
      { q: "Selon la théorie autrichienne des cycles, qu’est-ce qui provoque les crises ?",
        o: ["Une demande globale insuffisante face à la production", "Un crédit trop abondant qui fausse l’investissement", "La force excessive des syndicats sur les salaires", "La concurrence internationale, qui détruit les emplois"], c: 1,
        e: "La crise est la liquidation des investissements que l’épargne ne pouvait soutenir." },
      { q: "Avec qui Hayek partage-t-il le prix Nobel de 1974 ?",
        o: ["John Kenneth Galbraith", "Gunnar Myrdal", "Milton Friedman", "Paul Samuelson"], c: 1,
        e: "Myrdal, aux idées très opposées, défendait l’État-providence." },
      { q: "Qu’est-ce qu’un « ordre spontané » ?",
        o: ["Un ordre imposé par une autorité centrale qui décide de tout à l’avance", "Un ordre né d’individus suivant des règles, sans plan d’ensemble", "Un ordre né du hasard, sans règle, que personne ne peut comprendre", "Un ordre voté par le parlement pour organiser la vie économique"], c: 1,
        e: "Le langage, le droit coutumier et le marché en sont des exemples." }
    ],
    ouverte: {
      q: "Le fédéralisme suisse, avec ses vingt-six cantons en concurrence fiscale, correspond-il à l’idéal de Hayek ?",
      r: "Hayek voyait d’un bon œil le fédéralisme : des unités politiques plus petites, en concurrence, permettent d’expérimenter des règles différentes, de comparer les résultats, et limitent le pouvoir de chaque gouvernement, puisque les citoyens et les entreprises peuvent partir. La Suisse, avec ses cantons autonomes, ses impôts différenciés et sa démocratie directe, est souvent citée par les libéraux comme une illustration de ces avantages. Mais le fédéralisme suisse comporte aussi une forte péréquation financière entre cantons riches et pauvres, une coordination intercantonale, et des politiques sociales fédérales importantes, comme l’AVS, qui relèvent de la solidarité plutôt que de la concurrence. Les critiques de la concurrence fiscale soulignent qu’elle peut favoriser les contribuables les plus mobiles et réduire la capacité redistributive. La Suisse apparaît ainsi comme un compromis entre l’idéal de Hayek et la recherche de cohésion qu’il jugeait souvent suspecte."
    },
    lectures: [
      ["Accessible", "Friedrich Hayek, La Route de la servitude, 1944."],
      ["Accessible", "Nicholas Wapshott, Keynes Hayek: The Clash that Defined Modern Economics, 2011."],
      ["Intermédiaire", "Friedrich Hayek, « L’utilisation de la connaissance dans la société », American Economic Review, 1945."],
      ["Intermédiaire", "Bruce Caldwell, Hayek’s Challenge: An Intellectual Biography of F. A. Hayek, 2004."],
      ["Recherche", "Friedrich Hayek, La Constitution de la liberté, 1960 ; Bruce Caldwell et Hansjörg Klausinger, Hayek: A Life, 1899-1950, 2022."]
    ],
    decouvrir: {
      questions: [
        { q: "Dans l’exemple de Hayek, que se passe-t-il quand l’étain devient rare ?",
          o: ["Son prix monte, et chacun l’économise sans même savoir pourquoi", "Le gouvernement le rationne pour en garantir la répartition", "Son prix baisse, car les producteurs cherchent à l’écouler", "Personne ne s’en aperçoit tant que les stocks ne sont pas épuisés"], c: 0,
          e: "Les prix transmettent une information dispersée entre des millions de personnes." },
        { q: "À partir des années 1970, qui les idées de Hayek inspirent-elles ?",
          o: ["Margaret Thatcher et le renouveau du libéralisme", "Les partis communistes d’Europe occidentale", "Les défenseurs du New Deal et de l’État-providence", "Les planificateurs soviétiques et leur économie dirigée"], c: 0,
          e: "Dans les années 1930, c’est Keynes qui l’avait emporté dans leur débat." }
      ],
      duree: 6,
      html: `
<h3>Un Viennois à contre-courant</h3>
<p>En avril 1947, une quarantaine d’intellectuels se retrouvent dans un hôtel du Mont-Pèlerin, au-dessus de Vevey. L’Europe se reconstruit, presque partout les États prennent l’économie en main, et ces invités sont persuadés que l’on fait fausse route. Celui qui les a réunis s’appelle Friedrich Hayek (1899-1992), et l’association qu’ils fondent ce jour-là existe toujours.</p>
<p>Hayek a l’habitude d’être minoritaire. Né à Vienne, il combat dans l’artillerie à la fin de la Première Guerre mondiale, puis étudie le droit et se convertit au libéralisme. En 1931, il est invité à Londres, où il s’oppose à <a href="#eco-keynes">Keynes</a> sur les causes des crises. Il perd ce débat, du moins aux yeux de l’époque. Sa revanche viendra tard : il reçoit le prix Nobel en 1974, à soixante-quinze ans.</p>
${vieHayek}
<h3>Ce que sait le prix de l’étain</h3>
<p>Son idée la plus célèbre part d’une question toute simple. Que faudrait-il savoir pour diriger l’économie d’un pays entier ? Il faudrait connaître les besoins de chaque famille, les stocks de chaque atelier, les projets de chacun. Personne ne le peut, car ces informations sont dispersées entre des millions de têtes.</p>
<p>Il existe pourtant un moyen de les faire circuler, et nous l’utilisons tous les jours : les prix. Supposons qu’une mine d’étain ferme à l’autre bout du monde. L’étain devient rare, son prix monte, et des milliers d’entreprises se mettent à l’économiser ou à le remplacer. Elles ne savent même pas pourquoi il est devenu si cher, et elles n’ont pas besoin de le savoir. Pour Hayek, aucun planificateur ne pourrait faire aussi bien, même avec les meilleures intentions.</p>
${etain}
<h3>De l’oubli à Margaret Thatcher</h3>
<p>Pendant les décennies d’après-guerre, on l’écoute assez peu. Mais dans les années 1970, l’économie va mal, et ses livres retrouvent des lecteurs, dont Margaret Thatcher, future Première ministre britannique. Il inspire alors tout un renouveau du libéralisme. Ses adversaires lui reprochent de faire trop confiance aux marchés, qui connaissent eux aussi de graves crises, et de rejeter l’idée même de justice sociale.</p>
<h3>À retenir</h3>
<p>Pour Hayek, une société est bien trop complexe pour que quelqu’un puisse la diriger selon un plan.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      vie: "De Vienne à Londres, Chicago, Fribourg et au prix Nobel.",
      epoque: "La Vienne d’après 1918 et le triomphe de la planification.",
      pensee: "Sept étapes, de la théorie des cycles à la monnaie concurrentielle.",
      livres: "De Prix et production à La Présomption fatale.",
      cas: "Le Mont-Pèlerin, la controverse avec Keynes, le Chili, Thatcher.",
      objections: "Keynes, la servitude qui n’est pas venue, la justice sociale, les défaillances des marchés.",
      ecoles: "Menger et Mises, Friedman, Buchanan, les néo-autrichiens, Ostrom, Vernon Smith.",
      source: "La Présomption fatale : combien les hommes savent peu.",
      quiz: "Cinq questions corrigées et une question sur le fédéralisme suisse.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
})();
