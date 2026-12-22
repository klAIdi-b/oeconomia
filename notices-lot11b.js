/* Œconomia, notices longues, lot 11 (b) : menace crédible et induction à rebours, enchères, jeux de l’ultimatum et du dictateur */
(function () {
  const T = 'style="fill:var(--ink); font:600 13px Geist, sans-serif"';
  const S = 'style="fill:var(--ink-soft); font:500 11.5px Geist, sans-serif"';
  const B = (c) => `style="fill:${c}; font:700 12px Geist, sans-serif"`;
  const fig = (h, body, caption, label) => `<figure class="schema"><svg viewBox="0 0 640 ${h}" role="img" aria-label="${label}">${body}</svg><figcaption>${caption}</figcaption></figure>`;

  /* rangée de cases : [titre, sous-titre, couleur] */
  const cases = (titre, items, note, label, caption) => fig(200, (() => {
    let s = `<text x="20" y="24" ${T}>${titre}</text>`;
    const w = Math.floor(600 / items.length) - 10;
    items.forEach(([t, sub, c], k) => { const x = 20 + k * (w + 10); s += `<rect x="${x}" y="50" width="${w}" height="90" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="88" text-anchor="middle" ${B(c)}>${t}</text><text x="${x + w / 2}" y="110" text-anchor="middle" ${S}>${sub}</text>`; });
    s += `<text x="320" y="176" text-anchor="middle" ${S}>${note}</text>`;
    return s;
  })(), caption, label);

  /* barres horizontales : [libellé, valeur, couleur] */
  const barres = (titre, items, max, unite, note, label, caption) => fig(60 + items.length * 40 + 30, (() => {
    let s = `<text x="20" y="24" ${T}>${titre}</text>`;
    items.forEach(([l, v, c], k) => {
      const y = 50 + k * 40, w = Math.round((360 * v) / max);
      s += `<text x="220" y="${y + 19}" text-anchor="end" ${S}>${l}</text>`;
      s += `<rect x="232" y="${y + 4}" width="${w}" height="22" rx="4" style="fill:${c}; fill-opacity:.85"/>`;
      s += `<text x="${240 + w}" y="${y + 20}" ${B("var(--ink)")}>${v}${unite}</text>`;
    });
    s += `<text x="320" y="${60 + items.length * 40 + 14}" text-anchor="middle" ${S}>${note}</text>`;
    return s;
  })(), caption, label);

  /* arbre à deux étapes : premier joueur (2 choix), puis second joueur après le choix de droite (2 choix) */
  const arbre = (titre, j1, j2, c1, c2, gainsG, gainsD, note, label, caption) => fig(330, (() => {
    const N = (x, y, t, c) => `<circle cx="${x}" cy="${y}" r="9" style="fill:${c}"/><text x="${x + 14}" y="${y - 10}" ${B(c)}>${t}</text>`;
    const L = (x1, y1, x2, y2, t, on) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${on ? "var(--gold)" : "var(--line)"}; stroke-width:${on ? 4 : 2}"/><text x="${(x1 + x2) / 2 + (x2 < x1 ? -12 : 12)}" y="${(y1 + y2) / 2}" text-anchor="${x2 < x1 ? "end" : "start"}" ${S}>${t}</text>`;
    const G = (x, y, g) => `<text x="${x}" y="${y}" text-anchor="middle" style="fill:var(--note); font:700 13px Geist, sans-serif">${g[0]}</text><text x="${x}" y="${y + 18}" text-anchor="middle" style="fill:var(--plum); font:700 13px Geist, sans-serif">${g[1]}</text>`;
    let s = `<text x="20" y="24" ${T}>${titre}</text>`;
    s += L(320, 60, 170, 160, c1[0], c1[2] === 0) + L(320, 60, 470, 160, c1[1], c1[2] === 1);
    s += L(470, 160, 380, 250, c2[0], c2[2] === 0) + L(470, 160, 560, 250, c2[1], c2[2] === 1);
    s += N(320, 60, j1, "var(--note)") + N(470, 160, j2, "var(--plum)");
    s += G(170, 185, gainsG) + G(380, 275, gainsD[0]) + G(560, 275, gainsD[1]);
    s += `<text x="320" y="318" text-anchor="middle" ${S}>${note}</text>`;
    return s;
  })(), caption, label);

  /* =====================================================================
     MENACE CRÉDIBLE ET INDUCTION À REBOURS
     ===================================================================== */
  const entree = arbre("Une nouvelle entreprise hésite à entrer sur un marché",
    "Nouvelle entreprise", "Entreprise en place",
    ["Rester dehors", "Entrer", 1], ["Guerre des prix", "Partager", 1],
    ["0", "10"], [["−2", "1"], ["4", "5"]],
    "Gains en points, nouvelle entreprise en haut, entreprise en place en bas. Le chemin retenu est en doré.",
    "Arbre de jeu de l’entrée sur un marché, avec une menace de guerre des prix non crédible",
    "Schéma (chiffres fictifs). L’entreprise en place menace de déclencher une guerre des prix. Mais si la nouvelle entre vraiment, la guerre lui rapporterait 1 au lieu de 5 en partageant le marché. En raisonnant à rebours, la nouvelle entreprise comprend que la menace ne sera pas exécutée. Elle entre, et le marché est partagé.");

  const rebours = cases("Raisonner à rebours, en partant de la fin",
    [["1. La fin", "que choisit le dernier ?", "var(--plum)"], ["2. L’étape d’avant", "l’avant-dernier le prévoit", "var(--note)"], ["3. Le début", "le premier en tient compte", "var(--gold)"]],
    "On résout le jeu de la dernière décision vers la première.",
    "Les trois étapes de l’induction à rebours",
    "Schéma. Pour résoudre un jeu où les décisions se suivent, on commence par la dernière. On cherche ce que le dernier joueur choisira, puis ce que le joueur précédent fera en le sachant, et ainsi de suite jusqu’au premier coup.");

  OEC.notices["menace-credible"] = {
    essentiel: [
      "Quand les décisions se suivent, chacun peut anticiper la réaction des autres. On résout alors le jeu en partant de la fin, c’est l’induction à rebours. Ce raisonnement montre que beaucoup de menaces et de promesses ne valent rien.",
      "Une menace est crédible seulement si celui qui la fait aura intérêt à l’exécuter le moment venu. Reinhard Selten formule cette idée en 1965 avec l’équilibre parfait en sous-jeux, puis l’affine en 1975 avec l’équilibre dit « de la main tremblante ». Il reçoit le prix Nobel en 1994, avec John Nash et John Harsanyi.",
      "Pour rendre une menace ou une promesse crédible, il faut parfois se lier les mains, comme Ulysse attaché au mât face aux sirènes. L’idée éclaire la concurrence, la négociation, la dissuasion militaire et l’indépendance des banques centrales."
    ],
    sections: [
      { id: "depart", titre: "La question de départ. Faut-il croire une menace ?", html: `
<p>Un parent menace de supprimer les vacances si la chambre n’est pas rangée. Une entreprise annonce qu’elle écrasera tout concurrent qui osera entrer sur son marché. Un pays promet de riposter à toute attaque. Annoncer ne coûte rien. Toute la question est de savoir si leur auteur passera à l’acte le moment venu.</p>
<p>Lorsque les décisions se suivent, chacun peut se mettre à la place de l’autre et se demander ce qu’il fera au moment d’agir. L’économiste allemand Reinhard Selten montre en 1965 qu’il faut écarter les menaces que personne n’aurait intérêt à exécuter. Thomas Schelling, dans La Stratégie du conflit (1960), en avait déjà montré l’importance pour la dissuasion nucléaire.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Des décisions qui se suivent</h4>
<p>Dans le <a href="#c-dilemme-prisonnier">dilemme du prisonnier</a>, les joueurs choisissent en même temps. Dans beaucoup de situations, au contraire, l’un joue d’abord et l’autre réagit en connaissant ce choix. Pour suivre ces jeux, on les dessine sous forme d’arbre, chaque branche figurant une décision possible.</p>
<h4>2. Raisonner à rebours</h4>
<p>Pour savoir quoi faire au premier coup, il faut savoir comment l’autre réagira. On part donc de la dernière décision, on regarde ce que choisira le dernier joueur, puis on remonte étape par étape. C’est l’induction à rebours, comme aux échecs quand on se demande « s’il joue ceci, alors je joue cela ».</p>
${rebours}
<h4>3. La menace qui ne tient pas</h4>
<p>Une entreprise installée menace de déclencher une guerre des prix si une concurrente entre sur son marché. Si elle était sûre que la menace serait exécutée, la concurrente renoncerait. Mais une fois la concurrente entrée, la guerre des prix coûterait aussi très cher à l’entreprise installée, qui aura alors intérêt à partager le marché. La concurrente le sait, et elle entre.</p>
${entree}
<h4>4. L’équilibre parfait en sous-jeux</h4>
<p>Le jeu ci-dessus a deux <a href="#c-equilibre-nash">équilibres de Nash</a>. Dans le premier, la concurrente reste dehors par peur de la guerre des prix. C’est bien un équilibre, car tant qu’elle reste dehors, la menace n’est jamais mise à l’épreuve et ne coûte rien à l’entreprise installée. Dans le second, la concurrente entre et le marché est partagé. Selten propose un tri plus exigeant. Il ne garde que les équilibres où chacun agit au mieux à chaque point de décision de l’arbre, même ceux qu’on n’atteint jamais. Chaque partie de l’arbre qui commence à un point de décision s’appelle un sous-jeu, d’où le nom d’équilibre parfait en sous-jeux. Ici, seul le second résiste à ce test. Une fois la concurrente entrée, l’entreprise installée gagne 5 en partageant et 1 seulement en faisant la guerre, si bien que la menace tombe d’elle-même.</p>
<h4>5. Se lier les mains</h4>
<p>Pour rendre une menace crédible, il faut changer ses propres gains, souvent en renonçant à certaines options. Une entreprise peut construire une usine si grande qu’elle aura intérêt à produire beaucoup, quoi qu’il arrive. Un négociateur peut annoncer publiquement qu’il démissionnera s’il cède, pour rendre son refus crédible. D’où un paradoxe, avoir moins de choix peut renforcer une position.</p>
<h4>6. Les promesses aussi</h4>
<p>Le même raisonnement vaut pour les promesses. Un gouvernement qui promet de ne pas taxer les investissements sera tenté de le faire une fois l’argent investi. Finn Kydland et Edward Prescott montrent en 1977 que cette tentation nuit à la politique économique, un travail qui leur vaudra, avec leurs recherches sur les cycles économiques, le prix Nobel en 2004. C’est l’un des arguments en faveur de banques centrales indépendantes, dont la promesse de lutter contre l’inflation est plus crédible (<a href="#c-politique-monetaire">voir politique monétaire</a>).</p>
<h4>7. Quand le raisonnement va trop loin</h4>
<p>Poussée à l’extrême, l’induction à rebours donne des prédictions étranges. Dans le jeu du mille-pattes, imaginé par Robert Rosenthal en 1981, deux joueurs se passent un pot qui grossit à chaque tour, et chacun peut l’arrêter pour prendre la plus grosse part. Le raisonnement à rebours prédit que le premier joueur arrête dès le premier tour. Dans les expériences, presque personne ne s’y résout.</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Le paradoxe de la chaîne de magasins</h4>
<p>En 1978, Selten imagine une chaîne présente dans vingt villes, menacée par un concurrent dans chacune. Le raisonnement à rebours dit qu’elle ne devrait jamais déclencher de guerre des prix, même pour faire un exemple. L’intuition dit le contraire. Une réputation de dureté, se dit-on, découragerait les entrants suivants. Des économistes ont ensuite montré qu’un léger doute sur la vraie nature de la chaîne suffit à rendre la dureté rationnelle.</p>
<h4>Le jeu du mille-pattes en laboratoire</h4>
<p>En 1992, Richard McKelvey et Thomas Palfrey font jouer le jeu du mille-pattes à des étudiants. Dans la version de base, moins d’une partie sur dix s’arrête au premier tour. La plupart des joueurs laissent grossir le pot pendant plusieurs tours et repartent ainsi avec davantage que ce que prévoit la théorie.</p>
<h4>Les guerres de prix contre les nouveaux venus</h4>
<p>Les historiens de l’économie ont étudié des cas où des entreprises installées baissaient leurs prix à l’arrivée d’un concurrent, dans le transport maritime ou le tabac, à la fin du XIXe et au début du XXe siècle. Les autorités de la concurrence parlent de prix prédateurs, mais peinent à les distinguer d’une concurrence normale. Leur fréquence réelle reste vivement débattue.</p>` }
    ],
    cas: [
      { titre: "Les navires qu’on ne peut plus reprendre", html: `
<p>Selon le récit traditionnel, en 1519, le conquistador Hernán Cortés fait saborder ses navires après avoir débarqué au Mexique. Impossible désormais de fuir. La détermination de ses hommes devient crédible, aux yeux de leurs adversaires comme à leurs propres yeux. Les manuels de stratégie citent souvent l’épisode comme un exemple de mains liées, même si les historiens discutent de ses motifs exacts.</p>` },
      { titre: "La dissuasion nucléaire", html: `
<p>Pendant la guerre froide, menacer de riposter à une attaque nucléaire par une destruction totale pose un problème de crédibilité. Une fois attaqué, un pays aurait-il encore intérêt à déclencher l’apocalypse ? Schelling montre que la dissuasion repose en partie sur des engagements automatiques et sur un risque que la situation échappe au contrôle. Le film Docteur Folamour (1964) en a tiré une satire restée célèbre.</p>` },
      { titre: "L’indépendance des banques centrales", html: `
<p>Un gouvernement peut être tenté de relancer l’économie avant une élection en laissant filer l’inflation. Sachant cela, les ménages et les entreprises anticipent une inflation plus forte. Confier la monnaie à une banque centrale indépendante, dotée d’un mandat clair, revient alors à se lier les mains. La Banque nationale suisse, la Banque centrale européenne et la Réserve fédérale américaine disposent toutes d’une large indépendance.</p>` }
    ],
    objections: `
<h4>1. Des joueurs qui ne raisonnent pas si loin</h4>
<p>L’induction à rebours suppose que chacun calcule jusqu’au bout et sait que les autres en font autant. Les expériences montrent que les gens raisonnent rarement plus de deux ou trois étapes à l’avance. La théorie décrit ce que ferait un joueur parfait, ce qui n’est pas toujours ce que font les joueurs en chair et en os.</p>
<h4>2. La réputation change le calcul</h4>
<p>Une menace absurde dans un jeu isolé peut devenir crédible si l’on joue souvent. Exécuter une fois une menace coûteuse peut servir d’exemple (<a href="#c-jeux-repetes">voir jeux répétés et coopération</a>). Bien des comportements en apparence « irrationnels » peuvent ainsi s’expliquer par le souci de sa réputation.</p>
<h4>3. Se lier les mains a un coût</h4>
<p>Renoncer à des options rend crédible, mais empêche aussi de s’adapter. Une règle trop rigide peut obliger à exécuter une menace devenue absurde. Le débat sur les règles budgétaires ou monétaires cherche justement le bon dosage entre crédibilité et souplesse.</p>`,
    ecoles: `
<p><b>Ernst Zermelo</b> montre dès 1913, à propos des échecs, que dans un jeu fini l’un des joueurs peut forcer le gain ou la nulle. On présente souvent ce résultat comme la première induction à rebours, mais les historiens notent que sa démonstration suit un autre chemin.</p>
<p><b>Thomas Schelling</b> étudie l’engagement et les menaces dans La Stratégie du conflit (1960).</p>
<p><b>Reinhard Selten</b> définit l’équilibre parfait en sous-jeux en 1965 et l’affine en 1975, prix Nobel 1994.</p>
<p><b>Finn Kydland</b> et <b>Edward Prescott</b> appliquent l’idée à la politique économique en 1977, prix Nobel 2004.</p>
<p><b>David Kreps</b>, <b>Robert Wilson</b>, <b>Paul Milgrom</b> et <b>John Roberts</b> montrent en 1982 comment la réputation rend la dureté rationnelle.</p>
<p><b>Daniel <a href="#eco-kahneman">Kahneman</a></b> et l’économie comportementale rappellent que les vrais joueurs raisonnent moins loin.</p>`,
    source: {
      titre: "Thomas Schelling, The Strategy of Conflict, 1960",
      texte: "Le pouvoir de contraindre un adversaire peut dépendre du pouvoir de se lier soi-même.",
      notes: `
<p><b>Le paradoxe de l’engagement.</b> Dans une négociation, celui qui peut montrer qu’il n’a plus le choix a souvent l’avantage. Schelling compare la situation à deux conducteurs qui foncent l’un vers l’autre.</p>
<p><b>Un livre pour la guerre froide.</b> Schelling écrit pour éclairer la dissuasion nucléaire, mais ses idées valent pour les grèves, les négociations commerciales ou l’éducation des enfants.</p>
<p><b>Une limite.</b> Se lier les mains suppose que l’autre le voie et le croie. Un engagement invisible ou douteux ne change rien.</p>`
    },
    quiz: [
      { q: "Qu’est-ce que l’induction à rebours ?",
        o: ["Résoudre un jeu en partant de la dernière décision", "Revenir sur une décision quand elle se révèle mauvaise", "Imiter le coup précédent joué par son adversaire", "Choisir au hasard pour rester imprévisible"], c: 0,
        e: "On cherche ce que fera le dernier joueur, puis on remonte jusqu’au premier coup." },
      { q: "Quand une menace est-elle crédible ?",
        o: ["Quand elle est annoncée publiquement et solennellement", "Quand son auteur aura intérêt à l’exécuter le moment venu", "Quand elle est très dure pour celui qui la subit", "Quand elle est répétée plusieurs fois de suite"], c: 1,
        e: "Une menace que son auteur n’aurait pas intérêt à exécuter ne change rien aux choix des autres." },
      { q: "Pourquoi une entreprise installée peut-elle échouer à dissuader un concurrent ?",
        o: ["Parce que la guerre des prix lui coûterait aussi très cher", "Parce que la loi limite les baisses de prix trop fortes", "Parce que le concurrent n’a pas entendu parler de sa menace", "Parce que les clients refusent les prix trop bas"], c: 0,
        e: "Une fois le concurrent entré, partager le marché rapporte plus que la guerre des prix." },
      { q: "Pourquoi se lier les mains peut-il renforcer une position ?",
        o: ["Parce que cela rend crédible ce qu’on annonce faire", "Parce que cela rend les autres joueurs plus généreux", "Parce que cela permet de changer d’avis plus tard", "Parce que cela réduit la concurrence sur le marché"], c: 0,
        e: "Renoncer à certaines options montre qu’on exécutera vraiment sa menace ou sa promesse." },
      { q: "Quel argument l’idée d’engagement apporte-t-elle à l’indépendance des banques centrales ?",
        o: ["Elle permet à l’État d’emprunter sans payer d’intérêt", "Elle permet de fixer les salaires de tout le pays", "Elle permet de financer plus facilement le déficit de l’État", "Elle rend plus crédible la promesse de contenir l’inflation"], c: 3,
        e: "Un gouvernement tenté de relancer avant une élection est moins crédible qu’une institution indépendante." }
    ],
    transfert: { q: "Un parent menace de ne pas partir en vacances en famille si les devoirs ne sont pas faits, alors que toute la famille attend ces vacances. Que dit la théorie de cette menace ?",
      o: ["Qu’elle est crédible car elle est très sévère", "Qu’elle est peu crédible car le parent y perdrait aussi", "Qu’elle est crédible car elle est faite par un adulte", "Qu’elle relève du droit plutôt que de la théorie des jeux"], c: 1,
      e: "L’enfant peut anticiper que le parent ne l’exécutera pas. Une sanction plus petite mais sûre est souvent plus efficace." },
    ouverte: {
      q: "Les États doivent-ils s’imposer des règles strictes, comme un plafond de dette, pour être crédibles, ou garder leur liberté d’agir selon les circonstances ?",
      r: "La question oppose crédibilité et souplesse. Les partisans des règles soulignent qu’un État qui peut tout décider au cas par cas sera tenté de s’endetter ou de laisser filer l’inflation, et que les marchés et les citoyens l’anticipent. Une règle inscrite dans la loi ou la constitution, comme le frein à l’endettement de la Confédération suisse ou les critères européens, joue le rôle de mains liées et rassure les créanciers. Ses critiques répondent qu’une règle rigide peut obliger à couper dans les dépenses au pire moment, en pleine récession, et aggraver la crise. Les règles prévoient d’ailleurs souvent des exceptions, ce qui réduit leur crédibilité. Beaucoup d’économistes défendent des règles intelligentes, qui tiennent compte de la conjoncture, surveillées par des conseils budgétaires indépendants. La réponse dépend de la confiance qu’on accorde aux gouvernements et de la gravité des chocs à affronter."
    },
    lectures: [
      ["Accessible", "Avinash Dixit et Barry Nalebuff, The Art of Strategy, Norton, 2008."],
      ["Accessible", "Thomas Schelling, La Stratégie du conflit, PUF, 1986."],
      ["Intermédiaire", "Jon Elster, Ulysses and the Sirens, Cambridge University Press, 1979."],
      ["Intermédiaire", "Robert Gibbons, Game Theory for Applied Economists, Princeton University Press, 1992."],
      ["Recherche", "Reinhard Selten, « The Chain Store Paradox », Theory and Decision, 1978."],
      ["Recherche", "Finn Kydland et Edward Prescott, « Rules Rather than Discretion », Journal of Political Economy, 1977."]
    ],
    decouvrir: {
      questions: [
        { q: "Une entreprise menace de ruiner tout concurrent qui entrera sur son marché. Pourquoi un concurrent peut-il entrer quand même ?",
          o: ["Parce que la loi interdit les baisses de prix trop fortes", "Parce que le concurrent n’a pas entendu la menace", "Parce que la loi oblige les entreprises à s’entendre", "Parce que la menace coûterait cher à l’entreprise elle-même"], c: 3,
          e: "Une fois le concurrent entré, partager le marché rapporte plus que la guerre des prix." },
        { q: "Comment rendre une menace plus crédible ?",
          o: ["En se privant de la possibilité de reculer", "En la répétant plus fort et plus souvent", "En la gardant secrète jusqu’au dernier moment", "En promettant une récompense à l’autre joueur"], c: 0,
          e: "Se lier les mains montre qu’on n’aura pas d’autre choix que d’exécuter la menace." }
      ],
      duree: 5,
      html: `
<h3>Partir de la fin</h3>
<p>Un parent menace de supprimer les vacances si la chambre n’est pas rangée. Le fera-t-il vraiment ? L’enfant, lui, a déjà fait le calcul : si les vacances sont annulées, le parent en sera privé aussi. La menace ne l’impressionne donc guère.</p>
<p>Sans le savoir, il est parti de la fin. Quand les décisions se suivent, il faut en effet se demander comment l’autre réagira. On résout alors le jeu en commençant par la dernière décision, puis en remontant. C’est l’induction à rebours.</p>
${entree}
<h3>Les menaces qui ne valent rien</h3>
<p>Une menace n’impressionne que si son auteur aura intérêt à l’exécuter. Sinon, l’autre peut tranquillement l’ignorer. Pour être cru, il faut parfois se lier les mains, comme Ulysse attaché au mât de son navire pour résister au chant des sirènes.</p>
<h3>À retenir</h3>
<p>Ce qui compte n’est pas ce qu’on annonce, mais ce qu’on aura intérêt à faire le moment venu. L’idée éclaire la concurrence, la négociation, la dissuasion et la politique monétaire. La notice complète présente le raisonnement, les faits et les débats.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "Faut-il croire une menace ? De Schelling à Selten.",
      raisonnement: "Sept étapes, de l’arbre de jeu aux limites du raisonnement à rebours.",
      preuves: "La chaîne de magasins, le jeu du mille-pattes, les guerres de prix.",
      cas: "Les navires de Cortés, la dissuasion nucléaire, les banques centrales.",
      objections: "Des joueurs qui raisonnent moins loin, la réputation, le coût des mains liées.",
      ecoles: "Zermelo, Schelling, Selten, Kydland et Prescott, Kreps et Wilson, Kahneman.",
      source: "Le pouvoir de se lier soi-même, selon Schelling.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Six lectures classées par niveau."
    }
  };

  /* =====================================================================
     ENCHÈRES
     ===================================================================== */
  const formats = cases("Quatre façons classiques de vendre aux enchères",
    [["Anglaise", "le prix monte", "var(--note)"], ["Hollandaise", "le prix descend", "var(--plum)"], ["Pli scellé", "paie son offre", "var(--gold)"], ["Vickrey", "il paie la 2e offre", "var(--serial)"]],
    "Dans les deux dernières, chacun remet une offre secrète.",
    "Les quatre formats classiques d’enchères",
    "Schéma. Dans l’enchère anglaise, le prix monte jusqu’à ce qu’il ne reste qu’un acheteur. Dans l’enchère hollandaise, il descend jusqu’à ce qu’un acheteur accepte. Sous pli scellé, le plus offrant gagne et paie son offre. Dans l’enchère de Vickrey, il gagne aussi, mais paie la deuxième offre la plus élevée.");

  const malediction = barres("La malédiction du vainqueur, un exemple",
    [["Vraie valeur du champ", 100, "var(--serial)"], ["Estimation moyenne", 100, "var(--note)"], ["Estimation la plus haute", 140, "var(--gold)"]], 140, "",
    "En millions. Le gagnant est souvent celui qui s’est le plus trompé vers le haut.",
    "Exemple chiffré de malédiction du vainqueur dans une enchère sur un champ pétrolier",
    "Schéma (chiffres fictifs). Dix compagnies estiment un champ pétrolier dont la vraie valeur est de 100 millions. Leurs estimations sont justes en moyenne, mais dispersées. Celle qui gagne est celle qui a l’estimation la plus haute, ici 140. Si elle offre ce qu’elle croit que le champ vaut, elle perd de l’argent.");

  OEC.notices["encheres"] = {
    essentiel: [
      "Une enchère est une façon de vendre en faisant rivaliser les acheteurs. Les règles comptent beaucoup. Prix qui monte ou qui descend, offres publiques ou secrètes, gagnant qui paie son offre ou la suivante, chaque format change la façon dont chacun a intérêt à enchérir.",
      "William Vickrey montre en 1961 que, si le gagnant paie la deuxième offre la plus élevée, chacun a intérêt à offrir exactement ce que le bien vaut pour lui. Il reçoit le prix Nobel en 1996, avec James Mirrlees.",
      "Les enchères servent à vendre des fleurs, des œuvres d’art, des titres de dette publique, des fréquences de téléphonie mobile ou des espaces publicitaires en ligne. Paul Milgrom et Robert Wilson reçoivent le prix Nobel en 2020 pour avoir amélioré la théorie et inventé de nouveaux formats."
    ],
    sections: [
      { id: "depart", titre: "La question de départ. Comment vendre au meilleur prix ce dont on ignore la valeur ?", html: `
<p>Un vendeur ne sait pas toujours combien les acheteurs sont prêts à payer. S’il fixe un prix trop bas, il perd de l’argent. Trop haut, il ne vend pas. L’enchère confie à la rivalité entre acheteurs le soin de révéler cette information, dans une situation typique d’<a href="#c-asymetrie-information">asymétrie d’information</a>.</p>
<p>Les enchères sont très anciennes, puisque l’historien grec Hérodote en décrit déjà à Babylone. Leur théorie, elle, est récente. L’article fondateur, signé William Vickrey, date de 1961. Depuis les années 1990, les États confient à des économistes la conception des enchères de fréquences de téléphonie mobile, qui rapportent des milliards.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. Quatre formats classiques</h4>
<p>Dans l’enchère anglaise, celle des salles de vente, le prix monte jusqu’à ce qu’il ne reste qu’un acheteur. Dans l’enchère hollandaise, utilisée pour les fleurs aux Pays-Bas, le prix part très haut et descend jusqu’à ce qu’un acheteur l’accepte. Dans l’enchère sous pli scellé, chacun remet une offre secrète, et le plus offrant paie ce qu’il a offert. Dans l’enchère de Vickrey, le plus offrant gagne lui aussi, mais il ne paie que la deuxième offre.</p>
${formats}
<h4>2. Faut-il offrir ce que le bien vaut pour soi ?</h4>
<p>La valeur d’un bien pour un acheteur est le prix le plus élevé qu’il accepterait de payer. Sous pli scellé, offrir sa vraie valeur ne rapporte rien. Si l’on gagne, on paie exactement ce que le bien vaut pour soi, et le gain est nul. Chacun a donc intérêt à offrir un peu moins, en pariant sur les offres des autres. Reste à savoir de combien, et le calcul est délicat, car il dépend de ce qu’on croit des autres.</p>
<h4>3. L’astuce de Vickrey</h4>
<p>Si le gagnant paie la deuxième offre, offrir plus que sa valeur risque de faire gagner à un prix trop élevé, et offrir moins risque de faire perdre un bien qu’on aurait payé moins cher que sa valeur. Offrir exactement sa valeur est donc toujours le meilleur choix, quoi que fassent les autres. Plus besoin, pour les acheteurs, de deviner les offres des autres. Prenons un exemple, un vélo qui vaut 100 pour vous. Si la deuxième offre est de 80 et que vous offrez 100, vous payez 80 et gagnez 20. Offrir 120 ne vous aurait rien rapporté de plus, et si la deuxième offre avait été de 110, vous auriez payé 110 pour un vélo qui en vaut 100. Offrir 70 vous aurait fait perdre le vélo, alors que vous pouviez l’avoir pour 80.</p>
<h4>4. Des formats équivalents</h4>
<p>Vickrey établit aussi un résultat inattendu. Sous certaines conditions, notamment quand les valeurs des acheteurs sont indépendantes les unes des autres et que les acheteurs sont neutres face au risque, c’est-à-dire qui ne cherchent ni à éviter ni à rechercher l’incertitude, les quatre formats rapportent en moyenne la même somme au vendeur. C’est le théorème d’équivalence du revenu, généralisé en 1981 par Roger Myerson et par John Riley et William Samuelson. Quand ces conditions ne sont pas réunies, en revanche, le choix du format compte beaucoup.</p>
<h4>5. Valeurs privées et valeur commune</h4>
<p>Un tableau peut valoir plus pour un collectionneur que pour un autre, selon les goûts de chacun. On parle de valeurs privées. Un champ de pétrole a au contraire à peu près la même valeur pour toutes les compagnies, mais personne ne la connaît exactement. On parle de valeur commune. Chaque compagnie fait sa propre estimation, plus ou moins juste.</p>
<h4>6. La malédiction du vainqueur</h4>
<p>Dans une enchère à valeur commune, le gagnant est souvent celui qui a le plus surestimé la valeur. S’il offre ce qu’il croit que le bien vaut, il risque donc de payer trop cher. Mieux vaut réduire son offre, et d’autant plus que les concurrents sont nombreux. Le piège est décrit en 1971 par trois ingénieurs de la compagnie pétrolière Atlantic Richfield, Edward Capen, Robert Clapp et William Campbell.</p>
${malediction}
<h4>7. Vendre plusieurs biens à la fois</h4>
<p>Quand l’État vend des dizaines de licences de téléphonie mobile, la valeur d’une licence dépend souvent des autres qu’un opérateur obtient. Pour ces ventes, Paul Milgrom et Robert Wilson conçoivent l’enchère ascendante simultanée. Toutes les licences sont mises en vente en même temps, sur plusieurs tours, pour que chacun puisse ajuster ses offres en voyant celles des autres.</p>` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Les enchères de fréquences</h4>
<p>Aux États-Unis, l’autorité des télécommunications, la FCC, organise sa première grande enchère de fréquences en 1994, selon le format conçu par Milgrom et Wilson, avec Preston McAfee. Ce système remplace les tirages au sort et les procédures administratives d’autrefois, et des dizaines de pays adoptent ensuite des formats proches. Au Royaume-Uni, la vente des licences de troisième génération rapporte environ 22,5 milliards de livres en 2000.</p>
<h4>La malédiction du vainqueur avec un bocal de pièces</h4>
<p>Dans une expérience devenue classique, publiée par Max Bazerman et William Samuelson en 1983, des chercheurs mettent aux enchères un bocal rempli de pièces, sans dire combien il contient. L’estimation moyenne des participants est souvent inférieure à la vraie valeur, mais l’offre gagnante la dépasse en général. Le gagnant perd donc de l’argent, comme le prévoit la théorie.</p>
<h4>Les enchères en ligne</h4>
<p>Sur les sites d’enchères entre particuliers, l’acheteur peut confier au site un montant maximum, et le site enchérit à sa place, pas à pas. Le gagnant paie alors à peu près la deuxième offre, plus un petit incrément, comme dans une enchère de Vickrey. Les moteurs de recherche vendent aussi leurs espaces publicitaires par des enchères automatiques, des millions de fois par jour.</p>` }
    ],
    cas: [
      { titre: "Le marché aux fleurs d’Aalsmeer", html: `
<p>Aux Pays-Bas, le grand marché aux fleurs d’Aalsmeer vend chaque jour des millions de fleurs par enchère hollandaise. Une horloge géante affiche un prix qui descend, et le premier acheteur qui appuie sur son bouton emporte le lot. Le format a l’avantage de la rapidité, précieuse pour des produits qui se fanent vite.</p>` },
      { titre: "Les titres de la dette publique", html: `
<p>Les États empruntent en vendant des obligations aux enchères. La Confédération suisse, comme le Trésor américain ou les pays de la zone euro, organise régulièrement des adjudications où les banques et les investisseurs proposent un prix ou un taux. Le choix des règles n’est pas anodin, car il influence le coût de la dette pour les contribuables.</p>` },
      { titre: "Quand les enchères tournent mal", html: `
<p>En 2000, plusieurs pays européens vendent leurs licences de téléphonie de troisième génération. Au Royaume-Uni et en Allemagne, les montants dépassent toutes les prévisions. Ailleurs, c’est la concurrence qui manque. Aux Pays-Bas, six candidats se disputent cinq licences, et en Suisse, il ne reste que quatre candidats pour quatre licences. Les prix y restent très bas. Selon l’économiste Paul Klemperer, la Suisse encaisse environ 20 euros par habitant, contre 650 au Royaume-Uni, pour des licences de valeur proche. Les économistes en tirent une leçon. Le format doit être adapté au nombre de concurrents, faute de quoi ceux-ci n’ont pas de raison de surenchérir.</p>` }
    ],
    objections: `
<h4>1. Des acheteurs moins rationnels que prévu</h4>
<p>Dans les expériences, les participants offrent souvent plus que prévu dans les enchères sous pli scellé, et tombent dans la malédiction du vainqueur même quand on les prévient. La fièvre de l’enchère, le goût de gagner ou l’<a href="#c-aversion-pertes">aversion aux pertes</a> viennent brouiller les calculs.</p>
<h4>2. Le risque d’entente</h4>
<p>Quand les acheteurs sont peu nombreux et se connaissent, ils peuvent s’entendre pour ne pas surenchérir et se partager les lots. Les autorités de la concurrence en poursuivent régulièrement dans les marchés publics, où des entreprises soumettent des offres arrangées à l’avance.</p>
<h4>3. Maximiser la recette, ou bien attribuer ?</h4>
<p>Un État qui vend des fréquences veut-il le prix le plus élevé, ou que les fréquences aillent à ceux qui en feront le meilleur usage, au meilleur prix pour les consommateurs ? Des enchères trop chères peuvent affaiblir les opérateurs et retarder les investissements. Le choix des règles est aussi un choix politique.</p>`,
    ecoles: `
<p><b>William Vickrey</b> fonde la théorie des enchères en 1961, prix Nobel 1996.</p>
<p><b>Edward Capen</b>, <b>Robert Clapp</b> et <b>William Campbell</b> décrivent la malédiction du vainqueur en 1971.</p>
<p><b>Roger Myerson</b> généralise l’équivalence du revenu et fonde la conception des mécanismes, prix Nobel 2007.</p>
<p><b>Paul Milgrom</b> et <b>Robert Wilson</b> conçoivent les enchères de fréquences, prix Nobel 2020.</p>
<p><b>Paul Klemperer</b> conseille de nombreux États et insiste sur le risque d’entente et sur le nombre de concurrents.</p>
<p><b>Richard Thaler</b> et l’économie comportementale étudient les erreurs des enchérisseurs.</p>`,
    source: {
      titre: "William Vickrey, « Counterspeculation, Auctions, and Competitive Sealed Tenders », Journal of Finance, 16(1), 1961, p. 20 (traduction)",
      texte: "La stratégie optimale de chaque enchérisseur […] sera évidemment de faire une offre égale à la pleine valeur que l’objet ou le contrat a pour lui.",
      notes: `
<p><b>Le passage.</b> Vickrey vient de proposer que le plus offrant emporte le bien, mais au prix de la deuxième offre. Il ajoute que ce résultat suppose l’absence d’entente entre les enchérisseurs. Offrir moins ne ferait que réduire ses chances de gagner, sans changer le prix payé.</p>
<p><b>Un article peu remarqué.</b> L’article de Vickrey reste longtemps peu lu. Il est redécouvert dans les années 1970, quand la théorie des jeux s’intéresse à l’information.</p>
<p><b>Une idée simple et forte.</b> Payer la deuxième offre supprime la tentation de mentir sur sa valeur. Cette idée inspire ensuite toute la conception des mécanismes, qui cherche des règles où chacun a intérêt à dire la vérité.</p>
<p><b>Une reconnaissance tardive.</b> Vickrey apprend son prix Nobel en octobre 1996 et meurt trois jours plus tard.</p>`
    },
    quiz: [
      { q: "Dans l’enchère de Vickrey, combien paie le gagnant ?",
        o: ["Exactement ce qu’il a lui-même offert", "Le montant de la deuxième offre la plus élevée", "La moyenne des offres remises par les acheteurs", "Un prix fixé à l’avance par le vendeur"], c: 1,
        e: "Offrir sa vraie valeur devient alors le meilleur choix, quoi que fassent les autres." },
      { q: "Pourquoi offre-t-on moins que sa valeur dans une enchère au premier prix sous pli scellé ?",
        o: ["Parce que les autres connaissent déjà notre offre", "Parce que le vendeur rembourse une partie de l’offre", "Parce que la loi plafonne les offres sous pli scellé", "Parce qu’on paie son offre et qu’offrir sa valeur ne rapporte rien"], c: 3,
        e: "Il faut parier sur les offres des autres pour garder un gain si l’on gagne." },
      { q: "Qu’est-ce que la malédiction du vainqueur ?",
        o: ["Le gagnant a souvent surestimé la valeur du bien", "Le gagnant doit organiser la prochaine enchère", "Le gagnant doit payer les frais de la vente", "Le vendeur fixe un prix trop haut pour le gagnant"], c: 0,
        e: "Dans une enchère à valeur commune, gagner signale qu’on a été le plus optimiste." },
      { q: "Que dit le théorème d’équivalence du revenu ?",
        o: ["Que l’enchère anglaise rapporte le plus au vendeur", "Que sous certaines conditions, les formats rapportent autant", "Que le vendeur gagne autant qu’en fixant un prix", "Que le prix final ne dépend pas du nombre d’acheteurs"], c: 1,
        e: "Quand ces conditions ne sont pas réunies, le choix du format compte beaucoup." },
      { q: "Pourquoi certaines enchères de licences ont-elles rapporté très peu en 2000 ?",
        o: ["Parce que les téléphones portables étaient interdits", "Parce qu’il y avait presque autant de licences que de candidats", "Parce que les licences étaient vendues par enchère hollandaise", "Parce que les acheteurs avaient la même estimation"], c: 1,
        e: "Sans concurrence réelle, personne n’a de raison de surenchérir." }
    ],
    transfert: { q: "Lors d’une vente aux enchères d’une maison dont personne ne connaît bien l’état, dix acheteurs font chacun leur estimation. Que conseille la théorie des enchères ?",
      o: ["Offrir exactement son estimation pour être sûr de gagner", "Offrir un peu moins que son estimation, par prudence", "Offrir plus que son estimation pour décourager les autres", "Attendre que les autres offrent pour copier leur offre"], c: 1,
      e: "C’est la malédiction du vainqueur. Plus les concurrents sont nombreux, plus il faut être prudent." },
    ouverte: {
      q: "L’État doit-il vendre les ressources publiques, comme les fréquences ou les droits de pêche, au plus offrant ?",
      r: "Les enchères ont de solides arguments. Elles sont transparentes, limitent le favoritisme, rapportent de l’argent public et attribuent en principe la ressource à ceux qui l’estiment le plus. Elles ont remplacé avec succès les tirages au sort et les décisions administratives d’autrefois. Mais vendre au plus offrant n’est pas toujours le meilleur choix. Une enchère trop chère peut affaiblir les entreprises gagnantes, qui répercutent le coût sur les clients ou retardent leurs investissements. Elle peut favoriser les grands groupes au détriment des petits, ou des acteurs locaux comme les pêcheurs artisanaux. L’État peut donc ajouter des conditions, réserver des lots, imposer une couverture du territoire ou plafonner la part de chacun. La réponse dépend de ce qu’on attend de la ressource, de la recette, de la concurrence ou d’un service public."
    },
    lectures: [
      ["Accessible", "Avinash Dixit et Barry Nalebuff, The Art of Strategy, Norton, 2008."],
      ["Accessible", "Richard Thaler, The Winner’s Curse, Free Press, 1992."],
      ["Intermédiaire", "Paul Klemperer, Auctions: Theory and Practice, Princeton University Press, 2004."],
      ["Intermédiaire", "Paul Milgrom, Putting Auction Theory to Work, Cambridge University Press, 2004."],
      ["Recherche", "William Vickrey, « Counterspeculation, Auctions, and Competitive Sealed Tenders », Journal of Finance, 1961."],
      ["Recherche", "Edward Capen, Robert Clapp et William Campbell, « Competitive Bidding in High-Risk Situations », Journal of Petroleum Technology, 1971."]
    ],
    decouvrir: {
      questions: [
        { q: "Pourquoi le gagnant d’une enchère sur un champ de pétrole risque-t-il de payer trop cher ?",
          o: ["Parce que les autres compagnies s’entendent contre lui", "Parce que les champs de pétrole perdent vite leur valeur", "Parce que le vendeur cache une partie des frais", "Parce qu’il est souvent celui qui a le plus surestimé sa valeur"], c: 3,
          e: "C’est la malédiction du vainqueur. Gagner signale qu’on a été le plus optimiste." },
        { q: "Quel est l’avantage de faire payer au gagnant la deuxième offre ?",
          o: ["Le vendeur gagne davantage d’argent", "Chacun a intérêt à offrir sa vraie valeur", "Les acheteurs paient le même prix", "L’enchère se termine beaucoup plus vite"], c: 1,
          e: "C’est l’idée de Vickrey. Mentir sur sa valeur ne rapporte plus rien." }
      ],
      duree: 5,
      html: `
<h3>Faire rivaliser les acheteurs</h3>
<p>Aux Pays-Bas, on vend des fleurs aux enchères à l’envers. Le prix part très haut, puis il descend, et le premier acheteur qui l’accepte emporte le lot. Attendre permet de payer moins cher, mais attendre trop longtemps, c’est laisser les fleurs à un autre.</p>
<p>Un vendeur qui ignore combien les acheteurs sont prêts à payer peut ainsi les faire rivaliser. Et les règles de l’enchère changent tout : prix qui monte ou qui descend, offres publiques ou secrètes, gagnant qui paie son offre ou la suivante.</p>
${formats}
<h3>Deux idées clés</h3>
<p>William Vickrey montre en 1961 que si le gagnant paie la deuxième offre, chacun a intérêt à offrir sa vraie valeur. Et quand personne ne connaît bien la valeur du bien, le gagnant est souvent celui qui l’a le plus surestimée. C’est la malédiction du vainqueur.</p>
<h3>À retenir</h3>
<p>Des fleurs aux fréquences de téléphonie mobile, les enchères sont partout, et leurs règles sont conçues par des spécialistes de la théorie des jeux. La notice complète présente le raisonnement, les faits et les débats.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "Vendre au meilleur prix ce dont on ignore la valeur. De Babylone à Vickrey.",
      raisonnement: "Sept étapes, des quatre formats aux enchères simultanées.",
      preuves: "Les fréquences, le bocal de pièces, les enchères en ligne.",
      cas: "Aalsmeer, la dette publique, les licences de 2000.",
      objections: "Des acheteurs moins rationnels, les ententes, recette ou bonne attribution.",
      ecoles: "Vickrey, Capen et ses collègues, Myerson, Milgrom et Wilson, Klemperer, Thaler.",
      source: "L’enchère au second prix, selon Vickrey.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Six lectures classées par niveau."
    }
  };

  /* =====================================================================
     JEUX DE L’ULTIMATUM ET DU DICTATEUR
     ===================================================================== */
  const ultimatumArbre = arbre("Le jeu de l’ultimatum avec 10 points",
    "Proposeur", "Répondant",
    ["Offrir 5", "Offrir 1", 1], ["Refuser", "Accepter", 1],
    ["5", "5"], [["0", "0"], ["9", "1"]],
    "Points du proposeur en haut, du répondant en bas. En doré, la prédiction de la théorie.",
    "Arbre de jeu de l’ultimatum, avec la prédiction théorique",
    "Schéma (simplifié à deux offres). On suppose qu’un partage égal est accepté, d’où une seule issue pour l’offre de 5. Un répondant qui ne pense qu’à son gain accepte 1 point plutôt que rien. Le proposeur, qui le sait, n’offre que 1. Dans les expériences pourtant, les offres les plus fréquentes vont de 4 à 5, et beaucoup de répondants refusent les offres trop basses.");

  const societes = barres("Offre moyenne dans le jeu de l’ultimatum, selon les sociétés",
    [["Machiguenga (Pérou)", 26, "var(--note)"], ["Étudiants de pays riches", 44, "var(--plum)"], ["Lamalera (Indonésie)", 58, "var(--gold)"]], 60, " %",
    "En pourcentage de la somme à partager. Ordres de grandeur.",
    "Offre moyenne dans le jeu de l’ultimatum dans trois sociétés",
    "Schéma (ordres de grandeur d’après Henrich et ses collègues, 2001). Chez les Machiguenga d’Amazonie péruvienne, qui vivent en petites familles indépendantes, les offres sont basses. Chez les chasseurs de baleine de Lamalera, qui partagent les prises collectives, elles dépassent souvent la moitié. Les étudiants des pays riches se situent entre les deux.");

  OEC.notices["ultimatum"] = {
    essentiel: [
      "Dans le jeu de l’ultimatum, un joueur propose de partager une somme, et l’autre accepte ou refuse. S’il refuse, personne ne gagne rien. La théorie prédit des offres minuscules, acceptées faute de mieux. Dans les expériences, les offres les plus fréquentes se situent entre 40 et 50 %, et beaucoup d’offres basses sont refusées.",
      "Dans le jeu du dictateur, le second joueur ne peut même pas refuser. Beaucoup de joueurs donnent pourtant une part non négligeable. Ces deux jeux, étudiés depuis les années 1980, montrent que l’équité et la réciprocité comptent dans les décisions économiques.",
      "Les résultats varient selon les sociétés. Une vaste étude menée dans quinze petites sociétés, publiée en 2001 par Joseph Henrich et ses collègues, montre que les normes de partage de chaque culture se reflètent dans le jeu."
    ],
    sections: [
      { id: "depart", titre: "La question de départ. Sommes-nous seulement intéressés ?", html: `
<p>Un inconnu reçoit 10 francs, et il doit les partager avec vous. Il vous en propose un seul et garde les neuf autres. Si vous acceptez, chacun repart avec sa part ; si vous refusez, personne ne reçoit rien. Que faites-vous ? Un franc vaut mieux que rien, et pourtant, dans les expériences, beaucoup refusent.</p>
<p>Voilà le jeu de l’ultimatum. Les modèles économiques supposent souvent que chacun cherche à maximiser son propre gain. Or, pour mettre cette hypothèse à l’épreuve, il faut des situations simples, comme celle-ci, où l’intérêt personnel et l’équité conduisent à des prédictions différentes.</p>
<p>Les premiers à l’étudier en laboratoire, en 1982, sont trois économistes allemands, Werner Güth, Rolf Schmittberger et Bernd Schwarze. En 1986, Daniel <a href="#eco-kahneman">Kahneman</a>, Jack Knetsch et Richard Thaler proposent une variante encore plus simple, qui deviendra le jeu du dictateur. Ces deux jeux comptent aujourd’hui parmi les plus étudiés de toute l’économie expérimentale.</p>` },
      { id: "raisonnement", titre: "Le raisonnement pas à pas", html: `
<h4>1. La règle de l’ultimatum</h4>
<p>On donne 10 points au premier joueur, le proposeur. Il propose une part à un second joueur, le répondant, qu’il ne connaît pas. Si le répondant accepte, chacun garde sa part. S’il refuse, les deux repartent les mains vides. Et la partie est unique, il n’y aura pas de revanche.</p>
<h4>2. La prédiction de la théorie</h4>
<p>Un répondant qui ne pense qu’à son gain préfère 1 point à rien. Il accepte donc toute offre positive, et le proposeur, qui le sait, n’offre que le minimum. C’est la conclusion de l’<a href="#c-menace-credible">induction à rebours</a>. La menace de refuser une offre basse n’est pas crédible, puisque le refus coûte au répondant lui-même.</p>
${ultimatumArbre}
<h4>3. Ce qui se passe vraiment</h4>
<p>Dans les expériences menées dans de nombreux pays, les proposeurs offrent le plus souvent entre 40 et 50 % de la somme. Les offres inférieures à 20 % sont fréquemment refusées, environ une fois sur deux selon les synthèses de Colin Camerer. Ces répondants préfèrent ne rien gagner plutôt que d’accepter un partage qu’ils jugent injuste. Les moyennes, elles, varient d’une société à l’autre.</p>
<h4>4. Pourquoi refuser ?</h4>
<p>Refuser une offre basse coûte au répondant, mais punit le proposeur. Les économistes y voient une préférence pour l’équité, une aversion pour les inégalités, ou le désir de faire respecter une norme. Du côté des proposeurs, une offre élevée peut venir de la générosité comme de la peur d’un refus. Le jeu du dictateur permet de démêler les deux motifs.</p>
<h4>5. Le jeu du dictateur</h4>
<p>Dans le jeu du dictateur, le second joueur ne peut rien refuser, et le premier décide seul du partage. La théorie prédit qu’il garde tout. En moyenne, les dictateurs donnent pourtant un peu plus d’un quart de la somme. Plus d’un tiers ne donnent rien, mais une partie notable partage à égalité. Les dons sont plus faibles que les offres de l’ultimatum, ce qui suggère qu’une partie des offres de l’ultimatum s’explique par la peur du refus.</p>
<h4>6. Le rôle du regard des autres</h4>
<p>Quand l’expérience garantit que personne, pas même le chercheur, ne pourra savoir ce qu’a donné chaque dictateur, les dons baissent nettement. Et quand on permet au dictateur de prendre une partie de ce que l’autre possède, beaucoup se servent. Une part de la générosité observée dépend donc du cadre et du souci de son image.</p>
<h4>7. Des différences entre sociétés</h4>
<p>Dans quinze petites sociétés de chasseurs, d’éleveurs et d’agriculteurs, réparties dans douze pays, Joseph Henrich et une équipe d’anthropologues et d’économistes observent des comportements très différents. Les offres sont plus généreuses là où l’on coopère beaucoup pour se nourrir, mais aussi là où l’on achète et vend souvent sur des marchés. Selon les auteurs, le comportement dans le jeu reflète les normes de partage de chaque société.</p>
${societes}` },
      { id: "preuves", titre: "Ce que disent les faits", html: `
<h4>Quand les sommes sont élevées</h4>
<p>Une objection revient souvent. Les participants refuseraient seulement parce que les sommes sont faibles. Des expériences menées dans des pays où les sommes en jeu représentaient plusieurs jours, voire plusieurs semaines de salaire, montrent que les offres restent en général proches de la moitié. Avec des sommes énormes, jusqu’à environ une année de revenu dans une expérience menée en Inde par Steffen Andersen et ses collègues (2011), les offres baissent et les refus deviennent rares.</p>
<h4>Ce que montre le cerveau</h4>
<p>En 2003, Alan Sanfey et ses collègues observent par imagerie le cerveau de répondants. Face à une offre injuste, une région liée au dégoût et aux émotions négatives s’active davantage. Plus elle s’active, plus le répondant a de chances de refuser. Le refus, suggèrent ces résultats, n’est pas un simple calcul.</p>
<h4>Les chimpanzés</h4>
<p>En 2007, Keith Jensen, Josep Call et Michael Tomasello font jouer une version de l’ultimatum à des chimpanzés, avec des raisins. Les chimpanzés répondants acceptent presque toutes les offres, même très basses. Le refus des offres injustes semble donc propre aux humains, ou du moins bien plus marqué chez eux. D’autres chercheurs ont observé en 2013 des chimpanzés qui partagent plus équitablement, mais là encore aucun répondant ne refuse. Le débat reste ouvert.</p>` }
    ],
    cas: [
      { titre: "Les négociations salariales", html: `
<p>Une grève ressemble par plusieurs côtés à un jeu de l’ultimatum. Les salariés qui refusent une offre jugée injuste perdent leur salaire pendant la grève, et l’entreprise perd sa production. À court terme, chacun y perd. Comme dans le jeu, le sentiment d’équité pèse autant que le calcul, et une offre perçue comme méprisante peut déclencher un conflit coûteux pour tous.</p>` },
      { titre: "Les prix jugés abusifs", html: `
<p>Kahneman, Knetsch et Thaler interrogent en 1986 des habitants de Toronto et de Vancouver. Une grande majorité juge injuste qu’un magasin augmente le prix des pelles à neige le lendemain d’une tempête. Les consommateurs se disent prêts à boycotter un vendeur qu’ils trouvent abusif, même si cela leur coûte. Les entreprises en tiennent compte et évitent souvent de profiter des pénuries.</p>` },
      { titre: "Les dons et le bénévolat", html: `
<p>Le jeu du dictateur rappelle que beaucoup de gens donnent sans rien attendre en retour. Les dons aux associations, le bénévolat ou les pourboires dans un restaurant où l’on ne reviendra jamais s’expliquent mal par le seul intérêt personnel. Les économistes y voient l’effet de l’altruisme, de normes sociales et du plaisir de donner.</p>` }
    ],
    objections: `
<h4>1. Un laboratoire bien artificiel</h4>
<p>Les participants savent qu’ils sont observés, jouent souvent pour de petites sommes et peuvent chercher à faire bonne impression. Certains économistes, comme Steven Levitt et John List, mettent en garde contre la tentation de transposer tels quels les résultats de laboratoire à la vie réelle.</p>
<h4>2. L’intérêt personnel reste un bon point de départ</h4>
<p>Dans les marchés où les acheteurs et les vendeurs sont nombreux et anonymes, les comportements se rapprochent souvent de la prédiction de la théorie. L’équité compte surtout dans les relations entre peu de personnes. Pour beaucoup d’économistes, il s’agit d’enrichir le modèle de l’intérêt personnel, pas de le jeter.</p>
<h4>3. Générosité ou norme ?</h4>
<p>Ceux qui donnent dans le jeu du dictateur sont-ils généreux, ou suivent-ils une norme qui leur dit qu’il faut partager ? Les variantes où l’on peut prendre, ou où personne ne voit, montrent que la réponse dépend du cadre. Les psychologues et les économistes en débattent encore.</p>`,
    ecoles: `
<p><b>Werner Güth</b>, <b>Rolf Schmittberger</b> et <b>Bernd Schwarze</b> étudient le jeu de l’ultimatum en laboratoire en 1982.</p>
<p><b>Daniel <a href="#eco-kahneman">Kahneman</a></b>, <b>Jack Knetsch</b> et <b>Richard Thaler</b> proposent en 1986 la variante qui deviendra le jeu du dictateur.</p>
<p><b>Ernst Fehr</b>, de l’Université de Zurich, et <b>Klaus Schmidt</b> modélisent en 1999 l’aversion pour les inégalités.</p>
<p><b>Joseph Henrich</b> et ses collègues comparent quinze petites sociétés en 2001.</p>
<p><b>Vernon Smith</b>, prix Nobel 2002 avec Kahneman, fonde l’économie expérimentale.</p>
<p><b>Steven Levitt</b> et <b>John List</b> discutent de la portée des résultats de laboratoire.</p>`,
    source: {
      titre: "Joseph Henrich et al., « In Search of Homo Economicus », American Economic Review, 2001",
      texte: "Le modèle canonique de l’intérêt personnel n’est confirmé dans aucune des sociétés étudiées.",
      notes: `
<p><b>Une étude hors des universités.</b> La plupart des expériences portaient sur des étudiants de pays riches. Henrich et ses collègues font jouer des habitants de quinze petites sociétés, d’Amérique du Sud, d’Afrique, d’Asie et d’Océanie.</p>
<p><b>Un résultat double.</b> Nulle part les joueurs ne se comportent comme le prédit le modèle de l’intérêt personnel. Mais les comportements varient beaucoup d’une société à l’autre.</p>
<p><b>Ce qu’il en tire.</b> Les préférences économiques ne sont pas universelles. Elles sont en partie façonnées par la culture et par la manière dont chaque société organise sa vie économique.</p>`
    },
    quiz: [
      { q: "Que prédit la théorie dans le jeu de l’ultimatum ?",
        o: ["Un partage égal, accepté par le répondant", "Une offre basse, refusée par le répondant", "Une offre minimale, acceptée par le répondant", "Une offre de 40 %, par peur d’un refus"], c: 2,
        e: "Un répondant qui ne pense qu’à son gain préfère un peu à rien, et le proposeur le sait." },
      { q: "Que montrent les expériences dans le jeu de l’ultimatum ?",
        o: ["Les proposeurs offrent le minimum, qui est accepté", "Les proposeurs gardent presque toute la somme", "Les offres les plus fréquentes vont de 40 à 50 %", "Les répondants refusent la plupart des offres"], c: 2,
        e: "Et les offres inférieures à 20 % sont souvent refusées." },
      { q: "Pourquoi un répondant refuse-t-il une offre basse ?",
        o: ["Parce qu’il ne comprend pas les règles du jeu", "Parce qu’il préfère punir un partage jugé injuste", "Parce que le refus lui rapporte davantage de points", "Parce qu’il espère rejouer avec un autre proposeur"], c: 1,
        e: "Le refus coûte au répondant, mais punit le proposeur. L’équité pèse autant que le gain." },
      { q: "Qu’est-ce qui distingue le jeu du dictateur ?",
        o: ["Le second joueur ne peut pas refuser le partage", "Les deux joueurs décident ensemble du partage", "Le partage est tiré au sort par l’expérimentateur", "Le premier joueur doit partager à parts égales"], c: 0,
        e: "Le dictateur décide seul. Beaucoup donnent pourtant une part de la somme." },
      { q: "Que montre l’étude de Henrich sur quinze sociétés ?",
        o: ["Que les offres ne dépendent que de la somme en jeu", "Que les offres sont proches de zéro hors des pays riches", "Que les offres reflètent les normes de partage locales", "Que les petites sociétés suivent le modèle de l’intérêt personnel"], c: 2,
        e: "Les préférences économiques sont en partie façonnées par la culture." }
    ],
    transfert: { q: "Un vendeur de parapluies double ses prix dès qu’il commence à pleuvoir. Que suggèrent les travaux sur l’ultimatum et l’équité ?",
      o: ["Que les clients paieront sans rien dire, puisqu’ils ont besoin d’un parapluie", "Que les clients achèteront plus, car le prix signale la qualité", "Que la hausse passera inaperçue, car le prix compte peu", "Que beaucoup de clients jugeront la hausse injuste et iront ailleurs"], c: 3,
      e: "Les consommateurs punissent souvent un vendeur jugé abusif, même si cela leur coûte, comme dans l’enquête de 1986 sur les pelles à neige." },
    ouverte: {
      q: "Faut-il interdire aux commerçants d’augmenter fortement leurs prix pendant une pénurie, par exemple après une catastrophe naturelle ?",
      r: "La question oppose deux logiques. Pour beaucoup d’économistes, la hausse des prix pendant une pénurie remplit un rôle utile. Elle incite à économiser le bien rare, attire de nouveaux fournisseurs et dirige les biens vers ceux qui en ont le plus besoin. Interdire la hausse peut conduire à des files d’attente, à des rayons vides et à un marché noir. Mais les expériences sur l’ultimatum et l’équité montrent que la plupart des gens jugent ces hausses injustes, et ce sentiment a des conséquences réelles, perte de confiance, boycott, colère. Les hausses pèsent aussi plus lourd sur les ménages modestes. Plusieurs États américains interdisent ces hausses en cas d’urgence, d’autres pays préfèrent laisser les prix libres et aider directement les ménages touchés. La réponse dépend du poids qu’on donne à l’efficacité, à l’équité et à la confiance, et de la durée de la pénurie."
    },
    lectures: [
      ["Accessible", "Richard Thaler, Misbehaving, Seuil, 2018."],
      ["Accessible", "Daniel Kahneman, Système 1, système 2, Flammarion, 2012."],
      ["Intermédiaire", "Colin Camerer, Behavioral Game Theory, Princeton University Press, 2003."],
      ["Intermédiaire", "Joseph Henrich et al. (dir.), Foundations of Human Sociality, Oxford University Press, 2004."],
      ["Recherche", "Werner Güth, Rolf Schmittberger et Bernd Schwarze, « An Experimental Analysis of Ultimatum Bargaining », Journal of Economic Behavior and Organization, 1982."],
      ["Recherche", "Ernst Fehr et Klaus Schmidt, « A Theory of Fairness, Competition, and Cooperation », Quarterly Journal of Economics, 1999."]
    ],
    decouvrir: {
      questions: [
        { q: "Dans le jeu de l’ultimatum, que font beaucoup de répondants face à une offre très basse ?",
          o: ["Ils l’acceptent, puisqu’un peu vaut mieux que rien", "Ils la refusent, même si personne ne gagne alors rien", "Ils demandent à rejouer avec un autre proposeur", "Ils proposent à leur tour un nouveau partage"], c: 1,
          e: "Ils préfèrent punir un partage jugé injuste plutôt que d’accepter un petit gain." },
        { q: "Qu’apprend-on du jeu du dictateur, où l’autre ne peut rien refuser ?",
          o: ["Que la plupart gardent toute la somme", "Que la plupart partagent à parts égales", "Que beaucoup de gens donnent quand même une part", "Que les dons augmentent quand personne ne regarde"], c: 2,
          e: "La générosité existe, même si elle baisse quand personne ne peut voir ce qu’on donne." }
      ],
      duree: 5,
      html: `
<h3>Un partage à prendre ou à laisser</h3>
<p>Vous recevez 10 points, et vous devez en proposer une part à un inconnu. S’il refuse, personne ne gagne rien. Combien lui offrez-vous ? La théorie prédit une offre minuscule, acceptée faute de mieux. Dans la réalité, pourtant, les offres les plus fréquentes sont de 4 ou 5 points, et beaucoup refusent les offres trop basses.</p>
${ultimatumArbre}
<h3>L’équité compte</h3>
<p>Dans le jeu du dictateur, où l’autre ne peut rien refuser, beaucoup de gens donnent quand même une part. Et les comportements varient d’une société à l’autre, selon ses normes de partage.</p>
<h3>À retenir</h3>
<p>Les décisions économiques ne dépendent pas seulement du gain personnel. L’équité, la réciprocité et le regard des autres comptent aussi. La notice complète présente le raisonnement, les expériences et les débats.</p>`,
      quiz: [0, 1]
    },
    resumes: {
      depart: "Sommes-nous seulement intéressés ? Les jeux de 1982 et 1986.",
      raisonnement: "Sept étapes, de la règle du jeu aux différences entre sociétés.",
      preuves: "Les sommes élevées, le cerveau, les chimpanzés.",
      cas: "Les négociations salariales, les prix abusifs, les dons.",
      objections: "Un laboratoire artificiel, l’intérêt personnel comme point de départ, générosité ou norme.",
      ecoles: "Güth et ses collègues, Kahneman, Knetsch et Thaler, Fehr et Schmidt, Henrich, Smith, Levitt et List.",
      source: "À la recherche de l’homo economicus, Henrich et ses collègues.",
      quiz: "Six questions corrigées et une question de réflexion.",
      lectures: "Six lectures classées par niveau."
    }
  };
})();
