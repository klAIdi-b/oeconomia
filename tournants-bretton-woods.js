/* Œconomia, grands tournants : Bretton Woods, l’ordre monétaire d’après-guerre (1944-1973) (11.12.2026).
   Sujet complet, chargé à la demande (table TOURNANTS de chargement.js). Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (n° 72). */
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
  g("taux-interet", "Taux d’intérêt", "Prix de l’argent emprunté, en pour cent par an. Quand la banque centrale relève ses taux, le crédit coûte plus cher, on emprunte et on dépense moins.");
  g("trente-glorieuses", "Trente Glorieuses", "Années de forte croissance des pays riches, de la fin de la guerre au premier choc pétrolier de 1973. L’expression vient de l’économiste français Jean Fourastié (1979).");
  g("devise", "Devise", "Monnaie d’un autre pays, vue depuis le sien. Pour une entreprise suisse, le dollar et l’euro sont des devises.");
  g("parite", "Parité", "Valeur officielle d’une monnaie, fixée par l’État par rapport à l’or ou à une autre monnaie. La banque centrale s’engage à la défendre.");
  g("reserves-change", "Réserves de change", "Or et devises que détient une banque centrale. Elle les vend ou en achète pour soutenir le cours de sa monnaie ou payer les dettes du pays envers l’étranger.");
  g("balance-paiements", "Balance des paiements", "Relevé de tout ce qu’un pays paie à l’étranger et reçoit de l’étranger en un an (marchandises, services, revenus, prêts, investissements). Un déficit signifie que plus d’argent sort qu’il n’en entre, à financer par des réserves ou des emprunts.");
  g("convertibilite", "Convertibilité", "Droit d’échanger librement une monnaie contre de l’or ou contre une autre monnaie, au cours officiel.");
  g("devaluation", "Dévaluation", "Baisse décidée par l’État de la valeur officielle de sa monnaie. Les exportations du pays deviennent moins chères à l’étranger, ses importations plus chères. Le contraire s’appelle une réévaluation.");
  g("controle-capitaux", "Contrôle des capitaux", "Règles qui limitent les sorties ou les entrées d’argent placé ou prêté à l’étranger (achats de titres, dépôts, prêts), sans gêner le paiement des importations.");
  g("quote-part", "Quote-part au FMI", "Somme que chaque pays membre verse au FMI en entrant. Elle fixe aussi son nombre de voix et le montant qu’il peut emprunter au Fonds.");
  g("conditionnalite", "Conditionnalité", "Conditions de politique économique (budget, crédit, change) qu’un pays doit accepter pour recevoir un prêt du FMI.");
  g("etalon-change-or", "Étalon de change-or", "Système où les banques centrales gardent en réserve, à côté de l’or, des devises elles-mêmes convertibles en or. Sous Bretton Woods, cette devise est surtout le dollar.");
  g("eurodollar", "Eurodollars", "Dollars déposés dans des banques situées hors des États-Unis, surtout à Londres à partir de la fin des années 1950. Ce marché échappe aux règles américaines et facilite les mouvements de capitaux.");
  g("dts", "Droits de tirage spéciaux (DTS)", "Avoir de réserve créé par le FMI en 1969 et distribué aux pays membres. Les banques centrales peuvent l’échanger entre elles contre des devises. Sa valeur repose aujourd’hui sur un panier de cinq monnaies.");
  g("change-flottant", "Change flottant", "Régime où le cours d’une monnaie est fixé chaque jour par l’offre et la demande sur le marché des changes, sans parité officielle.");
  g("triffin", "Dilemme de Triffin", "Contradiction décrite par Robert Triffin en 1959-1960. Pour fournir au monde les dollars dont il a besoin, les États-Unis doivent en verser plus qu’ils n’en reçoivent, mais plus il y a de dollars à l’étranger, moins la promesse de les échanger contre de l’or est crédible.");

  /* =====================================================================
     Figure 1. L’architecture du système
     ===================================================================== */
  const figArchi = fig(316, (() => {
    const box = (x, y, w, h, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" ${B("var(--ink)")}>${t}</text><text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" ${S}>${sub}</text>`;
    let s = `<text x="20" y="24" ${T}>Un système en étoile : l’or, le dollar, puis les autres monnaies</text>`;
    s += box(230, 44, 180, 52, "L’or", "réserve ultime du système", "var(--gold)");
    s += arrow(320, 132, 320, 100, "var(--gold)");
    s += `<text x="332" y="120" ${M}>35 $ l’once (31,1 g)</text>`;
    s += box(180, 134, 280, 56, "Le dollar", "convertible en or pour les banques centrales", "var(--serial)");
    const devs = [[20, "Livre sterling", "1 £ = 2,80 $"], [178, "Mark allemand", "1 $ = 4,20 DM"], [336, "Yen", "1 $ = 360 ¥"], [494, "Franc suisse", "1 $ ≈ 4,37 Fr."]];
    devs.forEach(([x, n, p]) => {
      s += box(x, 250, 126, 52, n, p, "var(--plum)");
      s += `<line x1="${x + 63}" y1="250" x2="320" y2="192" style="stroke:var(--line); stroke-width:1.6"/>`;
    });
    s += `<text x="320" y="230" text-anchor="middle" style="fill:var(--ink-soft); font:600 11px Geist, sans-serif">parités fixes, à 1 % près</text>`;
    return s;
  })(), "Le dollar est la seule monnaie rattachée à l’or. Les autres sont rattachées au dollar par une parité fixe, que leur banque centrale défend à 1 % près. Parités officielles en vigueur de 1949 à 1961 (mark), 1967 (livre) et 1971 (yen, franc suisse). Sources : FMI, Annual Report on Exchange Restrictions ; Banque nationale suisse.", "Schéma : l’or en haut, le dollar au milieu, quatre monnaies rattachées au dollar en bas");

  /* =====================================================================
     Figure 2. Le tunnel de 1 % et l’intervention de la banque centrale
     ===================================================================== */
  const figTunnel = fig(334, (() => {
    const L = 70, R = 560, Y = (v) => 192 - (v - 4.2) * 2100;      /* 4,242 → 104 ; 4,158 → 280 */
    let s = `<text x="20" y="24" ${T}>Défendre une parité : le mark face au dollar, exemple stylisé</text>`;
    s += `<rect x="${L}" y="${Y(4.242)}" width="${R - L}" height="${Y(4.158) - Y(4.242)}" style="fill:var(--note-soft); opacity:.55"/>`;
    [[4.242, "4,242 (plafond)"], [4.2, "4,20 (parité)"], [4.158, "4,158 (plancher)"]].forEach(([v, t]) => {
      s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:${v === 4.2 ? "var(--ink-soft)" : "var(--gold)"}; stroke-width:${v === 4.2 ? 1.2 : 2}; ${v === 4.2 ? "stroke-dasharray:5 4" : ""}"/>`;
      s += `<text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${t.split(" ")[0]}</text><text x="${R + 4}" y="${Y(v) + 4}" ${M}>${t.split(" ")[1].replace(/[()]/g, "")}</text>`;
    });
    const pts = [4.205, 4.22, 4.235, 4.242, 4.242, 4.23, 4.21, 4.195, 4.18, 4.165, 4.158, 4.158, 4.17, 4.19, 4.2];
    s += `<polyline points="${pts.map((v, i) => `${L + 10 + i * 34},${Y(v)}`).join(" ")}" style="fill:none; stroke:var(--serial); stroke-width:2.5"/>`;
    s += `<text x="${L + 10 + 3.5 * 34}" y="${Y(4.242) - 26}" text-anchor="middle" style="fill:var(--ink); font:600 11px Geist, sans-serif">le dollar est très demandé</text>`;
    s += `<text x="${L + 10 + 3.5 * 34}" y="${Y(4.242) - 11}" text-anchor="middle" ${S}>la Bundesbank vend des dollars</text>`;
    s += `<text x="${L + 10 + 10.5 * 34}" y="${Y(4.158) + 17}" text-anchor="middle" style="fill:var(--ink); font:600 11px Geist, sans-serif">le mark est très demandé</text>`;
    s += `<text x="${L + 10 + 10.5 * 34}" y="${Y(4.158) + 32}" text-anchor="middle" ${S}>la Bundesbank achète des dollars</text>`;
    s += `<text x="20" y="46" ${M}>marks pour 1 dollar</text>`;
    s += `<text x="${R}" y="330" text-anchor="end" ${M}>temps →</text>`;
    return s;
  })(), "Le cours du marché peut s’écarter de la parité de 1 % au plus. Quand il touche une limite, la banque centrale achète ou vend des dollars sur le marché pour le ramener dans le tunnel. Si un déséquilibre dure, ses réserves fondent (pays en déficit) ou sa masse monétaire gonfle (pays en excédent). Chiffres réels de la parité de 1949 à 1961, mouvements du cours inventés pour l’exemple.", "Graphique : un cours qui oscille entre un plafond et un plancher autour de la parité de 4,20 marks");

  /* =====================================================================
     Figure 3. Le stock d’or des États-Unis, 1945-1971
     ===================================================================== */
  const OR = [[1945, 20.1], [1946, 20.7], [1947, 22.9], [1948, 24.4], [1949, 24.6], [1950, 22.8], [1951, 22.9], [1952, 23.3], [1953, 22.1], [1954, 21.8], [1955, 21.8], [1956, 22.1], [1957, 22.9], [1958, 20.6], [1959, 19.5], [1960, 17.8], [1961, 16.9], [1962, 16.1], [1963, 15.6], [1964, 15.5], [1965, 14.1], [1966, 13.2], [1967, 12.1], [1968, 10.9], [1969, 11.9], [1970, 11.1], [1971, 10.2]];
  const figOr = fig(330, (() => {
    const L = 58, R = 620, base = 270, top = 74, X = (a) => L + (a - 1945) * (R - L) / 27, Y = (v) => base - v * (base - top) / 25;
    let s = `<text x="20" y="24" ${T}>L’or des États-Unis fond de moitié en vingt ans</text>`;
    [0, 5, 10, 15, 20, 25].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line); stroke-width:${v ? 0.8 : 1.5}"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v}</text>`; });
    s += `<text x="${R}" y="44" text-anchor="end" ${M}>milliards de dollars, à 35 $ l’once</text>`;
    OR.forEach(([a, v]) => {
      const w = (R - L) / 27 - 5;
      s += `<rect x="${X(a) + 2.5}" y="${Y(v)}" width="${w}" height="${base - Y(v)}" style="fill:${a >= 1958 ? "var(--plum)" : "var(--serial)"}; opacity:.85"><title>${a} : ${String(v).replace(".", ",")} milliards</title></rect>`;
      if (a % 5 === 0) s += `<text x="${X(a) + 2.5 + w / 2}" y="${base + 16}" text-anchor="middle" ${M}>${a}</text>`;
    });
    const note = (a, v, t, dy) => `<line x1="${X(a) + 10}" y1="${Y(v) - 4}" x2="${X(a) + 10}" y2="${Y(v) - dy + 6}" style="stroke:var(--ink-soft)"/><text x="${X(a) + 10}" y="${Y(v) - dy}" text-anchor="middle" style="fill:var(--ink); font:600 11px Geist, sans-serif">${t}</text>`;
    s += note(1949, 24.6, "sommet : 24,6", 14);
    s += note(1958, 20.6, "monnaies européennes convertibles", 40);
    s += note(1968, 10.9, "fin du pool de l’or", 44);
    s += note(1971, 10.2, "15 août 1971", 20);
    s += `<text x="${L}" y="316" ${S}>En rouge, de 1945 à 1957 ; en violet, à partir de 1958 et de la convertibilité des monnaies européennes.</text>`;
    return s;
  })(), `Valeur du stock d’or monétaire des États-Unis en fin d’année, au prix officiel de 35 dollars l’once (de 24,6 milliards en 1949 à 10,2 milliards en 1971). Source : Réserve fédérale, comptes financiers des États-Unis (Z.1), série « Federal Government; Monetary Gold; Asset, Level » (FRED, ${src("https://fred.stlouisfed.org/series/BOGZ1FL883011203A", "BOGZ1FL883011203A")}), concordante avec Banking and Monetary Statistics 1941-1970, section 14.`, "Graphique en barres : le stock d’or américain passe de 24,6 milliards de dollars en 1949 à 10,2 milliards en 1971");

  /* =====================================================================
     Figure 4. Le dilemme de Triffin
     ===================================================================== */
  const figTriffin = fig(350, (() => {
    const box = (x, y, w, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="54" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" ${B("var(--ink)")}>${t}</text><text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" ${S}>${sub}</text>`;
    let s = `<text x="20" y="24" ${T}>Le dilemme de Triffin : deux issues, toutes deux mauvaises</text>`;
    s += box(170, 40, 300, "Le commerce mondial grandit", "les banques centrales veulent plus de réserves", "var(--ink-soft)");
    s += box(170, 120, 300, "L’or extrait ne suffit pas", "à 35 $ l’once, on en produit trop peu", "var(--ink-soft)");
    s += arrow(320, 94, 320, 118);
    s += arrow(280, 174, 150, 214, "var(--serial)"); s += arrow(360, 174, 490, 214, "var(--plum)");
    s += `<text x="150" y="196" text-anchor="middle" style="fill:var(--serial); font:700 11.5px Geist, sans-serif">Issue 1</text><text x="490" y="196" text-anchor="middle" style="fill:var(--plum); font:700 11.5px Geist, sans-serif">Issue 2</text>`;
    s += box(20, 216, 260, "Les États-Unis cessent leurs déficits", "plus de nouveaux dollars à l’étranger", "var(--serial)");
    s += box(360, 216, 260, "Les États-Unis restent en déficit", "les dollars s’accumulent à l’étranger", "var(--plum)");
    s += arrow(150, 270, 150, 284, "var(--serial)"); s += arrow(490, 270, 490, 284, "var(--plum)");
    s += `<text x="150" y="302" text-anchor="middle" style="fill:var(--ink); font:600 12px Geist, sans-serif">Pénurie de réserves</text><text x="150" y="320" text-anchor="middle" ${S}>freine le commerce, pousse à la déflation</text>`;
    s += `<text x="490" y="302" text-anchor="middle" style="fill:var(--ink); font:600 12px Geist, sans-serif">Les dollars dépassent l’or</text><text x="490" y="320" text-anchor="middle" ${S}>on doute de la promesse des 35 $ : ruée sur l’or</text>`;
    return s;
  })(), "Selon Robert Triffin (1959-1960), le système a besoin que les dollars se multiplient à l’étranger, mais leur multiplication détruit la confiance dans leur convertibilité en or. Schéma d’après Triffin, Gold and the Dollar Crisis, 1960.", "Schéma : à partir du besoin de réserves, deux issues, la pénurie de réserves ou la perte de confiance dans le dollar");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["bretton-woods"] = {
    auteurs: ["keynes", "friedman", "krugman", "aglietta"],
    notions: ["taux-de-change", "politique-monetaire", "fonctions-monnaie", "theorie-quantitative", "stagflation"],
    liens: { questions: ["monnaie", "commerce", "cooperation"], crises: ["krach29"], lab: 5, tournants: ["etalon-or", "new-deal", "plan-marshall", "trente-glorieuses", "consensus-washington", "gatt-omc", "euro"] },
    quiz: { theme: "commerce", quiz: [
      { q: "En 1955, le dollar touche 4,158 marks, son plancher. Que doit faire la Bundesbank ?", o: ["Vendre des dollars puisés dans ses réserves", "Demander de l’or aux États-Unis en échange de marks", "Laisser le mark monter jusqu’à ce que le marché se calme", "Acheter des dollars en payant avec des marks créés"], c: 3,
        e: "Au plancher du dollar, le mark est trop demandé. Pour défendre la parité, la Bundesbank achète les dollars qu’on lui propose et crée des marks pour les payer. Sa masse monétaire gonfle. Elle vendrait des dollars dans le cas inverse, au plafond de 4,242." },
      { q: "Sur quel point Keynes n’a-t-il pas obtenu gain de cause face à White ?", o: ["Faire peser aussi l’ajustement sur les pays en excédent", "Créer une institution chargée de prêter aux pays en difficulté", "Fixer la valeur des monnaies plutôt que de les laisser flotter", "Autoriser les pays à contrôler les mouvements de capitaux"], c: 0,
        e: "Keynes voulait que les pays en excédent paient eux aussi une pénalité et réduisent leur excédent. Les États-Unis, grand créancier, l’ont refusé. Le FMI, les parités fixes et le contrôle des capitaux figurent bien dans l’accord final." },
      { q: "Que décrit le dilemme de Triffin ?", o: ["Un pays ne peut pas avoir changes fixes, capitaux libres et politique monétaire autonome", "Pour fournir des réserves au monde, les États-Unis minent la confiance dans le dollar", "Une dévaluation aggrave d’abord le déficit commercial avant de le réduire", "Les pays en excédent refusent de réévaluer leur monnaie par crainte du chômage"], c: 1,
        e: "Le monde a besoin de dollars, que les États-Unis fournissent par leurs déficits ; mais plus il y en a à l’étranger, moins leur convertibilité en or est crédible. La première option décrit le triangle d’incompatibilité de Mundell et Fleming." },
      { q: "Que décide Richard Nixon le 15 août 1971 ?", o: ["Le dollar est dévalué de 10 % par rapport à l’or", "Les grandes monnaies sont laissées libres de flotter", "Le FMI est chargé d’émettre une nouvelle monnaie mondiale", "Les États-Unis cessent de convertir en or les dollars officiels"], c: 3,
        e: "Nixon « ferme le guichet de l’or » et impose une surtaxe de 10 % sur les importations. La dévaluation de 10 % date de février 1973, et le flottement généralisé de mars 1973." },
      { q: "Pourquoi les contrôles de capitaux étaient-ils essentiels au système ?", o: ["Ils empêchaient les pays de dévaluer sans l’accord des États-Unis", "Ils empêchaient la spéculation sur l’or au marché de Londres", "Ils permettaient de fixer ses taux sans faire tomber la parité", "Ils garantissaient l’équilibre commercial de chaque pays"], c: 2,
        e: "Avec des changes fixes, une banque centrale ne peut choisir ses taux d’intérêt que si les capitaux ne peuvent pas fuir ou affluer librement. C’est le triangle d’incompatibilité. Les contrôles ne visaient ni l’or de Londres ni le commerce, qui devait rester libre. Quand les capitaux sont devenus mobiles, les parités sont devenues attaquables." }
    ]},
    html: `
${essentiel([
  "En juillet 1944, quarante-quatre pays fixent à Bretton Woods (États-Unis) les règles monétaires de l’après-guerre. Ils veulent éviter le désordre des années 1930, quand les dévaluations en cascade et les barrières douanières avaient fait s’effondrer le commerce mondial.",
  "Le dollar est convertible en or à 35 dollars l’once (31,1 grammes), mais seulement pour les banques centrales. Les autres monnaies ont une valeur fixe face au dollar, qu’on ne change qu’en cas de grave déséquilibre, et les pays peuvent limiter les sorties d’argent vers l’étranger.",
  "Deux institutions naissent : le Fonds monétaire international (FMI), qui prête aux pays en manque de devises, et la Banque mondiale, qui finance la reconstruction puis le développement.",
  "Mais le système repose sur une contradiction, décrite par Robert Triffin en 1960. Le monde a besoin de dollars ; or, plus il y en a hors des États-Unis, moins la promesse de les échanger contre de l’or est crédible.",
  "L’inflation américaine, les excédents allemand et japonais et la mobilité croissante des capitaux finissent par emporter le système. Le 15 août 1971, Nixon suspend la convertibilité en or ; en mars 1973, les grandes monnaies flottent. Le FMI et la Banque mondiale, eux, existent toujours."
])}

<h3>Pourquoi fallait-il de nouvelles règles ?</h3>
<p>Une entreprise suisse achète une machine américaine. Elle doit payer en dollars, et il lui faut donc échanger des francs contre des dollars, à un prix qui s’appelle le <a href="#c-taux-de-change">taux de change</a>. La monnaie étrangère, vue depuis la Suisse, est une <dfn data-g="devise">devise</dfn>. Or, tout le commerce entre pays dépend de ces taux : s’ils bougent fortement et sans prévenir, une vente rentable peut devenir une perte, et personne n’ose plus signer de contrat à l’étranger.</p>
<p>Avant 1914, la question ne se posait guère, car la plupart des grandes monnaies étaient définies par un poids d’or. On parle d’<b>étalon-or</b>. Comme chaque monnaie valait une quantité fixe d’or, les taux de change entre elles étaient fixes eux aussi. La Première Guerre mondiale fait voler ce système en éclats, car les États impriment de la monnaie pour payer la guerre et suspendent la conversion en or.</p>
<p>Suit un entre-deux-guerres placé sous le signe du désordre. Le Royaume-Uni revient à l’or en 1925 à l’ancienne parité, trop élevée pour son industrie : la livre est chère, et les produits britanniques le sont donc trop à l’étranger. Le pays finit par abandonner l’or en septembre 1931.</p>
<p>Pendant la Grande Dépression, de nombreux pays font baisser la valeur de leur monnaie pour vendre moins cher à l’étranger, ce qu’on appelle une <dfn data-g="devaluation">dévaluation</dfn>. Le problème, c’est que quand tous dévaluent l’un après l’autre, personne n’y gagne. On parle de dévaluations compétitives, ou de politique du « chacun pour soi » (en anglais, <i>beggar-thy-neighbour</i>, « ruiner son voisin »). Au même moment, les pays dressent des droits de douane et des quotas.</p>
<p>Le résultat se lit dans les chiffres. L’historien Charles Kindleberger a calculé que la valeur mensuelle des importations de 75 pays est tombée d’environ 3 milliards de dollars-or en janvier 1929 à moins de 1 milliard en janvier 1933, une chute des deux tiers (voir le <a href="#crise-krach29">krach de 1929</a> et la <a href="#q-commerce">grande question sur le commerce</a>).</p>
<p>Pendant la Seconde Guerre mondiale, Américains et Britanniques préparent donc l’après-guerre avec une idée simple. Pour que la paix dure, il faut un ordre économique stable, avec des monnaies fixes mais pas figées, et une institution qui aide les pays en difficulté au lieu de les laisser s’enfermer dans le protectionnisme. Mais qui écrira les règles ? Le rapport de force est clair. En 1945, les États-Unis produisent environ la moitié de la production industrielle mondiale et détiennent l’essentiel de l’or des <dfn data-g="banque-centrale">banques centrales</dfn>, autour des trois quarts selon l’économiste Allan Meltzer ; le Royaume-Uni, lui, sort de la guerre très endetté.</p>

<h3>Keynes contre White, deux plans pour un monde</h3>
<p>Deux hommes dessinent le système. Pour le Royaume-Uni, c’est <a href="#eco-keynes">John Maynard Keynes</a>, l’économiste le plus célèbre de son temps. Pour les États-Unis, c’est Harry Dexter White, haut fonctionnaire du Trésor américain, certes moins connu, mais représentant du pays le plus puissant.</p>
<p><b>Le plan Keynes (1941-1943)</b> propose une « union internationale de compensation » (<i>International Clearing Union</i>). Elle aurait sa propre monnaie de compte, le <b>bancor</b>, que seules les banques centrales utiliseraient entre elles. Chaque pays pourrait être à découvert, c’est-à-dire devoir plus de bancors qu’il n’en possède, jusqu’à une limite proportionnelle à son commerce d’avant-guerre. L’Union ferait la compensation, en annulant entre elles les dettes et les créances des pays, pour ne régler que le solde.</p>
<p>Mais l’idée la plus neuve porte sur les excédents. Pour Keynes, un pays qui exporte beaucoup plus qu’il n’importe pose autant de problèmes qu’un pays en déficit, car son excédent est forcément le déficit des autres. Il propose donc que les pays en excédent paient eux aussi des intérêts sur leurs avoirs excessifs et soient poussés à réévaluer leur monnaie ou à importer davantage. L’effort serait ainsi partagé, ou, comme disent les économistes, l’ajustement serait <b>symétrique</b>.</p>
<p><b>Le plan White (1942-1943)</b> est plus prudent. Il prévoit un fonds de stabilisation alimenté par les versements des pays membres, en or et en monnaies nationales, et non une monnaie nouvelle. Les crédits sont limités, et le pays en déficit porte l’essentiel de l’effort. Il faut dire que les États-Unis savent qu’ils seront, pour longtemps, le grand pays en excédent, et qu’ils ne veulent ni s’engager à financer sans limite le reste du monde, ni être pénalisés pour leur réussite.</p>
${table(["", "Plan Keynes", "Plan White", "Accord de 1944"], [
  ["Monnaie internationale", "Le bancor, créé par l’Union", "Pas de monnaie nouvelle", "Pas de monnaie nouvelle ; le dollar joue ce rôle"],
  ["Crédit aux pays en déficit", "Large découvert automatique", "Limité aux versements des membres", "Limité aux quotes-parts, 8,8 milliards de dollars prévus (URSS comprise)"],
  ["Qui doit s’ajuster ?", "Les pays en déficit et en excédent", "Surtout les pays en déficit", "Surtout les pays en déficit"],
  ["Mouvements de capitaux", "Contrôlés", "Contrôlés, avec réserves", "Contrôle autorisé (article VI du FMI)"]
])}
<p>La conférence monétaire et financière des Nations unies se tient du 1er au 22 juillet 1944 à l’hôtel Mount Washington, à Bretton Woods, dans le New Hampshire. Environ 730 délégués de 44 pays y participent, alors que la guerre continue en Europe et dans le Pacifique. Au bout de trois semaines, le texte final reprend pour l’essentiel le plan White.</p>
<p>Keynes obtient tout de même des concessions : le droit pour chaque pays de contrôler les mouvements de capitaux, et une clause sur les « monnaies rares » qui permet, en théorie, de limiter les achats au pays en excédent dont la monnaie viendrait à manquer. Cette clause restera lettre morte. L’Union soviétique, elle, envoie une délégation mais ne ratifiera pas les accords. Épuisé par ces négociations, puis par celles du prêt américain au Royaume-Uni, Keynes meurt en avril 1946.</p>

<h3>Comment fonctionnait le système, pas à pas</h3>
<p>On peut se représenter le système comme un immeuble à trois étages, avec quelques soupapes de sécurité.</p>
<p><b>Premier étage, l’or et le dollar.</b> Les États-Unis s’engagent à échanger, à la demande des banques centrales étrangères, une once d’or (31,1 grammes) contre 35 dollars, et inversement. Ce prix date de 1934. Le guichet est réservé aux banques centrales ; un particulier, lui, ne peut pas demander cet échange. On parle d’<dfn data-g="etalon-change-or">étalon de change-or</dfn>, car les réserves des banques centrales mêlent de l’or et des dollars réputés « aussi bons que l’or ».</p>
<p><b>Deuxième étage, les autres monnaies.</b> Chaque pays déclare au FMI une <dfn data-g="parite">parité</dfn>, c’est-à-dire une valeur officielle de sa monnaie en or ou en dollars. Après les ajustements de 1949, une livre vaut 2,80 dollars, un dollar vaut 4,20 marks allemands et 360 yens. La Suisse, qui n’adhère pas au FMI avant 1992, suit la même logique avec un dollar à environ 4,37 francs. Et comme toutes les monnaies sont rattachées au même dollar, elles sont du même coup fixes entre elles : une livre vaut donc 2,80 × 4,20 = 11,76 marks.</p>
${figArchi}
<p><b>Troisième étage, la défense de la parité.</b> Sur le marché, le cours peut s’écarter de la parité de 1 % au plus, vers le haut ou vers le bas. Pour le mark, le dollar doit donc rester entre 4,158 et 4,242 marks. Que se passe-t-il s’il touche l’une de ces bornes ? Si les entreprises allemandes exportent beaucoup, elles reçoivent des dollars qu’elles veulent échanger contre des marks. Le mark est très demandé et son cours monte, ce qui veut dire qu’il faut moins de marks pour un dollar.</p>
<p>Quand le cours touche 4,158 marks pour un dollar, le plancher du dollar (et donc le plafond du mark), la banque centrale allemande, la Bundesbank, doit acheter tous les dollars qu’on lui propose, et elle les paie avec des marks qu’elle crée pour l’occasion. Dans le cas inverse, quand le dollar touche 4,242 marks, elle vend des dollars puisés dans ses <dfn data-g="reserves-change">réserves de change</dfn>.</p>
${figTunnel}
<p>Cette mécanique a deux conséquences, qui expliquent toute la suite. D’un côté, un pays dont la <dfn data-g="balance-paiements">balance des paiements</dfn> est en déficit perd des réserves, et ne peut tenir que tant qu’il lui en reste. Il doit alors freiner son économie (hausse des <dfn data-g="taux-interet">taux d’intérêt</dfn>, baisse des dépenses) pour importer moins. De l’autre, un pays en excédent accumule des dollars et crée de la monnaie nationale pour les acheter, si bien que sa <dfn data-g="masse-monetaire">masse monétaire</dfn> gonfle et que ses prix risquent de monter. On parle d’<dfn data-g="inflation">inflation</dfn> importée. Le système pousse donc les pays en déficit à se restreindre, mais ne force guère les pays en excédent à faire l’inverse. C’est exactement ce que Keynes redoutait.</p>
<p><b>Les soupapes.</b> Trois mécanismes doivent éviter que la rigidité ne tourne au drame.</p>
<ul>
<li><b>Le FMI prête.</b> En entrant, chaque pays verse une <dfn data-g="quote-part">quote-part</dfn>, en général un quart en or (moins pour les pays qui avaient peu de réserves) et le reste dans sa monnaie. Le total prévu en 1944 atteint 8,8 milliards de dollars. Un pays qui manque de devises peut alors emprunter au Fonds pour défendre sa parité, le temps de corriger son déficit. À partir des années 1950, ces prêts s’accompagnent de conditions de politique économique, la <dfn data-g="conditionnalite">conditionnalité</dfn>.</li>
<li><b>La parité peut changer.</b> En cas de « déséquilibre fondamental », expression jamais vraiment définie, un pays peut dévaluer ou réévaluer. Jusqu’à 10 %, il n’a pas besoin de l’accord du FMI. C’est pourquoi on parle de <b>changes fixes mais ajustables</b>. En pratique, pourtant, les gouvernements rechignent à s’en servir, car une dévaluation passe pour un aveu d’échec et une réévaluation pénalise les exportateurs.</li>
<li><b>Les capitaux peuvent être contrôlés.</b> Les pays doivent rendre leur monnaie librement échangeable pour payer le commerce (marchandises, services), c’est la <dfn data-g="convertibilite">convertibilité</dfn> courante. Ils peuvent en revanche limiter les placements et les prêts vers l’étranger, par un <dfn data-g="controle-capitaux">contrôle des capitaux</dfn>.</li>
</ul>
<p>Pourquoi ce dernier point est-il si important ? Robert Mundell et Marcus Fleming montreront dans les années 1960 qu’un pays ne peut pas avoir en même temps des changes fixes, des capitaux libres et une politique monétaire autonome. Il lui faut choisir deux des trois. C’est le <b>triangle d’incompatibilité</b>, expliqué dans la notice sur le <a href="#c-taux-de-change">taux de change</a>. Bretton Woods choisit les changes fixes et l’autonomie, et sacrifie la liberté des capitaux.</p>
<p>Concrètement, si la Banque de France baisse ses taux pour soutenir l’emploi, les épargnants ne peuvent pas transférer massivement leur argent en Allemagne pour y toucher plus. La parité tient, et chaque pays garde la main sur sa <a href="#c-politique-monetaire">politique monétaire</a>. Keynes y tenait beaucoup, car il voulait que les gouvernements puissent lutter contre le chômage sans être sanctionnés par les marchés.</p>
<p><b>La Banque mondiale.</b> La Banque internationale pour la reconstruction et le développement, son nom officiel, emprunte sur les marchés avec la garantie de ses États membres et prête à long terme. Son premier prêt, de 250 millions de dollars, va à la France en mai 1947. Elle se tourne ensuite vers les pays pauvres, qui deviennent sa raison d’être.</p>
<p><b>Un exemple chiffré.</b> Une machine-outil allemande coûte 42 000 marks. À 4,20 marks pour un dollar, un client américain la paie 42 000 ÷ 4,20 = 10 000 dollars. En mars 1961, l’Allemagne réévalue le mark de 5 %, à 4,00 marks pour un dollar, et la même machine coûte désormais 42 000 ÷ 4,00 = 10 500 dollars. L’industrie allemande vend un peu plus cher à l’étranger ; les Allemands, eux, paient leurs importations un peu moins cher. En d’autres termes, une modification de parité agit comme un changement de prix général de tout ce qu’un pays vend et achète au reste du monde.</p>

<h3>Des débuts difficiles aux années fastes (1945-1965)</h3>
<p>Entre signer un accord et le faire vivre, il y a un pas. Le système ne fonctionne pleinement qu’à partir de 1959, quinze ans après la conférence, car l’Europe sort de la guerre ruinée. Elle doit acheter aux États-Unis du charbon, du blé et des machines, mais n’a presque rien à leur vendre, et les dollars lui manquent cruellement. C’est la « pénurie de dollars ».</p>
<ul>
<li><b>L’échec britannique de 1947.</b> En contrepartie d’un prêt américain, le Royaume-Uni rend la livre convertible le 15 juillet 1947. Les détenteurs de livres se précipitent pour les échanger contre des dollars, et le pays doit suspendre la convertibilité dès le 20 août. La leçon portera : ouvrir trop tôt une monnaie faible, c’est la livrer à la fuite des capitaux.</li>
<li><b>Le plan Marshall (1948-1952).</b> Les États-Unis donnent ou prêtent à l’Europe de l’Ouest environ 13 milliards de dollars, qui paient les importations et soulagent la pénurie.</li>
<li><b>Les dévaluations de 1949.</b> En septembre 1949, la livre passe de 4,03 à 2,80 dollars, une baisse de 30 %. Une vingtaine de pays suivent, et les parités deviennent plus réalistes.</li>
<li><b>L’Union européenne des paiements (1950-1958).</b> Les pays d’Europe de l’Ouest compensent leurs dettes entre eux et ne règlent en or ou en dollars que le solde. Ils économisent ainsi leurs maigres réserves, une idée proche de la compensation imaginée par Keynes.</li>
</ul>
<p>Fin décembre 1958, les grandes monnaies d’Europe de l’Ouest deviennent enfin convertibles pour les opérations courantes. Au total, le système de Bretton Woods tel qu’il avait été conçu ne fonctionne vraiment qu’une dizaine d’années, de 1959 à 1968.</p>
<p>Ces années coïncident avec une croissance exceptionnelle, celle des <dfn data-g="trente-glorieuses">Trente Glorieuses</dfn>. Selon les estimations de l’historien de l’économie Angus Maddison, le <a href="#c-pib">PIB</a> par habitant de l’Europe de l’Ouest augmente d’environ 4 % par an de 1950 à 1973, deux fois plus qu’après 1973, et le commerce mondial progresse plus vite encore.</p>
<p>Quelle part en revient au système monétaire ? Les économistes en discutent. La plupart y voient un cadre favorable, la stabilité des changes facilitant le commerce et l’investissement, plutôt que la cause principale. Le rattrapage technologique de l’Europe et du Japon sur les États-Unis, la reconstruction et l’essor de la consommation de masse pèsent davantage.</p>

<h3>Le dilemme de Triffin et les fissures (1958-1971)</h3>
<p>Pendant les années 1950, la pénurie de dollars se retourne en surabondance. La balance des paiements américaine devient déficitaire, car les États-Unis dépensent à l’étranger (troupes stationnées en Europe et en Asie, aide économique, investissements des entreprises américaines) plus qu’ils n’y reçoivent. Les dollars s’accumulent dans les banques centrales d’Europe et du Japon. Dans un premier temps, chacun s’en réjouit, car ces dollars sont les réserves dont le monde manquait.</p>
<p>Un homme voit pourtant le piège, l’économiste belge Robert Triffin, professeur à Yale. Il l’expose devant le Congrès américain en octobre 1959, puis dans son livre <i>Gold and the Dollar Crisis</i> (1960). Son raisonnement tient en quatre étapes.</p>
<ol>
<li>Le commerce mondial grandit vite, et les banques centrales ont besoin de réserves de plus en plus importantes pour défendre leurs parités.</li>
<li>À 35 dollars l’once, on extrait trop peu d’or pour suivre. Les réserves supplémentaires ne peuvent donc être que des dollars.</li>
<li>Or, les étrangers n’obtiennent des dollars que si les États-Unis en versent plus qu’ils n’en reçoivent, autrement dit s’ils restent en déficit.</li>
<li>Plus les dollars s’accumulent à l’étranger face à un stock d’or qui ne grandit pas, moins la promesse de les échanger à 35 dollars l’once est crédible.</li>
</ol>
<p>Le dollar ressemble alors au reçu d’une banque qui garde de l’or dans son coffre. Tant que peu de clients viennent réclamer leur or, tout va bien. Mais la banque émet de plus en plus de reçus avec le même or au coffre, et le jour où les clients s’en aperçoivent, ils se précipitent au guichet.</p>
<p>Comment en sortir ? Si les États-Unis corrigent leur déficit, le monde manque de réserves et le commerce se grippe ; s’ils ne le corrigent pas, la confiance finit par céder. C’est le <dfn data-g="triffin">dilemme de Triffin</dfn>. Et l’échéance se rapproche. Vers 1960, la valeur des dollars détenus hors des États-Unis atteint puis dépasse celle du stock d’or américain. En octobre 1960, une première ruée fait monter l’or à plus de 40 dollars sur le marché de Londres.</p>
${figTriffin}
${figOr}
<p>Faute de résoudre le dilemme, les autorités multiplient les rustines.</p>
<ul>
<li><b>Le pool de l’or (1961-1968).</b> Les États-Unis et sept pays européens vendent de l’or ensemble sur le marché de Londres pour maintenir son prix à 35 dollars.</li>
<li><b>Les accords de crédit croisé (dès 1962).</b> Ce sont des échanges temporaires de monnaies entre banques centrales. La Réserve fédérale prête des dollars aux banques centrales étrangères et emprunte leurs monnaies, pour éviter qu’elles ne demandent de l’or.</li>
<li><b>La taxe d’égalisation des intérêts (1963).</b> Les États-Unis taxent les achats de titres étrangers par leurs résidents pour freiner les sorties de capitaux.</li>
<li><b>Les droits de tirage spéciaux (1969).</b> Le FMI crée un avoir de réserve nouveau, les <dfn data-g="dts">DTS</dfn>, distribué pour la première fois en janvier 1970. C’est un lointain écho du bancor, mais en quantité trop faible pour changer la donne.</li>
</ul>
<p>Les tensions ne sont pas seulement économiques. Pour la France, le système accorde aux États-Unis un « privilège exorbitant », selon l’expression attribuée à Valéry Giscard d’Estaing, alors ministre des Finances. Autrement dit, les États-Unis paient leurs déficits avec leur propre monnaie, que les autres doivent accepter. Le 4 février 1965, le général de Gaulle réclame en conférence de presse un retour à l’étalon-or, sur les conseils de l’économiste Jacques Rueff. La même année, la Banque de France convertit une partie de ses dollars en or.</p>
<p>D’autres fissures s’ouvrent à partir de 1965.</p>
<ul>
<li><b>L’inflation américaine.</b> La guerre du Vietnam et les programmes sociaux de la « Grande Société » sont financés sans hausse d’impôts suffisante. La hausse des prix aux États-Unis passe ainsi de 1,6 % en 1965 à 5,8 % en 1970 (Banque mondiale). Comme toutes les monnaies sont rattachées au dollar, cette inflation se transmet aux autres pays, qui doivent acheter les dollars excédentaires.</li>
<li><b>Les monnaies faibles et fortes.</b> La livre est dévaluée une seconde fois en novembre 1967, de 2,80 à 2,40 dollars. Le franc français est dévalué en 1969, le mark réévalué en 1961 puis en 1969. Les spéculateurs comprennent alors qu’une parité menacée finira par bouger, et parient contre elle sans grand risque. Si la parité tient, ils perdent peu ; si elle cède, ils gagnent beaucoup. Leurs ventes massives rendent d’ailleurs la dévaluation plus probable.</li>
<li><b>Des capitaux de plus en plus mobiles.</b> À partir de la fin des années 1950, des banques de Londres acceptent des dépôts en dollars qui échappent aux règles américaines. Ce marché des <dfn data-g="eurodollar">eurodollars</dfn> grossit très vite. Les contrôles de capitaux prennent l’eau de toutes parts, et le triangle d’incompatibilité se rappelle aux gouvernements.</li>
</ul>
<p>En mars 1968, après une nouvelle ruée sur l’or, le pool est dissous et remplacé par un double marché, avec deux prix de l’or : entre banques centrales, il reste à 35 dollars ; sur le marché libre, son prix flotte. En pratique, les banques centrales s’abstiennent de demander de l’or, de peur de faire tomber le système.</p>
<p>Au printemps 1971, les capitaux affluent vers l’Allemagne. Le 10 mai, le mark est laissé flotter, et la Suisse réévalue le franc d’environ 7 %. Signe des temps, pour la première fois depuis la fin du XIXe siècle, les États-Unis importent plus de marchandises qu’ils n’en exportent.</p>

<h3>Août 1971 à mars 1973, la fin des parités</h3>
<p>Le dimanche 15 août 1971, après un week-end de réunions secrètes à Camp David, le président Richard Nixon annonce à la télévision une « nouvelle politique économique ». Le Trésor américain cesse d’échanger les dollars des banques centrales contre de l’or. On dit que Nixon « ferme le guichet de l’or ». S’y ajoutent une surtaxe de 10 % sur les importations et un gel des prix et des salaires pendant 90 jours.</p>
<p>Le but est de contraindre l’Allemagne, le Japon et les autres pays en excédent à réévaluer leur monnaie. Pourquoi les États-Unis ne dévaluent-ils pas simplement le dollar ? Parce qu’ils ne pouvaient pas le faire seuls : ce sont les autres monnaies qui étaient définies en dollars. Pour que le dollar baisse face au mark ou au yen, il fallait que l’Allemagne et le Japon réévaluent, et ils s’y refusaient. Lors d’une réunion à Rome à la fin de novembre 1971, le secrétaire au Trésor John Connally aurait lancé aux Européens, selon des témoins, que le dollar était « notre monnaie, mais votre problème ».</p>
<p>Les 17 et 18 décembre 1971, les dix principaux pays industrialisés signent les <b>accords du Smithsonian</b>, du nom de l’institution de Washington où ils se réunissent. Le dollar est dévalué, c’est-à-dire qu’il faut désormais 38 dollars, et non plus 35, pour une once d’or. Le yen et le mark sont réévalués d’environ 17 % et 14 % face au dollar, et les marges de fluctuation passent de 1 % à 2,25 %. Ce compromis ne dure guère plus d’un an.</p>
<p>La livre flotte dès juin 1972. En février 1973, le dollar est dévalué une seconde fois, de 10 %, l’once passant à 42,22 dollars. En mars 1973, après de nouvelles attaques, les grands pays renoncent à défendre leurs parités. Six monnaies de la Communauté européenne, dont le mark et le franc français, flottent ensemble face au dollar ; le yen, la livre, la lire et le franc suisse flottent seuls. Ce qui devait être provisoire devient permanent. Les accords de la Jamaïque (janvier 1976), entrés en vigueur en 1978, autorisent chaque pays à choisir son régime de change et retirent à l’or son rôle officiel.</p>
<p>Depuis, les grandes monnaies sont en <dfn data-g="change-flottant">change flottant</dfn>. Leur valeur dépend chaque jour de l’offre et de la demande, et de la confiance dans les banques centrales qui les émettent. La Suisse en sait quelque chose. Le dollar, qui valait 4,37 francs avant 1971, en vaut moins d’un en 2026, soit plus de quatre fois moins.</p>

<h3>Ce qui est resté de Bretton Woods</h3>
<p><b>Les institutions.</b> Le FMI et la Banque mondiale ont survécu au système qui les avait vus naître, mais le FMI a changé de métier. Il ne défend plus des parités ; il prête aux pays en crise, souvent sous conditions, du Mexique en 1982 à la Grèce en 2010, et surveille les politiques économiques de ses 191 membres (en 2026). La Suisse y a adhéré en 1992, après une votation acceptée par 55,8 % des votants. Ces conditions, souvent jugées trop dures, ont valu au Fonds des critiques sévères, de <a href="#eco-stiglitz">Joseph Stiglitz</a> par exemple.</p>
<p><b>Le dollar.</b> Il reste la principale monnaie de réserve, et représente encore plus de la moitié des réserves de change des banques centrales (environ 57 % au deuxième trimestre 2026 selon le FMI). Le « privilège exorbitant » a donc survécu à la fin de la convertibilité.</p>
<p><b>Le débat sur l’ajustement.</b> L’idée de Keynes, selon laquelle les pays en excédent doivent eux aussi s’ajuster, revient sur la table à chaque crise. On l’a entendue face aux excédents chinois des années 2000, puis face à ceux de l’Allemagne pendant la crise de la zone euro.</p>
<p><b>Les changes fixes ailleurs.</b> Le serpent monétaire européen (1972), qui fixe des marges de fluctuation étroites entre monnaies européennes, le Système monétaire européen (1979) puis l’euro (1999) prolongent en Europe l’ambition de changes stables. Plusieurs pays d’Asie, d’Amérique latine ou du Golfe rattachent encore leur monnaie au dollar. Or, quand ces rattachements se combinent avec des capitaux libres, ils peuvent céder brutalement, comme en Asie en 1997.</p>

<h3>Ce qu’en disent les économistes aujourd’hui</h3>
<p><b>Pourquoi le système est-il tombé ?</b> Trois explications, compatibles entre elles, se partagent les économistes.</p>
<ul>
<li><b>Un défaut de construction.</b> Pour les héritiers de Triffin, la chute était inscrite dans le système lui-même, car une monnaie nationale ne peut pas servir durablement de réserve au monde entier tout en restant convertible en un métal dont la quantité ne suit pas.</li>
<li><b>Une politique américaine trop laxiste.</b> Pour des économistes proches du monétarisme (voir la <a href="#c-theorie-quantitative">théorie quantitative de la monnaie</a>), comme Allan Meltzer, c’est la politique monétaire trop expansive des États-Unis à la fin des années 1960 qui a précipité la chute. <a href="#eco-friedman">Milton Friedman</a>, lui, défendait dès 1953 les changes flottants, qui laissent chaque pays choisir son inflation et ajustent les prix relatifs sans crise. Il a salué la fin des parités.</li>
<li><b>Des pays en excédent qui refusent de s’ajuster.</b> Dans la tradition keynésienne, on souligne plutôt l’asymétrie. L’Allemagne et le Japon ont longtemps préféré accumuler des dollars plutôt que réévaluer, et rien ne les y obligeait. S’y ajoute la mobilité des capitaux, qui a rendu les parités attaquables. Les économistes de l’école de la régulation, comme <a href="#eco-aglietta">Michel Aglietta</a>, voient dans cette crise la fin d’un compromis plus large, celui de la croissance d’après-guerre (voir la notion de <a href="#c-mode-regulation">mode de régulation</a>).</li>
</ul>
<p><b>Les changes flottants ont-ils mieux fait ?</b> Les avis restent partagés. Le commerce mondial a certes continué de croître après 1973, ce qui contredit les craintes des défenseurs des changes fixes, mais les taux de change sont devenus très volatils, et les crises de change n’ont pas disparu. Les économistes Barry Eichengreen et Michael Bordo ont aussi montré que les crises bancaires et financières sont beaucoup plus fréquentes depuis les années 1970 qu’à l’époque de Bretton Woods, quand les capitaux étaient contrôlés et les banques strictement réglementées. Les défenseurs de la liberté des capitaux répondent que ces contrôles coûtaient cher en efficacité et en liberté, et que les crises tiennent surtout à de mauvaises politiques nationales.</p>
<p><b>Faut-il un « nouveau Bretton Woods » ?</b> L’expression revient régulièrement, notamment après la crise financière de 2008. Certains proposent de réduire le rôle du dollar au profit des DTS du FMI, d’autres une coordination plus étroite des grandes banques centrales. En 2003, Michael Dooley, David Folkerts-Landau et Peter Garber ont décrit un « Bretton Woods II », où la Chine, en rattachant sa monnaie au dollar et en accumulant des réserves, jouait le rôle de l’Europe des années 1960. D’autres, comme <a href="#eco-krugman">Paul Krugman</a>, jugeaient cette configuration fragile. À ce jour, aucun projet de réforme d’ensemble n’a abouti.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste ouvert"], [
  ["Le système était fragile. Les dollars détenus à l’étranger dépassaient l’or américain dès les années 1960, et la convertibilité n’était plus crédible.", "La part de Bretton Woods dans la croissance des Trente Glorieuses, par rapport au rattrapage technologique et à la reconstruction."],
  ["Changes fixes, capitaux libres et politique monétaire autonome ne vont pas ensemble. Les parités ont cédé quand les capitaux sont devenus mobiles et que les pays ont refusé de sacrifier leur politique monétaire.", "Faut-il préférer la stabilité des changes avec des capitaux contrôlés, ou la liberté des capitaux avec des changes flottants ?"],
  ["Le commerce mondial a continué de croître sous les changes flottants.", "Comment obliger les pays en excédent à participer à l’ajustement, comme le voulait Keynes ?"]
])}

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["1925", "Le Royaume-Uni revient à l’étalon-or à la parité d’avant-guerre."],
  ["Septembre 1931", "Le Royaume-Uni abandonne l’or ; vague de dévaluations dans les années 1930."],
  ["1934", "Les États-Unis fixent le prix de l’or à 35 dollars l’once."],
  ["1941-1943", "Keynes et White rédigent leurs plans ; ils sont publiés en avril 1943."],
  ["1er-22 juillet 1944", "Conférence de Bretton Woods, où 44 pays créent le FMI et la Banque mondiale."],
  ["Décembre 1945", "Les accords entrent en vigueur. Keynes meurt en avril 1946."],
  ["Mai 1947", "Premier prêt de la Banque mondiale (250 millions de dollars, à la France)."],
  ["Juillet-août 1947", "Convertibilité de la livre, suspendue après cinq semaines."],
  ["Septembre 1949", "La livre est dévaluée de 4,03 à 2,80 dollars ; une vingtaine de pays suivent."],
  ["Décembre 1958", "Les monnaies d’Europe de l’Ouest deviennent convertibles."],
  ["1959-1960", "Robert Triffin décrit le dilemme qui porte son nom."],
  ["1961", "Réévaluation du mark ; création du pool de l’or."],
  ["4 février 1965", "De Gaulle réclame le retour à l’étalon-or."],
  ["Novembre 1967", "La livre est dévaluée de 2,80 à 2,40 dollars."],
  ["Mars 1968", "Fin du pool de l’or ; double marché de l’or."],
  ["1969-1970", "Création des droits de tirage spéciaux, distribués en janvier 1970."],
  ["Mai 1971", "Le mark flotte ; le franc suisse est réévalué."],
  ["15 août 1971", "Nixon suspend la convertibilité du dollar en or."],
  ["18 décembre 1971", "Accords du Smithsonian, l’once passe à 38 dollars et les marges à 2,25 %."],
  ["Février-mars 1973", "Seconde dévaluation du dollar (42,22 dollars l’once), puis flottement généralisé."],
  ["Janvier 1976", "Accords de la Jamaïque, chaque pays choisit son régime de change (en vigueur en 1978)."],
  ["Mai 1992", "La Suisse adhère au FMI et à la Banque mondiale."]
])}
<p>Ces dates prennent place sur la <a href="#histoire">frise de l’histoire</a>, entre la Grande Dépression et l’époque monétariste.</p>

<h3>S’exercer</h3>
<p>Trois exercices pour appliquer ce que vous venez de lire. Essayez d’abord seul, puis ouvrez le corrigé.</p>
${exo(1, "Parités croisées et dévaluation · découverte et intermédiaire", `<p>En 1965, après la réévaluation du mark de 1961, une once d’or vaut 35 dollars, un dollar vaut 4,00 marks et une livre vaut 2,80 dollars.</p>
<ol><li>Un touriste américain change 100 dollars à Francfort. Combien reçoit-il de marks ? Combien de dollars obtient un Allemand qui change 600 marks ?</li><li>Combien vaut une once d’or en marks ?</li><li>Combien de marks faut-il pour une livre ?</li><li>En novembre 1967, la livre passe de 2,80 à 2,40 dollars. De combien de pour cent baisse-t-elle face au dollar ?</li><li>Une machine américaine coûte 10 000 dollars. Que coûte-t-elle en livres avant et après la dévaluation ? Un pull écossais coûte 10 livres. Que coûte-t-il en dollars avant et après ?</li></ol>`,
`<ol><li>100 × 4,00 = <b>400 marks</b> ; 600 ÷ 4,00 = <b>150 dollars</b>.</li><li>35 × 4,00 = <b>140 marks</b> l’once.</li><li>2,80 × 4,00 = <b>11,20 marks</b> pour une livre. Les parités avec le dollar fixent aussi tous les cours croisés.</li><li>(2,40 − 2,80) ÷ 2,80 = −0,143, soit une baisse de <b>14,3 %</b>.</li><li>Machine : 10 000 ÷ 2,80 = <b>3 571 livres</b> avant, 10 000 ÷ 2,40 = <b>4 167 livres</b> après, soit 16,7 % de plus. Pull : 10 × 2,80 = <b>28 dollars</b> avant, 10 × 2,40 = <b>24 dollars</b> après. La dévaluation renchérit les importations britanniques et rend les exportations moins chères, ce qui doit réduire le déficit si les acheteurs réagissent assez aux prix (voir l’<a href="#c-elasticite">élasticité</a>). Les deux pourcentages diffèrent. Le prix du pull baisse de 4 dollars sur 28, soit 14,3 %. Celui de la machine en livres monte dans le rapport 2,80 ÷ 2,40 = 1,167, soit 16,7 %. Une baisse et une hausse de même ampleur ne donnent pas le même pourcentage.</li></ol>`)}
${exo(2, "Le stock d’or et le dilemme de Triffin · intermédiaire", `<p>Le stock d’or des États-Unis valait 24,6 milliards de dollars fin 1949 et 10,2 milliards fin 1971, au prix de 35 dollars l’once (figure ci-dessus). Une once pèse 31,1 grammes.</p>
<ol><li>Combien d’onces, puis de tonnes, cela représente-t-il en 1949 et en 1971 ?</li><li>De combien de pour cent le stock a-t-il baissé ?</li><li>Supposons, pour simplifier, que les banques centrales étrangères détiennent 50 milliards de dollars en 1971. À quel prix de l’once le stock d’or américain suffirait-il à tous les rembourser ? Que montre ce calcul ?</li></ol>`,
`<ol><li>1949 : 24,6 milliards ÷ 35 = 703 millions d’onces, × 31,1 g = environ <b>21 900 tonnes</b>. 1971 : 10,2 milliards ÷ 35 = 291 millions d’onces, soit environ <b>9 100 tonnes</b>.</li><li>(10,2 − 24,6) ÷ 24,6 = −0,585, soit une baisse de <b>58,5 %</b>.</li><li>50 milliards ÷ 291 millions d’onces = environ <b>172 dollars l’once</b>, près de cinq fois le prix officiel. La promesse de 35 dollars ne pouvait plus être tenue si tous les détenteurs demandaient de l’or en même temps. C’est exactement la seconde issue du dilemme de Triffin. (Le chiffre de 50 milliards est une hypothèse pour l’exercice.)</li></ol>`)}
${exo(3, "Le triangle d’incompatibilité, hier et aujourd’hui · avancé", `<p>Un pays ne peut avoir que deux des trois objectifs suivants, à savoir des changes fixes, des capitaux libres et une politique monétaire autonome.</p>
<ol><li>Quels sont les deux objectifs retenus à Bretton Woods ? Lequel est sacrifié ?</li><li>Pourquoi l’essor du marché des eurodollars, dans les années 1960, fragilise-t-il les parités ?</li><li>De septembre 2011 à janvier 2015, la Banque nationale suisse a empêché l’euro de descendre sous 1,20 franc, alors que les capitaux circulaient librement. Quel objectif a-t-elle dû abandonner pendant cette période ? Comment cela s’est-il vu dans ses réserves ?</li></ol>`,
`<ol><li>Les changes fixes et l’autonomie monétaire. La liberté des capitaux est sacrifiée, puisque les pays peuvent contrôler les placements vers l’étranger.</li><li>Les eurodollars permettent de déplacer de grosses sommes d’un pays à l’autre en échappant aux contrôles. Si un pays baisse ses taux ou si sa parité paraît menacée, les capitaux fuient, et la banque centrale doit vendre des réserves pour défendre son cours. Le troisième sommet du triangle revient, et l’un des deux autres doit céder.</li><li>Pour tenir le cours plancher avec des capitaux libres, la BNS a renoncé à une politique monétaire autonome. Elle devait créer autant de francs que les investisseurs en demandaient et acheter les euros correspondants. Ses réserves de devises ont fortement augmenté pendant cette période, jusqu’à ce qu’elle abandonne le cours plancher le 15 janvier 2015.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-co3-change">sur le taux de change</a>, <a href="#ex-mo3-ppa">sur la parité des pouvoirs d’achat</a> et <a href="#ex-mo2-franc-refuge">sur le franc valeur refuge</a> prolongent ce sujet.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Accords de Bretton Woods, statuts du FMI (1944) et de la BIRD ; FMI, chronologie officielle du Fonds (${src("https://www.imf.org/external/about/timeline/index.htm", "lire")}) ; texte des statuts de 1944 (${src("https://avalon.law.yale.edu/20th_century/decad047.asp", "lire")}).</li>
<li>John Maynard Keynes, « Proposals for an International Clearing Union », avril 1943 ; Harry Dexter White, « Preliminary Draft Outline of a Proposal for an International Stabilization Fund », 1943.</li>
<li>Robert Triffin, <i>Gold and the Dollar Crisis: The Future of Convertibility</i>, Yale University Press, 1960.</li>
<li>Charles P. Kindleberger, <i>The World in Depression, 1929-1939</i>, University of California Press, 1973 (la « spirale » du commerce mondial).</li>
<li>Barry Eichengreen, <i>Globalizing Capital: A History of the International Monetary System</i>, Princeton University Press, 3e éd., 2019 ; Barry Eichengreen, <i>Exorbitant Privilege</i>, Oxford University Press, 2011.</li>
<li>Michael D. Bordo et Barry Eichengreen (dir.), <i>A Retrospective on the Bretton Woods System</i>, University of Chicago Press, 1993 ; Barry Eichengreen et Michael Bordo, « Crises Now and Then », NBER, document de travail 8716, 2002.</li>
<li>Benn Steil, <i>The Battle of Bretton Woods</i>, Princeton University Press, 2013 ; Robert Skidelsky, <i>John Maynard Keynes</i>, vol. 3, <i>Fighting for Britain 1937-1946</i>, Macmillan, 2000.</li>
<li>Département d’État des États-Unis, Office of the Historian, « Nixon and the End of the Bretton Woods System, 1971-1973 » (${src("https://history.state.gov/milestones/1969-1976/nixon-shock", "lire")}) ; Federal Reserve History, « Nixon Ends Convertibility of U.S. Dollars to Gold » (${src("https://www.federalreservehistory.org/essays/gold-convertibility-ends", "lire")}).</li>
<li>Réserve fédérale, comptes financiers des États-Unis (Z.1), stock d’or monétaire, via FRED (${src("https://fred.stlouisfed.org/series/BOGZ1FL883011203A", "lire")}) ; Banking and Monetary Statistics 1941-1970, section 14.</li>
<li>Angus Maddison, <i>L’Économie mondiale : une perspective millénaire</i>, OCDE, 2001.</li>
<li>Allan H. Meltzer, « U.S. Policy in the Bretton Woods Era », Federal Reserve Bank of St. Louis Review, mai-juin 1991 (${src("https://ideas.repec.org/a/fip/fedlrv/y1991imayp54-83.html", "lire")}).</li>
<li>Milton Friedman, « The Case for Flexible Exchange Rates », dans <i>Essays in Positive Economics</i>, 1953 ; Robert Mundell, « Capital Mobility and Stabilization Policy under Fixed and Flexible Exchange Rates », 1963.</li>
<li>Michael Dooley, David Folkerts-Landau et Peter Garber, « An Essay on the Revived Bretton Woods System », NBER, document de travail 9971, 2003.</li>
<li>FMI, Currency Composition of Official Foreign Exchange Reserves (COFER), données du deuxième trimestre 2026, publiées le 30 septembre 2026 (${src("https://data.imf.org/en/datasets/IMF.STA:COFER", "lire")}) ; Banque mondiale, inflation des prix à la consommation (${src("https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG", "lire")}).</li>
<li>Banque nationale suisse, communiqués du 6 septembre 2011 et du 15 janvier 2015 sur le cours plancher ; Chancellerie fédérale, votation du 17 mai 1992 sur l’adhésion aux institutions de Bretton Woods.</li>
</ul>

${retenir([
  "Bretton Woods fixe en 1944 un système de changes fixes mais ajustables : le dollar est convertible en or à 35 dollars l’once pour les banques centrales, et les autres monnaies sont rattachées au dollar.",
  "Pour tenir sa parité, une banque centrale achète ou vend des dollars. Un pays en déficit perd ainsi des réserves ; un pays en excédent, lui, crée de la monnaie et importe de l’inflation.",
  "Le système choisit les changes fixes et l’autonomie des politiques monétaires, au prix du contrôle des capitaux. C’est l’un des trois choix possibles du triangle d’incompatibilité.",
  "Le plan Keynes, plus ambitieux et symétrique, est écarté au profit du plan White, si bien que les pays en déficit portent l’essentiel de l’ajustement.",
  "Le dilemme de Triffin, l’inflation américaine, les excédents allemand et japonais et la mobilité croissante des capitaux font tomber le système entre 1971 et 1973.",
  "Le FMI, la Banque mondiale et le rôle central du dollar ont survécu. Le débat sur l’ajustement des pays en excédent, lui, reste ouvert."
], `les notions <a href="#c-taux-de-change">taux de change</a>, <a href="#c-politique-monetaire">politique monétaire</a>, <a href="#c-mode-regulation">mode de régulation</a>, <a href="#c-fonctions-monnaie">fonctions de la monnaie</a> et <a href="#c-stagflation">stagflation</a>, les grandes questions <a href="#q-monnaie">sur la monnaie</a> et <a href="#q-cooperation">sur la coopération</a>, le portrait de <a href="#eco-keynes">Keynes</a>, le <a href="#simulateur-planche-a-billets">simulateur de la planche à billets</a> et l’inflation des grandes économies dans <a href="#chiffres">Les chiffres</a>.`)}
`
  };
})();
