/* Œconomia — portraits longs, lot 4 (a) : Aristote, Ibn Khaldoun */
(function () {
  const { T, S, M, fig, arrow, lifeline } = OEC.pfx;
  const LABELS = { cas: "Épisodes marquants", objections: "Critiques et adversaires", ecoles: "Héritiers et postérité" };
  const card = (x, y, w, h, t, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" style="fill:var(--ink); font:700 12.5px Geist, sans-serif">${t}</text>`;
  const cards = (items, w, h, y0) => items.map(([n, d, c], i) => {
    const x = 20 + i * (w + 10);
    let s = `<rect x="${x}" y="${y0}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y0 + 28}" text-anchor="middle" style="fill:${c}; font:700 13px Geist, sans-serif">${n}</text>`;
    const words = d.split(" "); let line = "", ly = y0 + 56; const max = Math.floor(w / 6.6);
    words.forEach((wd) => { if ((line + wd).length > max) { s += `<text x="${x + w / 2}" y="${ly}" text-anchor="middle" ${S}>${line.trim()}</text>`; ly += 17; line = ""; } line += wd + " "; });
    return s + `<text x="${x + w / 2}" y="${ly}" text-anchor="middle" ${S}>${line.trim()}</text>`;
  }).join("");

  /* =====================================================================
     ARISTOTE
     ===================================================================== */
  const vieAristote = lifeline(-384, -322, [
    [-384, "naissance à Stagire", true], [-367, "entre à l’Académie de Platon", false], [-347, "Assos et Lesbos", true], [-343, "précepteur d’Alexandre", false],
    [-335, "fonde le Lycée", true], [-323, "quitte Athènes", false], [-322, "mort à Chalcis", true]
  ], "Aristote, 384-322 avant notre ère", "Aristote passe vingt ans à l’Académie de Platon, enseigne au jeune Alexandre de Macédoine, puis fonde à Athènes sa propre école, le Lycée. Il écrit sur presque tous les savoirs de son temps, de la biologie à la politique.", (t) => `${-t} av.`);

  const deuxArts = fig(290, (() => {
    let s = `<text x="20" y="24" ${T}>Deux manières d’acquérir selon Aristote (Politique, livre I)</text>`;
    s += `<text x="165" y="58" text-anchor="middle" style="fill:var(--note); font:700 13px Geist, sans-serif">L’économie (oikonomia)</text>`;
    s += card(20, 76, 80, 44, "Bien", "var(--note)") + card(125, 76, 80, 44, "Monnaie", "var(--gold)") + card(230, 76, 80, 44, "Bien", "var(--note)");
    s += arrow(102, 98, 123, 98) + arrow(207, 98, 228, 98);
    s += `<text x="165" y="146" text-anchor="middle" ${S}>Gérer la maisonnée : acquérir ce dont</text><text x="165" y="162" text-anchor="middle" ${S}>on a besoin pour bien vivre. Limitée.</text>`;
    s += `<text x="480" y="58" text-anchor="middle" style="fill:var(--serial); font:700 13px Geist, sans-serif">La chrématistique</text>`;
    s += card(335, 76, 80, 44, "Monnaie", "var(--gold)") + card(440, 76, 80, 44, "Bien", "var(--note)") + card(545, 76, 80, 44, "Plus", "var(--serial)");
    s += arrow(417, 98, 438, 98) + arrow(522, 98, 543, 98);
    s += `<text x="480" y="146" text-anchor="middle" ${S}>Accumuler la monnaie pour elle-même :</text><text x="480" y="162" text-anchor="middle" ${S}>un désir sans limite, jugé contre nature.</text>`;
    s += `<rect x="20" y="192" width="600" height="72" rx="8" style="fill:var(--paper-2); stroke:var(--line)"/>`;
    s += `<text x="320" y="218" text-anchor="middle" style="fill:var(--ink); font:700 12.5px Geist, sans-serif">Le cas extrême : le prêt à intérêt</text>`;
    s += `<text x="320" y="238" text-anchor="middle" ${S}>La monnaie y « engendre » de la monnaie, alors qu’elle n’a été inventée que pour l’échange.</text>`;
    s += `<text x="320" y="254" text-anchor="middle" ${S}>Le mot grec tokos désigne à la fois l’intérêt et la progéniture.</text>`;
    return s;
  })(), "Aristote distingue l’art d’acquérir naturel, qui sert la vie de la maisonnée et de la cité et connaît une limite, et la chrématistique, qui vise l’accumulation illimitée. Marx reprendra presque littéralement cette distinction, avec ses circuits marchandise-argent-marchandise et argent-marchandise-argent.", "Deux circuits comparés et la question de l’usure");

  const justices = fig(260, (() => {
    let s = `<text x="20" y="24" ${T}>Les formes de la justice dans l’Éthique à Nicomaque (livre V)</text>`;
    s += cards([["Distributive", "Répartir les honneurs et les biens communs selon le mérite de chacun : une égalité proportionnelle.", "var(--plum)"], ["Corrective", "Réparer un tort dans les transactions : rétablir l’égalité arithmétique entre les parties.", "var(--note)"], ["Réciproque", "Dans l’échange, chacun reçoit l’équivalent de ce qu’il donne ; la monnaie sert de commune mesure.", "var(--gold)"]], 190, 190, 44);
    return s;
  })(), "La réflexion d’Aristote sur l’échange s’inscrit dans une théorie de la justice. Le problème est de rendre commensurables des choses très différentes, comme des chaussures et une maison. C’est le besoin qui les rend comparables, et la monnaie qui le mesure.", "Trois cartes décrivant trois formes de justice");

  OEC.portraits["aristote"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Aristote (384-322 avant notre ère), philosophe grec, élève de Platon et précepteur d’Alexandre le Grand, n’a pas écrit de traité d’économie. Mais ses réflexions sur la maisonnée, l’échange, la monnaie et la justice ont nourri la pensée économique occidentale pendant près de deux mille ans.",
      "Il distingue l’économie, art de gérer la maisonnée pour bien vivre, et la chrématistique, recherche illimitée de l’argent, qu’il juge contre nature. Il condamne le prêt à intérêt et pose la question de la commune mesure des biens échangés.",
      "Repris par les théologiens médiévaux, de Thomas d’Aquin aux scolastiques, son héritage nourrit la doctrine du juste prix et l’interdiction de l’usure. Marx le saluera comme le premier à avoir analysé la forme de la valeur."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Aristote naît en 384 avant notre ère à Stagire, petite cité grecque de Chalcidique, au nord de la mer Égée. Son père, Nicomaque, est médecin du roi de Macédoine Amyntas III, le grand-père d’Alexandre. Orphelin jeune, il part à dix-sept ans pour Athènes et entre à l’Académie de Platon. Il y restera vingt ans, d’abord comme élève, puis comme enseignant, jusqu’à la mort de son maître en 347.</p>
<p>Il quitte alors Athènes pour Assos, en Asie Mineure, puis pour l’île de Lesbos. Avec Théophraste, il y observe les animaux marins, des travaux qui fondent la biologie. Vers 343, le roi Philippe II de Macédoine lui confie l’éducation de son fils, un garçon de treize ans, le futur Alexandre le Grand.</p>
${vieAristote}
<p>En 335, il revient à Athènes et fonde sa propre école, le Lycée, où il enseigne en marchant sous les portiques, d’où le nom de « péripatéticiens » donné à ses disciples. Il y constitue une bibliothèque et fait rassembler les constitutions de 158 cités grecques. Mais à la mort d’Alexandre, en 323, le sentiment antimacédonien se déchaîne à Athènes. Accusé d’impiété, Aristote quitte la ville, selon la tradition « pour ne pas laisser les Athéniens pécher une seconde fois contre la philosophie », allusion à la condamnation de Socrate. Il meurt l’année suivante à Chalcis, sur l’île d’Eubée.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Aristote vit à la fin de l’âge classique grec, dans un monde de cités indépendantes, bientôt dominées par la Macédoine. L’économie athénienne repose sur l’agriculture, l’artisanat, un commerce maritime actif et le travail d’un grand nombre d’esclaves. La monnaie d’argent, frappée depuis deux siècles, s’est généralisée, et des banquiers, souvent des métèques ou d’anciens esclaves, prêtent à intérêt.</p>
<p>Le mot « économie » vient du grec oikonomia, formé de oikos, la maison, et de nomos, la règle. Il désigne l’art de bien gérer une maisonnée, avec sa famille, ses esclaves, ses terres et ses biens. Xénophon avait déjà écrit un Économique sur ce sujet. Au cœur de la réflexion, il n’y a pas la croissance de la richesse, mais la bonne vie, individuelle et collective, dans la cité.</p>
<p>Aristote regarde avec méfiance l’essor du commerce et de la finance, qui permet à certains de s’enrichir sans limite. Il se demande quelle place donner à l’acquisition de richesses dans une vie bonne, et comment l’échange peut être juste entre des personnes et des choses très différentes.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. La cité et la maisonnée</h4>
<p><b>La question.</b> À quoi sert l’économie ?</p>
<p><b>Son raisonnement.</b> Pour Aristote, l’homme est un « animal politique », qui ne peut réaliser sa nature que dans la cité. La maisonnée, l’oikos, en est la cellule de base, celle qui pourvoit aux besoins de la vie. L’économie est l’art de la gérer pour bien vivre, non pour s’enrichir sans fin.</p>
<p><b>Un exemple.</b> Le mot « économie » vient du grec oikonomia, de oikos, la maison, et nomos, la règle. Il désignait la bonne tenue d’une maison, de ses biens, de ses esclaves et de ses provisions, bien avant de désigner l’activité d’un pays.</p>
<h4>2. Valeur d’usage et valeur d’échange</h4>
<p><b>La question.</b> Un objet a-t-il une seule valeur ?</p>
<p><b>Son raisonnement.</b> Aristote remarque qu’un objet peut servir de deux façons, être utilisé ou être échangé. Les deux usages sont légitimes, mais seul le premier correspond à ce pour quoi l’objet a été fait. On y voit souvent la première formulation de la distinction entre valeur d’usage et valeur d’échange, que reprendront Smith et Marx.</p>
<p><b>Un exemple.</b> Une chaussure peut se porter, ou s’échanger contre de la nourriture. Dans les deux cas, elle reste une chaussure, mais seul le premier usage correspond à ce pour quoi elle a été faite.</p>
<p><a href="#c-valeur-usage">Pour aller plus loin, la notice « Valeur d’usage et valeur d’échange » →</a></p>
<h4>3. Les deux arts d’acquérir</h4>
<p><b>La question.</b> Faut-il chercher à s’enrichir sans limite ?</p>
<p><b>Son raisonnement.</b> Il existe d’abord un art d’acquérir naturel, qui procure les biens nécessaires à la maisonnée et à la cité. Celui-là a une limite, car on n’a pas besoin d’une quantité infinie de biens pour bien vivre. Il existe aussi un art d’acquérir qui vise l’argent pour lui-même, et qui n’en connaît aucune. C’est la chrématistique. Aristote le juge contre nature, car il confond le moyen, l’argent, avec la fin, la vie bonne.</p>
<p><b>Un exemple.</b> Aristote rappelle la légende du roi Midas, qui obtient de changer en or tout ce qu’il touche, et meurt de faim au milieu de ses trésors. Leçon de la fable, une richesse faite seulement d’argent peut laisser manquer du nécessaire.</p>
<p><a href="#c-encastrement">Pour aller plus loin, la notice « Encastrement », où Polanyi reprend cette idée au XXe siècle →</a></p>
${deuxArts}
<h4>4. La monnaie, convention et mesure</h4>
<p><b>La question.</b> Pourquoi la monnaie a-t-elle de la valeur ?</p>
<p><b>Son raisonnement.</b> La monnaie a été inventée pour faciliter les échanges entre cités éloignées. Elle sert de commune mesure et permet de comparer des choses très différentes, grâce au besoin qu’en ont les hommes. Son nom, nomisma, vient d’ailleurs de nomos, la loi. Elle existe par convention, non par nature, si bien que la cité pourrait la changer.</p>
<p><b>Un exemple.</b> Comme papier, un billet de 100 francs ne vaut presque rien. S’il a de la valeur, c’est parce que chacun sait que les autres l’accepteront, ce qui prolonge l’idée d’Aristote d’une monnaie fondée sur la convention.</p>
<p><a href="#c-fonctions-monnaie">Pour aller plus loin, la notice « Fonctions de la monnaie » →</a></p>
<h4>5. La justice dans l’échange</h4>
<p><b>La question.</b> Qu’est-ce qu’un échange juste ?</p>
<p><b>Son raisonnement.</b> Dans le livre V de l’Éthique à Nicomaque, Aristote cherche ce qui rend un échange juste. Il faut que chacun reçoive l’équivalent de ce qu’il donne, en proportion du besoin que les hommes ont les uns des autres. La monnaie sert justement à établir cette équivalence.</p>
<p><b>Un exemple.</b> Combien de paires de chaussures faut-il pour une maison ? Aristote cherche le rapport qui rend l’échange réciproque entre le cordonnier et le bâtisseur. Bien plus tard, la question du « juste prix » occupera les théologiens du Moyen Âge.</p>
<p><a href="#c-prix-naturel">Pour aller plus loin, la notice « Prix naturel et prix de marché » →</a></p>
${justices}
<h4>6. La condamnation de l’usure</h4>
<p><b>La question.</b> Est-il légitime de prêter de l’argent contre intérêt ?</p>
<p><b>Son raisonnement.</b> Pour Aristote, le prêt à intérêt est la forme la plus contre nature de la chrématistique. La monnaie, stérile par nature, y engendre de la monnaie, comme si elle se reproduisait. Le mot grec tokos désigne d’ailleurs à la fois l’intérêt et le petit d’un animal.</p>
<p><b>Un exemple.</b> Les théologiens du Moyen Âge chrétien reprennent cet argument pour appuyer l’interdit biblique du prêt à intérêt. De son côté, l’islam interdit lui aussi l’intérêt, au nom du Coran. La finance islamique cherche encore aujourd’hui à s’en passer, en partageant les profits et les pertes.</p>
<p><a href="#c-preference-liquidite">Pour aller plus loin, la notice « Préférence pour la liquidité », sur une explication moderne de l’intérêt →</a></p>
<h4>7. La propriété privée</h4>
<p><b>La question.</b> Faut-il mettre les biens en commun ?</p>
<p><b>Son raisonnement.</b> Contre Platon, qui imaginait pour ses gardiens une communauté des biens, Aristote défend la propriété privée. On prend mieux soin de ce qui nous appartient, et la propriété permet aussi la générosité. Mais il justifie l’esclavage, naturel selon lui pour certains hommes, une position qui pèse lourdement sur sa réputation morale.</p>
<p><b>Un exemple.</b> Ce qui est commun au plus grand nombre fait l’objet des moindres soins, observe Aristote, car chacun pense surtout à ce qui est à lui. Certains y reconnaissent l’idée de la « tragédie des communs », que Garrett Hardin formulera en 1968 et qu’Elinor Ostrom nuancera.</p>
<p><a href="#c-biens-communs">Pour aller plus loin, la notice « Biens communs » →</a></p>` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>Éthique à Nicomaque.</b> Un traité de morale consacré au bonheur et aux vertus. Le livre V, sur la justice, contient l’analyse de l’échange et de la monnaie qui a fondé la réflexion économique médiévale.</p>
<p><b>Politique.</b> Un traité sur la cité, ses formes de gouvernement et ses institutions. Le livre I traite de la maisonnée, de l’esclavage, de l’économie et de la chrématistique. Le livre II critique la communauté des biens de Platon.</p>
<p><b>Les Économiques.</b> Un petit ouvrage attribué à Aristote mais probablement écrit par ses disciples, consacré à la gestion de la maisonnée et aux finances publiques des cités et des royaumes.</p>
<p><b>Rhétorique.</b> On y trouve des réflexions sur ce qui fait la valeur des biens, la rareté et l’utilité, qui ont influencé les théories ultérieures de la valeur.</p>` }
    ],
    cas: [
      { titre: "Thalès et les pressoirs à olives", html: `
<p>Dans la Politique, Aristote raconte une anecdote sur le philosophe Thalès de Milet. On lui reprochait sa pauvreté, preuve selon ses détracteurs de l’inutilité de la philosophie. Grâce à l’astronomie, Thalès prévoit une récolte d’olives abondante. Pendant l’hiver, il loue donc à bas prix tous les pressoirs de Milet et de Chios. Quand la récolte arrive et que tout le monde en cherche en même temps, il les sous-loue au prix qu’il veut et fait fortune. Il montre ainsi que les philosophes pourraient s’enrichir s’ils le voulaient, mais que ce n’est pas leur but. Aristote y voit l’exemple d’un procédé général, le monopole, et note que certaines cités en usent aussi pour remplir leur trésor.</p>` },
      { titre: "Thomas d’Aquin et le juste prix", html: `
<p>Au XIIIe siècle, les traductions latines d’Aristote bouleversent les universités européennes. Thomas d’Aquin intègre sa pensée à la théologie chrétienne et en tire une doctrine du « juste prix » et de la condamnation de l’usure. Les scolastiques qui le suivent, notamment l’école de Salamanque au XVIe siècle, affineront ces idées, jusqu’à reconnaître le rôle de la rareté et de l’estimation commune dans la formation des prix. Joseph Schumpeter les considérait comme de véritables précurseurs de l’économie moderne.</p>` },
      { titre: "La finance islamique", html: `
<p>L’interdiction de l’intérêt, la riba, est un principe central de la finance islamique, fondé sur le Coran. Elle rejoint par certains aspects la condamnation aristotélicienne de l’usure, transmise aussi par les philosophes arabes comme Averroès. Pour respecter ce principe, la finance islamique contemporaine, qui pèse des milliers de milliards de dollars, a mis au point des contrats de partage des profits et des pertes ou de vente à paiement différé.</p>` },
      { titre: "Marx lecteur d’Aristote", html: `
<p>Dans le premier chapitre du Capital, <a href="#eco-marx">Marx</a> rend un hommage appuyé à Aristote, qu’il appelle « le grand penseur qui a analysé le premier la forme de la valeur ». Pourquoi, alors, Aristote n’a-t-il pas pu découvrir que le travail était la substance commune des marchandises ? Pour Marx, c’est parce que la société grecque reposait sur l’esclavage, et donc sur l’inégalité des travailleurs. La distinction aristotélicienne entre économie et chrématistique annonce directement celle de Marx entre circulation simple et circulation du capital.</p>` }
    ],
    objections: `
<h4>1. Une économie sans croissance</h4>
<p>Aristote pense dans un monde où la richesse totale progresse peu, et où les uns s’enrichissent souvent aux dépens des autres. Il ne conçoit pas que le commerce et le crédit puissent accroître la production et le bien-être de tous, comme le montreront <a href="#eco-smith">Smith</a> et ses successeurs.</p>
<h4>2. Le prêt à intérêt n’est pas stérile</h4>
<p>Les économistes modernes rejettent l’idée d’une monnaie stérile. Prêter permet de financer des investissements productifs, et l’intérêt rémunère le renoncement à la liquidité, le risque et le temps (<a href="#c-preference-liquidite">voir préférence pour la liquidité</a>). Pour ses critiques, la condamnation de l’usure a longtemps gêné le crédit en Europe, même si les marchands la contournaient souvent, par exemple avec la lettre de change.</p>
<h4>3. L’esclavage naturel</h4>
<p>Sa justification de l’esclavage est inacceptable pour la pensée moderne. Au XVIe siècle, Juan Ginés de Sepúlveda l’a d’ailleurs invoquée pour justifier la domination des Indiens d’Amérique, contre Bartolomé de las Casas.</p>
<h4>4. Une pensée toujours actuelle ?</h4>
<p>À l’inverse, des penseurs comme Karl Polanyi, Amartya <a href="#eco-sen">Sen</a> ou les économistes de la décroissance voient dans sa distinction entre économie et chrématistique une critique toujours pertinente d’une économie qui confond la richesse et la vie bonne.</p>`,
    ecoles: `
<p><b>Thomas d’Aquin</b> et les <b>scolastiques</b> en tirent la doctrine du juste prix et de l’usure.</p>
<p><b>L’école de Salamanque</b> prolonge ces analyses au XVIe siècle.</p>
<p><b><a href="#eco-marx">Marx</a></b> reprend la distinction entre valeur d’usage et valeur d’échange, et entre les deux circulations.</p>
<p><b>Karl Polanyi</b> s’appuie sur Aristote pour penser l’« encastrement » de l’économie dans la société.</p>
<p><b><a href="#eco-sen">Amartya Sen</a></b> et Martha Nussbaum fondent sur lui l’approche par les <a href="#c-capabilites">capabilités</a>.</p>
<p><b>Les économistes de la décroissance</b> redécouvrent l’idée d’une limite naturelle aux besoins.</p>`,
    source: {
      titre: "Aristote, Politique, livre I, chapitre 10",
      texte: "On a parfaitement raison de détester l’usure, parce qu’elle tire son profit de la monnaie elle-même, et non de ce pour quoi on l’a inventée. Car la monnaie a été faite pour l’échange, et l’intérêt la fait se multiplier elle-même.",
      notes: `
<p><b>La fin du livre I.</b> Ce passage conclut la réflexion d’Aristote sur l’art d’acquérir. L’usure est la forme la plus contraire à la nature de la chrématistique, parce qu’elle détourne la monnaie de sa fonction.</p>
<p><b>Le jeu de mots.</b> Aristote ajoute que l’intérêt s’appelle tokos, « progéniture », parce que les petits ressemblent à leurs parents. L’intérêt est de la monnaie née de la monnaie. C’est pourquoi ce mode d’acquisition est « le plus contraire à la nature ».</p>
<p><b>Une influence de deux millénaires.</b> Ce passage, repris par les Pères de l’Église et les scolastiques, fonde l’interdiction de l’usure dans le droit canonique, qui ne s’assouplira qu’à partir du XVIe siècle.</p>`
    },
    quiz: [
      { q: "D’où vient le mot « économie » ?",
        o: ["Du latin pecunia, qui désigne l’argent monnayé", "Du grec oikos, la maison, et nomos, la règle", "Du grec chrema, qui désigne la richesse acquise", "Du latin oeconomia, la richesse de l’État"], c: 1,
        e: "C’est l’art de bien gérer la maisonnée." },
      { q: "Qu’est-ce que la chrématistique selon Aristote ?",
        o: ["La bonne gestion de la maisonnée et de ses biens", "La recherche illimitée de l’argent pour lui-même", "La science qui étudie la formation des prix et des échanges", "L’art de fixer le juste prix dans un échange équitable"], c: 1,
        e: "Aristote la juge contre nature, car elle n’a pas de limite." },
      { q: "Pourquoi Aristote condamne-t-il le prêt à intérêt ?",
        o: ["Parce qu’il est trop risqué pour le prêteur et l’emprunteur", "Parce que la monnaie, faite pour l’échange, engendre de la monnaie", "Parce que l’emprunteur est presque toujours un homme pauvre", "Parce qu’il fait monter les prix dans toute la cité grecque et ses ports"], c: 1,
        e: "Le mot tokos désigne à la fois l’intérêt et la progéniture." },
      { q: "Que fait Thalès de Milet selon l’anecdote racontée par Aristote ?",
        o: ["Il invente la monnaie pour faciliter les échanges de la cité", "Il loue d’avance tous les pressoirs à olives et s’enrichit", "Il fonde une banque d’échange sur le port de Milet", "Il prête de l’argent aux paysans avant la récolte, à intérêt"], c: 1,
        e: "Aristote y voit la création d’un monopole, procédé dont usent aussi les cités." },
      { q: "Quel économiste salue Aristote comme le premier à avoir analysé la forme de la valeur ?",
        o: ["Smith", "Marx", "Keynes", "Walras"], c: 1,
        e: "Dans le premier chapitre du Capital." }
    ],
    ouverte: {
      q: "En Suisse, le taux d’intérêt des crédits à la consommation est plafonné par le Conseil fédéral, actuellement autour de 10 % pour les crédits au comptant. Aristote approuverait-il ce plafond ?",
      r: "Aristote condamnait tout prêt à intérêt, et un plafond, qui autorise l’intérêt tout en le limitant, lui paraîtrait sans doute insuffisant. Mais la logique du plafond rejoint en partie la sienne, puisqu’il s’agit de protéger les emprunteurs, souvent dans une situation de besoin, contre une exploitation qui transformerait le prêt en source d’enrichissement sans limite pour le prêteur. Les économistes modernes, qui ne partagent pas la condamnation de principe d’Aristote, discutent l’efficacité de ces plafonds. Trop bas, ils peuvent exclure du crédit légal les emprunteurs les plus risqués et les pousser vers des prêteurs illégaux. Adaptés, ils limitent le surendettement. La Suisse a abaissé ce plafond en 2016, en invoquant la baisse générale des taux, ce qui montre que la question n’est plus celle de la légitimité de l’intérêt, mais de son niveau acceptable."
    },
    lectures: [
      ["Accessible", "Pierre Pellegrin, Le Vocabulaire d’Aristote, Ellipses, entrées « économie » et « chrématistique »."],
      ["Accessible", "Karl Polanyi, « Aristote découvre l’économie » (1957), dans K. Polanyi et C. Arensberg (dir.), Les Systèmes économiques dans l’histoire et dans la théorie, Larousse, 1975."],
      ["Intermédiaire", "Aristote, Politique, livre I, et Éthique à Nicomaque, livre V, chapitre 5."],
      ["Intermédiaire", "Scott Meikle, Aristotle’s Economic Thought, 1995."],
      ["Recherche", "Moses Finley, « Aristotle and Economic Analysis », Past & Present, 1970 ; Joseph Schumpeter, Histoire de l’analyse économique, 1954, partie II, chapitre 1."]
    ],
    decouvrir: {
      questions: [
        { q: "Pour Aristote, à quoi sert l’économie ?",
          o: ["À gérer sa maison pour bien vivre", "À accumuler le plus d’argent possible", "À conquérir de nouveaux territoires", "À fixer les prix de la cité"], c: 0,
          e: "Elle a une limite, car on n’a pas besoin d’une quantité infinie de choses." },
        { q: "Quelle idée d’Aristote a inspiré l’interdiction de l’usure au Moyen Âge ?",
          o: ["La condamnation du prêt à intérêt, où l’argent « fait des petits »", "La division du travail dans la fabrication des épingles", "La loi des débouchés, selon laquelle l’offre crée sa demande", "La libre concurrence comme meilleur régulateur des prix et des salaires"], c: 0,
          e: "Avec la Bible, cette idée a nourri la condamnation de l’usure chez Thomas d’Aquin." }
      ],
      duree: 6,
      html: `
<h3>Le philosophe qui a pensé la place de l’argent</h3>
<p>Aristote (384-322 avant notre ère), élève de Platon et précepteur d’Alexandre le Grand, a écrit sur presque tout, la logique, la biologie, la morale, la politique. Il n’a pas écrit de livre d’économie, mais ses idées sur l’échange et la monnaie ont guidé la pensée européenne pendant deux mille ans.</p>
${vieAristote}
<h3>Bien vivre ou s’enrichir ?</h3>
<p>Le mot « économie » vient du grec oikos, la maison, et nomos, la règle. Pour Aristote, l’économie est l’art de gérer sa maison pour bien vivre. Elle a une limite, car on n’a pas besoin d’une quantité infinie de choses. Mais certains cherchent l’argent pour lui-même, sans limite. C’est la chrématistique, qu’il juge contre nature. Le pire est le prêt à intérêt, où l’argent « fait des petits ».</p>
${deuxArts}
<h3>Un héritage durable</h3>
<p>Ses idées ont inspiré l’interdiction de l’usure au Moyen Âge et la notion de juste prix. Il a aussi distingué la valeur d’usage d’un objet de sa valeur d’échange, une idée reprise par Smith et Marx. Mais il justifiait aussi l’esclavage, ce qui est inacceptable aujourd’hui.</p>
<h3>À retenir</h3>
<p>Aristote a posé la question de la place de l’argent dans une vie bonne. Le portrait complet présente sa vie, ses idées et leur postérité.</p>`,
      quiz: [0, 2]
    },
    resumes: {
      vie: "De Stagire à l’Académie, à la cour de Macédoine et au Lycée.",
      epoque: "Athènes, la maisonnée, la monnaie et les banquiers.",
      pensee: "Sept étapes, de la cité à la propriété et à l’esclavage.",
      livres: "L’Éthique à Nicomaque, la Politique, les Économiques, la Rhétorique.",
      cas: "Thalès et les pressoirs, Thomas d’Aquin, la finance islamique, Marx.",
      objections: "Une économie sans croissance, l’intérêt productif, l’esclavage, une pensée actuelle.",
      ecoles: "Les scolastiques, Salamanque, Marx, Polanyi, Sen et Nussbaum, la décroissance.",
      source: "Politique : on a raison de détester l’usure.",
      quiz: "Cinq questions corrigées et une question sur le plafond des taux en Suisse.",
      lectures: "Cinq lectures classées par niveau."
    }
  };

  /* =====================================================================
     IBN KHALDOUN
     ===================================================================== */
  const vieKhaldoun = lifeline(1332, 1406, [
    [1332, "naissance à Tunis", true], [1349, "la peste emporte ses parents", false], [1364, "ambassadeur à Séville", true], [1375, "retraite à Qal’at Ibn Salama", false],
    [1377, "achève la Muqaddima", true], [1382, "s’installe au Caire", false], [1401, "rencontre Tamerlan", true], [1406, "mort au Caire", false]
  ], "Ibn Khaldoun, 1332-1406", "Homme de cour et de pouvoir autant que savant, Ibn Khaldoun sert les dynasties d’Afrique du Nord et d’Andalousie, connaît la prison, l’exil et le naufrage de sa famille, avant de finir sa vie comme grand juge au Caire.");

  const cycle = fig(300, (() => {
    const L = 70, R = 600, B = 230, X = (t) => L + t * (R - L) / 10, Y = (v) => B - v * 16;
    let s = `<text x="20" y="24" ${T}>Le cycle d’une dynastie selon la Muqaddima (schéma)</text>`;
    const f = (t) => t < 3 ? 2 + t * 3 : t < 5 ? 11 - (t - 3) * 0.3 : Math.max(1, 10.4 - (t - 5) * 1.9);
    let d = ""; for (let t = 0; t <= 10.001; t += 0.1) d += `${t === 0 ? "M" : "L"} ${X(t)} ${Y(f(t))} `;
    s += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" style="stroke:var(--ink-soft)"/><line x1="${L}" y1="50" x2="${L}" y2="${B}" style="stroke:var(--ink-soft)"/>`;
    s += `<text x="${L + 6}" y="58" ${M}>puissance et cohésion</text>`;
    s += `<path d="${d}" style="fill:none; stroke:var(--plum); stroke-width:2.8"/>`;
    [[1.2, "conquête", "‘asabiyya forte"], [4, "apogée", "luxe et villes"], [8, "déclin", "impôts, mercenaires"]].forEach(([t, a, b]) => (s += `<text x="${X(t)}" y="${B + 20}" text-anchor="middle" style="fill:var(--ink); font:700 11.5px Geist, sans-serif">${a}</text><text x="${X(t)}" y="${B + 36}" text-anchor="middle" ${S}>${b}</text>`));
    s += `<text x="${X(9.9)}" y="${Y(2) - 14}" text-anchor="end" ${S}>un nouveau groupe soudé</text><text x="${X(9.9)}" y="${Y(2) + 2}" text-anchor="end" ${S}>prend le pouvoir</text>`;
    s += `<text x="20" y="290" ${S}>Trois générations, environ cent vingt ans, de la conquête à l’effondrement.</text>`;
    return s;
  })(), "Un groupe venu du désert ou des montagnes, soudé par une forte solidarité, la ‘asabiyya, conquiert le pouvoir. Ses descendants s’installent en ville, s’habituent au luxe, perdent leur cohésion et recourent à des mercenaires et à des impôts croissants. Un nouveau groupe soudé les remplace.", "Courbe de montée, apogée et déclin d’une dynastie");

  const impot = fig(290, (() => {
    const L = 90, R = 560, Top = 50, B = 240, X = (t) => L + t * (R - L) / 100, Y = (v) => B - v * 1.6;
    let s = `<text x="20" y="24" ${T}>Taux d’imposition et recettes : l’intuition d’Ibn Khaldoun (schéma)</text>`;
    s += `<line x1="${L}" y1="${Top}" x2="${L}" y2="${B}" style="stroke:var(--ink-soft)"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" style="stroke:var(--ink-soft)"/>`;
    s += `<text x="${L - 8}" y="${Top + 4}" text-anchor="end" ${M}>recettes</text><text x="${R}" y="${B + 20}" text-anchor="end" ${M}>taux d’imposition</text>`;
    let d = ""; for (let t = 0; t <= 100.001; t += 1) d += `${t === 0 ? "M" : "L"} ${X(t)} ${Y(4 * t * (100 - t) / 100)} `;
    s += `<path d="${d}" style="fill:none; stroke:var(--gold); stroke-width:2.8"/>`;
    s += `<circle cx="${X(25)}" cy="${Y(75)}" r="6" style="fill:var(--note)"/><text x="${X(25) - 10}" y="${Y(75) - 12}" text-anchor="end" style="fill:var(--note); font:700 11.5px Geist, sans-serif">début de dynastie</text>`;
    s += `<circle cx="${X(85)}" cy="${Y(51)}" r="6" style="fill:var(--serial)"/><text x="${X(85) + 10}" y="${Y(51) - 12}" style="fill:var(--serial); font:700 11.5px Geist, sans-serif">fin de dynastie</text>`;
    s += `<text x="${X(25)}" y="${B + 36}" text-anchor="middle" ${S}>taux faibles, activité forte</text><text x="${X(85)}" y="${B + 36}" text-anchor="middle" ${S}>taux élevés, activité découragée</text>`;
    return s;
  })(), "Ibn Khaldoun observe qu’au début d’une dynastie, des impôts légers rapportent beaucoup parce que l’activité prospère, et qu’à la fin, des impôts lourds rapportent peu parce qu’ils découragent l’effort. Arthur Laffer et Ronald Reagan l’ont cité dans les années 1980. La forme exacte de la courbe reste très discutée.", "Courbe en cloche des recettes fiscales selon le taux");

  OEC.portraits["khaldoun"] = {
    portrait: true, labels: LABELS,
    essentiel: [
      "Ibn Khaldoun (1332-1406), historien, juriste et homme d’État du Maghreb, est l’auteur de la Muqaddima (1377), l’introduction à une histoire universelle, souvent considérée comme une œuvre fondatrice de la sociologie, de l’histoire économique et de la philosophie de l’histoire.",
      "Il explique la montée et le déclin des dynasties par la ‘asabiyya, la solidarité de groupe, et analyse aussi, sur des thèmes que l’économie moderne retrouvera, la division du travail, le rôle du travail dans la création de valeur, la croissance des villes et les effets des impôts sur l’activité.",
      "Longtemps peu connu en Europe, il est redécouvert au XIXe siècle et admiré au XXe par des historiens comme Arnold Toynbee et des économistes de tous bords, qui voient en lui un précurseur de Smith, de Marx ou de la courbe de Laffer."
    ],
    sections: [
      { id: "vie", titre: "Une vie", html: `
<p>Abd al-Rahman ibn Khaldoun naît à Tunis le 27 mai 1332, dans une famille de lettrés et de hauts fonctionnaires d’origine arabe. Ses ancêtres ont vécu des siècles en Andalousie, à Séville, avant de fuir la Reconquista chrétienne pour l’Afrique du Nord. Il reçoit une éducation complète, qui va du Coran et du droit à la théologie, à la logique et à la philosophie. En 1348-1349, la peste noire emporte ses parents et nombre de ses maîtres. Le drame marquera sa vision des sociétés.</p>
<p>Dès vingt ans, il entre au service des souverains du Maghreb. Sa carrière politique, brillante et tourmentée, le mène d’abord à Fès, où il est un temps emprisonné pour intrigue. De Grenade, on l’envoie en ambassade auprès du roi Pierre le Cruel de Castille, à Séville, en 1364. Il devient ensuite chambellan à Béjaïa, puis négocie avec les tribus à Biskra. Il connaît les victoires, les disgrâces et les changements d’alliance qui rythment la vie politique de l’époque.</p>
${vieKhaldoun}
<p>Lassé de la politique, il se retire en 1375 avec sa famille dans la forteresse de Qal’at Ibn Salama, dans l’actuelle Algérie, sous la protection d’une tribu. C’est là qu’il rédige en quelques mois la Muqaddima, achevée en 1377. En 1382, il s’installe au Caire, où il enseigne et devient à plusieurs reprises grand juge malékite. En 1384, sa femme et ses filles, qui venaient le rejoindre, périssent dans un naufrage. En 1401, lors du siège de Damas, il rencontre le conquérant Tamerlan, s’entretient avec lui pendant plusieurs semaines et en laisse un récit. Il meurt au Caire le 17 mars 1406.</p>` },
      { id: "epoque", titre: "Le monde qu’il voulait comprendre", html: `
<p>Ibn Khaldoun vit dans un Maghreb fragmenté entre plusieurs dynasties rivales, les Mérinides à Fès, les Hafsides à Tunis, les Abdalwadides à Tlemcen. Elles se font la guerre, s’allient avec les tribus nomades et se succèdent rapidement. L’Andalousie musulmane recule devant les royaumes chrétiens. L’Égypte des Mamelouks, où il finit sa vie, est la grande puissance du monde arabe.</p>
<p>La peste noire du milieu du XIVe siècle a dévasté les villes, réduit la population et désorganisé l’économie. Ibn Khaldoun a le sentiment de vivre une époque de déclin, comme si le monde entier changeait. Il veut comprendre les lois qui gouvernent l’essor et la chute des sociétés et des États.</p>
<p>Il reproche aux historiens de son temps de compiler des récits sans les critiquer, au point d’accepter des chiffres invraisemblables. À la place, il propose une « science de la civilisation », ilm al-‘umran. Elle étudierait les faits sociaux selon leurs causes, et permettrait ainsi de distinguer le vrai du faux dans les récits historiques.</p>` },
      { id: "pensee", titre: "La pensée, pas à pas", html: `
<h4>1. Une science nouvelle</h4>
<p><b>La question.</b> Comment savoir si un récit historique est vrai ?</p>
<p><b>Son raisonnement.</b> La Muqaddima, écrite en 1377, commence par une critique de la méthode historique. Pour juger un récit, il faut connaître la nature des sociétés, leurs besoins, leur économie, leurs institutions. Ibn Khaldoun fonde ainsi une science sociale, sans précédent à ses yeux, qui doit venir avant l’écriture de l’histoire.</p>
<p><b>Un exemple.</b> Des historiens rapportaient que Moïse avait compté plus de 600 000 combattants parmi les Israélites. Ibn Khaldoun juge le chiffre impossible, vu la population, le territoire et les moyens de l’époque. La leçon vaut pour tout récit, qu’il faut confronter à ce que l’on sait des sociétés.</p>
<h4>2. La ‘asabiyya</h4>
<p><b>La question.</b> Qu’est-ce qui donne sa force à un groupe ?</p>
<p><b>Son raisonnement.</b> La force qui fonde les États est la ‘asabiyya, l’esprit de corps, la solidarité qui unit un groupe. Elle naît des liens du sang et de la vie commune, et la religion la renforce. C’est chez les nomades et les montagnards qu’elle est la plus forte, car la rudesse de leur vie les rend solidaires et courageux.</p>
<p><b>Un exemple.</b> Ibn Khaldoun pense aux dynasties berbères des Almoravides et des Almohades, parties des déserts et des montagnes pour conquérir le Maghreb et l’Espagne musulmane aux XIe et XIIe siècles. Toutes deux étaient portées par une forte solidarité de tribu et par un élan religieux.</p>
<h4>3. Le cycle des dynasties</h4>
<p><b>La question.</b> Pourquoi les empires naissent-ils, puis meurent-ils ?</p>
<p><b>Son raisonnement.</b> Un groupe doté d’une forte ‘asabiyya conquiert le pouvoir et fonde une dynastie. Installés en ville, ses descendants prennent goût au luxe et perdent leur solidarité. Le souverain, qui ne peut plus compter sur les siens, paie des mercenaires et alourdit les impôts. La dynastie s’affaiblit, puis un groupe plus solidaire la renverse, en général au bout de trois générations, soit environ cent vingt ans.</p>
<p><b>Un exemple.</b> Ibn Khaldoun décrit la pente génération par génération. La première garde la rudesse et la solidarité du désert. La deuxième passe à la vie urbaine et au luxe, mais se souvient encore des vertus des fondateurs. La troisième a tout oublié et doit payer des mercenaires pour se défendre. Le prestige d’une famille, ajoute-t-il, ne dépasse guère quatre générations.</p>
${cycle}
<h4>4. Le travail, source de la richesse</h4>
<p><b>La question.</b> D’où vient la richesse ?</p>
<p><b>Son raisonnement.</b> Ibn Khaldoun affirme que les gains et les richesses sont la valeur réalisée du travail humain. Même dans les biens qui semblent venir de la nature, comme les produits agricoles, le travail est la source principale de la valeur.</p>
<p><b>Un exemple.</b> Le blé semble venir de la terre. Pourtant, dit-il, son prix contient le travail de celui qui laboure, sème et moissonne, même si on le remarque moins que dans un objet d’artisan. On y a vu une première intuition de la valeur-travail, plus de quatre siècles avant Smith.</p>
<p><a href="#c-valeur-travail">Pour aller plus loin, la notice « Valeur-travail » →</a></p>
<h4>5. La division du travail et les villes</h4>
<p><b>La question.</b> Pourquoi les villes sont-elles plus riches que les campagnes ?</p>
<p><b>Son raisonnement.</b> Un homme seul ne peut produire tout ce dont il a besoin. En coopérant et en se divisant le travail, les hommes produisent bien plus que le nécessaire. Les grandes villes, où le travail est plus divisé et la population plus dense, sont donc plus riches. Les salaires y sont plus élevés et les métiers plus raffinés.</p>
<p><b>Un exemple.</b> Arrivé en Égypte à la fin de 1382, Ibn Khaldoun s’installe au Caire et s’émerveille de cette métropole, où la foule des habitants fait vivre des métiers inconnus des petites villes du Maghreb. Il en conclut que la richesse d’une ville tient au nombre et à la variété de ceux qui y travaillent.</p>
<p><a href="#c-division-travail">Pour aller plus loin, la notice « Division du travail » →</a></p>
<h4>6. L’offre, la demande et les prix</h4>
<p><b>La question.</b> Qu’est-ce qui fait varier les prix ?</p>
<p><b>Son raisonnement.</b> Ibn Khaldoun explique que les produits de luxe sont chers dans les grandes villes parce que la demande y est forte, et que les prix alimentaires dépendent de l’abondance des récoltes et des stocks. Il note aussi que des prix trop bas ruinent les producteurs, tandis que des prix trop élevés nuisent aux acheteurs.</p>
<p><b>Un exemple.</b> Dans une grande ville, les gens font des réserves de grain, si bien qu’une mauvaise année ne fait pas flamber les prix comme dans un village sans stocks. À l’inverse, la soie et les parfums y coûtent cher, parce que beaucoup d’acheteurs riches les recherchent.</p>
<p><a href="#c-offre-demande">Pour aller plus loin, la notice « Offre et demande » →</a></p>
<h4>7. L’impôt et l’État</h4>
<p><b>La question.</b> Des impôts plus lourds rapportent-ils davantage ?</p>
<p><b>Son raisonnement.</b> Au début d’une dynastie, les impôts sont légers et rapportent beaucoup, car l’activité prospère. À la fin, le luxe de la cour exige des impôts toujours plus lourds, qui découragent l’effort et réduisent les recettes. Pire, quand l’État se fait lui-même commerçant ou s’empare des biens des sujets, il ruine l’initiative. « L’injustice ruine la civilisation », écrit-il.</p>
<p><b>Un exemple.</b> Un impôt de 10 % sur une récolte de 100 sacs rapporte 10 sacs. Si l’impôt passe à 50 % et que les paysans, découragés, ne récoltent plus que 15 sacs, il ne rapporte plus que 7,5 sacs. Le taux a été multiplié par cinq, et la recette a baissé d’un quart. Dans les années 1970, l’économiste américain Arthur Laffer dessine une idée voisine sous la forme d’une courbe, qui portera son nom. Le taux à partir duquel l’impôt rapporte moins reste très discuté.</p>
<p><a href="#c-institutions-inclusives">Pour aller plus loin, la notice « Institutions inclusives et extractives » →</a></p>
${impot}` },
      { id: "livres", titre: "Les livres qui comptent", html: `
<p><b>La Muqaddima (1377).</b> L’introduction et le premier livre de son histoire universelle. Ses six parties traitent de la civilisation en général, de la vie nomade, des dynasties et du pouvoir, de la vie urbaine, de l’économie et des métiers, et des sciences. C’est elle qui fait sa célébrité.</p>
<p><b>Kitab al-‘Ibar, le Livre des exemples.</b> Son histoire universelle, centrée sur les Arabes, les Berbères et les peuples voisins, dont la Muqaddima est l’introduction. Les parties consacrées aux Berbères sont une source historique majeure.</p>
<p><b>Ta‘rif, son autobiographie.</b> L’un des rares récits autobiographiques détaillés de la littérature arabe médiévale, qui raconte sa carrière et sa rencontre avec Tamerlan.</p>` }
    ],
    cas: [
      { titre: "La rencontre avec Tamerlan", html: `
<p>En 1401, Ibn Khaldoun accompagne le sultan mamelouk en Syrie pour défendre Damas contre le conquérant turco-mongol Tamerlan. Mais le sultan repart au Caire, et les notables de la ville assiégée négocient. Ibn Khaldoun, alors âgé de soixante-huit ans, se fait descendre par une corde le long des remparts pour rencontrer Tamerlan. Il passe plusieurs semaines dans son camp, discute avec lui d’histoire et de géographie, et rédige à sa demande une description du Maghreb. Damas est ensuite pillée. L’épisode met le savant face à face avec la puissance qu’il avait théorisée.</p>` },
      { titre: "Reagan cite Ibn Khaldoun", html: `
<p>En 1981, au cours d’une conférence de presse, le président Ronald Reagan cite Ibn Khaldoun pour justifier ses baisses d’impôts. Au début d’une dynastie, rappelle-t-il, des taux faibles produisent des recettes importantes, et à la fin, des taux élevés en produisent peu. L’économiste Arthur Laffer, inspirateur de la politique fiscale de Reagan, avait lui-même fait référence au penseur maghrébin. Les économistes admettent qu’il existe un taux au-delà duquel les recettes diminuent. Mais ils rappellent que les États-Unis de 1981 étaient probablement en dessous de ce seuil pour la plupart des contribuables.</p>` },
      { titre: "La redécouverte européenne", html: `
<p>Pendant plusieurs siècles, Ibn Khaldoun est peu lu dans le monde arabe, même si des historiens ottomans l’étudient au XVIIe siècle. Les orientalistes européens le découvrent au début du XIXe siècle, et le baron de Slane publie une traduction française de la Muqaddima entre 1863 et 1868. Au XXe siècle, l’historien britannique Arnold Toynbee y salue une philosophie de l’histoire qui est « sans aucun doute la plus grande œuvre de ce genre jamais créée par un esprit, en aucun temps ni en aucun lieu ». Elle est aujourd’hui considérée comme un classique universel.</p>` },
      { titre: "Une famille engloutie", html: `
<p>En 1384, peu après sa nomination comme grand juge au Caire, Ibn Khaldoun fait venir de Tunis sa femme et ses filles. Le navire qui les transporte fait naufrage au large d’Alexandrie, et toutes périssent. Dans son autobiographie, il n’évoque ce drame qu’en quelques lignes. La peste, qui lui avait pris ses parents, avait déjà marqué sa vision d’un monde où les fortunes et les États se défont aussi vite qu’ils se font. Le naufrage survient après la rédaction de la Muqaddima, qu’il continuera pourtant de retoucher au Caire.</p>` }
    ],
    objections: `
<h4>1. Un anachronisme fréquent</h4>
<p>Les historiens mettent en garde contre la tentation de faire d’Ibn Khaldoun un « premier économiste » ou un « premier sociologue » moderne. Sa pensée s’inscrit dans la tradition philosophique et juridique islamique, et ses concepts n’ont pas exactement le sens que leur donnent les théories modernes.</p>
<h4>2. Une théorie des cycles trop générale</h4>
<p>Le cycle des dynasties décrit bien l’histoire du Maghreb médiéval, marquée par l’opposition entre nomades et citadins. Il s’applique en revanche beaucoup moins bien à d’autres sociétés, comme les États européens modernes, dont la durée et les institutions sont différentes.</p>
<h4>3. Le recours abusif à la courbe de Laffer</h4>
<p>Les économistes critiquent l’usage d’Ibn Khaldoun pour justifier des baisses d’impôts quel que soit le niveau des taux. Ses observations portent sur des États qui prélèvent des tributs sur des économies agraires. Elles ne disent rien du taux à partir duquel les recettes baissent dans une économie moderne.</p>
<h4>4. Le déterminisme</h4>
<p>Certains critiques lui reprochent une vision déterministe, où le climat, le mode de vie et les cycles naturels fixeraient le destin des peuples. Ses défenseurs soulignent au contraire l’importance qu’il accorde aux institutions, à la justice et aux choix politiques.</p>`,
    ecoles: `
<p><b>Les philosophes arabes</b>, comme Averroès, et la tradition juridique malékite forment son arrière-plan intellectuel.</p>
<p><b>Les historiens ottomans</b> du XVIIe siècle, comme Kâtip Çelebi, appliquent ses cycles à l’Empire ottoman.</p>
<p><b>Les orientalistes</b> du XIXe siècle, de Silvestre de Sacy au baron de Slane, le font connaître en Europe.</p>
<p><b>Arnold Toynbee</b> et les historiens des civilisations s’inspirent de sa vision cyclique.</p>
<p><b>Ernest Gellner</b> reprend sa théorie de la ‘asabiyya pour analyser les sociétés musulmanes.</p>
<p><b>Les économistes du développement</b> et des institutions, comme <a href="#eco-acemoglu">Acemoglu</a>, retrouvent chez lui le rôle de la justice et de la sécurité de la propriété.</p>`,
    source: {
      titre: "Ibn Khaldoun, Muqaddima, 1377, partie III",
      texte: "Il faut savoir qu’au début d’une dynastie, l’impôt rapporte beaucoup avec des taux faibles. À la fin de la dynastie, l’impôt rapporte peu avec des taux élevés.",
      notes: `
<p><b>Le raisonnement.</b> Ibn Khaldoun explique qu’au début, la dynastie suit les règles religieuses, qui limitent les impôts. Les sujets, peu taxés, travaillent avec ardeur, l’activité se développe et les recettes augmentent. Puis le luxe pousse le souverain à multiplier les taxes. Les gens se découragent, l’activité diminue, et les recettes baissent.</p>
<p><b>Le cercle vicieux.</b> Pour compenser la baisse des recettes, le souverain augmente encore les impôts, ou se fait lui-même commerçant, ce qui ruine les marchands. La dynastie s’affaiblit et finit par disparaître.</p>
<p><b>Une observation, non une loi universelle.</b> Le passage décrit la dynamique d’États prélevant des tributs sur des économies agraires. Les économistes modernes y voient une intuition remarquable, plutôt qu’une démonstration applicable telle quelle aux fiscalités contemporaines.</p>`
    },
    quiz: [
      { q: "Qu’est-ce que la ‘asabiyya chez Ibn Khaldoun ?",
        o: ["Le pouvoir absolu du souverain sur ses sujets", "La solidarité de groupe, l’esprit de corps", "La loi religieuse qui encadre le commerce", "Une école de droit musulman très réputée à Fès"], c: 1,
        e: "C’est la force qui permet à un groupe de conquérir et de fonder un État." },
      { q: "Combien de temps dure environ une dynastie selon Ibn Khaldoun ?",
        o: ["Une seule génération, soit une trentaine d’années", "Trois générations, environ cent vingt ans", "Environ trois siècles, comme les empires romains", "Une dizaine d’années, le temps d’une conquête"], c: 1,
        e: "Le luxe et la perte de cohésion conduisent au déclin." },
      { q: "Quelle est pour Ibn Khaldoun la source principale des richesses ?",
        o: ["L’or", "Le travail humain", "La terre seule", "Le commerce lointain"], c: 1,
        e: "Une anticipation souvent relevée de la valeur-travail." },
      { q: "Que dit Ibn Khaldoun des impôts à la fin d’une dynastie ?",
        o: ["Ils sont faibles et rapportent beaucoup", "Ils sont élevés et rapportent peu", "Ils sont faibles et rapportent peu", "Ils sont payés en nature"], c: 1,
        e: "Des taux trop élevés découragent l’activité." },
      { q: "Quel président américain cite Ibn Khaldoun en 1981 ?",
        o: ["Jimmy Carter", "Ronald Reagan", "Bill Clinton", "Richard Nixon"], c: 1,
        e: "Pour justifier ses baisses d’impôts." }
    ],
    ouverte: {
      q: "En 2006, le canton d’Obwald a introduit des taux d’imposition dégressifs pour les très hauts revenus afin d’attirer des contribuables ; le Tribunal fédéral les a jugés contraires à la Constitution en 2007. Ibn Khaldoun aurait-il soutenu cette politique ?",
      r: "Ibn Khaldoun aurait reconnu l’intuition de départ, selon laquelle des impôts légers peuvent stimuler l’activité et, en attirant de nouveaux contribuables, augmenter les recettes. Obwald a d’ailleurs vu ses recettes fiscales progresser après ses baisses d’impôts, avant d’adopter un impôt à taux unique en 2008. Mais Ibn Khaldoun insistait aussi sur la justice. Pour lui, « l’injustice ruine la civilisation », et un impôt qui favorise les plus riches au détriment de l’égalité devant la loi aurait pu lui paraître dangereux pour la cohésion sociale, sa ‘asabiyya. Le Tribunal fédéral a précisément jugé que des taux dégressifs violaient le principe constitutionnel de l’imposition selon la capacité économique. Enfin, la logique d’Ibn Khaldoun concernait un État qui écrase ses sujets. Dans le cas d’Obwald, il s’agit plutôt de concurrence fiscale entre cantons, où les gains de l’un peuvent être les pertes des autres."
    },
    lectures: [
      ["Accessible", "Robert Irwin, Ibn Khaldun: An Intellectual Biography, 2018."],
      ["Accessible", "Abdesselam Cheddadi, Ibn Khaldûn, l’homme et le théoricien de la civilisation, Gallimard, 2006."],
      ["Intermédiaire", "Ibn Khaldoun, Le Livre des exemples, tome I : Autobiographie, Muqaddima, Bibliothèque de la Pléiade, 2002."],
      ["Intermédiaire", "Yves Lacoste, Ibn Khaldoun : naissance de l’histoire, passé du tiers-monde, 1966."],
      ["Recherche", "Ibn Khaldoun, Muqaddima, parties III et V ; Jean David Boulakia, « Ibn Khaldun: A Fourteenth-Century Economist », Journal of Political Economy, 1971."]
    ],
    decouvrir: {
      questions: [
        { q: "Où Ibn Khaldoun écrit-il la Muqaddima ?",
          o: ["Dans une forteresse isolée de l’ouest algérien, en quelques mois", "À la cour de Grenade, au service du sultan nasride", "En prison à Tunis, où il est enfermé par le sultan", "Dans une université du Caire, après vingt ans de cours"], c: 0,
          e: "Il se retire en 1375 dans la forteresse de Qal’at Ibn Salama, où il l’achève en 1377." },
        { q: "Selon Ibn Khaldoun, que font des impôts trop lourds ?",
          o: ["Ils découragent l’activité et finissent par rapporter moins", "Ils enrichissent durablement l’État et ses serviteurs", "Ils laissent l’activité inchangée, car on s’y habitue", "Ils renforcent la solidarité du groupe autour du prince"], c: 0,
          e: "Ronald Reagan l’a cité en 1981 pour justifier ses baisses d’impôts." }
      ],
      duree: 6,
      html: `
<h3>Un savant au cœur du pouvoir</h3>
<p>Ibn Khaldoun (1332-1406), né à Tunis dans une famille venue d’Andalousie, est à la fois juriste, diplomate et conseiller des princes. Il connaît la prison, l’exil, la peste qui tue ses parents et le naufrage où périssent sa femme et ses filles. Retiré dans une forteresse isolée de l’ouest algérien, il écrit en quelques mois la Muqaddima, une œuvre que beaucoup considèrent comme la naissance des sciences sociales.</p>
${vieKhaldoun}
<h3>Pourquoi les empires naissent et meurent</h3>
<p>Pour Ibn Khaldoun, un groupe soudé par une forte solidarité, la ‘asabiyya, conquiert le pouvoir. Mais ses descendants, installés en ville, s’amollissent dans le luxe, perdent leur cohésion et augmentent les impôts. Au bout de trois générations, environ cent vingt ans, un nouveau groupe les remplace.</p>
${cycle}
<h3>Un économiste avant l’heure</h3>
<p>Il écrit que le travail est la source de la richesse, que la division du travail enrichit les villes, et que des impôts trop lourds découragent l’activité et finissent par rapporter moins. Ronald Reagan l’a cité en 1981 pour justifier ses baisses d’impôts.</p>
<h3>À retenir</h3>
<p>Ibn Khaldoun a cherché les lois qui gouvernent l’essor et le déclin des sociétés. Le portrait complet présente sa vie, sa pensée et sa redécouverte.</p>`,
      quiz: [0, 3]
    },
    resumes: {
      vie: "De Tunis aux cours du Maghreb et d’Andalousie, puis au Caire.",
      epoque: "Un Maghreb fragmenté, la peste noire et une histoire sans critique.",
      pensee: "Sept étapes, de la science de la civilisation à l’impôt.",
      livres: "La Muqaddima, le Livre des exemples et l’autobiographie.",
      cas: "Tamerlan, Reagan, la redécouverte européenne, le naufrage.",
      objections: "L’anachronisme, des cycles trop généraux, l’usage de Laffer, le déterminisme.",
      ecoles: "La tradition arabe, les historiens ottomans, les orientalistes, Toynbee, Gellner, Acemoglu.",
      source: "Muqaddima : des taux faibles qui rapportent beaucoup.",
      quiz: "Cinq questions corrigées et une question sur la fiscalité d’Obwald.",
      lectures: "Cinq lectures classées par niveau."
    }
  };
})();
