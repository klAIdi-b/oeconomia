/* Œconomia, grands tournants : l’euro, une monnaie sans État (1992-2026) (11.12.2026).
   Sujet complet, chargé à la demande (table TOURNANTS de chargement.js). Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (n° 82). */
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
  g("union-monetaire", "Union monétaire", "Groupe de pays qui partagent la même monnaie et la même banque centrale, et donc la même politique monétaire.");
  g("zone-monetaire-optimale", "Zone monétaire optimale", "Ensemble de régions ou de pays qui gagnent davantage qu’ils ne perdent à partager une même monnaie, parce que leurs économies évoluent de façon semblable ou peuvent s’ajuster sans changer de taux de change.");
  g("bce", "BCE", "Banque centrale européenne, installée à Francfort depuis 1998. Elle émet l’euro et fixe les taux d’intérêt de la zone euro. Sa mission principale est la stabilité des prix.");
  g("taux-directeur", "Taux directeur", "Taux d’intérêt auquel la banque centrale prête aux banques ou rémunère leurs dépôts. En le modifiant, elle rend le crédit plus ou moins cher dans toute l’économie.");
  g("deficit-public", "Déficit public", "Écart entre les dépenses et les recettes de l’État sur une année, quand les dépenses sont plus élevées. Il est financé par l’emprunt.");
  g("dette-publique", "Dette publique", "Total de ce que l’État a emprunté et pas encore remboursé. On la compare souvent au PIB.");
  g("obligation", "Obligation", "Titre de dette. Celui qui l’achète prête de l’argent à l’émetteur, un État ou une entreprise, qui lui verse des intérêts puis le rembourse à une date fixée.");
  g("ecart-taux", "Écart de taux", "Différence entre le taux d’intérêt auquel un État emprunte et celui d’un État jugé très sûr, comme l’Allemagne. Plus l’écart est grand, plus les investisseurs jugent le premier risqué. On parle aussi de spread.");
  g("choc-asymetrique", "Choc asymétrique", "Événement qui frappe un pays d’une union monétaire beaucoup plus que les autres, par exemple l’éclatement d’une bulle immobilière dans un seul pays.");
  g("devaluation-interne", "Dévaluation interne", "Baisse des salaires et des prix d’un pays par rapport à ses partenaires, pour regagner en compétitivité quand il ne peut pas dévaluer sa monnaie.");
  g("austerite", "Austérité", "Politique qui réduit fortement les dépenses publiques ou augmente les impôts pour diminuer le déficit et la dette.");
  g("preteur-dernier-ressort", "Prêteur en dernier ressort", "Rôle d’une banque centrale qui prête sans limite, en cas de panique, à des banques ou à un État solvables mais manquant d’argent liquide, pour éviter que la peur ne provoque leur faillite.");
  g("assouplissement-quantitatif", "Assouplissement quantitatif", "Achat massif de titres, surtout des obligations d’État, par la banque centrale, pour faire baisser les taux d’intérêt à long terme et soutenir l’économie quand son taux directeur est déjà proche de zéro.");
  g("union-bancaire", "Union bancaire", "Ensemble de règles communes à la zone euro, qui confie à la BCE la surveillance des grandes banques et organise leur sauvetage ou leur liquidation selon des règles communes.");

  /* =====================================================================
     Figure 1. Le taux d’intérêt à dix ans de trois États
     ===================================================================== */
  const ANS = [2001, 2007, 2010, 2011, 2012, 2015, 2019, 2022, 2024];
  const TX = { "Grèce": [5.3, 4.5, 9.1, 15.8, 22.5, 9.7, 2.6, 3.5, 3.4], "Italie": [5.2, 4.5, 4.0, 5.4, 5.5, 1.7, 1.9, 3.2, 3.7], "Allemagne": [4.8, 4.2, 2.7, 2.6, 1.5, 0.5, -0.2, 1.1, 2.3] };
  const figTaux = fig(340, (() => {
    const L = 60, R = 612, W = (R - L) / ANS.length, Y = (v) => 274 - v * 10;
    let s = `<text x="20" y="24" ${T}>Taux d’intérêt des obligations d’État à dix ans</text>`;
    [0, 5, 10, 15, 20].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v} %</text>`; });
    const cols = { "Grèce": "var(--serial)", "Italie": "var(--gold)", "Allemagne": "var(--plum)" };
    Object.entries(TX).forEach(([p, vals], k) => {
      vals.forEach((v, i) => {
        const bw = W / 4, x = L + i * W + W * 0.12 + k * bw, top = Math.min(Y(v), Y(0)), h = Math.abs(Y(0) - Y(v));
        s += `<rect x="${x}" y="${top}" width="${bw - 1}" height="${Math.max(h, 1)}" rx="1" style="fill:${cols[p]}; opacity:.85"><title>${p}, ${ANS[i]} : ${nb(v)} %</title></rect>`;
      });
    });
    ANS.forEach((a, i) => { s += `<text x="${L + i * W + W / 2}" y="${Y(0) + 26}" text-anchor="middle" ${M}>${a}</text>`; });
    s += `<text x="${L + 4 * W + W * 0.25}" y="${Y(22.5) - 6}" text-anchor="middle" style="fill:var(--serial); font:600 11px Geist, sans-serif">22,5 %</text>`;
    let lx = L; Object.entries(cols).forEach(([p, c]) => { s += `<rect x="${lx}" y="320" width="12" height="10" style="fill:${c}"/><text x="${lx + 17}" y="329" ${S}>${p}</text>`; lx += 110; });
    return s;
  })(), "Jusqu’en 2008, les marchés prêtent à la Grèce presque au même taux qu’à l’Allemagne, comme si le risque avait disparu avec l’euro. En 2011 et 2012, l’écart explose, avant de se refermer après l’intervention de la BCE. Moyennes annuelles arrondies, d’après Eurostat et la BCE (taux de convergence de Maastricht).", "Graphique en barres groupées : en 2007, la Grèce, l’Italie et l’Allemagne empruntent toutes à environ 4,5 % ; en 2012, la Grèce paie 22,5 %, l’Italie 5,5 % et l’Allemagne 1,5 % ; en 2024, les écarts se sont refermés autour de 2 à 4 %.");

  /* =====================================================================
     Figure 2. Que faire quand un seul pays est frappé ?
     ===================================================================== */
  const figChoc = fig(350, (() => {
    const box = (x, y, w, h, t, lines, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:1.8"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" ${B("var(--ink)")}>${t}</text>` + lines.map((l, i) => `<text x="${x + w / 2}" y="${y + 42 + i * 16}" text-anchor="middle" ${S}>${l}</text>`).join("");
    let s = `<text x="20" y="24" ${T}>Un choc frappe un seul pays : comment s’ajuster ?</text>`;
    s += box(200, 44, 240, 56, "Choc asymétrique", ["la demande s’effondre dans un pays"], "var(--serial)");
    s += `<text x="160" y="128" text-anchor="middle" style="fill:var(--plum); font:700 12px Geist, sans-serif">Avec sa propre monnaie</text><text x="480" y="128" text-anchor="middle" style="fill:var(--gold); font:700 12px Geist, sans-serif">Dans une union monétaire</text>`;
    s += arrow(250, 102, 200, 114, "var(--ink-soft)") + arrow(390, 102, 440, 114, "var(--ink-soft)");
    s += box(30, 142, 260, 80, "La monnaie baisse", ["les exportations redeviennent", "compétitives en quelques mois"], "var(--plum)");
    s += box(30, 232, 260, 80, "La banque centrale baisse ses taux", ["le crédit redevient bon marché", "pour ce pays"], "var(--plum)");
    s += box(350, 142, 260, 54, "Baisser salaires et prix", ["lent et douloureux"], "var(--gold)");
    s += box(350, 202, 260, 54, "Partir travailler ailleurs", ["mobilité limitée par la langue"], "var(--gold)");
    s += box(350, 262, 260, 54, "Recevoir des transferts", ["budget commun très petit"], "var(--gold)");
    s += `<text x="320" y="338" text-anchor="middle" ${S}>D’après Mundell (1961) et Kenen (1969) : partager une monnaie suppose d’avoir ces autres moyens de s’ajuster.</text>`;
    return s;
  })(), "Quand un pays a sa propre monnaie, la baisse de son taux de change et de ses taux d’intérêt amortit un choc qui ne frappe que lui. Dans la zone euro, ces deux outils disparaissent. Il reste la baisse des salaires, la mobilité des travailleurs et les transferts budgétaires, tous limités en Europe. Schéma d’Œconomia d’après la théorie des zones monétaires optimales.", "Schéma : face à un choc qui frappe un seul pays, un pays avec sa propre monnaie peut laisser sa monnaie baisser et baisser ses taux ; dans une union monétaire, il doit baisser salaires et prix, compter sur le départ de travailleurs ou sur des transferts budgétaires.");

  /* =====================================================================
     Figure 3. Le cercle vicieux entre banques et États
     ===================================================================== */
  const figCercle = fig(330, (() => {
    const cx = 320, cy = 180;
    const pts = [[cx, 66, "L’État paraît moins solide", "le prix de ses obligations baisse"], [cx + 190, cy, "Les banques perdent", "elles détiennent ces obligations"], [cx, 294, "L’État doit les sauver", "sa dette augmente encore"], [cx - 190, cy, "Le crédit se raréfie", "l’économie et les impôts reculent"]];
    let s = `<text x="20" y="24" ${T}>Le cercle vicieux entre les banques et les États</text>`;
    pts.forEach(([x, y], i) => { const [x2, y2] = pts[(i + 1) % 4]; const dx = x2 - x, dy = y2 - y; s += arrow(x + dx * 0.36, y + dy * 0.36, x + dx * 0.64, y + dy * 0.64, "var(--serial)"); });
    pts.forEach(([x, y, t, st]) => { s += `<rect x="${x - 115}" y="${y - 26}" width="230" height="52" rx="10" style="fill:var(--card); stroke:var(--serial); stroke-width:1.8"/><text x="${x}" y="${y - 4}" text-anchor="middle" ${B("var(--ink)")}>${t}</text><text x="${x}" y="${y + 14}" text-anchor="middle" ${S}>${st}</text>`; });
    s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" style="fill:var(--ink-soft); font:600 11.5px Geist, sans-serif">sans prêteur</text><text x="${cx}" y="${cy + 12}" text-anchor="middle" style="fill:var(--ink-soft); font:600 11.5px Geist, sans-serif">en dernier ressort</text>`;
    return s;
  })(), "En Irlande, en Espagne, en Grèce ou en Italie, les difficultés des banques et celles de l’État se sont nourries l’une l’autre. Le cercle a été brisé en 2012 par la promesse de la BCE et par la création de l’union bancaire. Schéma d’Œconomia.", "Schéma circulaire : l’État paraît moins solide, les banques qui détiennent ses obligations perdent, l’État doit les sauver et s’endette davantage, le crédit se raréfie et l’économie recule, ce qui affaiblit encore l’État.");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["euro"] = {
    auteurs: ["keynes", "friedman", "stiglitz", "krugman"],
    notions: ["taux-de-change", "politique-monetaire", "preteur-dernier-ressort", "alea-moral", "hysterese"],
    liens: { questions: ["monnaie", "etat", "crises"], crises: ["subprimes"], lab: 5, tournants: ["bretton-woods", "etalon-or", "crise-asiatique", "plan-marshall"] },
    quiz: { theme: "monnaie", quiz: [
      { q: "Quel traité, signé en 1992, prévoit la création de l’euro ?", o: ["Le traité de Rome", "Le traité de Lisbonne", "Le traité de Maastricht", "Le traité de Versailles"], c: 2,
        e: "Le traité de Maastricht, signé le 7 février 1992, crée l’Union européenne et fixe le calendrier de la monnaie unique, ainsi que les critères que les pays doivent remplir pour l’adopter. Le traité de Rome avait créé le Marché commun en 1957, celui de Lisbonne réforme les institutions en 2007." },
      { q: "Pourquoi un pays de la zone euro a-t-il plus de mal à faire face à une crise qui ne frappe que lui ?", o: ["Parce qu’il ne peut plus dévaluer ni fixer ses propres taux", "Parce qu’il n’a plus le droit de lever ses propres impôts", "Parce que la BCE lui interdit d’exporter hors de la zone", "Parce que ses banques ne peuvent plus prêter en euros"], c: 0,
        e: "Avec sa propre monnaie, un pays frappé par un choc peut laisser sa monnaie baisser, ce qui rend ses produits moins chers, et baisser ses taux d’intérêt. Dans la zone euro, le taux de change et les taux directeurs sont communs. Il doit s’ajuster par la baisse des salaires et des prix, plus lente et plus douloureuse." },
      { q: "Que promet Mario Draghi, président de la BCE, en juillet 2012 ?", o: ["De quitter la zone euro si la Grèce ne rembourse pas", "De faire tout ce qu’il faudra pour préserver l’euro", "D’augmenter les taux pour lutter contre l’inflation", "D’imprimer des billets pour chaque citoyen européen"], c: 1,
        e: "Le 26 juillet 2012, à Londres, Mario Draghi déclare que la BCE est prête à faire « tout ce qu’il faudra » pour préserver l’euro. La BCE annonce ensuite qu’elle pourra acheter sans limite les obligations des États en difficulté qui acceptent un programme d’aide. Les taux italiens et espagnols reculent aussitôt, sans que la BCE ait besoin d’intervenir." },
      { q: "Pourquoi les taux d’intérêt de la Grèce ont-ils baissé fortement avant 2008 ?", o: ["La Grèce avait remboursé une grande partie de sa dette", "Les marchés pensaient qu’un pays de l’euro ne ferait pas défaut", "La BCE achetait massivement ses obligations depuis 1999", "L’Allemagne garantissait légalement la dette grecque"], c: 1,
        e: "Avec l’euro, le risque de dévaluation disparaît, et beaucoup d’investisseurs supposent qu’un pays membre ne sera jamais laissé en faillite. La Grèce emprunte presque au même taux que l’Allemagne. Cet argent bon marché nourrit les déficits et, ailleurs, les bulles immobilières. Les traités interdisaient pourtant que les États se portent garants les uns des autres." },
      { q: "Quel est l’argument principal de ceux qui défendent les règles budgétaires de la zone euro ?", o: ["Sans règles, un pays s’endette en comptant sur les autres", "Elles permettent à la BCE de financer directement les États", "Elles obligent l’Allemagne à augmenter ses dépenses publiques", "Elles suppriment les écarts de richesse entre les pays"], c: 0,
        e: "Dans une union monétaire, un pays qui s’endette trop fait peser un risque sur tous, car ses partenaires seront tentés de le sauver. C’est un problème d’aléa moral. Les règles sur le déficit et la dette doivent l’empêcher. Leurs critiques répondent qu’elles empêchent de soutenir l’économie en récession et qu’elles ont aggravé la crise." }
    ]},
    html: `
${essentiel([
  "Depuis 1999, plusieurs pays européens partagent une même monnaie, l’euro, et une même banque centrale, la BCE. Ils sont vingt et un en 2026. C’est l’<dfn data-g=\"union-monetaire\">union monétaire</dfn> la plus vaste jamais tentée entre pays souverains.",
  "L’euro est né d’un long projet politique, du rapport Werner de 1970 au traité de Maastricht de 1992, et de la volonté de mettre fin aux crises de change entre monnaies européennes.",
  "Pendant ses dix premières années, l’euro semble un succès. Mais l’argent bon marché nourrit des déséquilibres, des bulles immobilières et des déficits dans les pays du Sud.",
  "De 2010 à 2015, la crise de la dette frappe la Grèce, l’Irlande, le Portugal, l’Espagne et Chypre. Les plans d’aide sont assortis d’une austérité sévère. La promesse de Mario Draghi, en 2012, de faire « tout ce qu’il faudra » arrête la panique.",
  "L’euro a survécu et s’est renforcé, avec l’union bancaire et des instruments communs. Mais les économistes débattent encore de ce qui lui manque pour fonctionner pleinement : un budget commun, plus de solidarité ou plus de discipline."
])}

<h3>Pourquoi une monnaie commune ?</h3>
<p>Depuis la fin de Bretton Woods, en 1973, les monnaies européennes flottent les unes par rapport aux autres (voir le grand tournant <a href="#t-bretton-woods">sur Bretton Woods</a>). Pour des pays qui commercent beaucoup entre eux, ces variations sont un casse-tête. Quand la lire italienne ou le franc français baissent face au deutsche mark, les exportateurs allemands perdent des clients et les agriculteurs de la politique agricole commune voient leurs prix bouleversés. Et chez les voisins, les dévaluations à répétition sont vécues comme une concurrence déloyale.</p>
<p>Les Européens cherchent donc à stabiliser leurs monnaies. En 1972, ils créent le « serpent monétaire », qui limite les écarts entre leurs monnaies. En 1979, le Système monétaire européen, le SME, fixe pour chaque monnaie un cours de référence, le cours pivot, autour duquel elle ne peut varier que dans une marge étroite. Quand une monnaie s’approche de la limite, les banques centrales doivent acheter ou vendre pour la retenir.</p>
<p>Le problème, c’est que dans la pratique, il faut souvent réajuster ces cours. Et peu à peu, le deutsche mark et la Bundesbank, réputée pour sa lutte contre l’<dfn data-g="inflation">inflation</dfn>, deviennent la référence. Les autres pays doivent alors suivre la politique monétaire allemande sans avoir leur mot à dire.</p>
<p>Une monnaie unique promet de régler ces problèmes : ni risque de change entre partenaires, ni frais de conversion, mais des prix comparables d’un pays à l’autre, et une banque centrale commune où chacun a sa voix. Le projet a aussi un sens politique. Après la chute du mur de Berlin, en 1989, la France veut arrimer une Allemagne réunifiée à l’Europe ; le chancelier Helmut Kohl, lui, accepte de renoncer au deutsche mark, pourtant symbole de la prospérité allemande d’après-guerre.</p>

<h3>De Maastricht à l’euro</h3>
<p>En 1989, le rapport du président de la Commission européenne, Jacques Delors, propose une union monétaire en trois étapes. Trois ans plus tard, le 7 février 1992, les douze pays de la Communauté européenne signent le traité de Maastricht, qui crée l’Union européenne et prévoit une monnaie unique au plus tard en 1999.</p>
<p><b>Les critères de convergence.</b> N’entre pas dans l’euro qui veut. Un pays doit montrer qu’il est prêt, et le traité fixe pour cela cinq critères.</p>
<ul>
<li>Une inflation proche de celle des trois pays les plus stables, au plus 1,5 point au-dessus.</li>
<li>Un <dfn data-g="deficit-public">déficit public</dfn> qui ne dépasse pas 3 % du <dfn data-g="pib">PIB</dfn>.</li>
<li>Une <dfn data-g="dette-publique">dette publique</dfn> qui ne dépasse pas 60 % du PIB, ou qui s’en rapproche.</li>
<li>Des taux d’intérêt à long terme au plus 2 points au-dessus de ceux des trois pays les plus stables.</li>
<li>Une monnaie restée stable dans le SME pendant deux ans.</li>
</ul>
<p>Ces critères devaient montrer qu’un pays saurait vivre sans dévaluer. Une inflation proche de celle de l’Allemagne montrait sa discipline, et des taux d’intérêt à long terme bas montraient que les marchés lui faisaient déjà confiance. Dans les faits, les critères ont cependant été appliqués avec souplesse. La Belgique et l’Italie, dont la dette dépassait 100 % du PIB, sont entrées dans l’euro dès 1999, parce que leur dette baissait.</p>
<p><b>La crise du SME.</b> Le chemin est semé d’embûches. En septembre 1992, la spéculation contre la livre sterling et la lire italienne force ces deux monnaies à quitter le mécanisme de change du SME. Le 16 septembre, la Banque d’Angleterre perd une fortune à défendre la livre, qui doit malgré tout sortir du système. C’est le « mercredi noir ». En 1993, les marges de fluctuation sont élargies à 15 %.</p>
<p>Tous les pays ne suivront d’ailleurs pas. Le Royaume-Uni avait obtenu dès le traité de 1992 le droit de ne pas adopter l’euro. Le Danemark, dont les électeurs avaient rejeté le traité en juin 1992, obtient la même exemption en décembre 1992, puis l’approuve par un second référendum en 1993.</p>
<p><b>La naissance.</b> En 1997, le pacte de stabilité et de croissance précise les règles sur le déficit et la dette, et prévoit des sanctions. Le 1er juin 1998, la Banque centrale européenne, la <dfn data-g="bce">BCE</dfn>, s’installe à Francfort. Le 1er janvier 1999, l’euro naît entre onze pays, l’Allemagne, l’Autriche, la Belgique, l’Espagne, la Finlande, la France, l’Irlande, l’Italie, le Luxembourg, les Pays-Bas et le Portugal. La Grèce les rejoint en 2001, et le 1er janvier 2002, les billets et les pièces en euros arrivent dans les porte-monnaie. Peu à peu, d’autres pays suivent, jusqu’à la Croatie en 2023 et la Bulgarie en 2026.</p>
<p><b>Les règles du jeu.</b> La BCE est indépendante. Son mandat principal est la stabilité des prix, qu’elle définit depuis 2021 comme une inflation de 2 % à moyen terme, une cible symétrique, c’est-à-dire qu’un écart vers le bas est aussi indésirable qu’un écart vers le haut. Les traités lui interdisent de financer directement les États. Ils interdisent aussi à un État ou à l’Union de prendre en charge les dettes d’un autre État, ce qu’on appelle la clause de « non-renflouement ». Chaque pays, enfin, garde son budget et ses impôts. L’euro est ainsi une monnaie sans État.</p>

<h3>Une monnaie unique pour des pays différents</h3>
<p>Une même monnaie peut-elle convenir à des économies si différentes ? Dès les années 1990, beaucoup d’économistes, surtout américains, en doutent. Ils s’appuient sur la théorie des <dfn data-g="zone-monetaire-optimale">zones monétaires optimales</dfn>, proposée en 1961 par l’économiste canadien Robert Mundell, prix Nobel en 1999. Fait souvent relevé, Mundell lui-même a pourtant soutenu l’euro, au point d’être surnommé son « père ».</p>
<p>Partager une monnaie a un coût, car les pays renoncent à leur taux de change et à leur politique monétaire. Or, ces deux outils sont précieux quand un <dfn data-g="choc-asymetrique">choc asymétrique</dfn> frappe un seul pays. Si l’économie espagnole s’effondre alors que l’allemande se porte bien, l’Espagne aurait besoin de taux d’intérêt plus bas et d’une monnaie plus faible. Avec l’euro, elle reçoit pourtant les mêmes taux que l’Allemagne.</p>
${figChoc}
<p>Selon Mundell et ceux qui ont prolongé sa théorie, une union monétaire peut quand même fonctionner si d’autres mécanismes prennent le relais. Mundell insiste sur la mobilité des travailleurs, et Peter Kenen ajoute en 1969 le rôle d’un budget commun. On compte ainsi trois soupapes. D’abord, les travailleurs peuvent partir vers les régions qui embauchent, comme les Américains d’un État à l’autre. Ensuite, les salaires et les prix peuvent baisser vite dans le pays en difficulté. Enfin, un budget commun peut transférer de l’argent vers les régions frappées, comme le budget fédéral américain le fait automatiquement par les impôts et l’assurance chômage.</p>
<p>Or, en Europe, ces trois mécanismes sont faibles. Les Européens bougent peu d’un pays à l’autre, les salaires baissent difficilement, et le budget de l’Union ne représente qu’environ 1 % de son revenu.</p>
<p>Les partisans de l’euro répondent que les économies européennes se rapprocheraient grâce à la monnaie unique elle-même, et que l’euro encouragerait les réformes. Certains reprennent aussi l’idée de Jean Monnet, pour qui l’Europe se ferait dans les crises, et espèrent que les difficultés feront avancer l’union politique.</p>

<h3>1999-2008, les années faciles</h3>
<p>Les débuts sont encourageants. L’inflation reste proche de 2 %, l’euro devient la deuxième monnaie mondiale derrière le dollar, et les échanges entre pays membres augmentent.</p>
<p>Mais sous la surface, des déséquilibres s’accumulent. Avec l’euro, les pays du Sud et l’Irlande empruntent soudain à des taux proches de ceux de l’Allemagne, car les investisseurs pensent que le risque a disparu. L’<dfn data-g="ecart-taux">écart de taux</dfn> entre la Grèce et l’Allemagne, qui dépassait plusieurs points dans les années 1990, tombe presque à zéro.</p>
<p>L’argent bon marché afflue vers le Sud et l’Irlande, souvent prêté par les banques allemandes, françaises et néerlandaises. En Espagne et en Irlande, il nourrit d’énormes bulles immobilières ; en Grèce et au Portugal, il finance les déficits publics et la consommation. Les salaires y montent plus vite que la productivité, et les produits deviennent moins compétitifs. L’Allemagne, au contraire, modère ses salaires après les réformes du marché du travail des années 2000 et accumule des excédents commerciaux. Les déficits des uns sont le miroir des excédents des autres.</p>
<p>À cela s’ajoute la politique monétaire commune, qui a aggravé ces écarts. La BCE fixe un seul taux pour toute la zone, d’après l’inflation moyenne. Or, l’inflation était plus forte en Espagne ou en Irlande qu’en Allemagne.</p>
<p>Prenons un exemple simple. Si l’on emprunte à 3 % alors que les prix montent de 4 % par an, la dette pèse chaque année un peu moins lourd par rapport aux prix et aux salaires. Le taux d’intérêt réel, c’est-à-dire le taux moins l’inflation, est négatif. Emprunter pour acheter un logement devient presque gratuit, ce qui pousse encore les prix de l’immobilier. En Allemagne, où l’inflation était faible, le même taux paraissait élevé. Un taux unique était donc trop bas pour les uns et trop haut pour les autres, comme une chaussure de taille unique qui serre certains pieds et flotte autour des autres.</p>
${figTaux}

<h3>2010-2015, la crise de la dette</h3>
<h4>La Grèce allume la mèche</h4>
<p>En octobre 2009, le nouveau gouvernement grec révèle que le déficit public est bien plus élevé qu’annoncé, de l’ordre de 12,5 % du PIB, plus de quatre fois le plafond de 3 % fixé à Maastricht, alors que le chiffre officiel transmis au printemps était de 3,7 %. Le chiffre sera encore relevé plus tard, jusqu’à 15,4 %. La confiance s’effondre. Les taux d’intérêt grecs s’envolent, et la Grèce ne peut bientôt plus emprunter sur les marchés.</p>
<p>La zone euro hésite. Il faut dire que les traités interdisent de renflouer un État, et que beaucoup d’Allemands refusent de payer pour ce qu’ils jugent être des erreurs grecques. Finalement, en mai 2010, les pays de la zone euro et le FMI accordent à la Grèce un prêt de 110 milliards d’euros. En échange, la Grèce doit réduire fortement ses dépenses, augmenter ses impôts et réformer son économie. C’est l’<dfn data-g="austerite">austérité</dfn>.</p>
<h4>La contagion</h4>
<p>La crise s’étend aux pays les plus fragiles. En Irlande, l’État a garanti toutes les dettes de ses banques en 2008, et l’éclatement de la bulle immobilière le ruine, si bien qu’il doit demander l’aide européenne en novembre 2010. Le Portugal suit en mai 2011, puis l’Espagne obtient en 2012 une aide pour ses banques. Chypre est aidée en 2013, en échange de lourdes pertes pour les gros déposants de ses banques.</p>
<p>La crise révèle un piège propre à la zone euro. Les banques détiennent beaucoup d’<dfn data-g="obligation">obligations</dfn> de leur propre État. Quand l’État paraît moins solide, ces titres perdent de la valeur, et les banques avec eux ; quand les banques vacillent, l’État doit les sauver et s’endette davantage. C’est le cercle vicieux entre banques et États.</p>
${figCercle}
<p>Pourquoi les marchés paniquent-ils pour l’Italie ou l’Espagne, et pas pour le Royaume-Uni ou le Japon, pourtant très endettés ? L’économiste belge Paul De Grauwe a proposé une réponse. Un pays qui a sa propre banque centrale peut toujours rembourser sa dette dans sa monnaie, car sa banque centrale peut en créer. Un pays de la zone euro, lui, emprunte dans une monnaie qu’il ne contrôle pas, presque comme une dette en monnaie étrangère, à l’image des dettes en dollars des pays d’Asie en 1997 (voir le grand tournant <a href="#t-crise-asiatique">sur la crise asiatique</a>).</p>
<p>Dès lors, si les investisseurs craignent un défaut, ils exigent des taux plus élevés, la dette devient plus lourde, et le défaut plus probable. En d’autres termes, ils peuvent craindre un défaut et, en fuyant, le provoquer.</p>
<h4>La Grèce au bord du gouffre</h4>
<p>En 2012, la Grèce obtient un deuxième plan d’aide, et ses créanciers privés acceptent de réduire de 53,5 % la valeur nominale de leurs obligations. En tenant compte des nouveaux taux et des échéances allongées, leur perte réelle dépasse 70 %. C’est la plus grande restructuration de dette publique de l’histoire. Pourtant, l’austérité aggrave la récession. De 2008 à 2013, le PIB grec recule d’environ un quart. Le chômage dépasse 27 %, soit plus d’un actif sur quatre, et plus de la moitié chez les jeunes.</p>
<p>En janvier 2015, le parti de gauche radicale Syriza, d’Alexis Tsipras, gagne les élections en promettant de rompre avec l’austérité. Après des mois de tension, un référendum rejette en juillet les conditions des créanciers. Les banques grecques ferment pendant trois semaines, et la sortie de la Grèce de l’euro, le « Grexit », paraît proche. Tsipras finit pourtant par accepter un troisième plan d’aide, avec de nouvelles mesures d’austérité.</p>

<h3>La BCE devient prêteur en dernier ressort</h3>
<p>Que fait la BCE pendant ce temps ? Au début de la crise, elle refuse de jouer le rôle de prêteur en dernier ressort des États, ce que ses statuts semblent interdire. Elle achète bien des obligations grecques, irlandaises et portugaises dès mai 2010, puis italiennes et espagnoles en août 2011, mais en quantités limitées. Elle relève même ses taux en 2011. À l’été 2012, les taux d’intérêt italiens et espagnols dépassent 6 à 7 %, et beaucoup craignent l’éclatement de l’euro.</p>
<p>Le 26 juillet 2012, à Londres, le président italien de la BCE, Mario Draghi, prononce une phrase restée célèbre. Selon lui, dans le cadre de son mandat, la BCE est prête à faire « tout ce qu’il faudra » pour préserver l’euro. En septembre, la BCE annonce qu’elle pourra acheter sans limite les obligations à court terme des États qui acceptent un programme d’aide. Elle devient ainsi, sans le dire, un <dfn data-g="preteur-dernier-ressort">prêteur en dernier ressort</dfn> pour les États (voir la notion de <a href="#c-preteur-dernier-ressort">prêteur en dernier ressort</a>).</p>
<p>L’effet est spectaculaire. Les taux italiens et espagnols reculent dans les mois qui suivent, sans que la BCE achète une seule obligation dans ce cadre. La simple promesse a suffi à briser la panique.</p>
<p>Dans le même temps, l’Europe se dote de nouveaux outils. Le Mécanisme européen de stabilité, créé en 2012, peut prêter aux États en difficulté. L’<dfn data-g="union-bancaire">union bancaire</dfn> confie depuis 2014 à la BCE la surveillance des grandes banques de la zone euro. À partir de 2015, face à une inflation trop faible, la BCE lance un vaste programme d’<dfn data-g="assouplissement-quantitatif">assouplissement quantitatif</dfn>, en achetant pour environ 2 600 milliards d’euros de titres, surtout des obligations d’État, de 2015 à 2018.</p>
<p>La Suisse, elle, a vécu la crise de près sans être dans l’euro. Valeur refuge, le franc s’est fortement apprécié face à la monnaie européenne. En septembre 2011, la Banque nationale suisse a fixé un cours plancher de 1,20 franc pour un euro, qu’elle a défendu jusqu’au 15 janvier 2015, date à laquelle elle l’a abandonné par surprise. Pour le défendre, elle créait des francs et achetait des euros. Une banque centrale qui défend sa monnaie contre une baisse finit par manquer de devises ; celle qui l’empêche de monter peut créer sa propre monnaie sans limite.</p>

<h3>Depuis 2015, un euro plus solide ?</h3>
<p>La zone euro a retrouvé la croissance à partir de 2015, et le chômage a reculé lentement. En 2020, face à la pandémie, les pays de l’Union européenne franchissent un pas inédit en décidant d’emprunter ensemble 750 milliards d’euros pour financer un plan de relance, « Next Generation EU ». Pour la première fois, une partie de l’aide est versée sous forme de subventions, financées par une dette commune.</p>
<p>En 2022, après la pandémie et l’invasion de l’Ukraine par la Russie, l’inflation de la zone euro dépasse 10 % à l’automne, cinq fois la cible de la BCE, son plus haut niveau depuis la création de l’euro. La BCE relève ses taux de juillet 2022 à septembre 2023, puis les baisse à partir de juin 2024 quand l’inflation revient vers 2 %. Cette fois, les écarts de taux entre pays restent contenus.</p>
<p>Et les habitants, qu’en pensent-ils ? Selon les enquêtes Eurobaromètre, une large majorité des habitants de la zone euro soutient la monnaie unique, y compris en Grèce. Aucun pays n’a quitté l’euro, qui compte vingt et un membres depuis l’entrée de la Bulgarie le 1er janvier 2026.</p>

<h3>Ce qu’en disent les économistes aujourd’hui</h3>
<p><b>Les sceptiques d’hier.</b> Pour <a href="#eco-krugman">Paul Krugman</a> et de nombreux économistes américains, la crise a confirmé leurs craintes, puisque la zone euro n’était pas une zone monétaire optimale. Sans budget commun ni mobilité suffisante, les pays du Sud ont dû s’ajuster par la baisse des salaires, la <dfn data-g="devaluation-interne">dévaluation interne</dfn>, au prix d’un chômage massif. <a href="#eco-friedman">Milton Friedman</a> jugeait vers 1998-1999 que l’euro ne survivrait pas à la première grande récession européenne. L’euro a survécu, mais la crise a bien révélé les tensions qu’il annonçait.</p>
<p><b>Les critiques de l’austérité.</b> <a href="#eco-stiglitz">Joseph Stiglitz</a> a jugé en 2016 que l’euro, tel qu’il a été conçu, menaçait l’avenir de l’Europe. Il reproche aux plans d’aide d’avoir imposé l’austérité en pleine récession, ce qui a fait chuter le PIB plus vite que la dette et aggravé le ratio de dette.</p>
<p>L’effet sur le ratio, lui, est arithmétique. Ce ratio est une fraction, la dette divisée par le PIB. Si la dette reste à 170 et que le PIB passe de 100 à 90, le ratio monte de 170 % à environ 189 %, sans un euro de dette en plus. Deux forces jouent en sens contraire : les intérêts font grossir la dette, la croissance fait grossir le PIB. Quand le taux d’intérêt dépasse la croissance, la dette gonfle d’elle-même. C’est l’effet « boule de neige », que l’exercice 3 permet de calculer.</p>
<p>En 2013, Olivier Blanchard et Daniel Leigh, économistes du FMI, ont reconnu que le FMI avait sous-estimé l’effet négatif des baisses de dépenses sur la croissance, c’est-à-dire le <a href="#c-multiplicateur">multiplicateur</a> budgétaire.</p>
<p><b>Les défenseurs de la discipline.</b> Pour de nombreux économistes allemands, comme Hans-Werner Sinn, et pour la Bundesbank, la crise est d’abord venue de pays qui n’ont pas respecté les règles et ont vécu au-dessus de leurs moyens. Une solidarité sans conditions créerait selon eux un <a href="#c-alea-moral">aléa moral</a>, car chaque pays serait tenté de s’endetter en comptant sur les autres. Ils rappellent aussi que l’Irlande, le Portugal ou l’Espagne ont retrouvé la croissance après leurs réformes, et que la Grèce avait dissimulé l’état de ses comptes.</p>
<p><b>Ce qui manque à l’euro.</b> Beaucoup d’économistes jugent que l’euro a besoin d’une union bancaire achevée, avec une garantie commune des dépôts, qui protégerait les épargnants de la même façon dans tous les pays. Il lui faudrait aussi un actif sûr commun, une obligation que les banques de tous les pays pourraient détenir à la place de celles de leur propre État, et une capacité budgétaire pour amortir les chocs. Les désaccords portent sur l’ordre des étapes, et ils opposent deux camps. Les pays du Nord veulent d’abord réduire les risques ; les pays du Sud, d’abord les partager.</p>
<p><b>Le rôle de la BCE.</b> La plupart des économistes jugent que l’intervention de la BCE en 2012 a sauvé l’euro. Cependant, ses achats massifs d’obligations ont suscité des recours devant la Cour constitutionnelle allemande, qui y voyaient un financement déguisé des États. Ils posent aussi la question de la frontière entre politique monétaire et politique budgétaire.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste ouvert"], [
  ["Les écarts de taux ont presque disparu de 1999 à 2008, puis explosé de 2010 à 2012, avant de se refermer après la promesse de la BCE.", "L’austérité était-elle inévitable, ou a-t-elle aggravé inutilement la crise ?"],
  ["La zone euro manque de mécanismes d’ajustement face aux chocs qui ne frappent qu’un pays, comme le budget fédéral américain.", "Faut-il un budget commun et une garantie commune des dépôts, ou d’abord plus de discipline dans chaque pays ?"],
  ["Malgré la crise, aucun pays n’a quitté l’euro, et le nombre de membres a continué d’augmenter.", "L’euro peut-il durer sans union politique plus poussée ?"]
])}

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["1970", "Rapport Werner, premier projet d’union monétaire."],
  ["1972", "Serpent monétaire européen."],
  ["1979", "Système monétaire européen."],
  ["1989", "Rapport Delors."],
  ["7 février 1992", "Signature du traité de Maastricht."],
  ["16 septembre 1992", "« Mercredi noir », la livre et la lire quittent le mécanisme de change du SME."],
  ["1997", "Pacte de stabilité et de croissance."],
  ["1er juin 1998", "Création de la BCE à Francfort."],
  ["1er janvier 1999", "Naissance de l’euro entre onze pays."],
  ["1er janvier 2002", "Billets et pièces en euros."],
  ["Octobre 2009", "La Grèce révèle l’ampleur de son déficit."],
  ["Mai 2010", "Premier plan d’aide à la Grèce."],
  ["2010-2011", "Aides à l’Irlande puis au Portugal."],
  ["2012", "Deuxième plan grec et restructuration. Création du Mécanisme européen de stabilité."],
  ["26 juillet 2012", "Mario Draghi promet « tout ce qu’il faudra »."],
  ["2014", "Début de l’union bancaire."],
  ["Juillet 2015", "Référendum grec et troisième plan d’aide."],
  ["2020", "Plan de relance européen financé par une dette commune."],
  ["Octobre 2022", "L’inflation de la zone euro dépasse 10 %."],
  ["1er janvier 2026", "La Bulgarie devient le vingt et unième membre."]
])}

<h3>S’exercer</h3>
${exo(1, "Les critères de Maastricht · découverte", `<p>En 1997, un pays candidat présente les chiffres suivants. Les trois pays les plus stables ont une inflation moyenne de 1,5 % et un taux à long terme moyen de 5,5 %.</p>
<div class="tablewrap"><table class="positions"><thead><tr><th>Indicateur</th><th>Valeur du pays</th></tr></thead><tbody><tr><td>Inflation</td><td>2,6 %</td></tr><tr><td>Déficit public</td><td>2,8 % du PIB</td></tr><tr><td>Dette publique</td><td>68 % du PIB, en baisse</td></tr><tr><td>Taux à long terme</td><td>8,1 %</td></tr></tbody></table></div>
<ol><li>Calculez les seuils pour l’inflation et pour le taux à long terme.</li><li>Pour chaque critère, dites si le pays le respecte.</li><li>Pourquoi le traité ajoute-t-il, pour la dette, « ou qui s’en rapproche » ? Quels grands pays en ont profité ?</li><li>Pourquoi un écart de taux à long terme important est-il un signe que le pays n’est pas prêt ?</li></ol>`,
`<ol><li>Inflation, 1,5 + 1,5 = <b>3 %</b>. Taux à long terme, 5,5 + 2 = <b>7,5 %</b>.</li><li>Inflation, 2,6 % < 3 %, <b>respecté</b>. Déficit, 2,8 % < 3 %, <b>respecté</b>. Dette, 68 % > 60 %, mais en baisse, donc <b>acceptable</b> selon le traité. Taux à long terme, 8,1 % > 7,5 %, <b>non respecté</b>.</li><li>Beaucoup de pays avaient une dette bien supérieure à 60 %. Une application stricte aurait exclu la Belgique et l’Italie, dont la dette dépassait 100 % du PIB. Le traité a donc admis une dette qui diminue de façon suffisante.</li><li>Un taux élevé signifie que les investisseurs craignent une inflation future ou une dévaluation. Ils ne croient pas encore que le pays sera aussi stable que les meilleurs.</li></ol>`)}
${exo(2, "Le choc asymétrique · intermédiaire", `<p>Deux pays, le Nord et le Sud, échangent beaucoup. Le Sud subit l’éclatement d’une bulle immobilière. Pour retrouver le plein emploi, il doit rendre ses produits 15 % moins chers par rapport à ceux du Nord.</p>
<ol><li>Si le Sud a sa propre monnaie, comment peut-il obtenir ce résultat ? Combien de temps cela peut-il prendre ?</li><li>Dans une union monétaire, le Sud doit faire baisser ses salaires et ses prix. Si, chaque année, ses prix augmentent de 0 % et ceux du Nord de 2 %, combien d’années faut-il pour regagner 15 % de compétitivité ? Utilisez 1,02<sup>7</sup> ≈ 1,15.</li><li>Pourquoi cette « dévaluation interne » s’accompagne-t-elle souvent d’un chômage élevé ?</li><li>Quel autre mécanisme pourrait amortir le choc dans une fédération comme les États-Unis ?</li></ol>`,
`<ol><li>En laissant sa monnaie baisser de 15 % environ par rapport à celle du Nord. Ses produits deviennent immédiatement moins chers à l’étranger. Cela peut se faire en quelques semaines ou quelques mois.</li><li>Il faut environ <b>7 ans</b>, pendant lesquels les prix du Sud restent stables pendant que ceux du Nord montent. Si le Nord a une inflation plus faible, cela prend encore plus longtemps.</li><li>Les salaires baissent difficilement. Les salariés résistent, et les contrats fixent souvent les salaires pour longtemps. En attendant, les entreprises du Sud, peu compétitives, licencient. C’est le chômage qui finit par faire pression sur les salaires. Plus l’ajustement est lent, plus le chômage dure, avec un risque d’<a href="#c-hysterese">hystérèse</a>.</li><li>Un budget fédéral. Quand une région américaine entre en récession, elle paie moins d’impôts fédéraux et reçoit davantage d’allocations chômage financées par Washington. Ces transferts automatiques amortissent une partie du choc, sans décision politique.</li></ol>`)}
${exo(3, "La dette grecque · avancé", `<p>On utilise la règle approchée Δd ≈ (r − g) × d − p, où d est la dette en part du PIB, r le taux d’intérêt moyen payé sur la dette, g la croissance du PIB nominal et p le solde primaire, c’est-à-dire le solde budgétaire hors intérêts, en part du PIB. Les taux sont écrits sous forme décimale.</p>
<ol><li>En 2011, la dette grecque vaut environ 1,7 fois le PIB, r environ 4,5 %, g environ −9 % et le solde primaire environ −2,4 % du PIB, un déficit. Calculez Δd en points de PIB.</li><li>Pour stabiliser la dette avec ces valeurs de r et de g, quel solde primaire faudrait-il ? Est-ce réaliste ?</li><li>On suppose que l’austérité améliore le solde primaire de 3 points de PIB, mais qu’avec un multiplicateur de 1,5, elle fait baisser le PIB réel de 4,5 %, donc g de 4,5 points. Que devient Δd par rapport à la question 1 ? Que montre ce résultat ?</li><li>Pourquoi la restructuration de 2012, qui a réduit la dette, et la baisse des taux après la promesse de la BCE ont-elles été plus efficaces pour stabiliser la dette que l’austérité seule ?</li></ol>`,
`<ol><li>(0,045 − (−0,09)) × 1,7 − (−0,024) = 0,135 × 1,7 + 0,024 ≈ 0,23 + 0,024 = environ <b>+25 points de PIB</b> en un an.</li><li>Il faut p = (r − g) × d = 0,135 × 1,7 ≈ <b>23 % du PIB</b> d’excédent primaire. C’est hors de portée. En dehors de quelques pays pétroliers, aucun État n’a dégagé un tel excédent.</li><li>Le solde primaire passe à −2,4 + 3 = +0,6 %. g passe à −9 − 4,5 = −13,5 %. Δd = (0,045 + 0,135) × 1,7 − 0,006 = 0,18 × 1,7 − 0,006 ≈ <b>+30 points</b>. La dette augmente plus vite qu’avant. Quand le multiplicateur est élevé et que l’économie est déjà en récession, l’austérité peut faire monter le ratio de dette, car elle réduit le PIB plus vite que la dette.</li><li>La restructuration réduit directement d, et la baisse des taux réduit r. Les deux diminuent le terme (r − g) × d sans faire baisser le PIB. Le retour de la croissance, qui fait monter g, agit dans le même sens. L’austérité seule agit sur p, mais elle fait baisser g en même temps.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-et2-dette-dyn">sur la dynamique de la dette</a>, <a href="#ex-et3-multi-ouvert">sur le multiplicateur en économie ouverte</a> et <a href="#ex-co3-change">sur le taux de change</a>, ainsi que le simulateur de la planche à billets, prolongent ce sujet.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Traité sur l’Union européenne, signé à Maastricht le 7 février 1992, et protocole sur les critères de convergence (${src("https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:11992M/TXT", "lire")}).</li>
<li>Robert A. Mundell, « A Theory of Optimum Currency Areas », <i>American Economic Review</i>, vol. 51, n° 4, 1961.</li>
<li>Barry Eichengreen, <i>Hall of Mirrors</i>, Oxford University Press, 2015.</li>
<li>Paul De Grauwe, <i>Economics of Monetary Union</i>, 14e éd., Oxford University Press, 2022 ; « The Governance of a Fragile Eurozone », CEPS, 2011.</li>
<li>Joseph E. Stiglitz, <i>L’Euro. Comment la monnaie unique menace l’avenir de l’Europe</i>, Les Liens qui libèrent, 2016.</li>
<li>Hans-Werner Sinn, <i>The Euro Trap</i>, Oxford University Press, 2014.</li>
<li>Olivier J. Blanchard et Daniel Leigh, « Growth Forecast Errors and Fiscal Multipliers », FMI, document de travail n° 13/1, 2013.</li>
<li>Markus K. Brunnermeier, Harold James et Jean-Pierre Landau, <i>The Euro and the Battle of Ideas</i>, Princeton University Press, 2016.</li>
<li>Mario Draghi, discours à la Global Investment Conference, Londres, 26 juillet 2012 (${src("https://www.ecb.europa.eu/press/key/date/2012/html/sp120726.en.html", "lire")}).</li>
<li>Banque centrale européenne, statistiques des taux d’intérêt à long terme et de l’inflation (${src("https://data.ecb.europa.eu/", "lire")}).</li>
<li>Eurostat, dette et déficit publics, chômage par pays.</li>
<li>Banque nationale suisse, communiqués du 6 septembre 2011 et du 15 janvier 2015 sur le cours plancher.</li>
</ul>

${retenir([
  "L’euro est né d’un projet politique et économique, du rapport Werner de 1970 au traité de Maastricht de 1992. Il est entré en vigueur en 1999 et compte vingt et un membres en 2026.",
  "Partager une monnaie supprime le risque de change, mais prive chaque pays de son taux de change et de sa politique monétaire face à un choc qui ne frappe que lui.",
  "De 1999 à 2008, l’argent bon marché a nourri des bulles et des déficits dans le Sud et en Irlande. De 2010 à 2015, la crise de la dette a frappé ces pays, avec des plans d’aide et une austérité sévère.",
  "La promesse de Mario Draghi en 2012 de faire « tout ce qu’il faudra » a arrêté la panique. L’union bancaire et la dette commune de 2020 ont renforcé l’euro.",
  "Les économistes débattent encore de ce qui manque à l’euro : plus de solidarité et un budget commun, ou plus de discipline dans chaque pays."
], `les notions <a href="#c-taux-de-change">taux de change</a>, <a href="#c-politique-monetaire">politique monétaire</a>, <a href="#c-preteur-dernier-ressort">prêteur en dernier ressort</a>, <a href="#c-alea-moral">aléa moral</a> et <a href="#c-hysterese">hystérèse</a>, et les grands tournants <a href="#t-bretton-woods">sur Bretton Woods</a>, <a href="#t-etalon-or">sur l’étalon-or</a> et <a href="#t-crise-asiatique">sur la crise asiatique de 1997</a>.`)}
`
  };
})();
