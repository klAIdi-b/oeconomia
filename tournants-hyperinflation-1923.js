/* Œconomia, grands tournants : l’hyperinflation allemande de 1923, et ses héritières (11.12.2026).
   Sujet complet, chargé à la demande (table TOURNANTS de chargement.js). Fiche de crise dans chronique.js (id « weimar »). Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (n° 74). */
(function () {
  const { T, S, M, fig, arrow } = OEC.pfx;
  const essentiel = (pts) => `<div class="essentiel"><span>L’essentiel</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const exo = (n, titre, enonce, corrige) => `<div class="exo-t"><b class="exo-n">Exercice ${n} · ${titre}</b>${enonce}<details class="corrige"><summary>Voir le corrigé</summary>${corrige}</details></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const B = (c) => `style="fill:${c}; font:700 12.5px Geist, sans-serif"`;

  /* Glossaire de secours */
  const G = OEC.glossaire = OEC.glossaire || {};
  const g = (k, nom, def) => { if (!G[k]) G[k] = [nom, def]; };
  g("banque-centrale", "Banque centrale", "Institution qui émet la monnaie d’un pays et veille à sa valeur, par exemple la Réserve fédérale aux États-Unis, la Bundesbank en Allemagne ou la Banque nationale suisse.");
  g("masse-monetaire", "Masse monétaire", "Quantité totale de monnaie en circulation dans un pays, billets et dépôts en banque.");
  g("inflation", "Inflation", "Hausse générale et durable des prix. Avec la même somme d’argent, on achète moins de choses.");
  g("hyperinflation", "Hyperinflation", "Inflation devenue incontrôlable. Selon la définition de l’économiste Phillip Cagan (1956), elle commence le mois où les prix montent de plus de 50 % et s’achève quand ils restent sous ce seuil pendant un an.");
  g("deficit-public", "Déficit public", "Écart entre les dépenses de l’État et ses recettes (impôts, taxes) sur une année. Il doit être financé par l’emprunt ou, dans les cas extrêmes, par la création de monnaie.");
  g("seigneuriage", "Seigneuriage", "Ressource que l’État tire de la création de monnaie. Les billets coûtent presque rien à imprimer, mais permettent de payer des biens et des salaires. Le mot vient du droit qu’avaient les seigneurs de battre monnaie.");
  g("vitesse-circulation", "Vitesse de circulation de la monnaie", "Nombre de fois qu’un même billet sert à payer quelque chose au cours d’une année. Quand on craint que la monnaie perde sa valeur, on la dépense vite et cette vitesse augmente.");
  g("reparations", "Réparations", "Sommes que l’Allemagne doit verser aux Alliés après la Première Guerre mondiale, en vertu du traité de Versailles (1919), pour compenser les dommages de guerre.");
  g("mark-or", "Mark-or", "Unité de compte égale à la valeur du mark d’avant 1914, quand il était convertible en or (environ 4,2 marks pour un dollar). Les réparations étaient fixées en marks-or pour ne pas fondre avec l’inflation.");
  g("devise", "Devise", "Monnaie d’un autre pays, vue depuis le sien. Pour une entreprise suisse, le dollar et l’euro sont des devises.");
  g("dollarisation", "Dollarisation", "Situation où un pays utilise le dollar, ou une autre monnaie étrangère, à la place de sa propre monnaie, soit par décision de l’État, soit parce que la population n’a plus confiance dans la monnaie nationale.");
  g("effet-tanzi", "Effet Olivera-Tanzi", "Perte de valeur des impôts quand l’inflation est forte. Entre le moment où l’impôt est fixé et celui où il est payé, les prix ont monté, et l’État reçoit une somme qui ne vaut presque plus rien. Son déficit se creuse.");
  g("balance-paiements", "Balance des paiements", "Relevé de tout ce qu’un pays paie à l’étranger et reçoit de l’étranger en un an (marchandises, services, revenus, prêts, investissements). Un déficit signifie que plus d’argent sort qu’il n’en entre, à financer par des réserves ou des emprunts.");
  g("etalon-change-or", "Étalon de change-or", "Système où les banques centrales gardent en réserve, à côté de l’or, des devises elles-mêmes convertibles en or, comme la livre ou le dollar.");
  g("bons-tresor", "Bons du Trésor", "Reconnaissances de dette de l’État à quelques mois. Quand la banque centrale les achète en créant des billets, elle finance directement l’État.");
  g("mmt", "Théorie monétaire moderne", "Courant de pensée, en anglais Modern Monetary Theory (MMT), selon lequel un État qui émet sa propre monnaie ne peut pas faire faillite dans cette monnaie. La vraie limite de ses dépenses serait l’inflation, quand l’économie ne peut plus produire davantage.");

  /* =====================================================================
     Figure 1. Le mark face au dollar, 1914-1923 (échelle logarithmique)
     Moyennes mensuelles à Berlin, Statistisches Reichsamt, Zahlen zur Geldentwertung in Deutschland 1914 bis 1923 (1925).
     ===================================================================== */
  const MARK = [[1914.54, 4.2], [1918.87, 7.43], [1919.96, 46.77], [1920.04, 64.8], [1920.96, 73], [1921.96, 191.8], [1922.54, 493.2], [1922.96, 7589],
    [1923.04, 17972], [1923.12, 27918], [1923.21, 21190], [1923.29, 24457], [1923.37, 47670], [1923.46, 109996], [1923.54, 353412], [1923.62, 4620455],
    [1923.71, 98860000], [1923.79, 25260208000], [1923.87, 2193600000000], [1923.96, 4200000000000]];
  const figMark = fig(352, (() => {
    const L = 128, R = 620, top = 52, base = 300, X = (a) => L + (a - 1914) * (R - L) / 10, Y = (v) => base - Math.log10(v) * (base - top) / 13;
    let s = `<text x="20" y="24" ${T}>Combien de marks pour un dollar ? De 4,2 à 4 200 milliards</text>`;
    const lab = ["1", "10", "100", "1 000", "10 000", "100 000", "1 million", "10 millions", "100 millions", "1 milliard", "10 milliards", "100 milliards", "1 000 milliards", "10 000 milliards"];
    for (let k = 0; k <= 13; k++) s += `<line x1="${L}" y1="${Y(10 ** k)}" x2="${R}" y2="${Y(10 ** k)}" style="stroke:var(--line); stroke-width:${k ? 0.8 : 1.5}"/>` + (k % 2 === 0 ? `<text x="${L - 6}" y="${Y(10 ** k) + 4}" text-anchor="end" ${M}>${lab[k]}</text>` : "");
    for (let a = 1914; a <= 1924; a += 2) s += `<text x="${X(a)}" y="${base + 18}" text-anchor="middle" ${M}>${a}</text>`;
    s += `<polyline points="${MARK.map(([a, v]) => `${X(a).toFixed(1)},${Y(v).toFixed(1)}`).join(" ")}" style="fill:none; stroke:var(--serial); stroke-width:2.5"/>`;
    MARK.forEach(([a, v]) => { s += `<circle cx="${X(a).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="2.6" style="fill:var(--serial)"><title>${v.toLocaleString("fr-CH")} marks</title></circle>`; });
    const note = (a, v, t, dx, dy, anchor) => `<line x1="${X(a)}" y1="${Y(v)}" x2="${X(a) + dx}" y2="${Y(v) + dy + (dy < 0 ? 4 : -12)}" style="stroke:var(--ink-soft)"/><text x="${X(a) + dx}" y="${Y(v) + dy}" text-anchor="${anchor}" style="fill:var(--ink); font:600 11px Geist, sans-serif">${t}</text>`;
    s += note(1914.54, 4.2, "juillet 1914 : 4,2", 4, -30, "start");
    s += note(1918.87, 7.43, "fin de la guerre : 7,4", 0, -34, "middle");
    s += note(1921.96, 191.8, "fin 1921 : 192", -20, -40, "end");
    s += note(1923.04, 17972, "janvier 1923, la Ruhr : 18 000", -30, -26, "end");
    s += note(1923.96, 4200000000000, "cours fixé le 20 novembre 1923 : 4 200 milliards", -20, 4, "end");
    s += `<text x="${R}" y="44" text-anchor="end" ${M}>marks pour 1 dollar, échelle logarithmique</text>`;
    return s;
  })(), "Moyennes mensuelles du cours du dollar à Berlin, en marks. Sur cette échelle, chaque ligne horizontale vaut dix fois la précédente. Le cours est fixé le 20 novembre 1923 à 4 200 milliards de marks. Source : Statistisches Reichsamt, <i>Zahlen zur Geldentwertung in Deutschland 1914 bis 1923</i>, Berlin, 1925, repris par Carl-Ludwig Holtfrerich, <i>Die deutsche Inflation 1914-1923</i>, 1980.", "Graphique en échelle logarithmique : le cours du dollar en marks monte lentement de 1914 à 1921, puis s’envole en 1922 et 1923 jusqu’à 4 200 milliards");

  /* =====================================================================
     Figure 2. La spirale de l’hyperinflation
     ===================================================================== */
  const figSpirale = fig(380, (() => {
    const box = (x, y, w, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="54" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" ${B("var(--ink)")}>${t}</text><text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" ${S}>${sub}</text>`;
    let s = `<text x="20" y="24" ${T}>La spirale : chaque étape nourrit la suivante</text>`;
    s += box(185, 44, 270, "L’État dépense plus qu’il ne perçoit", "réparations, salaires, résistance passive", "var(--serial)");
    s += box(400, 132, 230, "La banque centrale imprime", "elle achète les bons du Trésor", "var(--serial)");
    s += box(400, 232, 230, "Les prix montent", "plus de billets pour autant de biens", "var(--serial)");
    s += box(185, 312, 270, "On se débarrasse vite de l’argent", "achats immédiats, devises, biens réels", "var(--serial)");
    s += box(10, 232, 230, "Les prix montent encore plus vite", "la vitesse de circulation explose", "var(--serial)");
    s += box(10, 132, 230, "Les impôts ne valent plus rien", "payés avec retard en marks dévalués", "var(--serial)");
    s += arrow(455, 98, 500, 130, "var(--serial)");
    s += arrow(515, 186, 515, 230, "var(--serial)");
    s += arrow(500, 286, 440, 310, "var(--serial)");
    s += arrow(200, 310, 140, 288, "var(--serial)");
    s += arrow(125, 230, 125, 188, "var(--serial)");
    s += arrow(140, 130, 185, 98, "var(--serial)");
    s += `<text x="320" y="200" text-anchor="middle" style="fill:var(--serial); font:700 13px Geist, sans-serif">le déficit se creuse</text><text x="320" y="218" text-anchor="middle" ${S}>il faut imprimer encore plus</text>`;
    return s;
  })(), "Le cercle vicieux de 1922-1923. L’impression de billets fait monter les prix, la fuite devant la monnaie accélère la hausse, et l’inflation détruit la valeur des impôts, ce qui oblige à imprimer davantage. Pour casser la spirale, il faut arrêter de financer l’État par la planche à billets et rendre confiance dans la monnaie. Schéma d’Œconomia.", "Schéma circulaire en six étapes : le déficit mène à l’impression de billets, à la hausse des prix, à la fuite devant la monnaie, à l’accélération des prix et à l’effondrement des recettes fiscales, qui creuse le déficit");

  /* =====================================================================
     Figure 3. Les records : en combien de temps les prix doublent-ils ?
     Hanke et Krus, World Hyperinflations, 2012 (mois du pic).
     ===================================================================== */
  const RECORDS = [
    ["Hongrie, juillet 1946", 15.0, "15 heures"],
    ["Zimbabwe, novembre 2008", 24.7, "24,7 heures"],
    ["Yougoslavie, janvier 1994", 33.8, "1,4 jour"],
    ["Allemagne, octobre 1923", 88.8, "3,7 jours"],
    ["Grèce, octobre 1944", 102.5, "4,3 jours"]
  ];
  const figRecords = fig(250, (() => {
    const L = 200, R = 590, X = (h) => L + h * (R - L) / 110;
    let s = `<text x="20" y="24" ${T}>Au plus fort de la crise, en combien de temps les prix doublent-ils ?</text>`;
    RECORDS.forEach(([p, h, lab], i) => {
      const y = 48 + i * 36, de = p.startsWith("Allemagne");
      s += `<text x="${L - 10}" y="${y + 16}" text-anchor="end" style="fill:var(--ink); font:${de ? 700 : 500} 12px Geist, sans-serif">${p}</text>`;
      s += `<rect x="${L}" y="${y}" width="${X(h) - L}" height="22" rx="3" style="fill:${de ? "var(--serial)" : "var(--plum)"}; opacity:.85"/>`;
      s += `<text x="${X(h) + 6}" y="${y + 16}" style="fill:var(--ink); font:600 11.5px 'Geist Mono', monospace">${lab}</text>`;
    });
    s += `<text x="${L}" y="242" ${S}>Plus la barre est courte, plus la crise est violente.</text>`;
    return s;
  })(), "Temps nécessaire pour que les prix doublent, au mois où l’inflation a été la plus forte dans chaque pays. Le record hongrois de 1946 reste inégalé. Source : Steve H. Hanke et Nicholas Krus, « World Hyperinflations », Cato Institute, document de travail n° 8, 2012.", "Graphique en barres : les prix doublent en 15 heures en Hongrie en 1946, en 24,7 heures au Zimbabwe en 2008, en 1,4 jour en Yougoslavie en 1994, en 3,7 jours en Allemagne en 1923 et en 4,3 jours en Grèce en 1944");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["hyperinflation-1923"] = {
    auteurs: ["keynes", "friedman", "kelton", "mises", "fisher"],
    notions: ["theorie-quantitative", "fonctions-monnaie", "politique-monetaire", "anticipations-rationnelles", "taux-de-change"],
    liens: { questions: ["monnaie"], crises: ["weimar", "law"], lab: 5, tournants: ["etalon-or", "bretton-woods", "plan-marshall", "fin-communisme"] },
    quiz: { theme: "monnaie", quiz: [
      { q: "Selon la définition de Phillip Cagan, à partir de quand parle-t-on d’hyperinflation ?", o: ["Quand les prix augmentent de plus de 100 % en une année", "Quand les prix montent de plus de 50 % en un mois", "Quand la banque centrale imprime plus de billets que l’année d’avant", "Quand la monnaie perd la moitié de sa valeur face au dollar"], c: 1,
        e: "Cagan fixe le seuil à 50 % par mois, soit environ 13 000 % par an. Une inflation de 100 % par an est très forte, mais ce n’est pas encore une hyperinflation. Le nombre de billets et le cours du dollar en sont des signes, pas la définition." },
      { q: "Pourquoi l’inflation creuse-t-elle le déficit de l’État allemand en 1923 ?", o: ["Les impôts payés avec retard ne valent presque plus rien", "Les taux d’intérêt de la dette publique s’envolent", "Les réparations sont fixées en marks papier", "Les fonctionnaires sont payés deux fois par jour"], c: 0,
        e: "C’est l’effet Olivera-Tanzi. L’impôt est fixé en marks, puis payé des semaines plus tard, quand les prix ont été multipliés. Les réparations, elles, étaient fixées en marks-or, et payer les fonctionnaires plus souvent ne change pas le montant réel de leur salaire." },
      { q: "En 1923, un fonctionnaire allemand reçoit son salaire. Que fait-il, s’il est prudent ?", o: ["Il le place sur un compte d’épargne pour toucher des intérêts", "Il le garde en billets pour profiter de la baisse des prix à venir", "Il le dépense aussitôt, avant que les prix ne montent encore", "Il le prête à l’État, qui garantit sa valeur en marks-or"], c: 2,
        e: "Les prix doublent en quelques jours. Chaque heure passée avec des marks en poche fait perdre du pouvoir d’achat. Chacun dépense tout de suite, ce qui accélère la hausse des prix. Les intérêts de l’épargne étaient très inférieurs à l’inflation." },
      { q: "Qu’est-ce qui a permis d’arrêter l’hyperinflation allemande à la fin de 1923 ?", o: ["Une forte baisse des taux d’intérêt pour relancer le crédit", "La fin de l’occupation de la Ruhr, obtenue dès l’été 1923", "Le retour immédiat de la convertibilité du mark en or", "Une monnaie nouvelle et l’arrêt de la planche à billets"], c: 3,
        e: "Le rentenmark, créé le 15 novembre 1923, est émis en quantité limitée, et la banque centrale cesse de prêter à l’État, qui réduit ses dépenses. La confiance revient presque aussitôt. L’occupation de la Ruhr ne prend fin qu’en 1925, et le mark ne redevient convertible en or qu’en 1924." },
      { q: "Qui a été le grand perdant de l’hyperinflation allemande ?", o: ["Les industriels endettés auprès des banques", "Les épargnants qui détenaient des obligations", "L’État, dont la dette intérieure a augmenté", "Les propriétaires de terres agricoles hypothéquées"], c: 1,
        e: "L’inflation efface la valeur de tout ce qui est fixé en marks. Les épargnants, les retraités et les rentiers perdent tout, tandis que les débiteurs, dont l’État et beaucoup d’industriels, remboursent leurs dettes avec une monnaie qui ne vaut plus rien." }
    ]},
    decouvrir: { crise: "weimar", quiz: [2, 3, 4], html: `
<h3>Courir plus vite que les prix</h3>
<p>Berlin, octobre 1923. Un ouvrier reçoit sa paie à midi et ne prend pas le temps de manger. Il court au magasin, car le pain coûtera plus cher ce soir. Dans certaines entreprises, on verse le salaire deux fois par jour. S’il attendait une semaine avant de faire ses courses, son argent aurait perdu près des trois quarts de sa valeur.</p>
<p>Au plus fort de la crise, les prix doublent en moins de quatre jours. En 1914, un dollar valait 4,2 marks ; en novembre 1923, il en vaut 4 200 milliards. C’est ce que l’on appelle une <b>hyperinflation</b>. Les prix montent si vite que plus personne ne veut de la monnaie.</p>
${figMark}
<h3>Une guerre à crédit</h3>
<p>Tout commence en 1914. Pour payer la guerre, l’Allemagne emprunte et imprime des billets au lieu d’augmenter beaucoup les impôts. Elle compte sur la victoire pour présenter la facture aux vaincus. Or, le vaincu, c’est elle. Il lui faut désormais verser des pensions aux veuves et aux invalides, et payer des réparations à la France et à la Belgique. Comme les impôts n’y suffisent pas, l’État continue d’emprunter à la banque centrale, qui fabrique la monnaie dont il a besoin.</p>
<p>Au début, beaucoup s’en accommodent. Les produits allemands se vendent bien à l’étranger, puisqu’ils y sont bon marché, et le travail ne manque pas. Puis, en juin 1922, le ministre Walther Rathenau est assassiné, et la confiance se brise. Chacun cherche à échanger ses marks contre des dollars.</p>
<h3>La machine s’emballe</h3>
<p>En janvier 1923, la France et la Belgique occupent la Ruhr, la région du charbon et de l’acier, pour se payer directement. À l’appel du gouvernement, les ouvriers cessent le travail, et l’État continue de verser leur salaire. Avec quel argent ? Avec des billets neufs. Plus de cent imprimeries tournent jour et nuit.</p>
<p>À partir de là, la peur fait le reste. Comme personne ne veut garder ses marks, tout le monde les dépense aussitôt, et les prix montent encore plus vite. L’État est pris à son propre piège. Les impôts lui arrivent avec des semaines de retard et ne valent presque plus rien, si bien qu’il doit imprimer davantage.</p>
<h3>Ceux qui ont tout perdu</h3>
<p>Les plus durement touchés sont ceux qui avaient été prudents. Une famille qui avait économisé toute sa vie, ou prêté son argent à l’État pendant la guerre, se retrouve sans rien. Celle qui avait acheté une ferme à crédit rembourse au contraire sa dette avec quelques billets sans valeur. L’État lui-même voit disparaître ce qu’il devait à ses citoyens.</p>
<h3>Un arrêt presque soudain</h3>
<p>Le 15 novembre 1923, l’Allemagne met en circulation une nouvelle monnaie, le rentenmark, en quantité strictement limitée. La banque centrale cesse de financer l’État, qui supprime des postes et relève les impôts. En quelques semaines, les prix se calment. Le remède fait mal, puisque le chômage reste élevé tout l’hiver, mais il agit.</p>
<p>Pour Milton <a href="#eco-friedman">Friedman</a>, cette histoire montre que l’inflation vient de la création de monnaie. D’autres économistes rappellent que la production de la Ruhr s’était effondrée, et qu’il y avait donc moins de choses à acheter. On entend aussi que l’hyperinflation a porté Hitler au pouvoir. Le chemin a été plus long. En 1928, les nazis n’obtiennent encore qu’environ 3 % des voix, et leur percée vient surtout avec la <a href="#dc-krach-1929">crise de 1929</a>.</p>
<h3>À retenir</h3>
<p>Une hyperinflation naît quand un État paie ses dépenses en créant de la monnaie et que la population n’a plus confiance en elle. Elle ruine d’abord ceux qui avaient épargné, et elle s’arrête quand la monnaie redevient rare et crédible.</p>
` },
    html: `
${essentiel([
  "Un dollar valait 4,2 marks en 1914 ; en novembre 1923, il en vaut 4 200 milliards. Au plus fort de la crise, en octobre 1923, les prix allemands doublent tous les quatre jours environ. C’est l’<dfn data-g=\"hyperinflation\">hyperinflation</dfn> la plus célèbre de l’histoire.",
  "Sa cause directe est simple : l’État allemand paie ses dépenses en faisant imprimer des billets. Il le fait depuis la guerre de 1914-1918, puis pour payer les réparations exigées par les vainqueurs et, en 1923, pour financer la résistance à l’occupation de la Ruhr.",
  "La hausse des prix s’emballe quand chacun cherche à se débarrasser de sa monnaie au plus vite. Or, l’inflation détruit aussi la valeur des impôts, ce qui oblige à imprimer encore plus.",
  "Elle s’arrête pourtant en quelques semaines, en novembre 1923, avec une monnaie nouvelle, le rentenmark, émise en quantité limitée, et l’arrêt du financement de l’État par la banque centrale.",
  "Elle ruine les épargnants et marque durablement la société allemande. D’autres pays ont connu pire depuis, comme la Hongrie en 1946, le Zimbabwe en 2008 ou le Venezuela à la fin des années 2010."
])}

<h3>Qu’est-ce qu’une hyperinflation ?</h3>
<p>Imaginons un café à 3 francs. Un an plus tard, le même café en coûte près de 400. C’est ce qui arrive quand les prix montent de 50 % par mois, car ils sont alors multipliés par 130 en une année. Avec une <dfn data-g="inflation">inflation</dfn>, c’est-à-dire une hausse générale et durable des prix, de 2 % par an, comme celle que visent la plupart des banques centrales, nous ne remarquons presque rien ; à 10 % par an, nous nous inquiétons. Une hyperinflation, c’est un autre monde.</p>
<p>Mais où commence-t-il ? En 1956, l’économiste américain Phillip Cagan en a donné la définition qui fait encore référence : une hyperinflation commence le mois où les prix montent de plus de 50 %, et s’achève quand ils restent sous ce seuil pendant un an.</p>
<p>À ce rythme, la monnaie cesse de remplir ses <a href="#c-fonctions-monnaie">fonctions</a>, l’une après l’autre. Elle ne permet plus de garder de la valeur, puisqu’elle en perd chaque jour ; elle ne sert plus à mesurer les prix, puisque ceux-ci changent d’heure en heure. Elle finit même par ne plus servir à payer, car les commerçants la refusent. On en revient alors au troc, ou on se tourne vers une monnaie étrangère.</p>
<p>Heureusement, les hyperinflations sont rares. L’économiste Steve Hanke et ses coauteurs en ont recensé une soixantaine dans l’histoire, presque toutes au XXe siècle, souvent après une guerre, une révolution ou l’effondrement d’un régime. Et elles ont presque toujours la même origine : un État qui ne peut plus financer ses dépenses par l’impôt ou l’emprunt les fait payer par sa <dfn data-g="banque-centrale">banque centrale</dfn>, qui crée de la monnaie.</p>

<h3>1914-1918, une guerre payée à crédit</h3>
<p>Avant 1914, le mark est convertible en or (voir le grand tournant <a href="#t-etalon-or">sur l’étalon-or</a>), et un dollar vaut 4,2 marks. Mais cela va changer dès les premiers jours de la guerre. Le 4 août 1914, l’Allemagne suspend la convertibilité, si bien que la Reichsbank, la banque centrale, peut désormais émettre des billets sans les garantir par de l’or. Elle a les mains libres.</p>
<p>Reste à payer une guerre qui coûte des sommes immenses. Le gouvernement allemand choisit de ne pas augmenter beaucoup les impôts, car il compte sur la victoire pour faire payer les vaincus, comme l’Allemagne l’avait fait avec la France en 1871. Il emprunte donc. Une partie de l’argent vient de la population, qui souscrit des emprunts de guerre ; le reste passe par la Reichsbank, qui achète les <dfn data-g="bons-tresor">bons du Trésor</dfn> en créant des billets.</p>
<p>À la fin de la guerre, en novembre 1918, la quantité de monnaie en circulation a été multipliée par cinq environ, et les prix ont un peu plus que doublé. Le dollar vaut 7,4 marks, ce qui veut dire que le mark a perdu près de la moitié de sa valeur. La situation n’a pourtant encore rien d’exceptionnel, puisque la France, l’Italie et le Royaume-Uni ont eux aussi connu une forte inflation pendant la guerre.</p>

<h3>Le traité de Versailles et la question des réparations</h3>
<p>L’Allemagne comptait faire payer les vaincus. Or, le vaincu, c’est elle. Le traité de Versailles, signé en juin 1919, la déclare responsable des dommages et l’oblige à verser des <dfn data-g="reparations">réparations</dfn> aux vainqueurs, en premier lieu à la France et à la Belgique, dont le nord a été dévasté. Le montant n’est fixé qu’en mai 1921, par l’état des paiements de Londres : 132 milliards de <dfn data-g="mark-or">marks-or</dfn>, payables sur plusieurs décennies, en argent et en livraisons de charbon, de bois ou de bétail.</p>
<p>Ce chiffre impressionne, mais il est en partie fictif. Les 132 milliards sont en effet divisés en trois tranches, et seules les deux premières, 50 milliards au total, doivent vraiment être payées dans un avenir proche. La troisième ne sera exigée que si l’Allemagne se révèle capable de la payer, ce que personne n’attend vraiment. Concrètement, l’Allemagne doit verser environ 2 milliards de marks-or par an, plus une part de ses exportations.</p>
<p>Cette charge est-elle supportable ? Le débat commence avant même la fixation du montant. En 1919, <a href="#eco-keynes">Keynes</a>, qui a quitté la délégation britannique à Versailles, publie <i>Les Conséquences économiques de la paix</i>, où il juge les exigences des Alliés impossibles à satisfaire et dangereuses pour la paix. Le livre fait sensation. En 1946, l’économiste français Étienne Mantoux lui répond que l’Allemagne aurait pu payer si elle l’avait voulu, comme le montrent les sommes bien plus élevées qu’elle consacrera au réarmement dans les années 1930.</p>
<p>Les historiens d’aujourd’hui jugent en général que les montants réellement exigés étaient lourds, mais pas impossibles, et que le problème était surtout politique. Aucun gouvernement allemand ne pouvait faire voter les impôts nécessaires pour payer les anciens ennemis.</p>
<p>À cela s’ajoute un problème monétaire. Les réparations doivent être payées en or ou en <dfn data-g="devise">devises</dfn>, et pour s’en procurer, l’État allemand doit acheter des dollars ou des livres sur le marché avec des marks. Ces achats massifs font baisser le mark, ce qui renchérit encore le coût des réparations exprimé en marks. Le serpent se mord la queue.</p>

<h3>1919-1922, de l’inflation à la fuite devant le mark</h3>
<p>La jeune république de Weimar hérite d’un État ruiné. Elle doit verser des pensions à des millions d’invalides, de veuves et d’orphelins de guerre, reconstruire, indemniser, et bientôt payer les réparations. Comme les recettes fiscales n’y suffisent pas, le <dfn data-g="deficit-public">déficit public</dfn> est couvert de la même manière que pendant la guerre, par la Reichsbank qui achète des bons du Trésor en créant de la monnaie.</p>
<p>Faut-il s’en inquiéter ? Au début, beaucoup y voient plutôt des avantages. Le mark faible rend les produits allemands bon marché à l’étranger, et les entreprises remboursent facilement leurs dettes. Alors que le reste de l’Europe et les États-Unis traversent une sévère récession, l’Allemagne connaît en 1920-1922 un quasi-plein emploi. Certains en profitent largement, à commencer par des industriels comme Hugo Stinnes, qui empruntent massivement pour racheter des usines, des mines et des journaux, sachant qu’ils rembourseront avec une monnaie dévaluée.</p>
<p>Le mark se reprend même entre le printemps 1920 et le printemps 1921. Le dollar, qui valait environ 100 marks en février 1920, retombe à 40 environ en été, puis se tient entre 60 et 75 marks.</p>
<p>Puis la confiance se brise. En août 1921, le ministre Matthias Erzberger, qui avait signé l’armistice, est assassiné par l’extrême droite ; le 24 juin 1922, c’est le tour du ministre des Affaires étrangères Walther Rathenau. Les capitaux fuient, et chacun cherche à échanger ses marks contre des dollars, des francs suisses ou des biens durables. Le dollar passe de 320 marks environ en juin 1922 à plus de 7 000 en décembre. En six mois, son prix a été multiplié par plus de vingt.</p>

<h3>1923, l’année folle</h3>
<p>L’année s’ouvre sur une affaire de bois et de charbon. À la fin de 1922, l’Allemagne a pris du retard dans ses livraisons, et la Commission des réparations constate le manquement. Le 11 janvier 1923, des troupes françaises et belges occupent la Ruhr, cœur industriel de l’Allemagne, pour se payer en nature. Berlin riposte en appelant à la résistance passive : les mineurs, les cheminots et les fonctionnaires de la Ruhr cessent le travail, et l’État continue à les payer.</p>
<p>La production de la région s’effondre, les recettes fiscales aussi, et les dépenses explosent. Pour suivre, la Reichsbank imprime sans limite, au point qu’une trentaine de papeteries et plus de cent imprimeries travaillent jour et nuit pour fournir les billets. En août encore, son président, Rudolf Havenstein, se vante de la capacité d’impression de son institution. En novembre 1923, elle émet des billets de 10 000 milliards de marks, et le plus gros, de 100 000 milliards, sera daté de février 1924.</p>
${figMark}
<p>Comment vit-on dans un pays où l’argent fond entre les doigts ? Les salaires sont versés chaque jour, puis deux fois par jour, et les salariés courent faire leurs achats à la pause de midi avant que les prix ne changent. Les magasins modifient leurs prix plusieurs fois par jour, ou ferment faute de savoir à quel prix vendre. Quant aux paysans, ils refusent de céder leurs récoltes contre des marks, et la nourriture manque dans les villes.</p>
<p>Chacun cherche alors une autre mesure de la valeur. Les prix se fixent en dollars, tandis que des communes et des entreprises impriment leur propre monnaie, parfois indexée sur le prix du seigle ou du charbon. Même affranchir une lettre devient vertigineux. Il en coûte 1 milliard de marks au début de novembre 1923 ; trois semaines plus tard, c’est déjà 20 milliards.</p>
<p>En octobre 1923, au sommet de la crise, les prix augmentent de 29 500 % en un mois, soit 21 % par jour en moyenne. En d’autres termes, ils doublent en moins de quatre jours. Le 20 novembre 1923, le cours du dollar est fixé à 4 200 milliards de marks. C’est mille milliards de fois le cours de 1914.</p>

<h3>Comment les prix s’emballent, pas à pas</h3>
<p>Comment en arrive-t-on là ? Pour comprendre la mécanique, il faut partir de l’équation quantitative de la monnaie, M × V = P × Y (voir la <a href="#c-theorie-quantitative">théorie quantitative</a>). M est la <dfn data-g="masse-monetaire">masse monétaire</dfn>, V la <dfn data-g="vitesse-circulation">vitesse de circulation</dfn>, c’est-à-dire le nombre de fois qu’un billet change de main en un an, P le niveau des prix et Y la production. L’équation dit simplement que la monnaie dépensée (M × V) est égale à la valeur de ce qui est acheté (P × Y). Voyons maintenant les étapes.</p>
<p><b>Première étape, la création de monnaie.</b> L’État a un déficit et le fait financer par la banque centrale, si bien que la masse monétaire M augmente. Encore faudrait-il que la production Y suive. Or, elle ne suit pas en 1923, puisque la Ruhr est paralysée, et il y a donc plus de monnaie pour la même quantité de biens. Les prix P montent.</p>
<p><b>Deuxième étape, la fuite devant la monnaie.</b> Tant que les gens pensent que la hausse des prix est passagère, ils gardent leurs marks, et les prix montent moins vite que la monnaie. Mais quand ils comprennent qu’elle va durer, ils dépensent leurs marks dès qu’ils les reçoivent, pour acheter des biens durables, des devises, de l’or ou des actions. La vitesse de circulation V augmente, et les prix montent alors plus vite que la monnaie. C’est ainsi que les <a href="#c-anticipations-rationnelles">anticipations</a> d’inflation deviennent elles-mêmes une cause d’inflation.</p>
<p>Il en résulte un étrange paradoxe. Comme les prix allemands montent en 1923 beaucoup plus vite que la quantité de billets, ce que tous les billets en circulation permettent d’acheter, leur valeur réelle (M ÷ P), fond de mois en mois. Malgré les milliards de billets, il n’y a jamais assez de monnaie pour faire les achats, et la Reichsbank croit devoir imprimer encore plus.</p>
<p><b>Troisième étape, les impôts fondent.</b> Un impôt sur le revenu est calculé sur les revenus de l’année précédente et payé des mois plus tard. Quand les prix doublent chaque semaine, la somme reçue ne vaut presque plus rien. C’est l’<dfn data-g="effet-tanzi">effet Olivera-Tanzi</dfn>, du nom de deux économistes qui l’ont décrit dans les années 1960 et 1970. En 1923, les impôts ne couvrent plus qu’une petite fraction des dépenses de l’État ; le déficit se creuse, et il faut imprimer davantage.</p>
<p><b>Quatrième étape, le rendement de la planche à billets s’effondre.</b> L’État tire un revenu de la création de monnaie, le <dfn data-g="seigneuriage">seigneuriage</dfn>, car les billets imprimés lui permettent d’acheter des biens réels. Le problème, c’est que plus l’inflation est forte, moins les gens gardent de billets, et moins ce revenu rapporte. Pour obtenir la même ressource réelle, il faut donc imprimer de plus en plus vite. Le seigneuriage ressemble à un impôt sur les billets que les gens gardent en poche, et si l’on n’en garde presque plus, la base de cet impôt disparaît. La spirale n’a plus de fin.</p>
${figSpirale}
<h4>Un exemple chiffré</h4>
<p>Un employé gagne 1 milliard de marks par jour au début d’octobre 1923, alors que les prix augmentent de 21 % par jour. Il est payé le matin. Que se passe-t-il s’il attend le lendemain matin pour faire ses courses ? Avec son salaire, il ne peut plus acheter que 1 ÷ 1,21 = 0,83 de ce qu’il aurait pu acheter la veille, si bien qu’il a perdu 17 % de son pouvoir d’achat en une journée. Et s’il attend une semaine, son salaire ne vaut plus que 1 ÷ 1,21<sup>7</sup> = 0,26 de sa valeur, soit une perte de près des trois quarts. Personne n’attend.</p>
<h4>Le débat de l’époque, la monnaie ou la balance des paiements ?</h4>
<p>À l’époque, pourtant, les dirigeants de la Reichsbank et beaucoup d’économistes allemands ne voyaient pas la création de monnaie comme la cause du mal. Selon eux, les réparations obligeaient à acheter des devises, ce qui faisait baisser le mark. Le mark faible renchérissait à son tour les importations et faisait monter les prix, si bien qu’il fallait plus de billets pour payer ces prix plus élevés. La planche à billets, elle, ne faisait que suivre. Cette thèse, dite de la <dfn data-g="balance-paiements">balance des paiements</dfn>, inverse le sens de la causalité.</p>
<p>L’économiste italien Costantino Bresciani-Turroni, qui a observé la crise sur place pour la Commission des réparations, a montré en 1931 dans <i>Le vicende del marco tedesco</i> (traduit en anglais en 1937) que l’enchaînement allait plutôt dans l’autre sens. Le mark baissait parce que l’État créait de la monnaie pour couvrir son déficit. L’inflation s’est d’ailleurs arrêtée dès que ce financement a cessé, alors que les réparations, elles, restaient dues. C’est aujourd’hui l’explication la plus partagée, même si les deux mécanismes se sont renforcés l’un l’autre.</p>

<h3>Qui gagne, qui perd ?</h3>
<p>L’hyperinflation n’est pas seulement une hausse des prix. C’est un immense transfert de richesse, sans vote ni loi.</p>
<p><b>Les perdants.</b> Tous ceux qui détiennent des sommes fixées en marks perdent tout, à commencer par les épargnants qui avaient un livret ou des emprunts de guerre, puis les retraités, les rentiers, les propriétaires qui louaient à loyer bloqué, les fondations et les universités. La classe moyenne cultivée avait placé ses économies, par patriotisme, en obligations d’État (des prêts à l’État remboursés en marks à date fixe). Elle est ruinée. Les salariés souffrent aussi, car les salaires suivent les prix avec retard : leur pouvoir d’achat chute en 1923, et le chômage s’envole à la fin de l’année, quand les entreprises ne savent plus à quel prix vendre.</p>
<p><b>Les gagnants.</b> À l’inverse, tous ceux qui ont des dettes en marks les voient disparaître. C’est le cas de l’État, d’abord, qui efface toute sa dette intérieure de guerre. C’est aussi celui des propriétaires de terres ou d’immeubles hypothéqués, c’est-à-dire achetés à crédit avec le bien en garantie, qui remboursent leur prêt avec quelques billets sans valeur, et des industriels qui avaient emprunté pour acheter des usines. Quant à ceux qui avaient accès aux devises, comme les exportateurs ou les spéculateurs, ils achètent à bas prix des biens dont les propriétaires doivent se défaire.</p>
<p>Une compensation viendra certes, mais partielle. En 1925, une loi de revalorisation rend aux créanciers hypothécaires 25 % de la valeur en or de leurs créances, et beaucoup moins aux porteurs d’emprunts d’État. Le sentiment d’injustice, lui, reste profond.</p>

<h3>Novembre 1923, un arrêt presque instantané</h3>
<p>Comment arrêter une telle machine ? En août 1923, Gustav Stresemann devient chancelier, et le 26 septembre, il met fin à la résistance passive dans la Ruhr. Restait le plus difficile : arrêter la planche à billets et rendre confiance dans la monnaie.</p>
<p>Le 15 novembre 1923, une monnaie nouvelle est émise, le <b>rentenmark</b>. Faute d’or, elle n’est pas convertible en or ; elle est garantie, en principe, par une hypothèque prélevée sur les terres agricoles et les biens industriels du pays. Cette garantie est surtout symbolique. Ce qui compte, c’est que sa quantité est strictement limitée, à 2,4 milliards de rentenmarks, et que la banque qui l’émet ne peut prêter à l’État qu’un montant plafonné.</p>
<p>Le 20 novembre, le cours est fixé à 1 rentenmark pour 1 000 milliards de marks papier, et le dollar à 4,2 rentenmarks, son cours d’avant-guerre. Le calcul est simple : 4 200 milliards de marks ÷ 1 000 milliards = 4,2 rentenmarks pour un dollar.</p>
<p>Encore fallait-il ne pas recommencer. Le banquier Hjalmar Schacht, nommé commissaire à la monnaie, puis président de la Reichsbank en décembre, tient la ligne, et la Reichsbank cesse de financer l’État. De son côté, le ministre des Finances Hans Luther licencie des centaines de milliers de fonctionnaires, relève les impôts et les indexe sur l’or, c’est-à-dire les calcule en valeur or pour qu’ils ne fondent plus avec l’inflation. Le budget est presque équilibré dès 1924.</p>
<p>L’effet est presque immédiat. En quelques semaines, les prix se stabilisent, et les billets réapparaissent dans les poches, car on accepte de nouveau de garder de la monnaie. En 1924, le plan Dawes rééchelonne les réparations et accorde à l’Allemagne un prêt international de 800 millions de marks-or. Le 30 août 1924, une loi crée le reichsmark, défini en or. L’Allemagne retrouve un <dfn data-g="etalon-change-or">étalon de change-or</dfn>.</p>
<p>La stabilisation a pourtant un prix élevé. Le chômage reste fort pendant l’hiver 1923-1924, et les entreprises qui avaient grandi grâce à l’inflation, comme l’empire de Stinnes, s’effondrent à leur tour. Le pays connaît ensuite quelques années de croissance, financées en partie par des prêts américains.</p>
<p>Un arrêt aussi brutal est-il une exception ? En 1982, l’économiste Thomas Sargent a étudié la fin de quatre grandes hyperinflations des années 1920, en Allemagne, en Autriche, en Hongrie et en Pologne. Dans chaque cas, l’inflation s’est arrêtée d’un coup quand est intervenu un changement de régime crédible, c’est-à-dire des règles nouvelles que le public croit durables : la banque centrale devient indépendante, l’État cesse de lui emprunter et équilibre son budget. Selon Sargent, c’est le changement des anticipations, plus que la baisse progressive de la monnaie, qui casse l’inflation, et le coût a été bien plus faible qu’on ne le craignait. D’autres, comme Elias Wicker (1986), ont montré que le chômage avait pourtant fortement monté après ces stabilisations.</p>

<h3>Les héritières, de Budapest à Caracas</h3>
<p><b>Hongrie, 1945-1946.</b> Le record absolu. Après la Seconde Guerre mondiale, le pays est dévasté, occupé, et doit payer des réparations à l’Union soviétique. En juillet 1946, les prix doublent toutes les 15 heures. Le billet le plus élevé jamais mis en circulation, de 100 trillions (10<sup>20</sup>) de pengő, est émis, puis le forint remplace le pengő le 1er août 1946.</p>
<p><b>Zimbabwe, 2007-2009.</b> Ici, tout commence dans les champs. À partir de 2000, la réforme agraire, qui exproprie les fermes commerciales souvent sans indemnité, fait chuter la production agricole et les exportations. Pour payer ses dépenses, et celles de nombreuses entreprises publiques, l’État se tourne alors vers la banque centrale. En novembre 2008, les prix doublent en 24,7 heures, à peine plus d’une journée, et un billet de 100 000 milliards de dollars zimbabwéens est émis en janvier 2009. Quelques semaines plus tard, le gouvernement autorise l’usage du dollar américain et du rand sud-africain. La monnaie nationale disparaît de fait. C’est la <dfn data-g="dollarisation">dollarisation</dfn>.</p>
<p><b>Venezuela, 2016-2021.</b> Cette fois, trois causes se combinent : le prix du pétrole, qui assure presque toutes les recettes d’exportation, chute ; la production de la compagnie nationale baisse ; la banque centrale, elle, finance le déficit. La banque centrale du Venezuela a publié une hausse des prix de 130 060 % pour l’année 2018, soit des prix multipliés par plus de 1 300 en un an. Comme au Zimbabwe, l’économie se dollarise largement.</p>
${figRecords}
<p>À des époques et sur des continents différents, ces épisodes se ressemblent. Un choc (guerre, occupation, effondrement agricole, chute du pétrole) fait chuter la production ou les recettes de l’État, qui ne peut plus emprunter et fait financer son déficit par la banque centrale. La confiance s’effondre ; la monnaie est fuie, puis remplacée. La sortie, elle aussi, se répète. Dans chaque cas, elle passe par une nouvelle monnaie ou par l’adoption d’une monnaie étrangère, et par la fin du financement monétaire de l’État.</p>

<h3>Ce qu’en disent les économistes aujourd’hui</h3>
<p><b>L’explication dominante.</b> Pour <a href="#eco-friedman">Milton Friedman</a>, « l’inflation est toujours et partout un phénomène monétaire », et les hyperinflations en sont la démonstration la plus spectaculaire. Aucune n’a eu lieu sans création massive de monnaie ; aucune ne s’est arrêtée sans que celle-ci cesse. La plupart des économistes y ajoutent la dimension budgétaire, car si l’État recourt à la planche à billets, c’est qu’il ne peut plus se financer autrement. Sargent et Wallace parlent de domination budgétaire : la banque centrale ne fait plus sa propre politique, elle couvre les besoins de l’État. L’école autrichienne, avec <a href="#eco-mises">Ludwig von Mises</a>, qui a vécu de près l’hyperinflation autrichienne de 1922, insiste quant à elle sur la responsabilité des gouvernements qui contrôlent la monnaie.</p>
<p><b>L’explication par l’offre.</b> Et si l’on prenait le problème par l’autre bout ? Des économistes de la <dfn data-g="mmt">théorie monétaire moderne</dfn>, comme L. Randall Wray, soulignent que ces crises commencent toujours par un effondrement de la production. En 1923, la Ruhr, qui fournissait l’essentiel du charbon et de l’acier, est paralysée ; au Zimbabwe, c’est l’agriculture qui s’effondre. Ils ajoutent que les réparations allemandes étaient dues en or et en devises, pas dans la monnaie du pays.</p>
<p>Pour eux, et pour <a href="#eco-kelton">Stephanie Kelton</a>, une création de monnaie ne devient dangereuse que si l’économie ne peut plus produire, et un pays qui emprunte dans sa propre monnaie ne connaît pas l’hyperinflation tant que sa capacité de production est intacte. Leurs critiques répondent que la création de monnaie reste la condition nécessaire de toutes les hyperinflations connues.</p>
<p><b>La mémoire allemande.</b> L’hyperinflation a laissé en Allemagne une méfiance durable envers l’inflation et la dette publique. La Bundesbank, créée en 1957, en fera sa raison d’être, et l’Allemagne exigera que la Banque centrale européenne soit indépendante et ait pour premier objectif la stabilité des prix.</p>
<p>Faut-il aussi lui attribuer la montée du nazisme ? On lie souvent les deux. Elle a certes ruiné la classe moyenne et miné la confiance dans la république, et Hitler tente un coup d’État à Munich en novembre 1923. Mais les nazis n’obtiennent qu’environ 3 % des voix en 1928, après la stabilisation. Leur percée vient plutôt de la Grande Dépression des années 1930-1932, marquée par la déflation et le chômage de masse. Les historiens voient donc dans l’hyperinflation une cause lointaine, pas directe.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste ouvert"], [
  ["Toutes les hyperinflations connues ont été accompagnées d’une création massive de monnaie pour financer l’État.", "Le choc sur la production est-il une cause au même titre que la monnaie, ou seulement le déclencheur ?"],
  ["Elles se sont arrêtées vite quand le financement monétaire de l’État a cessé et qu’une monnaie nouvelle, en quantité limitée, a inspiré confiance.", "Quel poids exact donner aux réparations dans la crise allemande ? Étaient-elles payables ?"],
  ["Elles transfèrent la richesse des créanciers vers les débiteurs et ruinent l’épargne en monnaie nationale.", "Jusqu’où un État peut-il faire financer son déficit par sa banque centrale sans risquer l’emballement ?"]
])}

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["4 août 1914", "L’Allemagne suspend la convertibilité du mark en or. Un dollar vaut 4,2 marks."],
  ["Novembre 1918", "Armistice. Le dollar vaut 7,4 marks."],
  ["Juin 1919", "Traité de Versailles. Keynes quitte la délégation britannique (son livre paraît en décembre)."],
  ["Mai 1921", "État des paiements de Londres, 132 milliards de marks-or de réparations."],
  ["Août 1921 et juin 1922", "Assassinats d’Erzberger puis de Rathenau. Fuite devant le mark."],
  ["Décembre 1922", "Le dollar vaut plus de 7 000 marks."],
  ["11 janvier 1923", "Occupation de la Ruhr par la France et la Belgique. Résistance passive."],
  ["Août 1923", "Gustav Stresemann devient chancelier."],
  ["26 septembre 1923", "Fin de la résistance passive."],
  ["Octobre 1923", "Sommet de l’hyperinflation, les prix doublent en 3,7 jours."],
  ["8-9 novembre 1923", "Tentative de coup d’État de Hitler à Munich."],
  ["15 novembre 1923", "Création du rentenmark."],
  ["20 novembre 1923", "1 rentenmark = 1 000 milliards de marks ; 1 dollar = 4,2 rentenmarks."],
  ["Août 1924", "Plan Dawes et création du reichsmark, défini en or."],
  ["Juillet 1946", "Record mondial en Hongrie, les prix doublent toutes les 15 heures."],
  ["Novembre 2008", "Sommet de l’hyperinflation au Zimbabwe."],
  ["2018", "Venezuela, 130 060 % d’inflation sur l’année."]
])}

<h3>S’exercer</h3>
${exo(1, "Mesurer une hyperinflation · découverte", `<p>En octobre 1923, les prix allemands doublent environ tous les 3,7 jours.</p>
<ol><li>Combien de fois les prix doublent-ils en 30 jours ? Par combien sont-ils multipliés ?</li><li>Un pain coûte 1 million de marks le 1er octobre. Combien coûte-t-il un mois plus tard ?</li><li>Le seuil de Cagan est de 50 % par mois. En un mois, par combien les prix sont-ils multipliés au seuil de Cagan, et en Allemagne en octobre 1923, où la hausse est de 29 500 % ?</li></ol>`,
`<ol><li>30 ÷ 3,7 = 8,1 doublements, soit environ <b>8</b>. 2<sup>8</sup> = 256. Les prix sont multipliés par environ <b>250</b>.</li><li>Environ <b>250 millions de marks</b>.</li><li>Au seuil de Cagan, les prix sont multipliés par <b>1,5</b> en un mois. En octobre 1923, une hausse de 29 500 % les multiplie par <b>296</b>, soit environ 200 fois plus. Attention, on ne divise pas les pourcentages entre eux, car les hausses se composent.</li></ol>`)}
${exo(2, "L’équation quantitative · intermédiaire", `<p>On utilise M × V = P × Y. Les chiffres sont simplifiés pour l’exemple.</p>
<ol><li>Entre deux mois, la masse monétaire M est multipliée par 10 et la production Y ne change pas. Si la vitesse de circulation V ne change pas, par combien les prix P sont-ils multipliés ?</li><li>En réalité, pendant ce mois, les prix ont été multipliés par 40. Que s’est-il passé pour la vitesse de circulation ? Comment l’expliquer ?</li><li>Le même mois, la production baisse de 20 % à cause de l’occupation de la Ruhr. Par combien la vitesse a-t-elle été multipliée ?</li><li>Pourquoi la Reichsbank pouvait-elle croire qu’il manquait de la monnaie ?</li></ol>`,
`<ol><li>P est multiplié par <b>10</b>, comme M.</li><li>V = P × Y ÷ M. Avec P × 40, Y inchangé et M × 10, V est multipliée par 40 ÷ 10 = <b>4</b>. Les gens dépensent leurs marks quatre fois plus vite, car ils s’attendent à ce que les prix montent encore. C’est la fuite devant la monnaie.</li><li>V = 40 × 0,8 ÷ 10 = <b>3,2</b>. La vitesse est multipliée par 3,2.</li><li>Les prix montaient plus vite que la monnaie. La valeur réelle de tous les billets en circulation (M ÷ P) diminuait, et on manquait de billets pour faire les paiements. La Reichsbank y voyait un manque de monnaie à combler, alors que c’était la conséquence de la fuite devant la monnaie, nourrie par ses propres émissions.</li></ol>`)}
${exo(3, "L’effet Olivera-Tanzi et le seigneuriage · avancé", `<p>Un État fixe en janvier un impôt de 1 000 milliards de marks, payé trois mois plus tard. Les prix augmentent de 100 % par mois.</p>
<ol><li>Que vaut l’impôt, en prix de janvier, au moment où il est payé ?</li><li>Quelle part de sa valeur l’État a-t-il perdue ? Que doit-il faire pour couvrir ses dépenses ?</li><li>Le revenu réel que l’État tire de la planche à billets vaut le taux de croissance de la monnaie multiplié par la valeur réelle des billets que les gens gardent (M ÷ P). Quand la monnaie croît de 100 % par mois, le public garde des billets d’une valeur de 100 millions de marks-or. Quand elle croît de 1 000 % par mois, il n’en garde plus que pour 5 millions (chiffres fictifs). Calculez le seigneuriage dans les deux cas. Que constatez-vous ?</li><li>En novembre 1923, Hans Luther fait calculer et payer les impôts en unités d’or. Pourquoi cette décision est-elle aussi importante que la création du rentenmark ?</li><li>Le Zimbabwe a renoncé en 2009 à sa monnaie pour utiliser le dollar américain. Quel avantage et quel inconvénient cette solution présente-t-elle par rapport à une monnaie nouvelle comme le rentenmark ?</li></ol>`,
`<ol><li>En trois mois, les prix sont multipliés par 2 × 2 × 2 = 8. L’impôt vaut 1 000 ÷ 8 = <b>125 milliards</b> de marks de janvier.</li><li>L’État a perdu <b>87,5 %</b> de la valeur de l’impôt. Pour couvrir ses dépenses, il doit emprunter, ce que personne n’accepte plus, ou faire imprimer des billets, ce qui accélère l’inflation et réduit encore la valeur des impôts suivants. C’est la spirale.</li><li>1 × 100 = <b>100 millions</b>, puis 10 × 5 = <b>50 millions</b> de marks-or. En imprimant dix fois plus vite, l’État obtient deux fois moins. C’est pourquoi la planche à billets ne peut pas financer l’État indéfiniment.</li><li>Calculer l’impôt en or protège sa valeur contre l’inflation. Les recettes réelles remontent aussitôt, le déficit se réduit, et l’État n’a plus besoin de la planche à billets. Sans cela, la nouvelle monnaie aurait été imprimée à son tour pour couvrir le déficit.</li><li>Avantage, le dollar inspire immédiatement confiance, et l’État ne peut plus créer de monnaie pour se financer, même s’il le voulait. Inconvénient, le pays renonce à toute politique monétaire et au seigneuriage. Il ne peut ni baisser ses taux en cas de crise ni dévaluer, et sa banque centrale ne peut plus aider les banques en difficulté. Le rentenmark gardait ces instruments, mais demandait que la confiance soit gagnée par la discipline.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-mo2-weimar">sur Weimar</a>, <a href="#ex-mo3-vitesse">sur la vitesse de circulation</a> et <a href="#ex-mo2-quantitative">sur la théorie quantitative</a> prolongent ce sujet.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Statistisches Reichsamt, <i>Zahlen zur Geldentwertung in Deutschland 1914 bis 1923</i>, Berlin, 1925.</li>
<li>Costantino Bresciani-Turroni, <i>The Economics of Inflation: A Study of Currency Depreciation in Post-War Germany</i>, Allen &amp; Unwin, 1937 (éd. italienne 1931).</li>
<li>Carl-Ludwig Holtfrerich, <i>Die deutsche Inflation 1914-1923</i>, De Gruyter, 1980 ; Gerald D. Feldman, <i>The Great Disorder: Politics, Economics, and Society in the German Inflation, 1914-1924</i>, Oxford University Press, 1993.</li>
<li>Phillip Cagan, « The Monetary Dynamics of Hyperinflation », dans Milton Friedman (dir.), <i>Studies in the Quantity Theory of Money</i>, University of Chicago Press, 1956.</li>
<li>Thomas J. Sargent, « The Ends of Four Big Inflations », dans Robert E. Hall (dir.), <i>Inflation: Causes and Effects</i>, University of Chicago Press, 1982 (${src("https://www.nber.org/chapters/c11452", "lire")}) ; Thomas J. Sargent et Neil Wallace, « Some Unpleasant Monetarist Arithmetic », 1981.</li>
<li>Steve H. Hanke et Nicholas Krus, « World Hyperinflations », Cato Institute, Working Paper n° 8, 2012 (${src("https://www.cato.org/working-paper/world-hyperinflations", "lire")}).</li>
<li>John Maynard Keynes, <i>The Economic Consequences of the Peace</i>, 1919 ; Étienne Mantoux, <i>La Paix calomniée ou les conséquences économiques de M. Keynes</i>, Gallimard, 1946.</li>
<li>Vito Tanzi, « Inflation, Lags in Collection, and the Real Value of Tax Revenue », <i>IMF Staff Papers</i>, 1977.</li>
<li>Sally Marks, « The Myths of Reparations », <i>Central European History</i>, vol. 11, n° 3, 1978.</li>
<li>L. Randall Wray, <i>Modern Money Theory</i>, Palgrave Macmillan, 2012 ; Stephanie Kelton, <i>The Deficit Myth</i>, PublicAffairs, 2020.</li>
<li>Banque centrale du Venezuela, indice national des prix à la consommation, 2018 (publié en mai 2019).</li>
<li>Milton Friedman, <i>Money Mischief: Episodes in Monetary History</i>, Harcourt Brace, 1992.</li>
</ul>

${retenir([
  "Une hyperinflation commence quand les prix montent de plus de 50 % par mois. En Allemagne, en octobre 1923, ils doublent en moins de quatre jours.",
  "Sa cause directe est le financement des dépenses de l’État par la création de monnaie, sur fond de guerre, de réparations et d’occupation de la Ruhr.",
  "Elle s’emballe pour deux raisons : la fuite devant la monnaie, qui fait exploser la vitesse de circulation, et l’effet Olivera-Tanzi, qui détruit la valeur des impôts.",
  "Elle s’arrête vite avec une monnaie nouvelle en quantité limitée, la fin du financement monétaire de l’État et un budget équilibré, comme en novembre 1923.",
  "Elle ruine les épargnants ; elle efface les dettes. En Allemagne, elle a laissé une méfiance durable envers l’inflation, qui a marqué la Bundesbank, puis la Banque centrale européenne."
], `les notions <a href="#c-theorie-quantitative">théorie quantitative</a>, <a href="#c-fonctions-monnaie">fonctions de la monnaie</a>, <a href="#c-anticipations-rationnelles">anticipations rationnelles</a> et <a href="#c-politique-monetaire">politique monétaire</a>, la grande question <a href="#q-monnaie">sur la monnaie</a>, les portraits de <a href="#eco-friedman">Friedman</a>, de <a href="#eco-keynes">Keynes</a>, de <a href="#eco-kelton">Kelton</a> et de <a href="#eco-fisher">Fisher</a>, le <a href="#simulateur-planche-a-billets">simulateur de la planche à billets</a>, <a href="#chiffres">Les chiffres</a> et la <a href="#histoire">frise de l’histoire</a>.`)}
`
  };
})();
