/* Œconomia, dossiers de crise : la crise des subprimes et la Grande Récession (2007-2009) (14.12.2026).
   Dossier complet de la rubrique Crises, chargé à la demande (table TOURNANTS de chargement.js, rubrique « crises »). */
(function () {
  const { T, S, M, fig, arrow } = OEC.pfx;
  const essentiel = (pts) => `<div class="essentiel"><span>L’essentiel</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const exo = (n, titre, enonce, corrige) => `<div class="exo-t"><b class="exo-n">Exercice ${n} · ${titre}</b>${enonce}<details class="corrige"><summary>Voir le corrigé</summary>${corrige}</details></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const B = (c) => `style="fill:${c}; font:700 12.5px Geist, sans-serif"`;
  const nb = (v) => String(v).replace(".", ",");

  /* Glossaire de secours */
  const G = OEC.glossaire = OEC.glossaire || {};
  const g = (k, nom, def) => { if (!G[k]) G[k] = [nom, def]; };
  g("pib", "PIB", "Produit intérieur brut. Valeur de tout ce qu’un pays produit en une année. On l’utilise pour mesurer la taille d’une économie et comparer des dépenses entre elles.");
  g("subprime", "Subprime", "Crédit accordé à un emprunteur jugé peu solvable, parce que ses revenus sont faibles ou irréguliers, ou parce qu’il a déjà eu des incidents de paiement. Il est plus risqué, donc plus cher que les crédits ordinaires, dits « prime ».");
  g("titrisation", "Titrisation", "Technique qui consiste à regrouper des crédits, par exemple des milliers de prêts immobiliers, et à les revendre à des investisseurs sous forme de titres. Les remboursements des emprunteurs servent à payer les détenteurs de ces titres.");
  g("tranche", "Tranche", "Part d’un titre issu de la titrisation, qui a son propre rang. Les tranches inférieures absorbent les premières pertes et rapportent davantage. Les tranches supérieures ne perdent qu’en dernier et rapportent moins.");
  g("agence-notation", "Agence de notation", "Entreprise qui évalue le risque qu’un emprunteur, un État ou un titre ne rembourse pas, et lui attribue une note, de AAA, la meilleure, à D, le défaut. Les trois principales sont Standard & Poor’s, Moody’s et Fitch.");
  g("effet-levier", "Effet de levier", "Fait d’investir avec de l’argent emprunté pour augmenter son rendement. Le levier démultiplie les gains quand tout va bien, mais aussi les pertes quand les prix baissent.");
  g("fonds-propres", "Fonds propres", "Argent apporté par les actionnaires d’une banque et bénéfices qu’elle a gardés. Ils servent de coussin pour absorber les pertes. Une banque dont les pertes dépassent ses fonds propres est en faillite.");
  g("banque-investissement", "Banque d’investissement", "Banque qui ne collecte pas de dépôts du public, mais conseille les entreprises, place leurs titres sur les marchés et négocie pour son propre compte. Elle se finance surtout en empruntant à court terme sur les marchés.");
  g("finance-ombre", "Finance de l’ombre", "Ensemble des institutions qui font un travail proche de celui des banques, prêter, transformer de l’épargne à court terme en crédits à long terme, sans en avoir les règles ni la protection. On parle aussi de shadow banking.");
  g("cds", "CDS", "Credit default swap. Contrat d’assurance contre le défaut d’un emprunteur. L’acheteur verse une prime régulière, et le vendeur paie la perte si l’emprunteur fait défaut. On peut en acheter sans détenir la dette assurée.");
  g("preteur-dernier-ressort", "Prêteur en dernier ressort", "Rôle d’une banque centrale qui prête sans limite, en cas de panique, à des banques solvables mais manquant d’argent liquide, pour éviter que la peur ne provoque leur faillite.");
  g("assouplissement-quantitatif", "Assouplissement quantitatif", "Achat massif de titres, surtout des obligations d’État, par la banque centrale, pour faire baisser les taux d’intérêt à long terme et soutenir l’économie quand son taux directeur est déjà proche de zéro.");
  g("risque-systemique", "Risque systémique", "Risque que la faillite d’une institution entraîne celle de beaucoup d’autres, parce qu’elles sont liées par des prêts, des contrats ou la confiance, et menace tout le système financier.");
  g("alea-moral", "Aléa moral", "Situation où quelqu’un prend plus de risques parce qu’il sait qu’il ne supportera pas seul les pertes, par exemple une banque qui compte être sauvée par l’État.");

  /* =====================================================================
     Figure 1. La chaîne de la titrisation
     ===================================================================== */
  const figChaine = fig(360, (() => {
    const box = (x, y, w, t, st, c) => `<rect x="${x}" y="${y}" width="${w}" height="58" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:1.8"/><text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" ${B("var(--ink)")}>${t}</text><text x="${x + w / 2}" y="${y + 42}" text-anchor="middle" ${S}>${st}</text>`;
    let s = `<text x="20" y="24" ${T}>De la maison de Floride à la banque de Zurich, la chaîne de la titrisation</text>`;
    s += box(20, 52, 140, "Ménage", "emprunte pour acheter", "var(--note)");
    s += box(180, 52, 140, "Prêteur", "accorde le crédit", "var(--note)");
    s += box(340, 52, 140, "Banque", "regroupe les crédits", "var(--plum)");
    s += box(500, 52, 120, "Véhicule", "émet des titres", "var(--plum)");
    s += arrow(162, 81, 176, 81, "var(--ink-soft)") + arrow(322, 81, 336, 81, "var(--ink-soft)") + arrow(482, 81, 496, 81, "var(--ink-soft)");
    s += arrow(560, 112, 560, 150, "var(--ink-soft)");
    s += box(370, 154, 250, "Titres découpés en tranches", "notés AAA, BBB… par les agences", "var(--gold)");
    s += arrow(366, 183, 302, 183, "var(--ink-soft)");
    s += box(20, 154, 278, "Investisseurs du monde entier", "fonds, assureurs, banques européennes", "var(--serial)");
    s += `<text x="160" y="248" text-anchor="middle" ${S}>chaque maillon touche une commission</text>`;
    s += `<text x="160" y="264" text-anchor="middle" ${S}>et revend le risque au suivant</text>`;
    s += `<line x1="20" y1="290" x2="620" y2="290" style="stroke:var(--line)"/>`;
    s += `<text x="20" y="312" style="fill:var(--ink); font:600 12px Geist, sans-serif">Le problème, celui qui accorde le crédit ne garde pas le risque.</text>`;
    s += `<text x="20" y="330" ${S}>Le prêteur est payé au volume, pas à la qualité. Il n’a plus de raison de vérifier les revenus de l’emprunteur.</text>`;
    s += `<text x="20" y="347" ${S}>Et l’investisseur final, à l’autre bout du monde, ne connaît ni l’emprunteur ni la maison.</text>`;
    return s;
  })(), "Le modèle « octroyer pour céder » disperse les crédits immobiliers américains dans le monde entier. En théorie, il répartit le risque. En pratique, il a dilué la responsabilité et rendu les pertes impossibles à localiser quand la crise a éclaté. Schéma d’Œconomia.", "Schéma : un ménage emprunte auprès d’un prêteur, qui revend le crédit à une banque, qui le regroupe avec d’autres dans un véhicule émettant des titres découpés en tranches notées par les agences, achetés par des investisseurs du monde entier.");

  /* =====================================================================
     Figure 2. Les tranches : qui perd en premier ?
     ===================================================================== */
  const figTranches = fig(330, (() => {
    const L = 60, W = 170, top = 50, H = 230, Y = (p) => top + H * (1 - p / 100);
    let s = `<text x="20" y="24" ${T}>Un paquet de 100 millions de crédits, découpé en trois tranches</text>`;
    const tr = [[20, 100, "Tranche supérieure", "80 millions · notée AAA", "rendement le plus faible", "var(--plum)"], [5, 20, "Tranche intermédiaire", "15 millions · notée BBB", "rendement moyen", "var(--gold)"], [0, 5, "Tranche inférieure", "5 millions · non notée", "rendement le plus élevé", "var(--serial)"]];
    const yl = [140, 208, 262];
    tr.forEach(([a, b, t, st, r, c], k) => {
      s += `<rect x="${L}" y="${Y(b)}" width="${W}" height="${Y(a) - Y(b)}" style="fill:${c}; opacity:.85; stroke:var(--card); stroke-width:2"/>`;
      const ym = (Y(a) + Y(b)) / 2;
      s += `<polyline points="${L + W + 4},${ym} ${L + W + 18},${ym} ${L + W + 30},${yl[k] - 4}" style="fill:none; stroke:${c}; stroke-width:1.4"/>`;
      s += `<text x="${L + W + 36}" y="${yl[k] - 6}" ${B("var(--ink)")}>${t}</text><text x="${L + W + 36}" y="${yl[k] + 10}" ${S}>${st}, ${r}</text>`;
    });
    [0, 5, 20, 100].forEach((p) => { s += `<text x="${L - 8}" y="${Y(p) + 4}" text-anchor="end" ${M}>${p}</text>`; });
    s += arrow(L + W / 2, Y(0) + 30, L + W / 2, Y(0) + 6, "var(--serial)");
    s += `<text x="${L + W / 2}" y="${Y(0) + 44}" text-anchor="middle" style="fill:var(--serial); font:600 11.5px Geist, sans-serif">les pertes montent par le bas</text>`;
    s += `<text x="${L + W + 36}" y="${Y(100) + 8}" ${S}>Tant que les pertes restent sous 20 millions,</text><text x="${L + W + 36}" y="${Y(100) + 24}" ${S}>la tranche AAA ne perd rien.</text>`;
    return s;
  })(), "Les remboursements des emprunteurs paient d’abord la tranche supérieure, puis l’intermédiaire, puis l’inférieure. Les pertes suivent l’ordre inverse. Les agences jugeaient très improbable que les pertes atteignent 20 %, et donnaient la note AAA à la plus grande partie du paquet, alors que les crédits eux-mêmes étaient risqués. Schéma d’Œconomia, chiffres choisis pour l’exemple.", "Colonne découpée en trois : de 0 à 5 millions la tranche inférieure non notée, de 5 à 20 millions la tranche intermédiaire notée BBB, de 20 à 100 millions la tranche supérieure notée AAA ; les pertes touchent d’abord le bas de la colonne.");

  /* =====================================================================
     Figure 3. Le prix des maisons aux États-Unis
     ===================================================================== */
  const MAISON = [[1998, "1er trim. 1998", 86.4], [2000, "1er trim. 2000", 100], [2006.33, "2e trim. 2006", 189.5], [2012, "1er trim. 2012", 127.3]];
  const figMaisons = fig(320, (() => {
    const L = 64, R = 612, X = (t) => L + (t - 1997) * (R - L) / 16, Y = (v) => 270 - v * 1.1;
    let s = `<text x="20" y="24" ${T}>Prix des logements aux États-Unis, indice Case-Shiller national (2000 = 100)</text>`;
    [0, 50, 100, 150, 200].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v}</text>`; });
    for (let a = 1998; a <= 2012; a += 2) s += `<text x="${X(a)}" y="${Y(0) + 20}" text-anchor="middle" ${M}>${a}</text>`;
    s += `<polyline points="${MAISON.map(([t, , v]) => `${X(t)},${Y(v)}`).join(" ")}" style="fill:none; stroke:var(--serial); stroke-width:2.6"/>`;
    MAISON.forEach(([t, lab, v]) => { s += `<circle cx="${X(t)}" cy="${Y(v)}" r="4.5" style="fill:var(--serial)"><title>${lab} : ${nb(v)}</title></circle><text x="${X(t)}" y="${Y(v) - 12}" text-anchor="middle" style="fill:var(--ink); font:700 11.5px Geist, sans-serif">${nb(v)}</text>`; });
    s += `<text x="${(X(2006.33) + X(2012)) / 2 + 18}" y="${Y(165)}" ${S}>−33 % en six ans</text>`;
    s += `<text x="${(X(1998) + X(2006.33)) / 2 - 40}" y="${Y(160)}" ${S}>× 2,2 en huit ans</text>`;
    return s;
  })(), "Les prix ont plus que doublé entre 1998 et le printemps 2006, puis perdu environ un tiers jusqu’au début de 2012. Dans certaines villes, comme Las Vegas ou Phoenix, la baisse a dépassé 50 %. Les modèles des banques et des agences de notation supposaient qu’une baisse simultanée dans tout le pays était presque impossible. Quatre points relevés de l’indice S&P/Case-Shiller national, corrigé des variations saisonnières, d’après la Federal Reserve Bank of St. Louis.", "Graphique en ligne : l’indice des prix des logements américains passe de 86 en 1998 à 100 en 2000, culmine à 190 au printemps 2006, puis retombe à 127 au début de 2012.");

  /* =====================================================================
     Figure 4. Le levier d’une banque
     ===================================================================== */
  const figLevier = fig(330, (() => {
    const bilan = (x, titre, fp, c, lev) => {
      const H = 200, top = 70, hf = H * fp / 100;
      let t = `<text x="${x + 130}" y="52" text-anchor="middle" ${B("var(--ink)")}>${titre}</text>`;
      t += `<rect x="${x}" y="${top}" width="120" height="${H}" style="fill:var(--note); opacity:.25; stroke:var(--note)"/><text x="${x + 60}" y="${top + H / 2}" text-anchor="middle" ${S}>Actifs</text><text x="${x + 60}" y="${top + H / 2 + 16}" text-anchor="middle" ${M}>100</text>`;
      t += `<rect x="${x + 140}" y="${top}" width="120" height="${H - hf}" style="fill:var(--plum); opacity:.25; stroke:var(--plum)"/><text x="${x + 200}" y="${top + (H - hf) / 2}" text-anchor="middle" ${S}>Dettes</text><text x="${x + 200}" y="${top + (H - hf) / 2 + 16}" text-anchor="middle" ${M}>${nb(Math.round((100 - fp) * 10) / 10)}</text>`;
      t += `<rect x="${x + 140}" y="${top + H - hf}" width="120" height="${hf}" style="fill:${c}; stroke:${c}"/><text x="${x + 274}" y="${top + H - hf / 2 + 4}" ${B(c)}>${nb(fp)}</text>`;
      t += `<text x="${x + 130}" y="296" text-anchor="middle" ${S}>Fonds propres ${nb(fp)} · levier ${lev} pour 1</text>`;
      t += `<text x="${x + 130}" y="314" text-anchor="middle" style="fill:var(--ink); font:600 12px Geist, sans-serif">Une perte de ${Math.floor(fp)} % des actifs suffit à la ruiner</text>`;
      return t;
    };
    let s = `<text x="20" y="24" ${T}>Deux bilans de banque, deux coussins de sécurité</text>`;
    s += bilan(20, "Banque prudente", 10, "var(--gold)", 10);
    s += bilan(340, "Lehman Brothers en 2007", 3.2, "var(--serial)", 31);
    return s;
  })(), "Une banque finance ses actifs, ses crédits et ses titres, par des dettes et par ses fonds propres. Avec un levier de 31 pour 1, comme Lehman Brothers à la fin de 2007, une baisse de 3 % de la valeur des actifs efface tout le capital. Schéma d’Œconomia, bilans simplifiés.", "Deux bilans : à gauche, une banque avec 100 d’actifs, 90 de dettes et 10 de fonds propres ; à droite, Lehman Brothers avec 100 d’actifs, 96,8 de dettes et seulement 3,2 de fonds propres.");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["subprimes-2008"] = {
    auteurs: ["minsky", "keynes", "friedman", "stiglitz", "krugman", "summers"],
    notions: ["instabilite-financiere", "preteur-dernier-ressort", "alea-moral", "asymetrie-information", "trappe-liquidite", "multiplicateur", "stagnation-seculaire"],
    liens: { questions: ["crises", "monnaie", "etat"], crises: ["subprimes", "krach29"], lab: 5, tournants: ["euro", "new-deal", "crise-asiatique", "thatcher-reagan"] },
    quiz: { theme: "finance", quiz: [
      { q: "Pourquoi la titrisation a-t-elle poussé les prêteurs américains à accorder des crédits de plus en plus risqués ?", o: ["Parce que l’État fédéral garantissait tous les crédits subprimes", "Parce qu’ils revendaient les crédits et ne supportaient plus le risque de non-remboursement", "Parce que les taux d’intérêt étaient interdits au-dessus de 2 %", "Parce que les emprunteurs subprimes avaient tous des revenus élevés"], c: 1,
        e: "Dans le modèle « octroyer pour céder », le prêteur touche une commission sur chaque crédit, puis le revend à une banque qui le transforme en titres. S’il n’est pas remboursé, ce n’est plus son problème. Il est donc payé au volume plutôt qu’à la qualité, et n’a plus de raison de vérifier les revenus des emprunteurs. C’est un problème d’asymétrie d’information." },
      { q: "Lehman Brothers avait un levier d’environ 31 pour 1 à la fin de 2007. Quelle baisse de la valeur de ses actifs suffisait à effacer ses fonds propres ?", o: ["Environ 31 %", "Environ 10 %", "Environ 3 %", "Environ 50 %"], c: 2,
        e: "Avec 31 dollars d’actifs pour 1 dollar de fonds propres, les fonds propres ne représentent que 1 ÷ 31, soit environ 3,2 % des actifs. Une baisse de 3 % de la valeur des actifs suffit à les faire disparaître. Le levier démultiplie les gains quand tout va bien, et les pertes quand les prix baissent." },
      { q: "Qu’ont fait les banques centrales en 2008 que la Réserve fédérale n’avait pas fait en 1930-1933 ?", o: ["Elles ont relevé leurs taux pour défendre leur monnaie", "Elles ont laissé les banques faire faillite pour assainir le système", "Elles ont prêté massivement aux banques et baissé leurs taux vers zéro", "Elles ont rétabli l’étalon-or pour rassurer les épargnants"], c: 2,
        e: "Instruites par l’histoire de la Grande Dépression, les banques centrales ont joué leur rôle de prêteur en dernier ressort. Elles ont prêté sans compter aux banques, baissé leurs taux vers zéro dès la fin de 2008 et acheté massivement des titres. La masse monétaire ne s’est pas effondrée comme dans les années 1930, et la déflation a été évitée." },
      { q: "Pourquoi des titres notés AAA ont-ils pu perdre une grande partie de leur valeur ?", o: ["Parce que les modèles supposaient que les défauts ne se produiraient pas tous en même temps", "Parce que la Réserve fédérale a interdit leur vente en 2007", "Parce que les agences de notation avaient volontairement noté les titres trop bas", "Parce que les investisseurs européens refusaient les titres en dollars"], c: 0,
        e: "La tranche AAA ne perdait que si les pertes du paquet de crédits dépassaient un seuil élevé, par exemple 20 %. Les modèles jugeaient cela presque impossible, car ils supposaient que les prix des maisons ne baisseraient pas partout en même temps. Quand la baisse est devenue nationale, les défauts se sont produits ensemble, et même les tranches supérieures ont été touchées. Les agences, payées par les émetteurs, avaient en outre intérêt à ne pas être trop sévères." },
      { q: "Combien la Confédération a-t-elle injecté dans UBS en octobre 2008, et avec quel résultat ?", o: ["6 milliards de francs, revendus en 2009 avec un gain d’environ 1,2 milliard", "60 milliards de francs, perdus en totalité", "600 millions de francs, remboursés sans intérêt", "Rien, seule la BNS est intervenue"], c: 0,
        e: "Le 16 octobre 2008, la Confédération souscrit un emprunt d’UBS de 6 milliards de francs, converti en actions, tandis que la BNS reprend jusqu’à 60 milliards de dollars d’actifs toxiques dans un fonds spécial, le StabFund. La Confédération revend sa participation en août 2009 avec un gain d’environ 1,2 milliard de francs, et la BNS revend le StabFund à UBS fin 2013 avec un gain de 3,76 milliards de dollars. Le sauvetage n’a finalement rien coûté au contribuable, mais il a fait peser un risque énorme sur l’État." }
    ]},
    html: `
${essentiel([
  `Au début des années 2000, les taux d’intérêt bas et l’épargne abondante du reste du monde alimentent une bulle immobilière aux États-Unis. Des millions de crédits sont accordés à des ménages peu solvables, les <dfn data-g="subprime">subprimes</dfn>.`,
  `Ces crédits sont regroupés, découpés en <dfn data-g="tranche">tranches</dfn> et revendus dans le monde entier par la <dfn data-g="titrisation">titrisation</dfn>. Les banques, très endettées, en achètent massivement. Celui qui accorde le crédit ne garde plus le risque.`,
  `En 2006, les prix des maisons commencent à baisser. Les défauts se multiplient, les titres deviennent impossibles à évaluer et, à partir d’août 2007, les banques cessent de se prêter entre elles. Le 15 septembre 2008, la faillite de Lehman Brothers déclenche une panique mondiale.`,
  `Les États sauvent leurs banques, UBS comprise, et les banques centrales baissent leurs taux vers zéro et créent massivement de la monnaie. La production mondiale recule en 2009 pour la première fois depuis la guerre, mais les leçons de 1929 évitent une seconde Grande Dépression.`,
  `La crise laisse des cicatrices durables, une reprise lente, la colère contre les banques et une montée des populismes. Elle a fait naître de nouvelles règles, plus de fonds propres pour les banques et une surveillance renforcée, dont on débat encore de l’efficacité.`
])}

<h3>Un monde inondé d’argent bon marché</h3>
<p>Pour comprendre la crise de 2008, il faut remonter au début des années 2000. En 2001, la bulle Internet éclate, puis les attentats du 11 septembre ébranlent la confiance. Pour éviter une récession profonde, la Réserve fédérale américaine, présidée par Alan Greenspan, baisse son taux directeur de 6,5 % à 1 %, un niveau qu’elle maintient de juin 2003 à juin 2004. Emprunter n’a jamais été aussi bon marché depuis un demi-siècle.</p>
<p>Au même moment, l’argent du reste du monde afflue vers les États-Unis. La Chine, les pays exportateurs de pétrole et d’autres pays émergents accumulent d’énormes excédents commerciaux et les placent en obligations américaines. Les pays d’Asie, échaudés par la crise de 1997, veulent aussi se constituer des réserves pour ne plus dépendre du FMI (voir le grand tournant <a href="#t-crise-asiatique">sur la crise asiatique</a>). En 2005, Ben Bernanke, alors gouverneur de la Fed, parle d’une « surabondance d’épargne mondiale ». Cette épargne fait baisser les taux à long terme, même quand la Fed commence à relever les siens à partir de 2004.</p>
<p>Avec des taux si bas, les placements sûrs rapportent peu. Les investisseurs, les fonds de pension et les banques se lancent dans une course au rendement. Ils cherchent des placements qui rapportent un peu plus, tout en paraissant aussi sûrs. Wall Street va les fabriquer.</p>

<h3>La fabrique des subprimes</h3>
<p>Aux États-Unis, devenir propriétaire est un idéal national, et les gouvernements successifs l’encouragent. Pendant longtemps, les ménages modestes, aux revenus irréguliers ou qui ont déjà eu des incidents de paiement avaient du mal à obtenir un crédit immobilier. Au début des années 2000, les prêteurs leur ouvrent grand les portes. Ces crédits risqués, dits <dfn data-g="subprime">subprimes</dfn>, passent d’une part marginale à environ un crédit immobilier sur cinq en 2005 et 2006.</p>
<p>Les conditions sont souvent piégeuses. Beaucoup de prêts commencent par deux ans à un taux d’appel bas, puis passent à un <dfn data-g="taux-variable">taux variable</dfn> bien plus élevé. Certains n’exigent aucun apport, d’autres aucune preuve de revenu. On les surnomme alors les prêts « NINJA », pour <i>no income, no job, no assets</i>, ni revenu, ni emploi, ni patrimoine. Le pari implicite est simple. Tant que les prix des maisons montent, l’emprunteur pourra revendre ou renégocier son prêt avant que la mensualité n’explose.</p>
<p><b>Octroyer pour céder.</b> Pourquoi des prêteurs accordent-ils des crédits qu’ils savent fragiles ? Parce qu’ils ne les gardent pas. Ils les revendent aussitôt à des banques de Wall Street, qui les regroupent par milliers et les transforment en titres vendus aux investisseurs. C’est la <dfn data-g="titrisation">titrisation</dfn>. Le prêteur est payé à chaque crédit accordé, et le risque de non-remboursement passe à d’autres. Il a donc intérêt à prêter beaucoup, plutôt qu’à bien prêter. Les économistes parlent d’<a href="#c-asymetrie-information">asymétrie d’information</a>, car celui qui connaît l’emprunteur n’est plus celui qui supporte le risque.</p>
${figChaine}
<p><b>La magie des tranches.</b> Les banques ne vendent pas les crédits tels quels. Elles découpent chaque paquet en <dfn data-g="tranche">tranches</dfn>, comme un immeuble en étages. Quand des emprunteurs ne remboursent pas, les pertes touchent d’abord la tranche la plus basse, qui rapporte le plus. La tranche la plus haute n’est touchée qu’en dernier, si les pertes deviennent énormes. Ainsi, avec des crédits risqués, on fabrique des titres jugés presque sans risque. Les banques vont plus loin encore en regroupant des tranches intermédiaires pour les redécouper à leur tour, dans des produits appelés CDO.</p>
${figTranches}
<p><b>Les agences de notation.</b> Pour vendre ces titres, il faut une bonne note. Les <dfn data-g="agence-notation">agences de notation</dfn>, Standard & Poor’s, Moody’s et Fitch, accordent la note AAA, la meilleure, à la majorité des tranches supérieures. Or elles sont payées par les banques qui émettent les titres, et une banque mécontente peut s’adresser à une concurrente. Leurs modèles reposent en outre sur une hypothèse fragile, celle que les prix des maisons ne peuvent pas baisser en même temps dans tout le pays.</p>
<p><b>L’assurance qui n’en était pas une.</b> Enfin, les investisseurs peuvent s’assurer contre le défaut de ces titres en achetant des <dfn data-g="cds">CDS</dfn>. Le géant de l’assurance AIG en vend des centaines de milliards de dollars, en encaissant les primes sans mettre de côté de quoi payer en cas de crise. Il parie, comme tout le monde, que la catastrophe n’arrivera pas.</p>

<h3>Des banques bâties sur du sable</h3>
<p>Les titres adossés aux subprimes ne restent pas chez des épargnants prudents. Une grande partie est achetée par les banques elles-mêmes, en Amérique comme en Europe. UBS, la plus grande banque suisse, en accumule des dizaines de milliards de dollars, tout comme des banques allemandes, britanniques ou françaises.</p>
<p><b>Le levier.</b> Pour acheter ces titres, les banques empruntent massivement. Leur <dfn data-g="effet-levier">effet de levier</dfn> explose. Chez Lehman Brothers, quatrième <dfn data-g="banque-investissement">banque d’investissement</dfn> américaine, les actifs représentent environ 31 fois les <dfn data-g="fonds-propres">fonds propres</dfn> à la fin de 2007. Cela veut dire qu’une baisse d’à peine 3 % de la valeur des actifs suffit à effacer tout le capital.</p>
${figLevier}
<p><b>Des dettes à très court terme.</b> Ces banques financent des titres à long terme avec des emprunts à quelques jours, qu’elles doivent renouveler sans cesse sur les marchés. Une partie de ces activités se déroule hors des banques traditionnelles, dans des fonds, des véhicules spéciaux et des sociétés financières qui font le métier de banquier sans en avoir les règles ni la protection. C’est la <dfn data-g="finance-ombre">finance de l’ombre</dfn>. Tant que les prêteurs ont confiance, le système fonctionne. Mais si la confiance disparaît, ils peuvent tous retirer leur argent le même jour. C’est une panique bancaire, comme en 1930, mais sans déposants dans la rue, entre professionnels et devant des écrans.</p>
<p>En août 2005, lors de la réunion des banquiers centraux à Jackson Hole, l’économiste Raghuram Rajan, alors au FMI, avertit que la finance est devenue plus risquée et que les incitations des banquiers les poussent à prendre des risques cachés. Il est vivement critiqué par plusieurs participants, dont Lawrence Summers. L’année suivante, la Fed et la plupart des économistes jugent encore que le système financier est solide.</p>

<h3>2006-2007, le retournement</h3>
<p>Entre 2004 et 2006, la Fed relève progressivement son taux de 1 % à 5,25 %. Les mensualités des prêts à taux variable augmentent, au moment même où les taux d’appel arrivent à échéance. Au printemps 2006, les prix des maisons atteignent leur sommet, puis commencent à baisser.</p>
${figMaisons}
<p>Le pari sur lequel reposait tout le système s’effondre. Les emprunteurs qui ne peuvent plus payer ne peuvent pas non plus revendre leur maison au prix de leur dette. Les défauts se multiplient, les saisies aussi, et les maisons saisies mises en vente font encore baisser les prix. En avril 2007, New Century, l’un des principaux prêteurs subprimes, fait faillite. En juin, deux fonds de la banque Bear Stearns, chargés de titres immobiliers, s’effondrent.</p>
<p><b>Le 9 août 2007.</b> La banque française BNP Paribas gèle trois de ses fonds, car elle ne peut plus calculer la valeur des titres américains qu’ils détiennent. Ce jour-là, beaucoup d’historiens datent le début de la crise. Personne ne sait plus où se trouvent les pertes, ni quelle banque est solide. Les banques cessent de se prêter entre elles, et la Banque centrale européenne doit injecter près de 95 milliards d’euros en une journée.</p>
<p>En septembre 2007, au Royaume-Uni, les clients de la banque Northern Rock font la queue devant les agences pour retirer leur argent. C’est la première panique bancaire britannique depuis plus d’un siècle. La banque sera nationalisée en février 2008. En mars 2008, Bear Stearns, cinquième banque d’investissement américaine, est au bord de la faillite. La Fed organise sa reprise par JPMorgan, en garantissant une partie de ses actifs.</p>

<h3>Septembre 2008, le mois où tout a basculé</h3>
<p>En septembre 2008, les événements s’accélèrent au point que les responsables américains vivent, selon leurs propres mots, au jour le jour.</p>
<ul>
<li><b>7 septembre.</b> L’État américain place sous tutelle Fannie Mae et Freddie Mac, deux géants semi-publics qui garantissent ou détiennent environ la moitié des crédits immobiliers du pays.</li>
<li><b>15 septembre.</b> Faute de repreneur, et après le refus du gouvernement de la sauver, Lehman Brothers dépose son bilan. Avec 639 milliards de dollars d’actifs, c’est la plus grande faillite de l’histoire des États-Unis. Le même week-end, Merrill Lynch se vend en catastrophe à Bank of America.</li>
<li><b>16 septembre.</b> Le gouvernement sauve AIG avec un prêt de 85 milliards de dollars, car sa faillite aurait laissé sans assurance des centaines de banques dans le monde. Le même jour, un grand fonds monétaire, le Reserve Primary Fund, qui détenait des titres de Lehman, annonce que ses parts valent moins que leur prix d’achat. Les épargnants retirent en masse leur argent de ces fonds, jusque-là jugés aussi sûrs qu’un compte en banque.</li>
<li><b>29 septembre.</b> La Chambre des représentants rejette le plan de sauvetage des banques préparé par le secrétaire au Trésor Henry Paulson. Le Dow Jones perd près de 7 % dans la journée. Le plan, de 700 milliards de dollars, est finalement adopté le 3 octobre.</li>
</ul>
<p>La panique devient mondiale. Le crédit se bloque partout, même entre entreprises solides. En Europe, les gouvernements sauvent Fortis et Dexia en Belgique, Hypo Real Estate en Allemagne, et nationalisent en partie plusieurs grandes banques britanniques. Le 30 septembre, l’Irlande garantit toutes les dettes de ses banques. Début octobre, les trois grandes banques islandaises, dont les actifs représentaient environ dix fois le PIB du pays, s’effondrent en quelques jours. Le 8 octobre, six banques centrales, dont la Fed, la BCE et la Banque nationale suisse, baissent leurs taux ensemble, une première.</p>
<p><b>Fallait-il sauver Lehman ?</b> La question divise encore. Pour Henry Paulson et Ben Bernanke, la Fed n’avait pas le droit de prêter à une banque insolvable sans garanties suffisantes, et aucun repreneur ne s’était présenté. Pour beaucoup d’économistes, laisser tomber Lehman a été l’erreur qui a transformé une crise grave en panique mondiale. D’autres répondent qu’un sauvetage de plus aurait encouragé encore davantage les banques à prendre des risques, en comptant sur l’État. C’est le problème de l’<a href="#c-alea-moral">aléa moral</a>.</p>

<h3>La Suisse et le sauvetage d’UBS</h3>
<p>En Suisse, la crise frappe d’abord UBS. La banque, qui avait voulu devenir un grand acteur de Wall Street, a accumulé d’énormes positions sur les titres immobiliers américains. Ses dépréciations atteignent des dizaines de milliards de dollars entre 2007 et 2009. À l’automne 2008, ses clients retirent leurs fonds et elle ne parvient plus à lever de capital sur les marchés.</p>
<p>Le 16 octobre 2008, le Conseil fédéral, la Banque nationale suisse et la Commission fédérale des banques annoncent un plan de sauvetage en deux volets.</p>
<ul>
<li>La Confédération souscrit un emprunt d’UBS de 6 milliards de francs, obligatoirement converti en actions, pour renforcer ses fonds propres.</li>
<li>La BNS crée un fonds spécial, le StabFund, qui peut reprendre jusqu’à 60 milliards de dollars d’actifs toxiques d’UBS, financé à 90 % par un prêt de la BNS.</li>
</ul>
<p>Le pari réussit. La Confédération revend sa participation en août 2009 avec un gain d’environ 1,2 milliard de francs. La BNS, qui a pu attendre que les titres reprennent de la valeur, revend le StabFund à UBS à la fin de 2013 avec un gain de 3,76 milliards de dollars. Le sauvetage n’a donc rien coûté aux contribuables. Mais il a montré qu’une banque dont le bilan valait plusieurs fois le PIB suisse faisait courir un risque énorme à l’État.</p>
<p>Pour éviter que cela se reproduise, la Suisse adopte en 2011 une loi « too big to fail », qui impose aux grandes banques plus de fonds propres et un plan pour pouvoir être liquidées sans tout emporter. Cette loi n’empêchera pas une nouvelle crise en mars 2023. Credit Suisse, frappée par une fuite de ses clients, est reprise en urgence par UBS, avec l’appui de la Confédération et de la BNS. Le débat sur la manière de surveiller une banque géante dans un petit pays est relancé.</p>

<h3>De la crise financière à la Grande Récession</h3>
<p>À l’automne 2008, la crise passe de la finance à l’économie réelle. Les banques ne prêtent plus, les entreprises reportent leurs investissements, les ménages qui ont vu fondre la valeur de leur maison et de leur épargne cessent de consommer. Le commerce mondial s’effondre plus vite encore que pendant la Grande Dépression, car les chaînes de production mondialisées transmettent instantanément la baisse des commandes. En 2009, le volume du commerce mondial recule d’environ 12 %, et le PIB mondial baisse pour la première fois depuis la Seconde Guerre mondiale.</p>
<p>Aux États-Unis, près de 9 millions d’emplois disparaissent, et le chômage atteint 10 % en octobre 2009. Des millions de familles perdent leur maison. La zone euro voit son PIB reculer d’environ 4,5 % en 2009, et la crise financière y prépare la crise de la dette (voir le dossier <a href="#dc-zone-euro-2010">sur la crise de la dette en zone euro</a>). La Suisse, moins endettée et protégée par la solidité de ses finances publiques, s’en sort mieux, mais son industrie d’exportation souffre de la chute de la demande mondiale et de l’envol du franc.</p>
<p>Les pays émergents résistent mieux qu’en 1997. La Chine lance dès novembre 2008 un plan de relance de 4 000 milliards de yuans, consacré surtout aux infrastructures, qui soutient sa croissance et celle des pays qui lui vendent des matières premières.</p>

<h3>Éteindre l’incendie, avec les leçons de 1929</h3>
<p>Les responsables de 2008 connaissent l’histoire de la Grande Dépression, et ils agissent pour ne pas répéter les erreurs de 1930.</p>
${table(["Erreur de 1929-1933", "Réponse de 2008-2009"], [
  ["La Fed laisse faire faillite des milliers de banques.", "Les banques centrales prêtent sans limite aux banques, jouant pleinement leur rôle de <a href=\"#c-preteur-dernier-ressort\">prêteur en dernier ressort</a>. Les États garantissent les dépôts et recapitalisent les banques."],
  ["La masse monétaire recule d’un tiers, les prix baissent d’un quart.", "Les taux tombent vers zéro dès décembre 2008 aux États-Unis. La Fed achète massivement des titres, c’est l’<dfn data-g=\"assouplissement-quantitatif\">assouplissement quantitatif</dfn>. Son bilan double en quelques mois. La déflation est évitée."],
  ["Hoover augmente les impôts pour équilibrer le budget.", "Les États laissent filer leurs déficits et lancent des plans de relance, comme celui de 787 milliards de dollars aux États-Unis en février 2009."],
  ["Le tarif Smoot-Hawley déclenche une guerre commerciale.", "Au sommet du G20 de Londres, en avril 2009, les grands pays s’engagent à ne pas fermer leurs frontières et renforcent le FMI de plusieurs centaines de milliards de dollars."],
  ["Chaque pays agit seul, sans coordination.", "Les banques centrales baissent leurs taux ensemble et se prêtent des devises. Le G20 se réunit pour la première fois au niveau des chefs d’État en novembre 2008."]
])}
<p>Le résultat est net. La crise de 2008 est la plus grave depuis les années 1930, mais elle ne tourne pas à la dépression. La production américaine recule d’environ 4 %, contre plus de 25 % entre 1929 et 1933, et le chômage plafonne à 10 %, contre 25 %. Beaucoup d’économistes y voient la preuve que la politique économique peut limiter une crise financière, à condition d’agir vite et fort.</p>
<p>Cette réponse a toutefois un prix politique. Sauver les banques avec l’argent public, alors que des millions de ménages perdent leur maison et leur emploi, apparaît profondément injuste à beaucoup de citoyens.</p>

<h3>Les cicatrices</h3>
<p><b>Une reprise lente.</b> En 2009, Carmen Reinhart et Kenneth Rogoff publient <i>This Time Is Different</i>, une histoire de huit siècles de crises financières. Ils montrent que les reprises après une crise bancaire sont presque toujours longues et pénibles, car les ménages, les entreprises et les banques consacrent des années à réduire leurs dettes. La décennie 2010 le confirme, avec une croissance faible dans la plupart des pays riches et des taux d’intérêt qui restent près de zéro. Lawrence Summers y voit en 2013 le signe d’une <a href="#c-stagnation-seculaire">stagnation séculaire</a>.</p>
<p><b>La colère.</b> Les sauvetages bancaires et les bonus maintenus dans certaines banques nourrissent la colère. En 2011, le mouvement Occupy Wall Street dénonce « le 1 % » le plus riche, tandis qu’à droite le Tea Party dénonce les sauvetages et les déficits. Les économistes Manuel Funke, Moritz Schularick et Christoph Trebesch ont étudié 140 ans d’histoire. Ils montrent qu’après une crise financière, les partis d’extrême droite gagnent en moyenne environ 30 % de voix en plus. Beaucoup d’observateurs voient dans la crise de 2008 une des racines de la montée des populismes des années 2010.</p>
<p><b>La confiance perdue.</b> La crise a aussi ébranlé la confiance dans les experts. En novembre 2008, en visite à la London School of Economics, la reine Élisabeth II demande pourquoi personne n’a vu la crise venir. Un mois plus tôt, devant le Congrès, Alan Greenspan avait reconnu avoir trouvé une « faille » dans sa conviction que les banques, par intérêt, se protégeraient elles-mêmes.</p>

<h3>Ce qui a changé dans la finance</h3>
<ul>
<li><b>Plus de fonds propres.</b> Les règles internationales de Bâle III, adoptées à partir de 2010, imposent aux banques des fonds propres plus élevés et de meilleure qualité, ainsi que des réserves de liquidités pour tenir en cas de panique. Les plus grandes banques doivent en avoir davantage.</li>
<li><b>Des tests de résistance.</b> Chaque année, les autorités simulent une crise grave et vérifient que les banques y survivraient.</li>
<li><b>La loi Dodd-Frank.</b> Adoptée aux États-Unis en 2010, elle renforce la surveillance, limite la spéculation des banques pour leur propre compte et crée une agence de protection des consommateurs de crédit.</li>
<li><b>Des règles pour liquider une banque.</b> Les autorités doivent pouvoir faire faillir une grande banque sans la sauver avec l’argent public, en faisant supporter les pertes aux actionnaires et aux créanciers. En Europe, cela passe par l’union bancaire (voir le grand tournant <a href="#t-euro">sur l’euro</a>).</li>
<li><b>Une surveillance de l’ensemble du système.</b> Les banques centrales surveillent désormais les risques qui menacent tout le système, et pas seulement chaque banque, comme le crédit trop rapide ou les bulles immobilières. C’est la politique macroprudentielle.</li>
</ul>
<p>Ces réformes ont rendu les banques plus solides. Mais la faillite de plusieurs banques régionales américaines et la chute de Credit Suisse en 2023 ont montré que le <dfn data-g="risque-systemique">risque systémique</dfn> n’a pas disparu. Une partie des risques s’est aussi déplacée vers la finance de l’ombre, moins surveillée.</p>

<h3>Pourquoi ? Le débat des économistes</h3>
<p><b>Le moment Minsky.</b> Pour beaucoup, la crise illustre la théorie de l’<a href="#c-instabilite-financiere">instabilité financière</a> de <a href="#eco-minsky">Hyman Minsky</a>, mort en 1996. Après une longue période de calme, la confiance pousse à s’endetter toujours plus, jusqu’à ce que les dettes ne puissent être remboursées que si les prix des actifs continuent de monter. Quand ils cessent de monter, tout s’effondre. Selon Minsky, la stabilité elle-même engendre l’instabilité.</p>
<p><b>Les taux trop bas.</b> Pour John Taylor et d’autres économistes, la Fed a laissé ses taux trop bas trop longtemps entre 2002 et 2005, ce qui a gonflé la bulle. Greenspan et Bernanke répondent que la bulle a d’autres causes, et que des taux plus élevés auraient freiné toute l’économie.</p>
<p><b>L’épargne mondiale.</b> Pour Ben Bernanke, l’afflux de l’épargne asiatique et pétrolière a fait baisser les taux à long terme, quoi que fasse la Fed. La crise serait aussi le fruit des déséquilibres de la mondialisation.</p>
<p><b>Les incitations et la régulation.</b> Pour <a href="#eco-stiglitz">Joseph Stiglitz</a> et <a href="#eco-krugman">Paul Krugman</a>, le cœur du problème est une finance mal encadrée, où chacun était payé pour prendre des risques que d’autres supportaient, des prêteurs aux agences de notation. La déréglementation des années 1980 et 1990 en porte une part de responsabilité. La commission d’enquête du Congrès américain conclut en 2011 que la crise était évitable et qu’elle tient à des défaillances de la régulation, de la gestion des risques et de l’éthique.</p>
<p><b>Les politiques du logement.</b> Une minorité de cette commission, et certains économistes conservateurs, accusent plutôt les politiques publiques qui ont poussé Fannie Mae et Freddie Mac à favoriser les crédits aux ménages modestes. La majorité des études jugent que ces politiques ont joué un rôle secondaire, car la plupart des crédits les plus risqués venaient de prêteurs privés.</p>
<p><b>Les inégalités et la dette des ménages.</b> Raghuram Rajan, dans <i>Fault Lines</i> (2010), soutient que la stagnation des revenus modestes a poussé les gouvernements à faciliter le crédit, pour que les ménages puissent continuer à consommer. Atif Mian et Amir Sufi montrent dans <i>House of Debt</i> (2014) que les régions où les ménages étaient les plus endettés ont connu les plus fortes chutes de consommation et d’emploi.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste discuté"], [
  ["La crise est née de la rencontre d’une bulle immobilière, de crédits mal accordés et de banques trop endettées et financées à court terme.", "Le poids relatif des taux bas, de l’épargne mondiale, de la déréglementation et des politiques du logement."],
  ["Les leçons de 1929, prêter aux banques, baisser les taux, soutenir la demande, ont évité une nouvelle Grande Dépression.", "Fallait-il sauver Lehman Brothers ? Les sauvetages ont-ils encouragé les excès futurs ?"],
  ["Les reprises après une crise bancaire sont lentes, et la décennie 2010 l’a confirmé.", "Les nouvelles règles suffisent-elles, ou faut-il réduire la taille des plus grandes banques ?"]
])}

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["2001-2004", "La Fed baisse son taux de 6,5 % à 1 %, puis le maintient à ce niveau jusqu’en juin 2004."],
  ["2004-2006", "Essor des crédits subprimes, la Fed remonte son taux jusqu’à 5,25 %."],
  ["Printemps 2006", "Les prix des maisons américaines atteignent leur sommet."],
  ["Avril 2007", "Faillite de New Century, grand prêteur subprime."],
  ["9 août 2007", "BNP Paribas gèle trois fonds, les banques cessent de se prêter entre elles."],
  ["Septembre 2007", "Panique bancaire chez Northern Rock, au Royaume-Uni."],
  ["Mars 2008", "Sauvetage de Bear Stearns, repris par JPMorgan."],
  ["7 septembre 2008", "Mise sous tutelle de Fannie Mae et Freddie Mac."],
  ["15 septembre 2008", "Faillite de Lehman Brothers."],
  ["16 septembre 2008", "Sauvetage d’AIG, panique sur les fonds monétaires."],
  ["3 octobre 2008", "Adoption du plan de sauvetage américain de 700 milliards de dollars."],
  ["Octobre 2008", "Effondrement des banques islandaises, baisse coordonnée des taux, sauvetage d’UBS le 16."],
  ["Novembre 2008", "Premier sommet du G20 des chefs d’État, plan de relance chinois."],
  ["Décembre 2008", "La Fed ramène son taux entre 0 et 0,25 %."],
  ["Février 2009", "Plan de relance américain de 787 milliards de dollars."],
  ["Avril 2009", "Sommet du G20 à Londres."],
  ["Octobre 2009", "Le chômage américain atteint 10 %. La Grèce révèle l’ampleur de son déficit."],
  ["2010", "Loi Dodd-Frank aux États-Unis, accords de Bâle III."],
  ["2011", "Loi suisse « too big to fail »."],
  ["Mars 2023", "Reprise de Credit Suisse par UBS."]
])}

<h3>S’exercer</h3>
${exo(1, "Le levier d’une banque · découverte", `<p>Deux banques possèdent chacune 100 milliards de francs d’actifs, des crédits et des titres. La banque A a 10 milliards de fonds propres, la banque B 3 milliards. Le reste est financé par des dettes.</p>
<ol><li>Calculez le levier de chaque banque, c’est-à-dire le rapport entre ses actifs et ses fonds propres.</li><li>Les actifs rapportent 5 % par an, et les dettes coûtent 4 %. Calculez le rendement des fonds propres de chaque banque, c’est-à-dire le bénéfice divisé par les fonds propres.</li><li>La valeur des actifs baisse de 4 %. Que deviennent les fonds propres de chaque banque ?</li><li>Expliquez pourquoi les banques avaient intérêt, avant la crise, à augmenter leur levier, et pourquoi les règles de Bâle III les en empêchent.</li></ol>`,
`<ol><li>Banque A, 100 ÷ 10 = <b>10 pour 1</b>. Banque B, 100 ÷ 3 ≈ <b>33 pour 1</b>.</li><li>Banque A, revenus 5, coût des dettes 90 × 0,04 = 3,6, bénéfice 1,4, rendement 1,4 ÷ 10 = <b>14 %</b>. Banque B, revenus 5, coût des dettes 97 × 0,04 = 3,88, bénéfice 1,12, rendement 1,12 ÷ 3 ≈ <b>37 %</b>.</li><li>Les actifs perdent 4 milliards. Banque A, fonds propres 10 − 4 = <b>6 milliards</b>, elle survit. Banque B, 3 − 4 = <b>−1 milliard</b>, elle est en faillite.</li><li>Plus de levier signifie un rendement plus élevé pour les actionnaires et des bonus plus importants pour les dirigeants, tant que tout va bien. Les pertes, elles, sont en partie supportées par les créanciers et par l’État s’il doit sauver la banque. Bâle III impose plus de fonds propres, donc un levier plus faible, pour que les actionnaires absorbent les pertes avant les autres.</li></ol>`)}
${exo(2, "Les tranches · intermédiaire", `<p>Un paquet de 1 000 crédits immobiliers de 100 000 dollars chacun, soit 100 millions de dollars, est découpé en trois tranches. La tranche inférieure couvre les pertes de 0 à 5 millions, l’intermédiaire de 5 à 20 millions, la supérieure, notée AAA, de 20 à 100 millions. Quand un emprunteur fait défaut, la vente de sa maison ne rapporte qu’une partie du prêt.</p>
<ol><li>Scénario calme. 4 % des emprunteurs font défaut, et on récupère 50 % de leur prêt. Calculez la perte totale. Quelles tranches sont touchées ?</li><li>Scénario de crise. 30 % des emprunteurs font défaut, et on récupère 50 %. Même question.</li><li>Scénario de 2008 dans les pires régions. 50 % des emprunteurs font défaut, et on ne récupère que 40 %. Que perd la tranche AAA, en millions et en pourcentage ?</li><li>Pourquoi la tranche inférieure rapportait-elle beaucoup plus que la tranche AAA ? Pourquoi les acheteurs de la tranche AAA se croyaient-ils protégés ?</li></ol>`,
`<ol><li>40 défauts × 100 000 × 50 % = <b>2 millions</b> de pertes. Seule la tranche inférieure est touchée, elle perd 2 millions sur 5, soit 40 %.</li><li>300 défauts × 100 000 × 50 % = <b>15 millions</b>. La tranche inférieure est entièrement perdue (5 millions), la tranche intermédiaire perd 10 millions sur 15. La tranche AAA est intacte.</li><li>500 défauts × 100 000 × 60 % = <b>30 millions</b> de pertes. Les deux tranches inférieures, 20 millions, sont effacées. La tranche AAA perd 10 millions sur 80, soit <b>12,5 %</b>. Un titre noté comme quasiment sans risque perd plus d’un dixième de sa valeur, et son prix de marché chute bien davantage, car personne ne sait jusqu’où iront les pertes.</li><li>La tranche inférieure absorbe les premières pertes, elle est donc très risquée et doit rapporter beaucoup pour trouver des acheteurs. La tranche AAA est protégée par un coussin de 20 millions, et les modèles jugeaient presque impossible que les pertes le dépassent, car ils supposaient que les défauts ne se produiraient pas tous en même temps.</li></ol>`)}
${exo(3, "Le piège du taux d’appel · découverte", `<p>En 2005, la famille Johnson, qui gagne 3 000 dollars par mois, achète une maison de 210 000 dollars sans apport, avec un crédit de 200 000 dollars. Pour simplifier, on suppose qu’elle ne paie que les intérêts. Le taux est de 2 % les deux premières années, puis de 8 %.</p>
<ol><li>Calculez la mensualité pendant les deux premières années, puis à partir de 2007. Quelle part du revenu représente-t-elle dans chaque cas ?</li><li>Le prêteur avait expliqué que la famille pourrait renégocier son prêt à un taux bas avant 2007, car la maison aurait pris de la valeur. Sur quelle hypothèse repose ce raisonnement ?</li><li>En 2007, la maison ne vaut plus que 170 000 dollars. Pourquoi la famille ne peut-elle ni renégocier ni vendre pour rembourser ?</li><li>Pourquoi des milliers de saisies dans le même quartier aggravent-elles la situation de toutes les familles, même celles qui paient leurs mensualités ?</li></ol>`,
`<ol><li>Avant 2007, 200 000 × 2 % ÷ 12 ≈ <b>333 dollars</b>, soit environ 11 % du revenu. À partir de 2007, 200 000 × 8 % ÷ 12 ≈ <b>1 333 dollars</b>, soit environ 44 % du revenu, une charge très difficile à tenir.</li><li>Sur l’hypothèse que les prix des maisons continueront de monter. Une maison qui prend de la valeur sert de garantie pour un nouveau prêt.</li><li>La maison vaut 30 000 dollars de moins que la dette. Aucune banque ne prête 200 000 dollars sur une maison qui en vaut 170 000, et la vente ne suffirait pas à rembourser le crédit. La famille doit payer 1 333 dollars par mois ou perdre sa maison.</li><li>Les maisons saisies sont vendues en masse, souvent à bas prix. Elles font baisser les prix de tout le quartier, ce qui met d’autres familles dans la même situation. Les quartiers se vident, les commerces ferment et les recettes fiscales locales baissent.</li></ol>`)}
${exo(4, "Pourquoi le AAA a failli · avancé", `<p>Un paquet contient 100 crédits identiques. Chaque emprunteur a 5 % de chances de faire défaut, et on ne récupère rien en cas de défaut. La tranche supérieure ne perd que si plus de 20 emprunteurs font défaut. Une note AAA suppose une probabilité de perte inférieure à environ 0,1 %.</p>
<ol><li>Cas A. Les défauts sont indépendants les uns des autres, comme des tirages au sort séparés. Combien de défauts attend-on en moyenne ? L’écart-type du nombre de défauts vaut √(100 × 0,05 × 0,95). Calculez-le, puis dites à combien d’écarts-types de la moyenne se trouve le seuil de 20. La note AAA vous paraît-elle justifiée ?</li><li>Cas B. On suppose au contraire que tous les défauts dépendent d’un seul événement. Avec 5 % de chances, les prix baissent partout et tous les emprunteurs font défaut. Sinon, aucun ne fait défaut. Le nombre moyen de défauts a-t-il changé ? Quelle est maintenant la probabilité que la tranche supérieure perde ?</li><li>Lequel des deux cas ressemble le plus à la réalité de 2007-2008 ? Pourquoi les agences de notation se sont-elles trompées ?</li><li>Quelle leçon peut-on en tirer sur la diversification ?</li></ol>`,
`<ol><li>Moyenne, 100 × 0,05 = <b>5 défauts</b>. Écart-type, √4,75 ≈ <b>2,2</b>. Le seuil de 20 est à (20 − 5) ÷ 2,2 ≈ <b>7 écarts-types</b> de la moyenne. Avec des défauts indépendants, la probabilité de dépasser 20 défauts est infime, bien inférieure à 0,1 %. La note AAA paraît justifiée.</li><li>La moyenne reste de 100 × 0,05 = <b>5 défauts</b>. Mais la tranche supérieure perd dès que l’événement se produit, soit avec une probabilité de <b>5 %</b>, cinquante fois plus que le seuil du AAA. La tranche ne mérite plus du tout sa note.</li><li>La réalité ressemble davantage au cas B. Les défauts dépendaient tous de la même chose, l’évolution des prix des maisons, qui ont baissé ensemble dans tout le pays. Les modèles, calibrés sur des années où les prix n’avaient jamais baissé au niveau national, sous-estimaient fortement cette corrélation. Les agences, payées par les émetteurs, n’avaient en outre guère intérêt à se montrer prudentes.</li><li>Diversifier ne protège que si les risques sont réellement indépendants. Mille crédits qui dépendent tous du même marché immobilier ne sont pas mille risques différents, mais un seul gros risque. Le risque systémique ne disparaît pas quand on le découpe.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-fi2-levier">sur l’effet de levier</a>, <a href="#ex-fi3-minsky">sur l’hypothèse de Minsky</a>, <a href="#ex-fi3-bulle">sur les bulles</a> et <a href="#ex-fi3-ubs">sur le sauvetage d’UBS</a> prolongent ce dossier.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Financial Crisis Inquiry Commission, <i>The Financial Crisis Inquiry Report</i>, janvier 2011, avec les opinions dissidentes (${src("https://www.govinfo.gov/app/details/GPO-FCIC", "lire")}).</li>
<li>Ben S. Bernanke, <i>The Courage to Act</i>, Norton, 2015 ; « The Global Saving Glut and the U.S. Current Account Deficit », discours du 10 mars 2005.</li>
<li>Adam Tooze, <i>Crashed. Comment une décennie de crise financière a changé le monde</i>, Les Belles Lettres, 2018.</li>
<li>Carmen M. Reinhart et Kenneth S. Rogoff, <i>This Time Is Different. Eight Centuries of Financial Folly</i>, Princeton University Press, 2009.</li>
<li>Gary B. Gorton, <i>Slapped by the Invisible Hand. The Panic of 2007</i>, Oxford University Press, 2010.</li>
<li>Raghuram G. Rajan, « Has Financial Development Made the World Riskier? », Jackson Hole, 2005 ; <i>Fault Lines</i>, Princeton University Press, 2010.</li>
<li>Atif Mian et Amir Sufi, <i>House of Debt</i>, University of Chicago Press, 2014.</li>
<li>Joseph E. Stiglitz, <i>Le Triomphe de la cupidité</i>, Les Liens qui libèrent, 2010.</li>
<li>Manuel Funke, Moritz Schularick et Christoph Trebesch, « Going to Extremes. Politics after Financial Crises, 1870-2014 », <i>European Economic Review</i>, vol. 88, 2016.</li>
<li>Conseil fédéral, message du 5 novembre 2008 concernant un train de mesures destinées à renforcer le système financier suisse ; Département fédéral des finances, fiche d’information sur les différences entre les sauvetages d’UBS et de Credit Suisse, 2023.</li>
<li>Federal Reserve Bank of St. Louis, indice S&P/Case-Shiller national des prix des logements (FRED) ; Organisation mondiale du commerce, statistiques du commerce mondial 2009.</li>
</ul>

${retenir([
  "Les taux bas et l’épargne mondiale abondante ont nourri une bulle immobilière américaine et la multiplication des crédits subprimes, accordés à des ménages peu solvables.",
  "La titrisation a dispersé ces crédits dans le monde entier sous forme de titres découpés en tranches et bien notés. Celui qui prêtait ne gardait plus le risque, et les banques, très endettées, en ont acheté massivement.",
  "La baisse des prix des maisons à partir de 2006 a fait tomber tout l’édifice. Après la faillite de Lehman Brothers, le 15 septembre 2008, la panique est devenue mondiale. UBS a dû être sauvée par la Confédération et la BNS.",
  "Instruits par 1929, les États et les banques centrales ont sauvé les banques, baissé les taux vers zéro, créé massivement de la monnaie et soutenu la demande. La crise a été grave, mais elle n’a pas tourné à la dépression.",
  "La reprise a été lente et la colère durable. Les règles bancaires ont été renforcées, mais le débat sur les causes et sur la place des très grandes banques reste ouvert."
], `les notions <a href="#c-instabilite-financiere">instabilité financière</a>, <a href="#c-asymetrie-information">asymétrie d’information</a>, <a href="#c-alea-moral">aléa moral</a>, <a href="#c-preteur-dernier-ressort">prêteur en dernier ressort</a> et <a href="#c-stagnation-seculaire">stagnation séculaire</a>, les dossiers <a href="#dc-krach-1929">sur le krach de 1929</a> et <a href="#dc-zone-euro-2010">sur la crise de la dette en zone euro</a>.`)}
`
  };
})();
