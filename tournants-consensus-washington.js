/* Œconomia, grands tournants : le consensus de Washington et les réformes libérales (1989-2002) (11.12.2026).
   Sujet complet, chargé à la demande (table TOURNANTS de chargement.js). */
(function () {
  const { T, S, M, fig, arrow } = OEC.pfx;
  const essentiel = (pts) => `<div class="essentiel"><span>L’essentiel</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const exo = (n, titre, enonce, corrige) => `<div class="exo-t"><b class="exo-n">Exercice ${n} · ${titre}</b>${enonce}<details class="corrige"><summary>Voir le corrigé</summary>${corrige}</details></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const B = (c) => `style="fill:${c}; font:700 12.5px Geist, sans-serif"`;
  const nb = (v) => String(v).replace(".", ",");

  /* Glossaire de secours (chaque sujet garde ses propres définitions, car il peut être ouvert seul) */
  const G = OEC.glossaire = OEC.glossaire || {};
  const g = (k, nom, def) => { if (!G[k]) G[k] = [nom, def]; };
  g("pib", "PIB", "Produit intérieur brut. Valeur de tout ce qu’un pays produit en une année. On l’utilise pour mesurer la taille d’une économie et comparer des dépenses entre elles.");
  g("inflation", "Inflation", "Hausse générale et durable des prix. Avec la même somme d’argent, on achète moins de choses.");
  g("fmi", "FMI", "Fonds monétaire international, créé à Bretton Woods en 1944. Il prête aux pays qui manquent de devises pour payer leurs importations ou leurs dettes, en échange d’engagements de politique économique.");
  g("banque-mondiale", "Banque mondiale", "Institution créée à Bretton Woods en 1944, qui prête aux pays en développement pour financer des projets et des réformes. Son siège est à Washington, comme celui du FMI.");
  g("conditionnalite", "Conditionnalité", "Ensemble des engagements qu’un pays doit prendre pour recevoir un prêt du FMI ou de la Banque mondiale, par exemple réduire son déficit ou dévaluer sa monnaie.");
  g("ajustement-structurel", "Ajustement structurel", "Programme de réformes en profondeur exigé par la Banque mondiale et le FMI en échange de leurs prêts, par exemple l’ouverture au commerce, la privatisation ou la réforme des impôts.");
  g("deficit-public", "Déficit public", "Écart entre les dépenses et les recettes de l’État sur une année, quand les dépenses sont plus élevées. Il est financé par l’emprunt ou, parfois, par la création de monnaie.");
  g("privatisation", "Privatisation", "Vente par l’État de tout ou partie d’une entreprise publique à des actionnaires privés.");
  g("dereglementation", "Déréglementation", "Suppression ou allègement des règles publiques qui encadrent un secteur, par exemple les prix, l’entrée de nouveaux concurrents ou les horaires.");
  g("droits-douane", "Droits de douane", "Taxes prélevées sur les produits importés. Elles les rendent plus chers et protègent les producteurs nationaux de la concurrence étrangère.");
  g("ide", "Investissement direct étranger", "Achat ou création, par une entreprise étrangère, d’une usine, d’une filiale ou d’une part importante d’une entreprise locale, avec l’intention d’en garder le contrôle.");
  g("substitution-importations", "Substitution aux importations", "Stratégie de développement qui consiste à protéger l’industrie nationale par des droits de douane élevés, pour produire sur place ce qu’on importait auparavant. Elle a dominé l’Amérique latine de 1930 aux années 1980.");
  g("compte-capital", "Libéralisation du compte de capital", "Suppression des contrôles sur les entrées et sorties d’argent placé à l’étranger, par exemple les achats d’actions, d’obligations ou les dépôts bancaires. L’argent peut alors entrer et sortir librement d’un pays.");
  g("caisse-emission", "Caisse d’émission", "Régime où la monnaie nationale est liée à une monnaie étrangère par un taux fixe inscrit dans la loi, et où chaque billet émis doit être couvert par des réserves dans cette monnaie étrangère.");
  g("taux-change-reel", "Taux de change réel", "Taux de change qui tient compte des écarts d’inflation entre deux pays. Il mesure si les produits d’un pays sont chers ou bon marché par rapport à ceux de l’étranger.");
  g("dette-exterieure", "Dette extérieure", "Ensemble de ce qu’un pays, son État, ses entreprises et ses banques, doit à des prêteurs étrangers. Elle est souvent libellée en monnaie étrangère, par exemple en dollars.");
  g("therapie-choc", "Thérapie de choc", "Stratégie qui consiste à mener toutes les grandes réformes en même temps et très vite, plutôt que pas à pas. Elle a été appliquée en Bolivie en 1985, puis en Pologne et en Russie au début des années 1990.");
  g("devaluation", "Dévaluation", "Baisse décidée de la valeur d’une monnaie par rapport aux autres. Les exportations deviennent moins chères à l’étranger, les importations plus chères.");
  g("defaut", "Défaut de paiement", "Situation d’un emprunteur qui ne paie pas à temps les intérêts ou le capital qu’il doit. Pour un État, on parle aussi de cessation de paiements.");
  g("neoliberalisme", "Néolibéralisme", "Mot employé, surtout par ses critiques, pour désigner les politiques qui étendent le rôle des marchés et réduisent celui de l’État depuis les années 1980. Son sens varie beaucoup selon les auteurs.");

  /* =====================================================================
     Figure 1. Les dix points de John Williamson
     ===================================================================== */
  const POINTS = [
    ["Discipline budgétaire", "réduire les déficits publics"],
    ["Dépenses publiques", "vers l’éducation, la santé, les routes"],
    ["Réforme fiscale", "assiette large, taux modérés"],
    ["Taux d’intérêt", "fixés par le marché, réels positifs"],
    ["Taux de change", "compétitif, pas surévalué"],
    ["Commerce", "baisser les droits de douane"],
    ["Investissement étranger", "ouvrir aux entreprises étrangères"],
    ["Privatisation", "vendre les entreprises publiques"],
    ["Déréglementation", "faciliter l’entrée des concurrents"],
    ["Droits de propriété", "les rendre sûrs pour tous"]
  ];
  const figDix = fig(372, (() => {
    let s = `<text x="20" y="24" ${T}>Les dix recommandations de John Williamson (1989)</text>`;
    const grp = [["Stabiliser", "var(--serial)", [0, 1, 2]], ["Laisser jouer les prix", "var(--plum)", [3, 4]], ["Ouvrir", "var(--gold)", [5, 6]], ["Laisser faire le marché", "var(--note)", [7, 8, 9]]];
    POINTS.forEach(([t, st], i) => {
      const col = i < 5 ? 0 : 1, row = i % 5, x = 20 + col * 310, y = 44 + row * 60;
      const c = grp.find((gr) => gr[2].includes(i))[1];
      s += `<rect x="${x}" y="${y}" width="290" height="50" rx="9" style="fill:var(--card); stroke:${c}; stroke-width:1.8"/><circle cx="${x + 22}" cy="${y + 25}" r="12" style="fill:${c}"/><text x="${x + 22}" y="${y + 29.5}" text-anchor="middle" style="fill:#fff; font:700 12px Geist, sans-serif">${i + 1}</text>`;
      s += `<text x="${x + 44}" y="${y + 21}" ${B("var(--ink)")}>${t}</text><text x="${x + 44}" y="${y + 38}" ${S}>${st}</text>`;
    });
    let lx = 20; grp.forEach(([n, c]) => { s += `<rect x="${lx}" y="352" width="12" height="10" style="fill:${c}"/><text x="${lx + 17}" y="361" ${S}>${n}</text>`; lx += 30 + n.length * 6.2; });
    return s;
  })(), "John Williamson résumait ce que les institutions de Washington recommandaient alors à l’Amérique latine. Il ne parlait pas de libérer les mouvements de capitaux à court terme, ni de réduire l’État au minimum. Les couleurs regroupent les points par objectif. Schéma d’Œconomia d’après Williamson (1990).", "Dix cases numérotées : discipline budgétaire, priorités des dépenses publiques, réforme fiscale, taux d’intérêt de marché, taux de change compétitif, libéralisation du commerce, ouverture à l’investissement étranger, privatisation, déréglementation, droits de propriété.");

  /* =====================================================================
     Figure 2. L’inflation en Argentine, 1985-2003 (échelle logarithmique)
     ===================================================================== */
  const ARG = [[1985, 672], [1986, 90], [1987, 131], [1988, 343], [1989, 3079], [1990, 2314], [1991, 172], [1992, 25], [1993, 11], [1994, 4.2], [1995, 3.4], [1996, 0.2], [1997, 0.5], [1998, 0.9], [1999, -1.2], [2000, -0.9], [2001, -1.1], [2002, 25.9], [2003, 13.4]];
  const figArg = fig(340, (() => {
    const L = 64, R = 612, W = (R - L) / ARG.length, lg = (v) => Math.log10(Math.max(v, 0.1)), Y = (v) => 270 - (lg(v) + 1) * 46;
    let s = `<text x="20" y="24" ${T}>Hausse annuelle des prix en Argentine, 1985-2003</text>`;
    [[0.1, "0,1 %"], [1, "1 %"], [10, "10 %"], [100, "100 %"], [1000, "1 000 %"]].forEach(([v, t]) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${t}</text>`; });
    s += `<rect x="${L + 6 * W}" y="40" width="${W * 11}" height="${Y(0.1) - 40}" style="fill:var(--note-soft); opacity:.35"/><text x="${L + 11.5 * W}" y="54" text-anchor="middle" ${S}>convertibilité, 1 peso = 1 dollar (1991-2001)</text>`;
    ARG.forEach(([a, v], i) => {
      const x = L + i * W + W * 0.15, w = W * 0.7, neg = v < 0, h = Y(0.1) - Y(Math.abs(v));
      s += `<rect x="${x}" y="${Y(Math.abs(v))}" width="${w}" height="${Math.max(h, 1)}" rx="1.5" style="fill:${neg ? "var(--plum)" : v > 100 ? "var(--serial)" : "var(--gold)"}; opacity:.85"><title>${a} : ${nb(v)} %</title></rect>`;
      if (i % 2 === 0) s += `<text x="${x + w / 2}" y="${Y(0.1) + 16}" text-anchor="middle" ${M}>${String(a).slice(2)}</text>`;
    });
    s += `<text x="${L + 4.5 * W}" y="${Y(3079) - 6}" text-anchor="middle" style="fill:var(--ink); font:600 11px Geist, sans-serif">3 079 %</text>`;
    s += `<text x="${L + 16 * W}" y="${Y(6)}" text-anchor="middle" ${S}>baisse des prix</text>`;
    s += `<text x="${R}" y="${Y(0.1) + 34}" text-anchor="end" ${M}>échelle logarithmique, chaque ligne multiplie par 10 · années 1985 à 2003</text>`;
    return s;
  })(), "En trois ans, la convertibilité fait passer l’inflation argentine de plus de 2 000 % à quelques pour cent. De 1999 à 2001, les prix baissent même légèrement. L’abandon de la convertibilité, en 2002, fait remonter l’inflation. Les années de baisse des prix sont en violet, avec la hauteur de la baisse. Hausse annuelle moyenne de l’indice des prix à la consommation, d’après l’INDEC et la Banque mondiale, arrondie.", "Graphique en barres à échelle logarithmique : l’inflation argentine atteint 3 079 % en 1989 et 2 314 % en 1990, tombe à 25 % en 1992, puis sous 1 % de 1996 à 2001, avant de remonter à 26 % en 2002.");

  /* =====================================================================
     Figure 3. Le consensus et ce qu’on y a ajouté
     ===================================================================== */
  const figApres = fig(330, (() => {
    let s = `<text x="20" y="24" ${T}>Du consensus de Washington aux leçons des années 2000</text>`;
    const col = (x, titre, c, items) => {
      let t = `<rect x="${x}" y="44" width="290" height="250" rx="12" style="fill:var(--card); stroke:${c}; stroke-width:1.8"/><text x="${x + 145}" y="70" text-anchor="middle" ${B(c)}>${titre}</text>`;
      items.forEach((it, i) => { t += `<circle cx="${x + 20}" cy="${94 + i * 29}" r="4" style="fill:${c}"/><text x="${x + 32}" y="${98 + i * 29}" style="fill:var(--ink); font:500 12px Geist, sans-serif">${it}</text>`; });
      return t;
    };
    s += col(20, "Années 1990", "var(--plum)", ["Stabiliser les prix et le budget", "Ouvrir au commerce", "Privatiser", "Déréglementer", "Libérer les taux d’intérêt", "Souvent aussi, libérer les capitaux", "Réformer vite et tout à la fois"]);
    s += col(330, "Ce qu’on y ajoute ensuite", "var(--gold)", ["Institutions solides, justice, État de droit", "Lutte contre la corruption", "Filets de protection sociale", "Contrôle prudent des capitaux", "Banques bien surveillées", "Éducation et santé d’abord", "Réformes adaptées à chaque pays"]);
    s += arrow(312, 168, 328, 168, "var(--ink-soft)");
    s += `<text x="320" y="318" text-anchor="middle" ${S}>Rodrik parle de passer d’un modèle unique à un diagnostic pays par pays.</text>`;
    return s;
  })(), "Après les crises des années 1990, la Banque mondiale, le FMI et beaucoup d’économistes ont élargi la liste. Les réformes de marché restent souvent jugées utiles, mais elles ne suffisent pas sans institutions solides et sans protection sociale. Schéma d’Œconomia.", "Deux colonnes : à gauche, les recettes des années 1990, stabiliser, ouvrir, privatiser, déréglementer, libérer les capitaux, réformer vite ; à droite, ce qu’on y ajoute ensuite, institutions, lutte contre la corruption, protection sociale, contrôle prudent des capitaux, surveillance des banques, éducation et santé, réformes adaptées à chaque pays.");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["consensus-washington"] = {
    auteurs: ["stiglitz", "acemoglu", "friedman", "krugman"],
    notions: ["avantage-comparatif", "institutions-inclusives", "taux-de-change", "choix-public", "rente"],
    liens: { questions: ["commerce", "etat", "inegalites"], crises: ["dette82"], lab: 2, tournants: ["dette-1982", "thatcher-reagan", "bretton-woods", "gatt-omc", "decolonisation", "fin-communisme", "crise-asiatique"] },
    quiz: { theme: "commerce", quiz: [
      { q: "Qui a forgé l’expression « consensus de Washington », et dans quel but ?", o: ["L’économiste John Williamson, pour résumer ce que Washington recommandait", "Le FMI, pour nommer ses programmes de prêts aux pays de l’Est", "Ronald Reagan, pour résumer son programme électoral", "Joseph Stiglitz, pour critiquer la politique du Trésor américain"], c: 0,
        e: "En 1989, John Williamson, économiste britannique, résume en dix points les réformes que les institutions de Washington, le FMI, la Banque mondiale et le Trésor américain, jugeaient alors utiles pour l’Amérique latine. Il ne voulait pas créer un programme, mais décrire un accord de fait. L’expression a ensuite été reprise, souvent par ses critiques." },
      { q: "Lequel de ces points ne figurait PAS dans la liste de Williamson ?", o: ["La discipline budgétaire pour limiter les déficits", "La baisse des droits de douane sur les importations", "La sécurité des droits de propriété pour tous", "La liberté totale des mouvements de capitaux à court terme"], c: 3,
        e: "Williamson recommandait d’ouvrir le pays aux investissements directs étrangers, pas de libérer tous les placements financiers à court terme. Beaucoup de pays l’ont pourtant fait dans les années 1990, et ces capitaux, entrés vite, sont ressortis tout aussi vite lors des crises mexicaine, asiatique et russe." },
      { q: "Comment l’Argentine a-t-elle arrêté son hyperinflation en 1991 ?", o: ["En laissant le marché fixer librement le cours du peso", "En fixant par la loi 1 peso pour 1 dollar", "En interdisant toutes les importations pendant deux ans", "En supprimant sa banque centrale et ses billets"], c: 1,
        e: "Avec la loi de convertibilité, chaque peso en circulation devait être couvert par des réserves en devises. La banque centrale ne pouvait plus financer l’État en créant de la monnaie. L’inflation est tombée de plus de 2 000 % en 1990 à moins de 5 % en 1994. Laisser flotter le peso n’aurait rien réglé tant que l’État finançait ses déficits par la création de monnaie." },
      { q: "Pourquoi le peso argentin lié au dollar est-il devenu un problème à la fin des années 1990 ?", o: ["Parce que l’inflation argentine était repartie au-dessus de 100 %", "Parce que les États-Unis ont interdit les échanges avec l’Argentine", "Parce que le FMI a obligé l’Argentine à dévaluer chaque année", "Parce que le peso, lié au dollar, était devenu trop cher"], c: 3,
        e: "Lié au dollar, le peso montait avec lui. Quand le Brésil, grand partenaire commercial, dévalue en 1999, les produits argentins deviennent très chers. L’Argentine ne peut pas dévaluer sans renoncer à la convertibilité. La récession, la dette en dollars et la fuite des dépôts mènent à la crise de 2001. Les prix argentins baissaient même légèrement, comme le montre le graphique." },
      { q: "Que reprochait surtout Joseph Stiglitz aux politiques des années 1990 ?", o: ["D’avoir trop protégé les industries nationales", "D’avoir imposé partout les mêmes recettes, trop vite", "D’avoir laissé l’inflation monter dans tous les pays", "D’avoir refusé toute privatisation des entreprises publiques"], c: 1,
        e: "Dans <i>La Grande Désillusion</i> (2002), Stiglitz reproche au FMI d’avoir imposé partout les mêmes réformes, sans tenir compte des institutions de chaque pays, et d’avoir libéré les capitaux trop tôt. Il ne rejetait pas les marchés, mais l’idée qu’ils fonctionnent bien sans règles ni État efficace." }
    ]},
    html: `
${essentiel([
  "En 1989, l’économiste John Williamson résume en dix points ce que le FMI, la Banque mondiale et le Trésor américain recommandent alors à l’Amérique latine. Il appelle cette liste le « consensus de Washington ».",
  "Ces réformes sont une réponse à la crise de la dette et à l’hyperinflation. Il s’agit de stabiliser les prix et le budget, d’ouvrir le pays au commerce et aux investissements étrangers, de privatiser et de déréglementer.",
  "Dans les années 1990, une grande partie de l’Amérique latine, puis de l’Europe de l’Est et de l’Afrique, les applique, souvent sous la pression du FMI et de la Banque mondiale. Beaucoup de pays vont plus loin, en libérant aussi les mouvements de capitaux.",
  "Les résultats sont contrastés. L’inflation est vaincue presque partout, mais la croissance reste décevante, les inégalités ne baissent pas, et une série de crises financières frappe le Mexique, l’Asie, la Russie, le Brésil et l’Argentine.",
  "Aujourd’hui, les économistes débattent encore de ce qui revient aux réformes elles-mêmes et à la façon dont elles ont été menées. Beaucoup s’accordent sur un point : les marchés ne suffisent pas sans institutions solides."
])}

<h3>Une liste devenue un symbole</h3>
<p>En novembre 1989, le mois même de la chute du mur de Berlin, l’Institute for International Economics, un centre de recherche de Washington, réunit des économistes et des responsables d’Amérique latine. Le Britannique John Williamson y présente un texte au titre prudent, « Ce que Washington entend par réforme des politiques économiques ». Il y résume en dix points ce que les institutions de Washington, le <dfn data-g="fmi">FMI</dfn>, la <dfn data-g="banque-mondiale">Banque mondiale</dfn> et le Trésor américain, conseillaient alors à l’Amérique latine, et il baptise cette liste le « consensus de Washington ».</p>
<p>Williamson voulait décrire un accord de fait entre spécialistes, pas lancer un programme. L’expression lui échappe. Pour ses partisans, elle désigne des réformes de bon sens ; pour ses critiques, elle est devenue le symbole d’un « fondamentalisme du marché » imposé aux pays pauvres. Williamson lui-même a souvent regretté que son expression ait été comprise comme synonyme de <dfn data-g="neoliberalisme">néolibéralisme</dfn>.</p>

<h3>D’où vient le consensus</h3>
<p><b>La crise de la dette.</b> En 1982, le Mexique annonce qu’il ne peut plus payer sa dette, et toute l’Amérique latine plonge dans la crise (voir le grand tournant <a href="#t-dette-1982">sur la crise de la dette de 1982</a>). Pour obtenir l’aide du FMI et de la Banque mondiale, les pays doivent accepter des conditions, ce qu’on appelle la <dfn data-g="conditionnalite">conditionnalité</dfn>. Dès le début des années 1980, la Banque mondiale lance ainsi des programmes d’<dfn data-g="ajustement-structurel">ajustement structurel</dfn>, qui exigent des réformes en profondeur.</p>
<p><b>La faillite d’un modèle.</b> Depuis les années 1930, l’Amérique latine suivait la stratégie de <dfn data-g="substitution-importations">substitution aux importations</dfn>, avec des industries protégées, beaucoup d’entreprises publiques et des prix souvent fixés par l’État. Or, dans les années 1980, ce modèle semble à bout de souffle. Les entreprises publiques perdent de l’argent, les déficits sont financés par la création de monnaie, et l’<dfn data-g="inflation">inflation</dfn> dépasse 1 000 % par an dans plusieurs pays, un rythme auquel les prix sont multipliés par plus de dix en un an.</p>
<p><b>Le succès de l’Asie.</b> Au même moment, à l’autre bout du monde, la Corée du Sud, Taïwan, Hong Kong et Singapour, les « dragons asiatiques », croissent très vite en exportant. Pour beaucoup d’économistes, leur réussite montre que l’ouverture au commerce mondial vaut mieux que la protection ; d’autres soulignent que l’État y jouait un rôle très actif, ce qui allait nourrir le débat.</p>
<p><b>Le climat des idées.</b> Les années 1980 sont celles du tournant libéral de Thatcher et Reagan (voir le grand tournant <a href="#t-thatcher-reagan">sur Thatcher et Reagan</a>). En 1989, la chute du mur de Berlin semble montrer que l’économie planifiée a échoué, et le marché paraît l’emporter partout.</p>
<p><b>Un précurseur, le Chili.</b> Dès 1975, le régime militaire du général Pinochet confie l’économie à de jeunes économistes formés à l’université de Chicago, surnommés les « Chicago Boys », qui ouvrent le pays au commerce, privatisent et libéralisent la finance. Le pays traverse une crise très grave en 1982-1983, puis connaît une forte croissance à partir du milieu des années 1980. L’expérience reste cependant très controversée, parce qu’elle a été menée par une dictature qui réprimait ses opposants.</p>

<h3>Les dix points, pas à pas</h3>
<p>Que contient donc cette fameuse liste ? Ses dix points se rangent en quatre groupes.</p>
${figDix}
<h4>Stabiliser</h4>
<p><b>1. Discipline budgétaire.</b> Les <dfn data-g="deficit-public">déficits publics</dfn> doivent rester assez faibles pour être financés sans création de monnaie. Un État qui fait imprimer des billets pour payer ses dépenses nourrit l’inflation, comme l’ont montré les hyperinflations (voir le grand tournant <a href="#t-hyperinflation-1923">sur l’hyperinflation de 1923</a>).</p>
<p><b>2. Priorités des dépenses publiques.</b> Il faut réduire les subventions mal ciblées, comme celles sur l’essence, qui profitent souvent aux plus aisés. L’argent ainsi libéré doit aller vers l’éducation primaire, la santé de base et les infrastructures. Ce point est souvent oublié par ceux qui voient dans le consensus une simple réduction de l’État.</p>
<p><b>3. Réforme fiscale.</b> L’impôt doit toucher une base large, avec des taux modérés, plutôt que des taux très élevés payés par peu de contribuables. La base, ou assiette, est l’ensemble des revenus, des ventes ou des biens sur lesquels l’impôt est calculé. Quand beaucoup d’activités y échappent par des exemptions ou par la fraude, l’État doit taxer très lourdement les autres, qui sont tentés de frauder à leur tour. Une taxe sur la valeur ajoutée qui touche presque toutes les ventes à un taux moyen rapporte souvent davantage.</p>
<h4>Laisser jouer les prix</h4>
<p><b>4. Taux d’intérêt.</b> Les taux doivent être fixés par le marché et rester supérieurs à l’inflation, pour encourager l’épargne et éviter de gaspiller le crédit dans des projets peu rentables.</p>
<p>Prenons un exemple. Si les prix montent de 30 % par an et que la banque ne verse que 10 % d’intérêt, l’épargnant perd chaque année environ 15 % de son pouvoir d’achat, et il préfère donc acheter des dollars ou des terrains. L’emprunteur, lui, rembourse avec une monnaie dépréciée. Le crédit est alors si avantageux qu’il faut le rationner, et il va souvent aux entreprises les mieux introduites plutôt qu’aux plus rentables.</p>
<p><b>5. Taux de change compétitif.</b> La monnaie ne doit pas être surévaluée. Concrètement, une monnaie est surévaluée quand son cours rend les produits du pays plus chers que ne le justifient ses prix et sa productivité. Ses exportations se vendent alors mal, et les importations deviennent artificiellement bon marché, si bien que le pays achète plus qu’il ne vend et doit emprunter pour payer la différence. Plusieurs pays n’ont pas respecté ce point, en particulier le Mexique et l’Argentine, qui ont lié leur monnaie au dollar pour vaincre l’inflation. La suite montrera ce qu’il leur en a coûté.</p>
<h4>Ouvrir</h4>
<p><b>6. Libéraliser le commerce.</b> Les <dfn data-g="droits-douane">droits de douane</dfn> doivent baisser, pour que les entreprises se spécialisent dans ce qu’elles font de mieux, selon l’idée d’<a href="#c-avantage-comparatif">avantage comparatif</a>, et qu’elles puissent acheter des machines et des pièces au meilleur prix.</p>
<p><b>7. Ouverture aux investissements étrangers.</b> Les entreprises étrangères doivent pouvoir s’installer. L’<dfn data-g="ide">investissement direct étranger</dfn> apporte des capitaux, des techniques et de l’organisation. Williamson visait bien ces investissements durables, et non les placements financiers à court terme. La nuance aura son importance.</p>
<h4>Laisser faire le marché</h4>
<p><b>8. Privatisation.</b> Les entreprises publiques, souvent déficitaires, doivent être vendues. De la <dfn data-g="privatisation">privatisation</dfn>, on attend des entreprises plus efficaces et un budget soulagé.</p>
<p><b>9. Déréglementation.</b> La <dfn data-g="dereglementation">déréglementation</dfn> doit supprimer les règles qui empêchent de nouveaux concurrents d’entrer sur un marché, tout en gardant les règles sur la sécurité, l’environnement et la surveillance des banques.</p>
<p><b>10. Droits de propriété.</b> Chacun, y compris le petit commerçant du secteur informel, doit pouvoir posséder un bien sans craindre qu’on le lui prenne.</p>

<h3>Les années 1990, les réformes en pratique</h3>
<h4>L’Argentine et la convertibilité</h4>
<p>En 1989 et 1990, l’Argentine est en pleine hyperinflation. En 1989, les prix augmentent de plus de 3 000 %, autrement dit ils sont multipliés par plus de trente en un an. En avril 1991, le ministre de l’Économie Domingo Cavallo fait voter la loi de convertibilité : un peso vaut désormais un dollar, et chaque peso en circulation doit être couvert par des réserves en devises, dont une partie peut être formée de titres de l’État argentin libellés en dollars. C’est une forme de <dfn data-g="caisse-emission">caisse d’émission</dfn>, qui lie les mains de la banque centrale. Elle ne peut plus financer l’État en créant de la monnaie.</p>
<p>Le résultat est spectaculaire. L’inflation tombe à 25 % en 1992, puis à moins de 1 % à partir de 1996. Le gouvernement de Carlos Menem privatise presque tout, le téléphone, la compagnie aérienne, le pétrole, l’électricité, l’eau et les retraites. Les capitaux étrangers affluent et la croissance repart fortement. L’Argentine devient l’élève modèle du FMI.</p>
${figArg}
<h4>Le Mexique et l’ALENA</h4>
<p>Le président Carlos Salinas, au pouvoir de 1988 à 1994, ouvre largement le pays. Il privatise plusieurs centaines d’entreprises publiques, dont les banques nationalisées en 1982 et le téléphone, réduit le déficit et fait baisser l’inflation. En 1994, l’Accord de libre-échange nord-américain, l’ALENA, entre en vigueur avec les États-Unis et le Canada. Le Mexique est alors cité en exemple.</p>
<p>Le problème, c’est que le peso est surévalué. Le déficit des échanges avec l’étranger se creuse, et il est financé par des placements financiers à court terme. Or, l’année 1994 accumule les chocs : une rébellion éclate au Chiapas, le candidat à la présidence est assassiné, et les taux américains montent. Les capitaux prennent la fuite. En décembre, le peso s’effondre, et c’est la crise « tequila ». Les États-Unis et le FMI organisent un prêt d’environ 50 milliards de dollars. Le <dfn data-g="pib">PIB</dfn> mexicain recule de plus de 6 % en 1995.</p>
<h4>La Bolivie, la thérapie de choc</h4>
<p>En 1985, la Bolivie connaît l’une des pires hyperinflations du siècle. Le gouvernement, conseillé notamment par l’économiste américain Jeffrey Sachs, applique d’un coup toutes les réformes. Il libère les prix, laisse flotter la monnaie, c’est-à-dire laisse le marché fixer son cours, coupe dans les dépenses et ferme une grande partie des mines d’étain publiques. L’inflation est arrêtée en quelques semaines. C’est ce qu’on appelle une <dfn data-g="therapie-choc">thérapie de choc</dfn>.</p>
<p>La méthode sera reprise en Pologne en 1990, puis en Russie en 1992, avec des résultats très différents. La Pologne traverse deux années de forte récession, puis retrouve la croissance dès 1992 ; en Russie, la production recule d’environ 40 % au cours des années 1990, l’inflation reste très forte jusqu’en 1995, et les privatisations enrichissent quelques hommes d’affaires proches du pouvoir, les oligarques. Les économistes expliquent encore cet écart par des institutions plus solides en Pologne, la perspective d’entrer dans l’Union européenne et un ordre différent des réformes.</p>
<h4>L’Afrique et l’ajustement structurel</h4>
<p>En Afrique subsaharienne, de nombreux pays signent des programmes d’ajustement structurel dès les années 1980. Ils <dfn data-g="devaluation">dévaluent</dfn>, réduisent leurs dépenses, privatisent et suppriment les offices qui achetaient les récoltes à prix fixe. Les résultats sont souvent décevants, puisque la croissance reste faible dans les années 1980 et 1990. Quant à la baisse des dépenses de santé et d’éducation, elle est vivement critiquée, notamment par l’UNICEF, qui réclame dans un rapport de 1987 un « ajustement à visage humain ».</p>

<h3>Une décennie de crises</h3>
<p>À partir du milieu des années 1990, une série de crises financières frappe les pays qui ont ouvert leur économie. Le Mexique ouvre la série en 1994-1995, suivi de l’Asie de l’Est en 1997, de la Russie en 1998, du Brésil en 1999, puis de la Turquie et de l’Argentine en 2001. Est-ce un hasard ?</p>
<p>Ces crises ont un point commun. Beaucoup de pays avaient procédé à la <dfn data-g="compte-capital">libéralisation du compte de capital</dfn>, c’est-à-dire supprimé les contrôles sur les entrées et sorties d’argent placé à court terme. Ce point ne figurait pas dans la liste de Williamson, mais le FMI et le Trésor américain l’ont souvent encouragé. L’argent étranger afflue quand tout va bien, puis repart d’un coup à la première inquiétude. Dès lors, les monnaies s’effondrent, les banques font faillite, et les dettes en dollars deviennent écrasantes.</p>
<h4>L’Asie de l’Est, 1997</h4>
<p>(Voir le grand tournant <a href="#t-crise-asiatique">sur la crise asiatique de 1997</a> pour le récit complet.)</p>
<p>Au milieu des années 1990, la Thaïlande, la Corée du Sud et l’Indonésie attirent beaucoup de capitaux étrangers. Leurs banques et leurs entreprises empruntent en dollars, à court terme, pour financer des immeubles, des usines et des placements en bourse. Leur monnaie est liée au dollar, et personne ne s’attend à devoir payer le dollar plus cher.</p>
<p>Le 2 juillet 1997, la Thaïlande, à court de réserves, laisse le marché fixer le cours de sa monnaie, le baht, qui perd une grande partie de sa valeur en quelques mois. Les investisseurs retirent alors leur argent des pays voisins, et la crise gagne l’Indonésie, la Malaisie et la Corée du Sud. Mesurées en monnaie locale, les dettes en dollars s’envolent, et beaucoup d’entreprises et de banques font faillite.</p>
<p>Le FMI prête, mais il exige d’abord des hausses de taux et des coupes budgétaires, ce qui sera vivement critiqué. En 1998, le PIB indonésien recule d’environ 13 %. La Malaisie, elle, refuse l’aide du FMI et rétablit des contrôles des capitaux en septembre 1998. Elle se redresse à peu près au même rythme que ses voisins, ce qui relance le débat.</p>
<h4>La chute de l’Argentine</h4>
<p>L’Argentine est le cas le plus dramatique. L’élève modèle va connaître le pire. À la fin des années 1990, la convertibilité devient un piège : le dollar monte, et le peso, qui lui est attaché, monte avec lui. Puis, en janvier 1999, le Brésil, principal partenaire commercial, dévalue fortement sa monnaie, et les produits argentins deviennent trop chers. Le <dfn data-g="taux-change-reel">taux de change réel</dfn> est surévalué, mais l’Argentine ne peut pas dévaluer sans abandonner la convertibilité, qui est le fondement de la confiance.</p>
<p>Le pays entre en récession en 1998. Sa <dfn data-g="dette-exterieure">dette extérieure</dfn> en dollars augmente, car les provinces et l’État fédéral continuent d’emprunter. En 2001, les épargnants retirent leurs dépôts, et en décembre, le gouvernement limite les retraits bancaires. Les Argentins appellent ce dispositif le « corralito », le petit enclos. Des émeutes font plus de trente morts. Le président Fernando de la Rúa démissionne, et le pays connaît cinq présidents en deux semaines.</p>
<p>L’Argentine se déclare en <dfn data-g="defaut">défaut de paiement</dfn> sur environ 80 milliards de dollars de dette publique, le plus grand défaut d’un État jusqu’alors. En janvier 2002, la convertibilité est abandonnée. Le peso perd environ trois quarts de sa valeur, et le PIB recule d’environ 11 % en 2002. Plus de la moitié de la population passe sous le seuil de pauvreté.</p>
<p>Le piège tient aussi à la monnaie de la dette. Comme presque toute la dette est en dollars, elle est multipliée par trois et demi à quatre quand on la mesure en pesos, alors que les recettes de l’État restent en pesos. Les économistes Barry Eichengreen et Ricardo Hausmann appellent « péché originel » cette incapacité de nombreux pays émergents à emprunter à l’étranger dans leur propre monnaie.</p>

<h3>Le bilan</h3>
<p><b>L’inflation vaincue.</b> C’est le succès le moins contesté. Dans les années 1980, plusieurs pays d’Amérique latine connaissaient des inflations de plusieurs centaines ou milliers de pour cent ; à la fin des années 1990, l’inflation est descendue sous 10 % par an dans la plupart des pays. La discipline budgétaire est aujourd’hui largement acceptée. Dans les années 1990, beaucoup de pays rendent aussi leur banque centrale indépendante du gouvernement, pour qu’elle ne puisse plus financer les déficits en créant de la monnaie.</p>
<p><b>Une croissance décevante.</b> De 1990 à 2002, la croissance de l’Amérique latine reste modeste, en moyenne d’environ 2,5 à 3 % par an, nettement moins que de 1950 à 1980 et bien moins que l’Asie de l’Est. Comme la population augmente encore d’environ 1,5 à 2 % par an, le revenu par habitant ne progresse que d’environ 1 % par an. Les réformes avaient promis davantage.</p>
<p><b>Des inégalités élevées.</b> Les inégalités, déjà très fortes en Amérique latine, ne baissent pas dans les années 1990 et augmentent dans plusieurs pays. Elles ne reculent que dans les années 2000, pour plusieurs raisons. L’écart de salaire entre diplômés et non-diplômés se réduit, grâce notamment à l’essor de l’éducation, et de nouveaux programmes sociaux apparaissent, comme Progresa au Mexique, lancé en 1997, ou Bolsa Família au Brésil, en 2003, qui versent une petite somme aux familles pauvres, à condition que les enfants aillent à l’école et passent des contrôles de santé. La hausse des prix des matières premières y contribue aussi.</p>
<p><b>Des privatisations inégales.</b> Certaines ont amélioré les services, par exemple le téléphone, où les délais d’attente pour une ligne, qui pouvaient atteindre des années, ont disparu. D’autres ont transféré des monopoles publics à des groupes privés proches du pouvoir. Au Mexique, la vente des télécommunications a fait d’un seul homme, Carlos Slim, l’un des plus riches du monde.</p>
<p>En Bolivie, la concession de l’eau de Cochabamba à un consortium étranger, en 1999, entraîne de fortes hausses des tarifs, et en 2000, les manifestations de la « guerre de l’eau » obligent le gouvernement à rompre le contrat. En Russie, les privatisations des années 1990 ont créé les oligarques. Les économistes parlent de <a href="#c-rente">rentes</a> captées par quelques-uns.</p>

<h3>Ce qu’en disent les économistes aujourd’hui</h3>
<p>Fallait-il d’autres réformes, ou les mêmes autrement ? C’est là que les économistes se séparent.</p>
<p><b>Les critiques.</b> Pour <a href="#eco-stiglitz">Joseph Stiglitz</a>, ancien économiste en chef de la Banque mondiale, le FMI a imposé partout les mêmes recettes, sans tenir compte des institutions de chaque pays. Dans <i>La Grande Désillusion</i>, en 2002, il lui reproche surtout d’avoir libéré les capitaux trop tôt et imposé l’austérité en pleine crise. L’économiste sud-coréen Ha-Joon Chang rappelle que les pays aujourd’hui riches, comme les États-Unis au XIXe siècle ou la Corée du Sud après 1960, se sont développés en protégeant leurs industries naissantes. Pour lui, les pays riches ont « retiré l’échelle » qui leur avait servi à monter.</p>
<p><b>Les défenseurs.</b> Pour d’autres économistes, les réformes elles-mêmes étaient nécessaires. Selon eux, sans discipline budgétaire et sans ouverture, l’Amérique latine serait restée dans l’hyperinflation. Ils soulignent que les pays qui ont mené les réformes de façon durable et cohérente, comme le Chili, ont mieux réussi que ceux qui les ont appliquées à moitié.</p>
<p>Une étude de Kevin Grier et Robin Grier, publiée en 2021, compare ainsi des pays qui ont mené des réformes durables à des pays semblables qui ne l’ont pas fait. Dix ans après le début des réformes, le revenu par habitant des premiers est en moyenne supérieur d’environ 16 %. Antoni Estevadeordal et Alan Taylor trouvent de leur côté que les pays qui ont baissé leurs droits de douane sur les machines et les biens intermédiaires ont crû plus vite que les autres.</p>
<p><b>Le rôle des institutions.</b> Pour <a href="#eco-acemoglu">Daron Acemoglu</a> et James Robinson, les réformes de marché échouent quand elles sont captées par une élite qui garde le pouvoir politique. À leurs yeux, ce sont les <a href="#c-institutions-inclusives">institutions inclusives</a>, qui protègent les droits de tous et limitent le pouvoir des puissants, qui permettent un développement durable. Les privatisations russes en offrent un contre-exemple.</p>
<p><b>Le diagnostic pays par pays.</b> L’économiste turc Dani Rodrik, de l’université Harvard, propose avec Ricardo Hausmann et Andrés Velasco de remplacer la liste unique par un diagnostic. Chaque pays a ses propres obstacles à la croissance, le crédit, l’éducation, les infrastructures ou la corruption, et les réformes doivent commencer par celui qui pèse le plus. La Chine, qui a réformé pas à pas en gardant un État très présent, montre selon lui qu’il n’existe pas une seule voie.</p>
<p><b>Le FMI a lui-même changé.</b> En 2012, le FMI a reconnu que les contrôles des mouvements de capitaux pouvaient être utiles dans certaines circonstances. En 2016, des économistes de son département de recherche ont publié un article remarqué, « Le néolibéralisme a-t-il été survendu ? ». Ils y saluaient certes les gains du commerce, des investissements directs étrangers et de nombreuses privatisations, mais concluaient que la libéralisation des capitaux à court terme et l’austérité avaient parfois augmenté les inégalités sans apporter la croissance promise.</p>
${figApres}
${table(["Ce que les faits ont tranché", "Ce qui reste ouvert"], [
  ["La discipline budgétaire et monétaire a vaincu l’inflation en Amérique latine dans les années 1990.", "Les réformes de marché ont-elles accéléré la croissance à long terme, et de combien ?"],
  ["La libéralisation rapide des capitaux à court terme a rendu plusieurs pays très vulnérables aux crises financières.", "Faut-il réformer vite et tout à la fois, ou pas à pas comme la Chine ?"],
  ["Une monnaie liée au dollar et surévaluée, sans possibilité d’ajuster, a mené l’Argentine à la crise de 2001-2002.", "Le protectionnisme ciblé peut-il encore aider un pays pauvre à s’industrialiser aujourd’hui ?"]
])}

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["1975", "Les « Chicago Boys » prennent en main l’économie chilienne."],
  ["1980", "La Banque mondiale lance ses premiers prêts d’ajustement structurel."],
  ["1982", "Crise de la dette en Amérique latine."],
  ["1985", "Thérapie de choc en Bolivie."],
  ["1987", "Rapport de l’UNICEF pour un « ajustement à visage humain »."],
  ["Novembre 1989", "John Williamson présente les dix points du « consensus de Washington »."],
  ["1990", "Thérapie de choc en Pologne."],
  ["Avril 1991", "Loi de convertibilité en Argentine, 1 peso pour 1 dollar."],
  ["1er janvier 1994", "Entrée en vigueur de l’ALENA."],
  ["Décembre 1994", "Crise « tequila » au Mexique."],
  ["1997-1998", "Crise asiatique, puis crise russe."],
  ["Janvier 1999", "Dévaluation brésilienne."],
  ["Décembre 2001", "Corralito, émeutes et défaut de l’Argentine."],
  ["2002", "Fin de la convertibilité. Stiglitz publie <i>La Grande Désillusion</i>."],
  ["2012", "Le FMI admet que les contrôles de capitaux peuvent être utiles."]
])}

<h3>S’exercer</h3>
${exo(1, "Baisser les droits de douane · découverte", `<p>Un pays importe des machines qui coûtent 10 000 dollars à l’étranger. Il prélève des droits de douane de 40 %. Un fabricant national produit les mêmes machines pour 13 000 dollars.</p>
<ol><li>Combien coûte une machine importée, droits compris ? À qui l’acheteur s’adresse-t-il ?</li><li>Le droit de douane baisse à 10 %. Combien coûte maintenant la machine importée ? Que doit faire le fabricant national ?</li><li>Qui gagne à cette baisse ? Qui peut y perdre ?</li><li>Pourquoi le consensus de Washington recommandait-il cette baisse ? Quelle objection peut-on faire ?</li></ol>`,
`<ol><li>10 000 × 1,40 = <b>14 000 dollars</b>. L’acheteur choisit le fabricant national, à <b>13 000 dollars</b>.</li><li>10 000 × 1,10 = <b>11 000 dollars</b>. Le fabricant national doit baisser son prix sous 11 000 dollars, en devenant plus efficace, ou il perd ses clients.</li><li>Les entreprises qui achètent des machines gagnent, car elles produisent à moindre coût, et leurs clients aussi. Le fabricant national et ses salariés peuvent perdre, s’il ne parvient pas à baisser ses coûts. L’État perd aussi des recettes de douane.</li><li>Selon l’idée d’avantage comparatif, chaque pays gagne à se spécialiser dans ce qu’il produit le mieux et à acheter le reste. On peut objecter qu’une industrie naissante a besoin de temps pour devenir compétitive, et qu’une ouverture trop rapide peut la faire disparaître avant. C’est l’argument de Ha-Joon Chang.</li></ol>`)}
${exo(2, "La caisse d’émission argentine · intermédiaire", `<p>En 1991, la loi de convertibilité fixe 1 peso pour 1 dollar. Dans une version simplifiée de la règle, la banque centrale doit détenir au moins un dollar de réserves pour chaque peso de base monétaire, les billets et les réserves des banques.</p>
<ol><li>La base monétaire vaut 12 milliards de pesos. Quelles réserves en dollars la banque centrale doit-elle avoir au minimum ?</li><li>Des investisseurs étrangers apportent 2 milliards de dollars et les échangent contre des pesos. Que devient la base monétaire ? Et si, plus tard, 3 milliards de dollars quittent le pays ?</li><li>Pourquoi ce système empêche-t-il l’État de financer son déficit par la création de monnaie ? Comment doit-il alors le financer ?</li><li>Entre avril 1991 et la fin de 2001, les prix ont augmenté d’environ 60 % en Argentine et de 30 % aux États-Unis, sans que le taux de change bouge. Les produits argentins sont-ils devenus plus chers ou moins chers par rapport aux produits américains ? D’environ combien ?</li></ol>`,
`<ol><li>Au moins <b>12 milliards de dollars</b>.</li><li>La base monétaire augmente de 2 milliards de pesos, à <b>14 milliards</b>. Si 3 milliards de dollars sortent, elle baisse de 3 milliards, à <b>11 milliards</b>. La quantité de monnaie dépend des entrées et sorties de dollars, pas des décisions de la banque centrale. Quand les capitaux partent, la monnaie se raréfie et les taux montent.</li><li>La banque centrale ne peut émettre un peso que si elle reçoit un dollar. Elle ne peut donc pas prêter à l’État en créant de la monnaie. L’État doit financer son déficit par l’impôt ou par l’emprunt, en Argentine surtout en dollars à l’étranger. C’est ce qui a fait monter la dette extérieure.</li><li>Les produits argentins sont devenus <b>plus chers</b>. Leur prix relatif vaut 1,60 ÷ 1,30 = environ <b>1,23</b>, soit environ 23 % de plus. Le taux de change réel s’est apprécié, ce qui a pénalisé les exportations argentines.</li></ol>`)}
${exo(3, "Dévaluer avec une dette en dollars · avancé", `<p>En 2001, la dette publique argentine vaut environ 140 milliards de dollars. Le PIB vaut 268 milliards de pesos, soit 268 milliards de dollars au taux de 1 pour 1. Pour simplifier, on suppose que toute la dette est en dollars.</p>
<ol><li>Calculez la dette en pour cent du PIB en 2001.</li><li>En 2002, le peso passe à environ 3,5 pesos pour un dollar, et le PIB, exprimé en pesos, augmente de 15 % malgré la récession, à cause de l’inflation. Que vaut maintenant la dette, en pesos et en pour cent du PIB, sans nouvel emprunt ?</li><li>Pourquoi cette « dette en monnaie étrangère » rendait-elle la sortie de la convertibilité si coûteuse ? Les économistes Barry Eichengreen et Ricardo Hausmann ont appelé ce problème le « péché originel ». Expliquez cette expression.</li><li>Quelles autres solutions l’Argentine aurait-elle pu choisir à la fin des années 1990 ? Donnez au moins deux options et leur principal inconvénient.</li></ol>`,
`<ol><li>140 ÷ 268 = environ <b>52 %</b> du PIB.</li><li>La dette vaut 140 × 3,5 = <b>490 milliards de pesos</b>. Le PIB vaut 268 × 1,15 = environ 308 milliards de pesos. La dette atteint 490 ÷ 308 = environ <b>159 % du PIB</b>. Elle a triplé en proportion du PIB, sans un seul nouvel emprunt.</li><li>Quand un pays doit en dollars, une dévaluation gonfle d’un coup sa dette exprimée en monnaie nationale, alors que ses revenus restent en monnaie nationale. Le « péché originel » désigne l’incapacité de beaucoup de pays émergents à emprunter à l’étranger dans leur propre monnaie. Ils doivent emprunter en dollars, et cette dette les rend fragiles face à toute baisse de leur monnaie. Le mot de péché souligne qu’il ne s’agit pas d’une faute du pays lui-même, mais d’un trait du système financier mondial.</li><li>Dévaluer plus tôt, vers 1998-1999, quand la dette était plus faible, au prix d’une perte de confiance et d’un retour de l’inflation. Adopter complètement le dollar, la dollarisation, qui supprime le risque de dévaluation mais aussi toute politique monétaire. Réduire fortement les dépenses et baisser les salaires pour regagner en compétitivité, la « dévaluation interne », très douloureuse en pleine récession. Restructurer la dette plus tôt, avec l’aide du FMI.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-co2-tarif-effets">sur les effets d’un droit de douane</a>, <a href="#ex-co2-change-reel">sur le taux de change réel</a> et <a href="#ex-co3-red-libre-echange">sur le libre-échange</a>, ainsi que le simulateur de l’avantage comparatif, prolongent ce sujet.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>John Williamson, « What Washington Means by Policy Reform », dans John Williamson (dir.), <i>Latin American Adjustment: How Much Has Happened?</i>, Institute for International Economics, 1990 (${src("https://www.piie.com/commentary/speeches-papers/what-washington-means-policy-reform", "lire")}).</li>
<li>John Williamson, « A Short History of the Washington Consensus », conférence de Barcelone, 2004 (${src("https://www.piie.com/publications/papers/williamson0904-2.pdf", "lire")}).</li>
<li>Joseph E. Stiglitz, <i>La Grande Désillusion</i>, Fayard, 2002 (<i>Globalization and Its Discontents</i>, Norton, 2002).</li>
<li>Dani Rodrik, « Goodbye Washington Consensus, Hello Washington Confusion? », <i>Journal of Economic Literature</i>, vol. 44, n° 4, 2006.</li>
<li>Ha-Joon Chang, <i>Kicking Away the Ladder</i>, Anthem Press, 2002.</li>
<li>Kevin Grier et Robin Grier, « The Washington Consensus Works: Causal Effects of Reform, 1970-2015 », <i>Journal of Comparative Economics</i>, vol. 49, n° 1, 2021.</li>
<li>Antoni Estevadeordal et Alan M. Taylor, « Is the Washington Consensus Dead? Growth, Openness, and the Great Liberalization, 1970s-2000s », <i>Review of Economics and Statistics</i>, vol. 95, n° 5, 2013.</li>
<li>Ricardo Hausmann, Dani Rodrik et Andrés Velasco, « Growth Diagnostics », Harvard Kennedy School, 2005.</li>
<li>Nora Lustig, Luis F. López-Calva et Eduardo Ortiz-Juárez, « Deconstructing the Decline in Inequality in Latin America », Banque mondiale, document de travail n° 6552, 2013.</li>
<li>Daron Acemoglu et James A. Robinson, <i>Prospérité, puissance et pauvreté. Pourquoi certains pays réussissent mieux que d’autres</i>, Markus Haller, 2015.</li>
<li>Jonathan D. Ostry, Prakash Loungani et Davide Furceri, « Neoliberalism: Oversold? », <i>Finance &amp; Development</i>, FMI, juin 2016 (${src("https://www.imf.org/external/pubs/ft/fandd/2016/06/ostry.htm", "lire")}).</li>
<li>FMI, « The Liberalization and Management of Capital Flows: An Institutional View », 2012.</li>
<li>Giovanni Andrea Cornia, Richard Jolly et Frances Stewart (dir.), <i>Adjustment with a Human Face</i>, UNICEF et Oxford University Press, 1987.</li>
<li>Barry Eichengreen et Ricardo Hausmann, « Exchange Rates and Financial Fragility », NBER, document de travail n° 7418, 1999.</li>
<li>Paul Blustein, <i>And the Money Kept Rolling In (and Out)</i>, PublicAffairs, 2005.</li>
<li>Instituto Nacional de Estadística y Censos (INDEC) et Banque mondiale, indice des prix à la consommation de l’Argentine, séries historiques.</li>
</ul>

${retenir([
  "En 1989, John Williamson résume en dix points les réformes que Washington recommande à l’Amérique latine : stabiliser, laisser jouer les prix, ouvrir et laisser faire le marché.",
  "Ces réformes répondent à la crise de la dette et à l’hyperinflation. Dans les années 1990, elles sont appliquées dans une grande partie du monde en développement, souvent comme condition des prêts du FMI et de la Banque mondiale.",
  "L’inflation est vaincue presque partout. La croissance, elle, reste décevante, les inégalités ne baissent pas et plusieurs privatisations profitent à quelques-uns.",
  "La libéralisation rapide des capitaux, absente de la liste d’origine, a rendu les pays vulnérables. Les crises du Mexique, de l’Asie, de la Russie et de l’Argentine l’ont montré.",
  "Aujourd’hui, beaucoup d’économistes jugent les réformes de marché utiles mais insuffisantes sans institutions solides, protection sociale et diagnostic propre à chaque pays."
], `les notions <a href="#c-avantage-comparatif">avantage comparatif</a>, <a href="#c-institutions-inclusives">institutions inclusives</a>, <a href="#c-taux-de-change">taux de change</a>, <a href="#c-choix-public">choix public</a> et <a href="#c-rente">rente</a>, et les grands tournants <a href="#t-dette-1982">sur la crise de la dette de 1982</a>, <a href="#t-thatcher-reagan">sur Thatcher et Reagan</a> et <a href="#t-bretton-woods">sur Bretton Woods</a>.`)}
`
  };
})();
