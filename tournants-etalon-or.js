/* Œconomia, grands tournants : l’étalon-or, l’ordre monétaire de la première mondialisation (1871-1936) (11.12.2026).
   Sujet complet, chargé à la demande (table TOURNANTS de chargement.js). Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (n° 73). */
(function () {
  const { T, S, M, fig, arrow } = OEC.pfx;
  const essentiel = (pts) => `<div class="essentiel"><span>L’essentiel</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const exo = (n, titre, enonce, corrige) => `<div class="exo-t"><b class="exo-n">Exercice ${n} · ${titre}</b>${enonce}<details class="corrige"><summary>Voir le corrigé</summary>${corrige}</details></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const B = (c) => `style="fill:${c}; font:700 12.5px Geist, sans-serif"`;

  /* Glossaire de secours (chaque sujet garde ses propres définitions, car il peut être ouvert seul) */
  const G = OEC.glossaire = OEC.glossaire || {};
  const g = (k, nom, def) => { if (!G[k]) G[k] = [nom, def]; };
  g("banque-centrale", "Banque centrale", "Institution qui émet la monnaie d’un pays et veille à sa valeur, par exemple la Réserve fédérale aux États-Unis, la Bundesbank en Allemagne ou la Banque nationale suisse.");
  g("masse-monetaire", "Masse monétaire", "Quantité totale de monnaie en circulation dans un pays, billets et dépôts en banque.");
  g("inflation", "Inflation", "Hausse générale et durable des prix. Avec la même somme d’argent, on achète moins de choses.");
  g("deflation", "Déflation", "Baisse générale et durable des prix. Elle alourdit le poids réel des dettes, puisqu’on rembourse avec une monnaie qui vaut plus, et pousse à reporter les achats.");
  g("taux-interet", "Taux d’intérêt", "Prix de l’argent emprunté, en pour cent par an. Quand la banque centrale relève ses taux, le crédit coûte plus cher, on emprunte et on dépense moins.");
  g("taux-escompte", "Taux d’escompte", "Taux auquel la banque centrale prête aux banques, en leur rachetant des reconnaissances de dette d’entreprises. Au XIXe siècle, c’est son principal outil. En Angleterre, on l’appelle le « Bank rate ».");
  g("devise", "Devise", "Monnaie d’un autre pays, vue depuis le sien. Pour une entreprise suisse, le dollar et l’euro sont des devises.");
  g("parite", "Parité", "Valeur officielle d’une monnaie, fixée par l’État par rapport à l’or ou à une autre monnaie. La banque centrale s’engage à la défendre.");
  g("convertibilite", "Convertibilité", "Droit d’échanger librement une monnaie contre de l’or ou contre une autre monnaie, au cours officiel.");
  g("devaluation", "Dévaluation", "Baisse décidée par l’État de la valeur officielle de sa monnaie. Les exportations du pays deviennent moins chères à l’étranger, ses importations plus chères. Le contraire s’appelle une réévaluation.");
  g("reserves-change", "Réserves de change", "Or et devises que détient une banque centrale. Elle les vend ou en achète pour soutenir le cours de sa monnaie ou payer les dettes du pays envers l’étranger.");
  g("balance-paiements", "Balance des paiements", "Relevé de tout ce qu’un pays paie à l’étranger et reçoit de l’étranger en un an (marchandises, services, revenus, prêts, investissements). Un déficit signifie que plus d’argent sort qu’il n’en entre, à financer par des réserves ou des emprunts.");
  g("surevaluation", "Surévaluation", "Une monnaie est surévaluée quand son cours la rend plus chère que ne le justifient les prix du pays. Ses produits sont alors trop chers à l’étranger. Une monnaie sous-évaluée est dans le cas inverse, ses produits sont bon marché.");
  g("change-flottant", "Change flottant", "Régime où le cours d’une monnaie est fixé chaque jour par l’offre et la demande sur le marché des changes, sans parité officielle.");
  g("once", "Once d’or fin", "Unité de poids utilisée pour l’or, égale à 31,1 grammes d’or pur.");
  g("etalon-or", "Étalon-or", "Système monétaire où chaque monnaie est définie par un poids d’or et où la banque centrale échange ses billets contre de l’or à ce prix fixe. Les monnaies sont alors liées entre elles par des cours fixes.");
  g("bimetallisme", "Bimétallisme", "Système où la monnaie est définie à la fois en or et en argent, avec un rapport officiel entre les deux métaux (par exemple 15,5 grammes d’argent pour 1 gramme d’or en France).");
  g("monnaie-marchandise", "Monnaie-marchandise", "Monnaie qui a une valeur en elle-même, comme une pièce d’or ou d’argent, par opposition au billet, qui ne vaut que par la confiance qu’on lui fait.");
  g("points-or", "Points d’or", "Limites au-delà desquelles il devient rentable d’expédier de l’or plutôt que d’acheter des devises. Elles encadrent le cours de change autour de la parité, à une distance égale au coût du transport et de l’assurance de l’or.");
  g("etalon-change-or", "Étalon de change-or", "Système où les banques centrales gardent en réserve, à côté de l’or, des devises elles-mêmes convertibles en or, comme la livre ou le dollar.");
  g("bloc-or", "Bloc-or", "Groupe de pays restés attachés à l’or après 1933, autour de la France, avec la Belgique, les Pays-Bas, la Suisse, l’Italie et la Pologne. Il se défait entre 1935 et 1936.");
  g("controle-changes", "Contrôle des changes", "Règles par lesquelles l’État décide qui peut acheter des devises, pour quel usage et en quelle quantité. Il permet de garder une parité officielle sans avoir à la défendre sur le marché.");

  /* =====================================================================
     Figure 1. Le mécanisme de Hume
     ===================================================================== */
  const figHume = fig(372, (() => {
    const box = (x, y, t, sub, c) => `<rect x="${x}" y="${y}" width="270" height="54" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + 135}" y="${y + 22}" text-anchor="middle" ${B("var(--ink)")}>${t}</text><text x="${x + 135}" y="${y + 40}" text-anchor="middle" ${S}>${sub}</text>`;
    let s = `<text x="20" y="24" ${T}>Le mécanisme de Hume : l’or corrige seul les déséquilibres</text>`;
    s += `<text x="155" y="50" text-anchor="middle" style="fill:var(--serial); font:700 11.5px Geist, sans-serif">PAYS EN DÉFICIT</text><text x="485" y="50" text-anchor="middle" style="fill:var(--plum); font:700 11.5px Geist, sans-serif">PAYS EN EXCÉDENT</text>`;
    const L = [["Il importe plus qu’il n’exporte", "il doit payer la différence"], ["L’or sort du pays", "moins de billets et de crédit"], ["Prix et salaires baissent", "souvent avec du chômage"], ["Ses produits redeviennent bon marché", "les exportations repartent"]];
    const R = [["Il exporte plus qu’il n’importe", "il reçoit la différence"], ["L’or entre dans le pays", "plus de billets et de crédit"], ["Prix et salaires montent", "ses produits renchérissent"], ["Ses produits deviennent chers", "les importations augmentent"]];
    L.forEach(([t, u], i) => { s += box(20, 60 + i * 76, t, u, "var(--serial)"); if (i < 3) s += arrow(155, 114 + i * 76, 155, 134 + i * 76, "var(--serial)"); });
    R.forEach(([t, u], i) => { s += box(350, 60 + i * 76, t, u, "var(--plum)"); if (i < 3) s += arrow(485, 114 + i * 76, 485, 134 + i * 76, "var(--plum)"); });
    s += arrow(292, 163, 348, 163, "var(--gold)");
    s += `<text x="320" y="154" text-anchor="middle" style="fill:var(--gold); font:700 11.5px Geist, sans-serif">or</text>`;
    s += `<text x="320" y="364" text-anchor="middle" ${S}>Les deux mouvements réduisent l’écart jusqu’à ce que les échanges s’équilibrent.</text>`;
    return s;
  })(), "Le raisonnement de David Hume (1752), appelé mécanisme prix-espèces-flux. Il suppose que les prix et les salaires baissent facilement. Quand ils résistent, l’ajustement passe par une baisse de la production et de l’emploi. Schéma d’Œconomia d’après Hume, « Of the Balance of Trade ».", "Schéma en deux colonnes : dans le pays en déficit, l’or sort et les prix baissent ; dans le pays en excédent, l’or entre et les prix montent ; les échanges se rééquilibrent");

  /* =====================================================================
     Figure 2. Les points d’or entre Londres et New York
     ===================================================================== */
  const figPoints = fig(330, (() => {
    const L = 70, R = 560, Y = (v) => 192 - (v - 4.8665) * 3300;      /* 4,896 → 95 ; 4,837 → 290 */
    let s = `<text x="20" y="24" ${T}>La livre face au dollar : un cours tenu entre deux points d’or</text>`;
    s += `<rect x="${L}" y="${Y(4.896)}" width="${R - L}" height="${Y(4.837) - Y(4.896)}" style="fill:var(--note-soft); opacity:.55"/>`;
    [[4.896, "4,896", "point d’or haut"], [4.8665, "4,8665", "parité"], [4.837, "4,837", "point d’or bas"]].forEach(([v, t, l]) => {
      const par = v === 4.8665;
      s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:${par ? "var(--ink-soft)" : "var(--gold)"}; stroke-width:${par ? 1.2 : 2}; ${par ? "stroke-dasharray:5 4" : ""}"/>`;
      s += `<text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${t}</text><text x="${R + 4}" y="${Y(v) - 2}" ${M}>${l.split(" ").slice(0, 2).join(" ")}</text><text x="${R + 4}" y="${Y(v) + 11}" ${M}>${l.split(" ").slice(2).join(" ")}</text>`;
    });
    const pts = [4.87, 4.88, 4.888, 4.896, 4.893, 4.88, 4.866, 4.855, 4.845, 4.837, 4.84, 4.85, 4.862, 4.868, 4.866];
    s += `<polyline points="${pts.map((v, i) => `${L + 10 + i * 34},${Y(v)}`).join(" ")}" style="fill:none; stroke:var(--serial); stroke-width:2.5"/>`;
    s += `<text x="${L + 10 + 3 * 34}" y="${Y(4.896) - 26}" text-anchor="middle" style="fill:var(--ink); font:600 11px Geist, sans-serif">la livre est chère à New York</text>`;
    s += `<text x="${L + 10 + 3 * 34}" y="${Y(4.896) - 11}" text-anchor="middle" ${S}>on expédie de l’or vers Londres</text>`;
    s += `<text x="${L + 10 + 9.5 * 34}" y="${Y(4.837) + 17}" text-anchor="middle" style="fill:var(--ink); font:600 11px Geist, sans-serif">la livre est bon marché</text>`;
    s += `<text x="${L + 10 + 9.5 * 34}" y="${Y(4.837) + 32}" text-anchor="middle" ${S}>on expédie de l’or vers New York</text>`;
    s += `<text x="20" y="46" ${M}>dollars pour 1 livre</text>`;
    s += `<text x="${R}" y="326" text-anchor="end" ${M}>temps →</text>`;
    return s;
  })(), "La parité découle du poids d’or de chaque monnaie. Les points d’or en sont éloignés d’environ 0,6 %, le coût du transport, de l’assurance et des intérêts perdus pendant la traversée. Points d’or arrondis, mouvements du cours inventés pour l’exemple. D’après Lawrence Officer, <i>Between the Dollar-Sterling Gold Points</i>, 1996.", "Graphique : le cours de la livre en dollars oscille entre deux limites, 4,837 et 4,896, autour de la parité de 4,8665");

  /* =====================================================================
     Figure 3. Qui sort de l’or, et quand (1929-1937)
     ===================================================================== */
  const SORTIES = [
    ["Allemagne", 1931.54, "juillet 1931", "contrôle des changes"],
    ["Royaume-Uni", 1931.72, "21 sept. 1931", ""],
    ["Japon", 1931.95, "déc. 1931", ""],
    ["États-Unis", 1933.3, "avril 1933", ""],
    ["Belgique", 1935.25, "mars 1935", ""],
    ["France", 1936.74, "sept. 1936", ""],
    ["Suisse", 1936.74, "sept. 1936", ""],
    ["Pays-Bas", 1936.74, "sept. 1936", ""]
  ];
  const figSorties = fig(352, (() => {
    const L = 120, R = 610, X = (a) => L + (a - 1929) * (R - L) / 8;
    let s = `<text x="20" y="24" ${T}>La sortie de l’or pendant la Grande Dépression</text>`;
    for (let a = 1929; a <= 1937; a++) s += `<line x1="${X(a)}" y1="44" x2="${X(a)}" y2="298" style="stroke:var(--line)"/><text x="${X(a)}" y="314" text-anchor="middle" ${M}>${a}</text>`;
    SORTIES.forEach(([p, d, lab, note], i) => {
      const y = 52 + i * 30;
      s += `<text x="${L - 8}" y="${y + 14}" text-anchor="end" style="fill:var(--ink); font:600 12px Geist, sans-serif">${p}</text>`;
      s += `<rect x="${L}" y="${y}" width="${X(d) - L}" height="20" rx="3" style="fill:var(--gold); opacity:.8"><title>${p} : à l’or jusqu’en ${lab}</title></rect>`;
      s += `<rect x="${X(d)}" y="${y}" width="${R - X(d)}" height="20" rx="3" style="fill:var(--note-soft); stroke:var(--note)"/>`;
      const txt = note ? `${lab}, ${note}` : lab;
      s += X(d) + txt.length * 6 < R ? `<text x="${X(d) + 6}" y="${y + 14}" style="fill:var(--ink); font:500 11px Geist, sans-serif">${txt}</text>` : `<text x="${X(d) - 6}" y="${y + 14}" text-anchor="end" style="fill:var(--ink); font:500 11px Geist, sans-serif">${txt}</text>`;
    });
    s += `<rect x="${L}" y="328" width="14" height="12" style="fill:var(--gold); opacity:.8"/><text x="${L + 20}" y="338" ${S}>monnaie rattachée à l’or</text>`;
    s += `<rect x="${L + 190}" y="328" width="14" height="12" style="fill:var(--note-soft); stroke:var(--note)"/><text x="${L + 210}" y="338" ${S}>sortie de l’or (dévaluation ou flottement)</text>`;
    return s;
  })(), "Les pays sortis tôt de l’or ont pu baisser leurs taux et retrouver plus vite leur production d’avant la crise. Ceux du bloc-or, restés jusqu’en 1935 ou 1936, ont subi la déflation plus longtemps (Eichengreen et Sachs, 1985). L’Allemagne garde une parité officielle, mais le contrôle des changes la coupe du marché dès juillet 1931. Dates d’après Barry Eichengreen, <i>Golden Fetters</i>, 1992.", "Graphique en barres horizontales : l’Allemagne, le Royaume-Uni et le Japon quittent l’or en 1931, les États-Unis en 1933, la Belgique en 1935, la France, la Suisse et les Pays-Bas en 1936");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["etalon-or"] = {
    auteurs: ["keynes", "friedman", "polanyi", "mises", "fisher"],
    notions: ["fonctions-monnaie", "theorie-quantitative", "taux-de-change", "politique-monetaire", "preteur-dernier-ressort"],
    liens: { questions: ["monnaie", "commerce"], crises: ["krach29"], lab: 5, tournants: ["new-deal", "bretton-woods", "euro"] },
    quiz: { theme: "monnaie", quiz: [
      { q: "Sous l’étalon-or, un pays importe nettement plus qu’il n’exporte. Selon le mécanisme de Hume, que se passe-t-il ensuite ?", o: ["L’or sort, la monnaie se raréfie et les prix baissent", "La banque centrale dévalue pour relancer ses exportations", "Le pays emprunte au FMI pour garder ses réserves d’or", "L’or entre, la monnaie abonde et les prix montent"], c: 0,
        e: "Le pays paie son déficit en or. Moins d’or, c’est moins de billets et de crédit, donc des prix plus bas, ce qui relance les exportations. Dévaluer, c’est justement ce que l’étalon-or exclut, et le FMI n’existe qu’à partir de 1944." },
      { q: "Pourquoi le cours entre la livre et le dollar restait-il presque fixe avant 1914 ?", o: ["Un traité entre Londres et Washington fixait le cours chaque année", "La Banque d’Angleterre achetait tous les dollars qu’on lui proposait", "Au-delà d’un écart d’environ 0,6 %, il valait mieux expédier de l’or", "Les banques n’avaient pas le droit d’échanger des devises entre elles"], c: 2,
        e: "Chaque monnaie valant un poids d’or, on pouvait toujours payer en or. Quand le cours s’écartait de la parité de plus que le coût d’envoi de l’or, on expédiait de l’or, ce qui ramenait le cours. Ce sont les points d’or. Aucun traité ni interdiction n’était nécessaire." },
      { q: "Que reproche Keynes au retour de la livre à l’or en 1925 ?", o: ["Le retour à l’or met fin à la libre circulation des capitaux", "La parité d’avant-guerre rend les produits anglais trop chers", "La Banque d’Angleterre n’a pas assez d’or pour le tenir", "Le choix de l’or plutôt que de l’argent ruine les colonies"], c: 1,
        e: "Les prix britanniques avaient plus monté que les prix américains pendant la guerre. Revenir à 4,86 dollars la livre surévaluait la livre d’environ 10 % selon Keynes, ce qui obligeait à baisser salaires et prix, au prix du chômage." },
      { q: "Pourquoi la France et les États-Unis ont-ils aggravé la crise mondiale entre 1928 et 1932 ?", o: ["Ils ont dévalué les premiers et volé les marchés des autres pays", "Ils ont prêté trop d’or à l’Allemagne, qui ne l’a jamais rendu", "Ils ont quitté l’étalon-or dès 1929, ce qui a semé la panique", "Ils ont accumulé l’or sans créer la monnaie qui aurait dû suivre"], c: 3,
        e: "Selon Douglas Irwin, les deux pays détenaient plus de 60 % de l’or monétaire mondial en 1932. En gardant cet or sans laisser leur masse monétaire augmenter, ils ont privé les autres pays de réserves et les ont forcés à la déflation. Les États-Unis n’ont quitté l’or qu’en 1933 et la France en 1936." },
      { q: "Selon Eichengreen et Sachs (1985), quels pays se sont relevés le plus vite de la Grande Dépression ?", o: ["Ceux qui ont gardé l’or le plus longtemps, grâce à leur crédibilité", "Ceux qui ont quitté l’or tôt et ont pu baisser leurs taux", "Ceux qui ont fermé leurs frontières aux importations", "Ceux qui avaient le moins de dettes en 1929"], c: 1,
        e: "Les pays sortis de l’or en 1931, comme le Royaume-Uni ou la Suède, ont retrouvé plus vite leur production d’avant la crise que ceux du bloc-or, restés jusqu’en 1935 ou 1936. Sortir de l’or permettait de baisser les taux et d’arrêter la déflation." }
    ]},
    html: `
${essentiel([
  "De 1871 à 1914, presque tous les grands pays définissent leur monnaie par un poids d’or et échangent leurs billets contre de l’or à ce prix, si bien que les monnaies sont liées entre elles par des cours quasi fixes. C’est l’étalon-or classique, pilier de la première mondialisation.",
  "Le système se corrige en principe tout seul : un pays en déficit, c’est-à-dire qui paie plus à l’étranger qu’il n’en reçoit, perd de l’or, sa monnaie se raréfie, ses prix baissent et ses exportations repartent. En pratique, les banques centrales relèvent leurs <dfn data-g=\"taux-interet\">taux d’intérêt</dfn> pour attirer l’or, et Londres est le centre du système.",
  "Mais cette stabilité a un prix élevé. La quantité de monnaie dépend de l’or extrait des mines, les prix baissent pendant vingt ans après 1873, et les pays en déficit doivent accepter baisses de salaires et chômage.",
  "La Première Guerre mondiale suspend l’étalon-or. Reconstruit dans les années 1920 sous une forme plus fragile, il transmet et amplifie la Grande Dépression ; les pays le quittent un à un entre 1931 et 1936, et ceux qui sortent les premiers se relèvent plus vite.",
  "Les économistes s’accordent aujourd’hui sur le rôle de l’or dans la crise des années 1930. Le débat porte plutôt sur les vertus de l’or comme règle de discipline, que défendent encore certains économistes libéraux."
])}

<h3>Pourquoi l’or ?</h3>
<p>Pourquoi accepte-t-on une pièce de monnaie ? Pendant des siècles, la réponse est simple : parce qu’elle vaut à peu près le métal qu’elle contient. La monnaie est alors une <dfn data-g="monnaie-marchandise">monnaie-marchandise</dfn>, une pièce d’or ou d’argent que l’on accepte partout, puisqu’on pourrait toujours la fondre et vendre le métal. Il faut dire que les métaux précieux réunissent les qualités d’une bonne monnaie, car ils sont rares, ne s’abîment pas, se divisent facilement et ont une grande valeur sous un petit volume (voir les <a href="#c-fonctions-monnaie">fonctions de la monnaie</a>).</p>
<p>Aux XVIIIe et XIXe siècles, le billet de banque se répand. Ce n’est au départ qu’une promesse, celle de la banque qui l’émet et qui s’engage à le rembourser en pièces sur simple demande. Tant que cette promesse est tenue, le billet vaut autant que l’or ou l’argent qu’il représente, et il est plus pratique à transporter.</p>
<p>L’or n’est pourtant pas seul en course. Au début du XIXe siècle, la plupart des pays pratiquent le <dfn data-g="bimetallisme">bimétallisme</dfn>, c’est-à-dire que leur monnaie est définie à la fois en or et en argent. En France, la loi de 1803 (le franc germinal) fixe un rapport de 15,5 grammes d’argent pour 1 gramme d’or. Le problème, c’est que ce rapport est fixe alors que les prix des métaux, eux, ne le sont pas. Si le prix de l’or monte sur le marché mondial, chacun garde précieusement ses pièces d’or et paie avec ses pièces d’argent. La « mauvaise » monnaie chasse la bonne, ce qu’on appelle la loi de Gresham.</p>
<p>Le Royaume-Uni choisit l’or seul, presque par accident. En 1717, Isaac Newton, alors directeur de la Monnaie royale, fixe un prix de l’or si favorable que l’argent quitte le pays. Un siècle plus tard, en 1816, le pays adopte officiellement l’<dfn data-g="etalon-or">étalon-or</dfn>, puis rétablit en 1821 la conversion des billets de la Banque d’Angleterre en or. Une <dfn data-g="once">once d’or fin</dfn> vaut désormais 4,25 livres environ. En temps de paix, ce prix ne bougera plus pendant près d’un siècle.</p>

<h3>1871-1900, le monde se rallie à l’or</h3>
<p>C’est une guerre qui décide de la suite. En 1871, l’Allemagne vient de battre la France et de faire son unité, et elle reçoit de la France une indemnité de guerre de 5 milliards de francs, payable en grande partie en or et en devises. Ce trésor lui sert à créer une monnaie nouvelle, le mark, définie en or seul (lois de 1871 et 1873). Quant à son argent, elle le vend sur le marché.</p>
<p>Or, ces ventes font chuter le prix de l’argent, et la loi de Gresham menace aussitôt : les pays bimétalliques risquent de voir affluer l’argent dévalorisé et partir leur or. L’Union latine, qui réunit depuis 1865 la France, la Belgique, l’Italie et la Suisse (puis la Grèce), limite la frappe des pièces d’argent dès 1874 et l’arrête en 1878.</p>
<p>Le mouvement fait ensuite tache d’huile. Les pays scandinaves passent à l’or entre 1873 et 1875, les Pays-Bas en 1875. Les États-Unis cessent de frapper des dollars d’argent en 1873 et rétablissent la conversion de leurs billets en or en 1879 ; la Russie et le Japon ferment la marche en 1897.</p>
<p>Pourquoi un tel ralliement ? Parce que l’or est la monnaie de Londres, première place financière et commerciale du monde. L’adopter, c’est faciliter le commerce avec l’Angleterre et emprunter plus facilement sur le marché de Londres, car les prêteurs se savent protégés contre une <dfn data-g="devaluation">dévaluation</dfn>. Et plus les pays adoptent l’or, plus il devient avantageux de les rejoindre, un peu comme un réseau téléphonique, qui vaut d’autant plus qu’il compte d’abonnés. Les économistes parlent d’effet de réseau.</p>
<p>Vers 1900, l’étalon-or est ainsi devenu le système de presque tout le monde industrialisé, et parmi les grandes puissances, seule la Chine reste à l’argent. C’est l’époque de la première mondialisation. Le commerce, les migrations et les placements à l’étranger atteignent des niveaux qu’on ne retrouvera qu’à la fin du XXe siècle.</p>

<h3>Comment fonctionnait le système, pas à pas</h3>
<p>Comment un métal peut-il régler les échanges du monde entier ? Tout le système tient en trois règles, simples en apparence.</p>
<p><b>Première règle, une monnaie vaut un poids d’or.</b> Chaque pays fixe par la loi le poids d’or fin que contient son unité. Le franc français et le franc suisse contiennent 0,290 gramme d’or, le mark 0,358 gramme, la livre 7,322 grammes et le dollar 1,505 gramme. Ce poids, c’est la <dfn data-g="parite">parité</dfn> de la monnaie.</p>
<p><b>Deuxième règle, les billets sont convertibles.</b> La <dfn data-g="banque-centrale">banque centrale</dfn> s’engage à échanger ses billets contre de l’or au prix fixé, et à acheter tout l’or qu’on lui apporte au même prix. C’est la <dfn data-g="convertibilite">convertibilité</dfn>. Dès lors, elle doit garder dans ses coffres assez d’or pour faire face aux demandes.</p>
<p><b>Troisième règle, l’or circule librement.</b> Chacun peut acheter de l’or, l’exporter ou l’importer sans autorisation.</p>
<p>Il n’en faut pas plus pour fixer les cours entre monnaies. Puisqu’une livre contient 7,322 grammes d’or et un dollar 1,505 gramme, une livre vaut 7,322 ÷ 1,505 = 4,8665 dollars ; de même, une livre vaut environ 25,2 francs. Aucun accord entre pays n’est nécessaire, car ces cours découlent simplement des poids d’or.</p>
<h4>Les points d’or</h4>
<p>Le cours du marché peut toutefois s’écarter un peu de la parité. Prenons un importateur new-yorkais qui doit payer 10 000 livres à Londres. Deux solutions s’offrent à lui. La plus simple consiste à acheter des livres sur le marché des changes. Mais il peut aussi échanger ses dollars contre de l’or auprès du Trésor américain (les États-Unis n’ont pas encore de banque centrale), l’expédier par bateau à Londres et l’échanger contre des livres à la Banque d’Angleterre. Ce détour a un coût, celui du transport, de l’assurance et des intérêts perdus pendant la traversée, soit environ 0,6 % de la somme.</p>
<p>Quand ce détour vaut-il la peine ? Si la livre coûte plus de 4,8665 × 1,006 = 4,896 dollars sur le marché, l’importateur a intérêt à expédier de l’or plutôt qu’à acheter des livres, et personne ne paie donc la livre au-dessus de ce prix. À l’inverse, si la livre tombe sous 4,8665 × 0,994 = 4,837 dollars, c’est un importateur de Londres qui doit payer des dollars qui a intérêt à envoyer de l’or à New York. Ces deux limites sont les <dfn data-g="points-or">points d’or</dfn>. Le cours reste ainsi enfermé dans un couloir très étroit, large d’à peine six centimes de dollar.</p>
${figPoints}
<h4>L’ajustement automatique selon Hume</h4>
<p>Que se passe-t-il si un pays importe durablement plus qu’il n’exporte, c’est-à-dire si sa <dfn data-g="balance-paiements">balance des paiements</dfn> est en déficit ? Le philosophe écossais David Hume a donné la réponse dès 1752. Le pays paie la différence en or, et sa <dfn data-g="masse-monetaire">masse monétaire</dfn> diminue. Du temps de Hume, ce sont les pièces d’or elles-mêmes qui quittent le pays ; plus tard, la banque centrale qui perd de l’or doit réduire ses billets en proportion.</p>
<p>Avec moins de monnaie en circulation, les prix et les salaires baissent (c’est la <a href="#c-theorie-quantitative">théorie quantitative de la monnaie</a>). Les produits du pays deviennent alors meilleur marché, si bien que ses exportations augmentent et que ses importations diminuent. Dans le pays qui reçoit l’or, le film se déroule à l’envers. Et c’est ainsi que le déséquilibre se corrige de lui-même, sans que personne n’intervienne.</p>
${figHume}
<h4>Ce que faisaient vraiment les banques centrales</h4>
<p>Voilà pour la théorie. Dans les faits, les banques centrales n’attendaient pas sagement que les prix baissent. Quand elle perdait de l’or, la Banque d’Angleterre relevait son <dfn data-g="taux-escompte">taux d’escompte</dfn>, le « Bank rate ». Le crédit devenait plus cher en Angleterre, l’activité ralentissait, et surtout les capitaux étrangers affluaient à Londres pour profiter de taux plus élevés. En quelques semaines, l’or était de retour. Keynes appellera ces réflexes les « règles du jeu » de l’étalon-or.</p>
<p>En principe, ces règles valaient dans les deux sens. Le pays qui gagnait de l’or devait baisser son taux et laisser sa monnaie augmenter, ce qui renvoyait l’or vers les autres. Le problème, c’est que rien ne l’y obligeait. Le pays qui perd de l’or doit réagir, sinon ses réserves s’épuisent ; celui qui en gagne, lui, peut l’entasser sans limite. Cette asymétrie pèsera lourd après 1928.</p>
<p>Et même ces règles n’étaient pas toujours respectées. En 1959, l’économiste Arthur Bloomfield a montré qu’avant 1914, la plupart des banques centrales compensaient souvent les mouvements d’or au lieu de les laisser agir sur la monnaie : quand l’or sortait, elles prêtaient davantage aux banques, pour que la quantité de monnaie ne baisse pas. Le système tenait donc moins par son automatisme que par la confiance. Chacun savait que la Banque d’Angleterre défendrait la parité quoi qu’il en coûte, et les capitaux revenaient d’eux-mêmes dès qu’elle relevait son taux.</p>
<h4>Londres au centre</h4>
<p>La livre était la monnaie du commerce mondial, et la plupart des échanges internationaux se payaient par des lettres de change, des promesses de paiement à échéance, payables dans des banques de Londres. Avec une réserve d’or pourtant modeste, de l’ordre de 30 à 40 millions de livres, la Banque d’Angleterre pilotait ainsi tout le système en jouant de son seul taux d’escompte, comme un chef d’orchestre de sa baguette.</p>
<p>En cas de coup dur, les banques centrales savaient aussi s’entraider. En novembre 1890, quand la banque Baring, à Londres, frôle la faillite après des pertes en Argentine, la Banque de France prête 3 millions de livres en or à la Banque d’Angleterre, et la Russie 1,5 million (voir le <a href="#c-preteur-dernier-ressort">prêteur en dernier ressort</a>).</p>

<h3>Les gagnants et les perdants</h3>
<p><b>Des prix stables sur le long terme.</b> Sur un siècle, le niveau des prix britanniques ne change presque pas. Un épargnant de 1820 pouvait donc compter que sa livre vaudrait à peu près la même chose cinquante ans plus tard. Rassurés, les investisseurs prêtaient à long terme et à bas taux, y compris à des pays lointains, et c’est ainsi que les chemins de fer d’Argentine, du Canada ou des États-Unis ont été financés à Londres et à Paris.</p>
<p><b>Mais des prix qui montent et descendent.</b> Sur une décennie, c’est une autre affaire. Les prix variaient beaucoup, car la quantité de monnaie dépendait de l’or extrait. Or, après 1873, la production d’or progresse moins vite que l’économie, alors que la demande d’or explose avec les nouveaux pays convertis. Dès lors, les prix baissent pendant plus de vingt ans. Au Royaume-Uni, les prix de gros, ceux auxquels les entreprises vendent entre elles, reculent d’environ 40 % entre 1873 et 1896, si bien qu’un lot qui se vendait 100 livres en gros n’en vaut plus que 60. C’est la <dfn data-g="deflation">déflation</dfn>.</p>
<p>Des prix qui baissent, n’est-ce pas une bonne nouvelle ? Pas pour ceux qui ont des dettes. Un fermier américain qui a emprunté pour acheter sa terre vend son blé de moins en moins cher, mais doit toujours rembourser la même somme. Aux États-Unis, les fermiers et le Parti populiste réclament donc le retour à l’argent pour avoir plus de monnaie, et le candidat démocrate William Jennings Bryan en fait sa campagne de 1896. À Chicago, il lance aux défenseurs de l’or : « Vous ne crucifierez pas l’humanité sur une croix d’or ». Il perd l’élection.</p>
<p>Le salut viendra des mines. On découvre de l’or au Transvaal, en Afrique du Sud, en 1886, puis au Klondike, au Canada, en 1896, tandis qu’un nouveau procédé chimique, au cyanure, permet de traiter des minerais pauvres. La production d’or double entre 1890 et 1900, et les prix remontent jusqu’en 1914. La politique monétaire du monde se jouait donc au fond des mines, au hasard des découvertes.</p>
<p><b>Un système dur pour la périphérie.</b> Le système convenait certes au Royaume-Uni et aux pays riches du nord-ouest de l’Europe, mais les pays qui exportaient des matières premières, comme l’Argentine, le Brésil ou l’Australie, vivaient une autre histoire, faite d’arrêts brusques des capitaux étrangers et de crises à répétition. L’Argentine abandonne la convertibilité en 1885, puis connaît la grave crise de 1890. Pour l’historien Karl <a href="#eco-polanyi">Polanyi</a>, l’étalon-or soumettait les sociétés à une discipline de marché que les populations finiraient par refuser.</p>
<p><b>Un système qui ne connaît pas le chômage.</b> Quand un pays perd de l’or, il doit relever ses taux, même si le chômage monte. Avant 1914, ce choix posait peu de problèmes politiques, car les ouvriers ne votaient pas tous, les syndicats étaient faibles et personne n’attendait de l’État qu’il combatte le chômage. Ce silence ne durera pas.</p>

<h3>1914-1925, la guerre brise le système</h3>
<p>En août 1914, la guerre éclate, et les pays belligérants ont besoin de sommes énormes pour payer les armes et les soldats. Comme les impôts n’y suffisent pas, ils empruntent et font tourner la planche à billets. Et pour ne pas voir leur or partir, presque tous suspendent la convertibilité et interdisent l’exportation d’or ; le Royaume-Uni, lui, la maintient en droit mais la décourage en pratique. L’étalon-or classique a vécu.</p>
<p>À la fin de la guerre, la quantité de monnaie a fortement augmenté partout, et les prix ont doublé ou triplé. L’Allemagne, l’Autriche, la Hongrie et la Pologne sombrent dans l’hyperinflation (voir le grand tournant <a href="#t-hyperinflation-1923">sur l’hyperinflation allemande de 1923</a>). Les États-Unis, eux, sont restés à l’or, et ils sortent de la guerre en premier créancier du monde, avec une part croissante de l’or mondial dans leurs coffres.</p>
<p>La paix revenue, les dirigeants rêvent de retrouver l’ordre d’avant-guerre, qu’ils associent à la prospérité. Encore faudrait-il avoir assez d’or pour soutenir tous les billets émis, et il manque. En 1922, la conférence de Gênes recommande donc de l’économiser : les banques centrales pourront garder en réserve, à côté de l’or, des <dfn data-g="devise">devises</dfn> convertibles comme la livre ou le dollar. C’est l’<dfn data-g="etalon-change-or">étalon de change-or</dfn>, qui préfigure le système de Bretton Woods.</p>
<p>Le 28 avril 1925, le chancelier de l’Échiquier Winston Churchill annonce le retour de la livre à l’or, à sa parité d’avant-guerre de 4,86 dollars. Pour Londres, c’est une question de prestige et de confiance, car la City veut redevenir le banquier du monde, et les créanciers ne doivent pas perdre. Mais les prix britanniques ont plus monté que les prix américains depuis 1914, si bien qu’à ce cours, les produits anglais sont trop chers.</p>
<p>Dans <i>Les Conséquences économiques de M. Churchill</i>, <a href="#eco-keynes">Keynes</a> estime la <dfn data-g="surevaluation">surévaluation</dfn> à environ 10 %. Pour la corriger, il faudrait baisser les salaires d’autant. Quel ouvrier l’accepterait ? La tentative débouche sur les grèves de 1926 et sur un chômage qui reste autour de 10 % jusqu’à la fin de la décennie.</p>
<p>La France fait le choix inverse. Après une crise du franc, Raymond Poincaré stabilise la monnaie en 1926, puis la loi du 25 juin 1928 la définit à 65,5 milligrammes d’or à 900 millièmes, soit environ le cinquième de sa valeur d’avant-guerre. Ce franc est sous-évalué. Les produits français sont donc bon marché à l’étranger, les exportations prospèrent, et l’or afflue à la Banque de France.</p>

<h3>1929-1936, l’or enchaîne le monde à la crise</h3>
<p>Le système reconstruit est plus fragile que celui d’avant 1914. Les réserves en devises peuvent être converties en or du jour au lendemain, ce qui invite à la panique, et la coopération entre banques centrales est faible. Surtout, deux pays attirent l’or du monde comme des aimants. La France, dont la monnaie est sous-évaluée, et les États-Unis, en excédent, accumulent l’or sans laisser leur masse monétaire augmenter en proportion. Selon l’économiste Douglas Irwin, la part de la France dans l’or monétaire mondial passe de 7 % en 1926 à 27 % en 1932, soit près de quatre fois plus. Avec les États-Unis, les deux pays en détiennent alors plus de 60 %.</p>
<p>Et les autres ? Ils perdent leur or, et doivent relever leurs taux et réduire leur monnaie pour le défendre. En 1928, la Réserve fédérale relève elle aussi ses taux, pour freiner la spéculation à Wall Street. Après le krach d’octobre 1929 (voir <a href="#dc-krach-1929">la crise de 1929</a>), la dépression se répand et les prix chutent. Avec la déflation, les dettes deviennent écrasantes et les faillites se multiplient.</p>
<p>C’est alors que l’étalon-or transforme une récession en catastrophe mondiale. Un pays qui voudrait relancer son économie en baissant ses taux verrait son or partir et devrait défendre sa parité ; tant qu’il reste à l’or, il est obligé d’importer la déflation des autres. L’historien Barry Eichengreen a trouvé la formule juste pour le titre de son livre, <i>Golden Fetters</i>, les « chaînes d’or ».</p>
<p>Les économistes résument ce piège par le triangle d’incompatibilité : un pays ne peut pas avoir à la fois des changes fixes, des capitaux libres et une politique monétaire à lui. Sous l’étalon-or, les deux premiers sont la règle, et le troisième est donc sacrifié (voir la notice sur le <a href="#c-taux-de-change">taux de change</a>).</p>
<h4>La sortie, pays par pays</h4>
<p>La crise financière de 1931 part de Vienne, où la plus grande banque autrichienne, la Creditanstalt, fait faillite en mai. La panique gagne l’Allemagne en juillet, et Berlin instaure un <dfn data-g="controle-changes">contrôle des changes</dfn> qui la coupe du marché. En septembre, c’est au tour de Londres de voir fuir les capitaux. Le 21 septembre 1931, le Royaume-Uni suspend la convertibilité de la livre, qui perd près d’un tiers de sa valeur face au dollar en trois mois. Le centre du système vient de lâcher. Les pays scandinaves suivent aussitôt, le Japon en décembre.</p>
<p>Aux États-Unis, la crise bancaire de l’hiver 1932-1933 provoque une ruée sur l’or. Le président Franklin Roosevelt interdit en avril 1933 la détention d’or par les particuliers et suspend son exportation. En janvier 1934, le prix de l’once passe de 20,67 à 35 dollars, ce qui veut dire que le dollar a perdu 41 % de sa valeur en or. C’est ce prix que reprendra Bretton Woods.</p>
<p>Un groupe de pays s’accroche pourtant à l’or, le <dfn data-g="bloc-or">bloc-or</dfn>, autour de la France, avec la Belgique, les Pays-Bas, la Suisse, l’Italie et la Pologne. Ils paient cher leur fidélité, car leurs produits deviennent chers face aux monnaies dévaluées, et la déflation dure plus longtemps chez eux. La Belgique est la première à dévaluer, en mars 1935. En septembre 1936, la France, la Suisse et les Pays-Bas dévaluent à leur tour, et le franc suisse perd environ 30 % de sa valeur.</p>
<p>Un accord entre les États-Unis, le Royaume-Uni et la France, l’accord tripartite du 25 septembre 1936, promet d’éviter les dévaluations de combat, celles qui visent seulement à prendre des marchés aux voisins. L’étalon-or international n’existe plus.</p>
${figSorties}
<p>Avec le recul, la leçon est nette. En 1985, Barry Eichengreen et Jeffrey Sachs ont comparé les pays : ceux qui ont quitté l’or tôt ont pu baisser leurs taux et ont retrouvé plus vite leur production d’avant la crise ; ceux qui sont restés le plus longtemps ont souffert le plus longtemps. La sortie de l’or a précédé la reprise presque partout. Pour eux, le gain ne venait pas surtout des marchés pris aux voisins, mais de la liberté retrouvée de créer de la monnaie et d’arrêter la déflation. En d’autres termes, si tous les pays avaient quitté l’or ensemble, tous en auraient profité.</p>

<h3>Ce qui est resté de l’or</h3>
<p><b>Un dernier lien avec Bretton Woods.</b> Après 1944, seul le dollar reste convertible en or, et seulement pour les banques centrales. Ce dernier fil est rompu le 15 août 1971 (voir le grand tournant <a href="#t-bretton-woods">sur Bretton Woods</a>). Depuis, aucune grande monnaie n’est définie en or.</p>
<p><b>L’or dans les réserves.</b> L’or n’a pourtant pas quitté les coffres. Les banques centrales en gardent beaucoup comme placement de sécurité, et sont redevenues de grosses acheteuses depuis 2010, selon le World Gold Council.</p>
<p><b>Le cas suisse.</b> Le franc suisse a été la dernière grande monnaie à garder une définition en or dans la loi. Il a fallu attendre la nouvelle Constitution de 1999 et la loi sur l’unité monétaire, entrées en vigueur en 2000, pour supprimer ce lien. L’attachement au métal n’a pas disparu pour autant. En 2014, l’initiative « Sauvez l’or de la Suisse » voulait obliger la Banque nationale à détenir au moins 20 % de ses actifs en or. Elle a été rejetée par 77 % des votants, plus de trois sur quatre.</p>
<p><b>Une idée qui revient.</b> L’idée d’un retour à l’or réapparaît à chaque poussée d’inflation. Aux États-Unis, elle a été discutée par une commission officielle en 1981-1982, qui l’a écartée, puis par certains candidats républicains au début des années 2010. Les cryptomonnaies au nombre limité, comme le bitcoin, reprennent une partie de cet idéal, celui d’une monnaie que personne ne peut créer à volonté.</p>

<h3>Ce qu’en disent les économistes aujourd’hui</h3>
<p>Faut-il regretter l’étalon-or ? Il a ses défenseurs et ses critiques, avec des arguments sérieux de chaque côté.</p>
<p><b>Les critiques.</b> Pour <a href="#eco-keynes">Keynes</a>, qui écrivait dès 1923 que l’étalon-or était « une relique barbare », un pays ne doit pas sacrifier l’emploi à la défense d’un poids de métal. La quantité de monnaie doit suivre les besoins de l’économie, pas ceux des mines. Les travaux de Ben Bernanke, de Barry Eichengreen et de Peter Temin dans les années 1980 et 1990 ont d’ailleurs montré que les pays restés à l’or ont le plus souffert de la Grande Dépression. En 2012, un panel de grands économistes américains (IGM Forum, université de Chicago) a jugé, à l’unanimité des 36 qui ont répondu, qu’un retour à l’or n’améliorerait ni la stabilité des prix ni l’emploi.</p>
<p><b>Les défenseurs.</b> Pour les économistes de l’école autrichienne, comme <a href="#eco-mises">Ludwig von Mises</a>, l’or est au contraire un rempart qui protège la monnaie contre les gouvernements, qui seront toujours tentés d’imprimer des billets pour financer leurs dépenses. L’or impose, selon eux, une discipline que nulle banque centrale n’offre. Certains économistes, comme Michael Bordo et Finn Kydland (1995), voient dans l’étalon-or classique une règle crédible : les pays la suspendaient en cas de guerre, mais promettaient d’y revenir, ce qui leur permettait d’emprunter à bas taux. Ils rappellent aussi que, sur longue période, les prix étaient plus stables sous l’or qu’après 1971.</p>
<p><b>Une voie médiane.</b> <a href="#eco-friedman">Milton Friedman</a> partageait la méfiance envers les gouvernements, mais rejetait l’or, coûteux à extraire et sujet aux caprices des mines. Il préférait une règle de croissance fixe de la masse monétaire et des <dfn data-g="change-flottant">changes flottants</dfn>, fixés chaque jour par l’offre et la demande. Quant aux banques centrales actuelles, avec leurs objectifs d’inflation chiffrés et leur indépendance, elles cherchent au fond un compromis entre la discipline de l’or et la souplesse que réclamait Keynes.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste ouvert"], [
  ["L’étalon-or a transmis la déflation d’un pays à l’autre entre 1929 et 1933. Les pays sortis tôt de l’or se sont relevés plus vite.", "La crise aurait-elle été évitée si la France et les États-Unis avaient laissé leur or augmenter leur masse monétaire ? Ou le système des années 1920 était-il condamné ?"],
  ["Sous l’or, les prix étaient stables sur un siècle, mais variaient beaucoup d’une décennie à l’autre, au gré des découvertes minières.", "Une règle monétaire stricte, quelle qu’elle soit, vaut-elle mieux que le jugement d’une banque centrale indépendante ?"],
  ["Le système classique a fonctionné surtout parce que la Banque d’Angleterre était crédible et que les capitaux revenaient d’eux-mêmes.", "Les pays de la zone euro, privés de taux de change, vivent-ils une forme moderne des « chaînes d’or » ?"]
])}

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["1717", "Isaac Newton fixe le prix de l’or en Angleterre. L’argent quitte le pays."],
  ["1752", "David Hume décrit le mécanisme d’ajustement par les flux d’or."],
  ["1803", "Le franc germinal, défini en or et en argent (rapport de 1 à 15,5)."],
  ["1816-1821", "Le Royaume-Uni adopte officiellement l’étalon-or et rétablit la convertibilité."],
  ["1865", "Union monétaire latine (France, Belgique, Italie, Suisse)."],
  ["1871-1873", "L’Allemagne crée le mark-or grâce à l’indemnité française."],
  ["1873-1896", "Longue baisse des prix dans les pays à l’or."],
  ["1879", "Les États-Unis rétablissent la convertibilité de leurs billets en or."],
  ["1886 et 1896", "Découvertes d’or au Transvaal et au Klondike."],
  ["1890", "Crise Baring à Londres, prêt d’or de la Banque de France."],
  ["1896", "Discours de Bryan sur la « croix d’or »."],
  ["Août 1914", "La guerre suspend l’étalon-or."],
  ["1922", "Conférence de Gênes, naissance de l’étalon de change-or."],
  ["Avril 1925", "Retour de la livre à l’or à 4,86 dollars."],
  ["Juin 1928", "Le franc Poincaré, cinq fois plus léger que le franc germinal."],
  ["Mai-juillet 1931", "Faillite de la Creditanstalt, crise allemande, contrôle des changes."],
  ["21 septembre 1931", "Le Royaume-Uni quitte l’or."],
  ["Avril 1933 et janvier 1934", "Les États-Unis quittent l’or, puis fixent l’once à 35 dollars."],
  ["Septembre 1936", "La France, la Suisse et les Pays-Bas dévaluent. Accord tripartite."],
  ["1944", "Bretton Woods rattache le dollar à l’or, les autres monnaies au dollar."],
  ["15 août 1971", "Fin de la convertibilité du dollar en or."],
  ["2000", "Le franc suisse perd sa définition en or."]
])}

<h3>S’exercer</h3>
${exo(1, "Calculer des parités · découverte", `<p>En 1900, le franc suisse contient 0,290 gramme d’or fin, le mark 0,358 gramme et la livre 7,322 grammes.</p>
<ol><li>Combien de francs suisses vaut un mark ? Et une livre ?</li><li>Un horloger de La Chaux-de-Fonds vend une montre 50 francs. Quel est son prix en marks à Berlin, sans compter le transport ?</li><li>Pourquoi aucun accord entre la Suisse et l’Allemagne n’était-il nécessaire pour fixer ce cours ?</li></ol>`,
`<ol><li>0,358 ÷ 0,290 = <b>1,23 franc</b> pour un mark. 7,322 ÷ 0,290 = <b>25,2 francs</b> pour une livre.</li><li>50 ÷ 1,23 = environ <b>40,5 marks</b>.</li><li>Chaque monnaie est définie par un poids d’or et convertible. Le cours découle donc des poids d’or. Si le marché s’en écartait de plus que le coût d’envoi de l’or, on expédierait de l’or entre Berne et Berlin, ce qui ramènerait le cours.</li></ol>`)}
${exo(2, "Les points d’or · intermédiaire", `<p>Une livre vaut 4,8665 dollars au pair. Envoyer de l’or de New York à Londres coûte 0,6 % de sa valeur (transport, assurance, intérêts perdus). Le coût est le même dans l’autre sens.</p>
<ol><li>Calculez les deux points d’or.</li><li>Un importateur de New York doit payer 10 000 livres à Londres. Sur le marché, la livre coûte 4,92 dollars. Combien lui coûte l’achat de livres sur le marché ? Combien lui coûte l’envoi d’or ? Que choisit-il ?</li><li>Que devient le cours de la livre si de nombreux importateurs font le même choix ?</li></ol>`,
`<ol><li>4,8665 × 1,006 = <b>4,896 dollars</b> (point haut) et 4,8665 × 0,994 = <b>4,837 dollars</b> (point bas).</li><li>Sur le marché, 10 000 × 4,92 = <b>49 200 dollars</b>. Par l’or, 10 000 × 4,896 = <b>48 960 dollars</b>. Il expédie de l’or et économise 240 dollars.</li><li>Les importateurs cessent d’acheter des livres sur le marché. La demande de livres baisse et le cours redescend sous le point haut. Le cours ne peut pas dépasser durablement 4,896 dollars.</li></ol>`)}
${exo(3, "Les chaînes d’or · avancé", `<p>On utilise l’équation quantitative de la monnaie, M × V = P × Y, où M est la masse monétaire, V la vitesse de circulation, P le niveau des prix et Y la production.</p>
<ol><li>Un pays à l’étalon-or perd 10 % de son or. Sa banque centrale suit les règles du jeu et réduit sa masse monétaire de 10 %. Si V et Y ne changent pas, que deviennent les prix ?</li><li>Supposons maintenant que les salaires et les prix ne baissent que de 4 %. Que devient la production, si V ne change pas ?</li><li>En janvier 1934, les États-Unis portent le prix de l’once d’or de 20,67 à 35 dollars. De combien de pour cent le dollar perd-il de sa valeur en or ? Pourquoi cette décision permettait-elle de relancer l’économie ?</li><li>Expliquez avec ces résultats pourquoi les pays du bloc-or ont souffert plus longtemps de la Grande Dépression.</li></ol>`,
`<ol><li>M baisse de 10 % avec V et Y constants, donc P baisse de <b>10 %</b>.</li><li>Il faut P × Y = 0,90 fois la valeur initiale. Avec P = 0,96, Y = 0,90 ÷ 0,96 = 0,9375. La production baisse d’environ <b>6 %</b>, et le chômage monte. C’est ce qui se passe quand les salaires résistent à la baisse.</li><li>Un dollar valait 1 ÷ 20,67 once d’or, il en vaut 1 ÷ 35. Le rapport est 20,67 ÷ 35 = 0,59, soit une perte de <b>41 %</b>. Chaque once d’or des réserves vaut désormais plus de dollars, ce qui permet de créer plus de monnaie sans craindre pour la parité. La déflation s’arrête, les taux peuvent baisser, les produits américains deviennent moins chers à l’étranger.</li><li>Rester à l’or obligeait à défendre la parité en gardant des taux élevés et une monnaie rare, pendant que les pays dévalués devenaient compétitifs. Les pays du bloc-or devaient obtenir la baisse de leurs prix par la déflation, qui passait par la baisse de la production et le chômage, comme à la question 2.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-mo2-quantitative">sur la théorie quantitative</a>, <a href="#ex-mo2-deflater">sur la déflation</a> et <a href="#ex-co3-change">sur le taux de change</a> prolongent ce sujet.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>David Hume, « Of the Balance of Trade », dans <i>Political Discourses</i>, 1752.</li>
<li>Barry Eichengreen, <i>Golden Fetters: The Gold Standard and the Great Depression, 1919-1939</i>, Oxford University Press, 1992 ; <i>Globalizing Capital: A History of the International Monetary System</i>, Princeton University Press, 3e éd., 2019.</li>
<li>Barry Eichengreen et Jeffrey Sachs, « Exchange Rates and Economic Recovery in the 1930s », <i>Journal of Economic History</i>, vol. 45, n° 4, 1985.</li>
<li>Ben Bernanke, « The Macroeconomics of the Great Depression: A Comparative Approach », <i>Journal of Money, Credit and Banking</i>, vol. 27, n° 1, 1995.</li>
<li>Douglas A. Irwin, « Did France Cause the Great Depression? », NBER, document de travail 16350, 2010 (${src("https://www.nber.org/papers/w16350", "lire")}).</li>
<li>Arthur I. Bloomfield, <i>Monetary Policy under the International Gold Standard, 1880-1914</i>, Federal Reserve Bank of New York, 1959.</li>
<li>Michael D. Bordo et Finn E. Kydland, « The Gold Standard as a Rule: An Essay in Exploration », <i>Explorations in Economic History</i>, vol. 32, n° 4, 1995.</li>
<li>Marc Flandreau, <i>The Glitter of Gold: France, Bimetallism, and the Emergence of the International Gold Standard, 1848-1873</i>, Oxford University Press, 2004.</li>
<li>Lawrence H. Officer, <i>Between the Dollar-Sterling Gold Points</i>, Cambridge University Press, 1996.</li>
<li>John Maynard Keynes, <i>A Tract on Monetary Reform</i>, 1923 ; <i>The Economic Consequences of Mr Churchill</i>, 1925.</li>
<li>Karl Polanyi, <i>La Grande Transformation</i>, 1944.</li>
<li>Ludwig von Mises, <i>The Theory of Money and Credit</i>, 1912, trad. anglaise 1934, nouvelle éd. 1953.</li>
<li>Peter Temin, <i>Lessons from the Great Depression</i>, MIT Press, 1989.</li>
<li>IGM Forum, université de Chicago, « Gold Standard », 12 janvier 2012 (${src("https://www.kentclarkcenter.org/surveys/gold-standard/", "lire")}).</li>
<li>Chancellerie fédérale, votation du 30 novembre 2014 sur l’initiative « Sauvez l’or de la Suisse » (${src("https://www.bk.admin.ch/ch/f/pore/va/20141130/index.html", "lire")}) ; Banque nationale suisse, historique du franc.</li>
<li>Federal Reserve History, « Roosevelt’s Gold Program » (${src("https://www.federalreservehistory.org/essays/roosevelts-gold-program", "lire")}).</li>
</ul>

${retenir([
  "Sous l’étalon-or, chaque monnaie vaut un poids d’or et les billets sont convertibles. Les cours entre monnaies découlent des poids d’or et ne bougent qu’entre les points d’or.",
  "En théorie, un pays en déficit perd de l’or, sa monnaie se raréfie, ses prix baissent et ses exportations repartent (mécanisme de Hume). En pratique, la banque centrale n’attend pas : elle relève ses taux pour attirer l’or.",
  "Le système donne certes des prix stables sur un siècle et facilite le crédit international, mais il impose la déflation et le chômage aux pays en déficit et fait dépendre la monnaie des mines.",
  "Reconstruit après 1918 sous une forme plus fragile, il transmet la Grande Dépression. Les pays qui le quittent tôt se relèvent plus vite.",
  "Le débat d’aujourd’hui porte moins sur l’or que sur le choix entre une règle stricte et le jugement d’une banque centrale."
], `les notions <a href="#c-fonctions-monnaie">fonctions de la monnaie</a>, <a href="#c-theorie-quantitative">théorie quantitative</a>, <a href="#c-taux-de-change">taux de change</a> et <a href="#c-preteur-dernier-ressort">prêteur en dernier ressort</a>, la grande question <a href="#q-monnaie">sur la monnaie</a>, les portraits de <a href="#eco-keynes">Keynes</a>, de <a href="#eco-polanyi">Polanyi</a>, de <a href="#eco-mises">Mises</a> et de <a href="#eco-fisher">Fisher</a>, <a href="#dc-krach-1929">la crise de 1929</a>, le <a href="#simulateur-planche-a-billets">simulateur de la planche à billets</a>, <a href="#chiffres">Les chiffres</a> et la <a href="#histoire">frise de l’histoire</a>.`)}
`
  };
})();
