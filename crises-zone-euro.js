/* Œconomia, dossiers de crise : la crise de la dette en zone euro (2010-2015) et ses conséquences (14.12.2026).
   Dossier complet de la rubrique Crises, chargé à la demande (table TOURNANTS de chargement.js, rubrique « crises »).
   Complète le grand tournant sur l’euro (tournants-euro.js), qui raconte la naissance de la monnaie unique. */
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
  g("bce", "BCE", "Banque centrale européenne, installée à Francfort depuis 1998. Elle émet l’euro et fixe les taux d’intérêt de la zone euro. Sa mission principale est la stabilité des prix.");
  g("dette-publique", "Dette publique", "Total de ce que l’État a emprunté et pas encore remboursé. On la compare souvent au PIB.");
  g("deficit-public", "Déficit public", "Écart entre les dépenses et les recettes de l’État sur une année, quand les dépenses sont plus élevées. Il est financé par l’emprunt.");
  g("obligation", "Obligation", "Titre de dette. Celui qui l’achète prête de l’argent à l’émetteur, un État ou une entreprise, qui lui verse des intérêts puis le rembourse à une date fixée.");
  g("ecart-taux", "Écart de taux", "Différence entre le taux d’intérêt auquel un État emprunte et celui d’un État jugé très sûr, comme l’Allemagne. Plus l’écart est grand, plus les investisseurs jugent le premier risqué. On parle aussi de spread.");
  g("austerite", "Austérité", "Politique qui réduit fortement les dépenses publiques ou augmente les impôts pour diminuer le déficit et la dette.");
  g("troika", "Troïka", "Nom donné au trio de créanciers qui négociait et surveillait les plans d’aide, la Commission européenne, la Banque centrale européenne et le Fonds monétaire international.");
  g("conditionnalite", "Conditionnalité", "Ensemble des engagements qu’un pays doit prendre pour recevoir un prêt, par exemple réduire son déficit, réformer ses retraites ou privatiser des entreprises publiques. L’argent est versé par tranches, après vérification.");
  g("restructuration", "Restructuration de dette", "Accord, souvent imposé, qui réduit ce qu’un débiteur doit à ses créanciers, en baissant la somme à rembourser, les intérêts ou en allongeant les délais.");
  g("decote", "Décote", "Perte acceptée par un créancier sur la valeur d’une dette. Une décote de 50 % signifie qu’il ne sera remboursé que de la moitié de ce qu’on lui devait.");
  g("bail-in", "Renflouement interne", "Sauvetage d’une banque aux frais de ses actionnaires et de ses créanciers, voire de ses gros déposants, plutôt qu’aux frais des contribuables. On parle aussi de bail-in.");
  g("controle-capitaux", "Contrôle des capitaux", "Limites imposées aux mouvements d’argent, par exemple un plafond aux retraits en espèces ou une interdiction de transférer de l’argent à l’étranger, pour empêcher une fuite massive des dépôts.");
  g("devaluation-interne", "Dévaluation interne", "Baisse des salaires et des prix d’un pays par rapport à ses partenaires, pour regagner en compétitivité quand il ne peut pas dévaluer sa monnaie.");
  g("solde-structurel", "Solde structurel", "Solde budgétaire qu’aurait un État si son économie tournait à son niveau normal, sans récession ni surchauffe. Il retire du déficit la part due à la conjoncture.");
  g("union-bancaire", "Union bancaire", "Ensemble de règles communes à la zone euro, qui confie à la BCE la surveillance des grandes banques et organise leur sauvetage ou leur liquidation selon des règles communes.");
  g("cours-plancher", "Cours plancher", "Limite fixée par une banque centrale à la hausse de sa monnaie. La BNS s’est engagée de 2011 à 2015 à ce que l’euro ne descende pas sous 1,20 franc, en achetant autant d’euros que nécessaire.");

  /* =====================================================================
     Figure 1. Trois crises en une
     ===================================================================== */
  const figTrois = fig(350, (() => {
    const col = (x, t, st, pays, c) => {
      let s = `<rect x="${x}" y="48" width="190" height="170" rx="12" style="fill:var(--card); stroke:${c}; stroke-width:1.8"/>`;
      s += `<text x="${x + 95}" y="74" text-anchor="middle" ${B(c)}>${t}</text>`;
      st.forEach((l, i) => { s += `<text x="${x + 95}" y="${96 + i * 16}" text-anchor="middle" ${S}>${l}</text>`; });
      s += `<line x1="${x + 20}" y1="${150}" x2="${x + 170}" y2="150" style="stroke:var(--line)"/>`;
      s += `<text x="${x + 95}" y="176" text-anchor="middle" ${B("var(--ink)")}>${pays[0]}</text><text x="${x + 95}" y="198" text-anchor="middle" ${S}>${pays[1]}</text>`;
      return s;
    };
    let s = `<text x="20" y="24" ${T}>Trois crises différentes, emportées par la même panique</text>`;
    s += col(20, "Crise des finances publiques", ["l’État dépense trop", "et cache ses comptes"], ["Grèce", ""], "var(--serial)");
    s += col(225, "Crise bancaire", ["une bulle immobilière éclate,", "l’État sauve ses banques"], ["Irlande, Espagne", "Chypre"], "var(--plum)");
    s += col(430, "Crise de croissance", ["peu de croissance pendant", "dix ans, dette déjà lourde"], ["Portugal, Italie", ""], "var(--gold)");
    s += arrow(115, 222, 270, 262, "var(--ink-soft)") + arrow(320, 222, 320, 258, "var(--ink-soft)") + arrow(525, 222, 370, 262, "var(--ink-soft)");
    s += `<rect x="140" y="264" width="360" height="52" rx="10" style="fill:var(--serial); opacity:.12; stroke:var(--serial)"/>`;
    s += `<text x="320" y="286" text-anchor="middle" ${B("var(--ink)")}>Les investisseurs fuient</text><text x="320" y="304" text-anchor="middle" ${S}>les taux s’envolent, les États ne peuvent plus emprunter</text>`;
    s += `<text x="320" y="340" text-anchor="middle" ${S}>Dans les trois cas, le pays ne peut ni dévaluer ni compter sur sa propre banque centrale.</text>`;
    return s;
  })(), "La crise de la dette en zone euro est en réalité la somme de plusieurs crises aux origines différentes. Ce qui les réunit, c’est la panique des investisseurs et le fait que ces pays empruntaient dans une monnaie qu’ils ne contrôlaient pas. Schéma d’Œconomia.", "Schéma en trois colonnes : crise des finances publiques en Grèce, crise bancaire en Irlande, en Espagne et à Chypre, crise de croissance au Portugal et en Italie ; les trois mènent à la fuite des investisseurs et à l’envol des taux.");

  /* =====================================================================
     Figure 2. La Grèce et les États-Unis de 1929
     ===================================================================== */
  const GR = [100, 96, 90, 81, 75, 74, 74], US = [100, 92, 86, 75, 74, 82, 89];
  const figPib = fig(330, (() => {
    const L = 64, R = 540, X = (i) => L + i * (R - L) / 6, Y = (v) => 280 - (v - 60) * 5.2;
    let s = `<text x="20" y="24" ${T}>PIB réel, base 100 l’année d’avant la crise</text>`;
    [60, 70, 80, 90, 100].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v}</text>`; });
    for (let i = 0; i <= 6; i++) s += `<text x="${X(i)}" y="${Y(60) + 18}" text-anchor="middle" ${M}>${i === 0 ? "année 0" : "+" + i}</text>`;
    const line = (d, c, nom, a0) => `<polyline points="${d.map((v, i) => `${X(i)},${Y(v)}`).join(" ")}" style="fill:none; stroke:${c}; stroke-width:2.6"/>` + d.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="3.2" style="fill:${c}"><title>${nom}, ${a0 + i} : ${v}</title></circle>`).join("");
    s += line(US, "var(--plum)", "États-Unis", 1929) + line(GR, "var(--serial)", "Grèce", 2008);
    s += `<text x="${X(6) + 6}" y="${Y(89) + 4}" style="fill:var(--plum); font:700 12px Geist, sans-serif">États-Unis</text><text x="${X(6) + 6}" y="${Y(89) + 18}" ${S}>1929-1935</text>`;
    s += `<text x="${X(6) + 6}" y="${Y(74) + 4}" style="fill:var(--serial); font:700 12px Geist, sans-serif">Grèce</text><text x="${X(6) + 6}" y="${Y(74) + 18}" ${S}>2008-2014</text>`;
    return s;
  })(), "En cinq ans, la Grèce perd environ un quart de sa production, autant que les États-Unis pendant la Grande Dépression. Mais là où l’économie américaine repart dès 1934, la Grèce reste au fond pendant plusieurs années. Valeurs arrondies, d’après Eurostat et le Bureau of Economic Analysis.", "Deux courbes : le PIB réel des États-Unis passe de 100 en 1929 à 74 en 1933 puis remonte à 89 en 1935 ; celui de la Grèce passe de 100 en 2008 à 74 en 2013 et y reste en 2014.");

  /* =====================================================================
     Figure 3. Le chômage au plus fort de la crise
     ===================================================================== */
  const CHO = [["Grèce", 27.5, "2013"], ["Espagne", 26.1, "2013"], ["Portugal", 16.4, "2013"], ["Chypre", 16.1, "2014"], ["Irlande", 15.5, "2012"], ["Italie", 12.7, "2014"], ["Zone euro", 12, "2013"], ["Allemagne", 5.2, "2013"]];
  const figChomage = fig(330, (() => {
    const L = 100, R = 600, Y0 = 46, H = 30, X = (v) => L + v * (R - L) / 30;
    let s = `<text x="20" y="24" ${T}>Taux de chômage, moyenne annuelle de l’année la plus dure</text>`;
    [0, 10, 20, 30].forEach((v) => { s += `<line x1="${X(v)}" y1="${Y0 - 4}" x2="${X(v)}" y2="${Y0 + CHO.length * H}" style="stroke:var(--line)"/><text x="${X(v)}" y="${Y0 + CHO.length * H + 16}" text-anchor="middle" ${M}>${v} %</text>`; });
    CHO.forEach(([p, v, a], i) => {
      const y = Y0 + i * H, c = p === "Allemagne" ? "var(--plum)" : p === "Zone euro" ? "var(--gold)" : "var(--serial)";
      s += `<text x="${L - 8}" y="${y + 17}" text-anchor="end" ${S}>${p}</text>`;
      s += `<rect x="${L}" y="${y + 5}" width="${X(v) - L}" height="18" rx="2" style="fill:${c}; opacity:.88"><title>${p}, ${a} : ${nb(v)} %</title></rect>`;
      s += `<text x="${X(v) + 6}" y="${y + 18}" style="fill:var(--ink); font:600 11.5px Geist, sans-serif">${nb(v)} % <tspan style="fill:var(--ink-soft); font-weight:500">${a}</tspan></text>`;
    });
    return s;
  })(), "Au plus fort de la crise, plus d’un actif sur quatre est sans emploi en Grèce et en Espagne, et plus d’un jeune sur deux. En Allemagne, au même moment, le chômage recule. La crise a creusé un fossé entre le Nord et le Sud de la zone euro. D’après Eurostat, valeurs arrondies.", "Barres horizontales : chômage de 27,5 % en Grèce et 26 % en Espagne en 2013, environ 16 % au Portugal, à Chypre et en Irlande, 12,7 % en Italie, 12 % dans la zone euro et 5 % en Allemagne.");

  /* =====================================================================
     Figure 4. Le franc face à l’euro
     ===================================================================== */
  const CHF = [[2007.8, 1.68, "octobre 2007"], [2008.95, 1.49, "fin 2008"], [2009.95, 1.48, "fin 2009"], [2010.95, 1.25, "fin 2010"], [2011.6, 1.03, "août 2011"], [2011.68, 1.2, "6 septembre 2011"], [2015.04, 1.2, "14 janvier 2015"], [2015.05, 1.03, "15 janvier 2015"], [2015.5, 1.05, "mi-2015"], [2016, 1.09, "début 2016"]];
  const figFranc = fig(330, (() => {
    const L = 64, R = 612, X = (t) => L + (t - 2007) * (R - L) / 9, Y = (v) => 280 - (v - 0.95) * 270;
    let s = `<text x="20" y="24" ${T}>Combien de francs pour un euro ?</text>`;
    [1, 1.2, 1.4, 1.6].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${nb(v.toFixed(2))}</text>`; });
    for (let a = 2007; a <= 2016; a++) s += `<text x="${X(a)}" y="${Y(0.95) + 22}" text-anchor="middle" ${M}>${a}</text>`;
    s += `<rect x="${X(2011.68)}" y="${Y(1.7)}" width="${X(2015.04) - X(2011.68)}" height="${Y(0.95) - Y(1.7)}" style="fill:var(--gold); opacity:.1"/>`;
    s += `<text x="${(X(2011.68) + X(2015.04)) / 2}" y="${Y(1.2) - 10}" text-anchor="middle" style="fill:var(--gold); font:700 11.5px Geist, sans-serif">cours plancher de 1,20</text>`;
    s += `<polyline points="${CHF.map(([t, v]) => `${X(t)},${Y(v)}`).join(" ")}" style="fill:none; stroke:var(--serial); stroke-width:2.6; stroke-linejoin:round"/>`;
    CHF.forEach(([t, v, lab]) => { s += `<circle cx="${X(t)}" cy="${Y(v)}" r="3" style="fill:var(--serial)"><title>${lab} : environ ${nb(v.toFixed(2))} franc</title></circle>`; });
    s += `<text x="${X(2007.8)}" y="${Y(1.68) - 10}" text-anchor="middle" ${S}>1,68</text><text x="${X(2011.6) - 4}" y="${Y(1.03) + 18}" text-anchor="middle" ${S}>presque 1 pour 1</text><text x="${X(2015.05) + 4}" y="${Y(1.03) + 18}" ${S}>15 janvier 2015</text>`;
    return s;
  })(), "Pendant la crise, les investisseurs se réfugient dans le franc, qui s’envole. En août 2011, il vaut presque autant qu’un euro. La BNS fixe alors un cours plancher de 1,20 franc, qu’elle abandonne par surprise le 15 janvier 2015. Valeurs approximatives, d’après la BNS.", "Courbe du cours de l’euro en francs : environ 1,68 en 2007, 1,25 fin 2010, presque 1 en août 2011, puis fixé à 1,20 de septembre 2011 à janvier 2015, et autour de 1,05 après l’abandon du cours plancher.");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["zone-euro-2010"] = {
    auteurs: ["stiglitz", "krugman", "keynes", "friedman"],
    notions: ["taux-de-change", "politique-monetaire", "preteur-dernier-ressort", "alea-moral", "multiplicateur", "hysterese", "r-g"],
    liens: { questions: ["monnaie", "etat", "crises"], crises: ["euro2010", "subprimes"], lab: 5, tournants: ["euro", "dette-1982", "crise-asiatique", "bretton-woods"] },
    quiz: { theme: "monnaie", quiz: [
      { q: "Quel événement déclenche la crise de la dette grecque en octobre 2009 ?", o: ["La sortie de la Grèce de la zone euro", "La révélation que le déficit public est bien plus élevé qu’annoncé", "La faillite de la plus grande banque d’Athènes", "La hausse brutale des taux de la BCE"], c: 1,
        e: "En octobre 2009, le nouveau gouvernement de Georges Papandréou révèle que le déficit de 2009 dépassera 12 % du PIB, alors que le chiffre transmis au printemps était de 3,7 %. Il sera finalement estimé à 15,4 %. Les statistiques grecques avaient été faussées pendant des années. La confiance des investisseurs s’effondre et les taux grecs s’envolent." },
      { q: "Pourquoi la crise irlandaise est-elle d’abord une crise bancaire ?", o: ["Parce que l’Irlande avait un énorme déficit public avant 2008", "Parce que l’État a garanti toutes les dettes de ses banques, ruinées par l’éclatement d’une bulle immobilière", "Parce que la BCE a refusé de prêter aux banques irlandaises dès 2007", "Parce que les Irlandais ont retiré leur argent pour le placer en Suisse"], c: 1,
        e: "Avant la crise, l’Irlande avait un budget en excédent et une dette faible. Mais ses banques avaient prêté sans compter pendant une bulle immobilière. Le 30 septembre 2008, l’État garantit toutes leurs dettes, environ 440 milliards d’euros. Quand les pertes apparaissent, il doit payer, et son déficit atteint 32 % du PIB en 2010. Les difficultés des banques sont devenues celles de l’État." },
      { q: "Qu’est-ce qui a vraiment arrêté la panique sur les dettes italienne et espagnole en 2012 ?", o: ["La sortie de la Grèce de la zone euro", "Un plan d’aide européen de 2 000 milliards d’euros à l’Italie", "La promesse de la BCE de faire tout ce qu’il faudrait pour préserver l’euro", "La hausse des impôts décidée en Allemagne"], c: 2,
        e: "Le 26 juillet 2012, Mario Draghi déclare que la BCE fera « tout ce qu’il faudra » pour préserver l’euro. En septembre, elle annonce qu’elle pourra acheter sans limite les obligations d’un État qui accepte un programme d’aide. Les taux italiens et espagnols reculent aussitôt. La BCE n’a jamais eu besoin d’utiliser cet instrument, la promesse a suffi." },
      { q: "Qu’ont subi les gros déposants des banques chypriotes en mars 2013 ?", o: ["Rien, tous les dépôts ont été garantis par l’Union européenne", "Une partie de leurs dépôts au-delà de 100 000 euros a été convertie en actions ou perdue", "Une hausse des intérêts versés sur leurs comptes", "Le transfert automatique de leur argent en Grèce"], c: 1,
        e: "Pour la première fois dans la zone euro, une partie du sauvetage des banques est mise à la charge des gros déposants. À la Bank of Cyprus, 47,5 % des dépôts au-delà de 100 000 euros sont convertis en actions. La deuxième banque du pays, Laiki, est fermée, et ses dépôts non garantis subissent de lourdes pertes. Les dépôts jusqu’à 100 000 euros restent protégés." },
      { q: "Pourquoi la BNS a-t-elle fixé un cours plancher de 1,20 franc pour un euro en septembre 2011 ?", o: ["Pour aider la Grèce à rembourser sa dette", "Pour freiner l’envol du franc, devenu valeur refuge pendant la crise de l’euro", "Pour préparer l’entrée de la Suisse dans la zone euro", "Pour faire monter l’inflation au-dessus de 10 %"], c: 1,
        e: "Pendant la crise de la dette, les investisseurs se réfugient dans le franc, qui atteint presque la parité avec l’euro en août 2011. Les exportateurs et le tourisme suisses souffrent, et les prix commencent à baisser. Le 6 septembre 2011, la BNS s’engage à acheter autant d’euros qu’il le faudra pour que l’euro ne descende pas sous 1,20 franc. Elle abandonne ce cours le 15 janvier 2015." }
    ]},
    decouvrir: { crise: "euro2010", quiz: [0, 1, 2], html: `
<h3>Un chiffre qui ne tient pas</h3>
<p>En octobre 2009, un nouveau gouvernement arrive au pouvoir à Athènes et ouvre les livres de comptes. Au printemps, la Grèce avait annoncé un déficit de 3,7 % de sa production annuelle. Il dépasse en réalité 12 %, et les statisticiens européens l’estimeront finalement à 15,4 %. Les chiffres étaient faux depuis des années. Ceux qui prêtaient à la Grèce se demandent aussitôt ce qu’on leur a caché d’autre, et ils ne veulent plus lui prêter qu’à un prix exorbitant.</p>
<h3>Dix ans d’argent facile</h3>
<p>Quand l’euro est né en 1999, prêter à la Grèce ou à l’Espagne a semblé soudain presque aussi sûr que prêter à l’Allemagne. C’est un peu comme un jeune locataire dont on supposerait que les parents paieront le loyer en cas de problème, sans jamais leur avoir posé la question.</p>
<p>L’argent a donc coulé du Nord vers le Sud, prêté surtout par des banques allemandes, françaises et néerlandaises. En Espagne et en Irlande, il a gonflé le prix des maisons. En Grèce et au Portugal, il a payé la consommation et les déficits de l’État. Puis la <a href="#dc-subprimes-2008">crise de 2008</a> est passée par là, et tout le monde s’est mis à regarder les comptes de près.</p>
<h3>Une peur qui se nourrit toute seule</h3>
<p>Tous les pays n’avaient pas commis les mêmes erreurs. L’Irlande, par exemple, avait un budget en excédent. Mais en 2008, elle a promis de couvrir les dettes de ses banques, qui avaient trop prêté pour l’immobilier. Quand les pertes sont apparues, c’est l’État qui a dû payer.</p>
<p>Ces pays avaient en revanche un point commun : ils empruntaient dans une monnaie qu’ils ne pouvaient pas créer eux-mêmes. Un investisseur inquiet demande un taux plus élevé. Ce taux rend la dette plus lourde, ce qui inquiète d’autres investisseurs, et ainsi de suite. À la fin de 2011, même l’Italie doit payer plus de 7 %.</p>
<h3>Une aide au prix fort</h3>
<p>Les autres pays européens et le Fonds monétaire international prêtent finalement de l’argent, près de 300 milliards d’euros en tout pour la Grèce. En échange, ils exigent des économies sévères. Les salaires publics et les retraites baissent, et les impôts augmentent.</p>
${figPib}
<p>La Grèce perd environ un quart de sa production. Le chômage dépasse 25 % en Grèce et en Espagne, et des centaines de milliers de jeunes partent chercher du travail ailleurs. Fallait-il aller si loin ? Pour Joseph <a href="#eco-stiglitz">Stiglitz</a> et Paul <a href="#eco-krugman">Krugman</a>, l’austérité a aggravé le mal. D’autres, nombreux en Allemagne, répondent que ces pays vivaient au-dessus de leurs moyens et que personne d’autre ne voulait leur prêter.</p>
<h3>Quelques mots suffisent</h3>
<p>Le 26 juillet 2012, Mario Draghi, le président de la Banque centrale européenne, déclare qu’il fera « tout ce qu’il faudra » pour préserver l’euro. Peu après, sa banque se dit prête à acheter sans limite la dette d’un pays en difficulté, s’il accepte un programme d’aide. Les taux italiens et espagnols reculent aussitôt. Le plus étonnant, c’est qu’elle n’a jamais eu à se servir de cet instrument. La promesse a suffi, parce qu’on y a cru.</p>
<p>La Suisse n’a pas l’euro, mais elle a senti la secousse. Les capitaux inquiets se sont réfugiés dans le franc, au point que la Banque nationale a dû freiner sa hausse de 2011 à 2015 pour protéger les exportateurs.</p>
<h3>À retenir</h3>
<p>Un pays qui partage sa monnaie avec d’autres ne peut ni la dévaluer ni en créer quand il est en difficulté. La panique a pris fin quand la Banque centrale européenne a promis d’intervenir, mais la Grèce et l’Espagne ont payé la crise pendant des années.</p>
` },
    html: `
${essentiel([
  `De 2010 à 2015, plusieurs pays de la zone euro ne peuvent plus emprunter sur les marchés. La Grèce, l’Irlande, le Portugal, l’Espagne et Chypre doivent demander l’aide de leurs partenaires et du FMI. L’Italie, troisième économie de la zone, frôle le même sort.`,
  `Ce sont en réalité plusieurs crises différentes. Une crise des finances publiques en Grèce, des crises bancaires nées de bulles immobilières en Irlande, en Espagne et à Chypre, une croissance trop faible au Portugal et en Italie. Toutes sont aggravées par le fait que ces pays empruntent dans une monnaie qu’ils ne contrôlent pas.`,
  `Les plans d’aide, de près de 300 milliards d’euros pour la seule Grèce, sont assortis d’une <dfn data-g="austerite">austérité</dfn> sévère. La Grèce perd un quart de sa production, et le chômage dépasse 25 % en Grèce et en Espagne. Des centaines de milliers de jeunes émigrent.`,
  `La crise ébranle la politique européenne. Des gouvernements tombent, de nouveaux partis naissent, et un fossé se creuse entre le Nord et le Sud. En 2012, la promesse de la <dfn data-g="bce">BCE</dfn> de faire « tout ce qu’il faudra » arrête la panique.`,
  `L’Europe en sort avec de nouvelles institutions, un fonds de sauvetage, une union bancaire, des règles budgétaires plus strictes. La Suisse, elle, voit le franc s’envoler, au point que la BNS doit fixer un cours plancher de 2011 à 2015. Les économistes débattent encore du rôle de l’austérité.`
])}

<p>La page <a href="#t-euro">sur l’euro</a> raconte comment est née la monnaie unique et pourquoi une monnaie sans État est fragile. Ce dossier suit la crise elle-même, pays par pays, la manière dont l’Europe l’a combattue, et ce qu’elle a laissé derrière elle.</p>

<h3>Aux origines, dix ans de déséquilibres</h3>
<p>Quand l’euro naît en 1999, les investisseurs font comme si le risque de prêter à la Grèce, au Portugal ou à l’Espagne avait disparu. Ces pays ne peuvent plus dévaluer, et beaucoup supposent que leurs partenaires ne les laisseraient jamais faire faillite. Leurs taux d’intérêt s’alignent presque sur ceux de l’Allemagne. Jamais ils n’avaient pu emprunter aussi bon marché.</p>
<p>L’argent afflue alors du Nord vers le Sud, prêté pour une large part par les banques allemandes, françaises et néerlandaises. Il ne finance guère d’usines ou de machines. En Espagne et en Irlande, il nourrit des bulles immobilières. En Grèce et au Portugal, il finance la consommation et les déficits publics. Les salaires y montent plus vite que la productivité, et les produits perdent en compétitivité. Les importations dépassent de loin les exportations. En 2008, le déficit des échanges extérieurs de la Grèce approche 15 % de son PIB, et celui du Portugal plus de 10 %. L’Allemagne, au contraire, modère ses salaires et accumule des excédents.</p>
<p>Pendant dix ans, tout cela passe presque inaperçu. Les règles européennes surveillaient les déficits publics, pas la dette des ménages, l’immobilier ou les échanges extérieurs. Et quand la Grèce falsifiait ses chiffres, personne ne vérifiait vraiment.</p>
<p>La crise financière de 2008 met fin à ces années faciles (voir le dossier <a href="#dc-subprimes-2008">sur la crise des subprimes</a>). Les investisseurs deviennent soudain attentifs au risque de chaque pays, les bulles immobilières éclatent, les recettes fiscales s’effondrent, et les États doivent soutenir leurs banques et leur économie. Les dettes publiques s’envolent.</p>
${figTrois}

<h3>La Grèce, des comptes truqués à la tragédie sociale</h3>
<h4>L’étincelle</h4>
<p>En octobre 2009, Georges Papandréou devient Premier ministre et découvre l’état réel des comptes. Le <dfn data-g="deficit-public">déficit public</dfn> de 2009 ne sera pas de 3,7 % du <dfn data-g="pib">PIB</dfn>, comme annoncé au printemps, mais de plus de 12 %. Eurostat l’estimera finalement à 15,4 %. Un rapport européen confirme en janvier 2010 que les statistiques grecques ont été faussées pendant des années. La <dfn data-g="dette-publique">dette publique</dfn> dépasse alors 120 % du PIB.</p>
<p>Les investisseurs fuient. Les agences de notation dégradent la Grèce, et son <dfn data-g="ecart-taux">écart de taux</dfn> avec l’Allemagne s’envole. Au printemps 2010, le pays ne peut plus emprunter. Le 23 avril, Papandréou demande officiellement l’aide de ses partenaires.</p>
<h4>Trois plans d’aide</h4>
<p>Le 2 mai 2010, les pays de la zone euro et le FMI accordent à la Grèce un premier prêt de 110 milliards d’euros. Les traités interdisaient qu’un État prenne en charge la dette d’un autre. Les Européens contournent l’obstacle en prêtant, plutôt qu’en donnant. En échange, la Grèce s’engage à un programme sévère. Baisse des salaires et des effectifs publics, recul des pensions, hausse de la TVA jusqu’à 23 %, privatisations et réformes du marché du travail. Les créanciers, la Commission européenne, la BCE et le FMI, que l’on surnomme la <dfn data-g="troika">troïka</dfn>, vérifient chaque trimestre les engagements avant de verser l’argent. C’est la <dfn data-g="conditionnalite">conditionnalité</dfn>.</p>
<p>Le programme ne marche pas comme prévu. L’économie s’effondre bien plus que les créanciers ne l’avaient anticipé, et la dette, rapportée au PIB, continue de grimper. En 2012, un deuxième plan est nécessaire. Il s’accompagne cette fois d’une <dfn data-g="restructuration">restructuration</dfn> de la dette détenue par les créanciers privés, banques, fonds et assureurs, qui acceptent une <dfn data-g="decote">décote</dfn> de 53,5 % de la valeur de leurs obligations. Plus de 100 milliards d’euros de dette sont effacés, la plus grande restructuration de dette publique de l’histoire. En février 2012, le salaire minimum est abaissé de 22 %, et de 32 % pour les moins de 25 ans, pour tenter de restaurer la compétitivité par une <dfn data-g="devaluation-interne">dévaluation interne</dfn>.</p>
<h4>2015, l’été de tous les dangers</h4>
<p>En janvier 2015, épuisés par cinq ans de crise, les électeurs grecs portent au pouvoir Syriza, un parti de gauche radicale qui promet de mettre fin à l’austérité. Le Premier ministre Alexis Tsipras et son ministre des Finances, l’économiste Yanis Varoufakis, veulent renégocier la dette. Les négociations avec les créanciers échouent. Fin juin, Tsipras convoque un référendum sur les propositions des créanciers. Les Grecs se précipitent pour retirer leur argent, et le 29 juin, le gouvernement ferme les banques et instaure un <dfn data-g="controle-capitaux">contrôle des capitaux</dfn>. Les retraits sont limités à 60 euros par jour. Le 30 juin, la Grèce ne paie pas une échéance due au FMI, une première pour un pays riche.</p>
<p>Le 5 juillet, 61 % des votants rejettent les propositions des créanciers. Mais une semaine plus tard, face au risque d’une sortie de l’euro, que le ministre allemand des Finances Wolfgang Schäuble propose ouvertement, Tsipras accepte un troisième plan d’aide, assorti de conditions encore plus dures que celles que les électeurs venaient de refuser. Varoufakis démissionne.</p>
<p>Le troisième programme, de 86 milliards d’euros au plus, dont environ 62 seront utilisés, prend fin le 20 août 2018. Au total, la Grèce a reçu 288,7 milliards d’euros de prêts depuis 2010, de loin le plus grand plan d’aide de l’histoire. Ses dettes envers les fonds européens s’étalent sur plusieurs décennies, jusqu’au-delà de 2060.</p>
<h4>Le bilan humain</h4>
<p>Entre 2008 et 2013, la Grèce perd environ un quart de son PIB, autant que les États-Unis pendant la Grande Dépression. Le chômage passe d’environ 8 % en 2008 à près de 28 % au milieu de 2013, et près de 60 % des jeunes actifs sont sans emploi. La plupart des chômeurs le sont depuis plus d’un an et ne touchent plus d’allocation. Les salaires et les retraites baissent fortement, le système de santé est durement touché par les coupes budgétaires, et la pauvreté s’étend. Plusieurs centaines de milliers de Grecs, souvent jeunes et diplômés, partent travailler à l’étranger.</p>
${figPib}

<h3>L’Irlande, quand l’État garantit ses banques</h3>
<p>L’Irlande était présentée dans les années 1990 comme un modèle, le « tigre celtique ». Avant la crise, son budget était en excédent et sa dette publique faible, autour de 25 % du PIB. Mais ses banques avaient prêté sans retenue pendant une bulle immobilière, au point que la construction représentait une part énorme de l’économie.</p>
<p>Quand la bulle éclate, les banques vacillent. Dans la nuit du 29 au 30 septembre 2008, après la faillite de Lehman Brothers, le gouvernement garantit la quasi-totalité des dettes des six grandes banques irlandaises, environ 440 milliards d’euros, plus du double du PIB du pays. Le ministre des Finances la présente comme « le sauvetage le moins cher du monde ». C’est l’inverse. Les pertes des banques, et d’abord celles de l’Anglo Irish Bank, deviennent celles de l’État. En 2010, le déficit public irlandais atteint 32 % du PIB, dont environ 20 points pour le seul sauvetage des banques.</p>
<p>En novembre 2010, l’Irlande doit accepter un plan d’aide de 85 milliards d’euros, dont 17,5 milliards apportés par ses propres réserves. Elle est la première à sortir de son programme, en décembre 2013, et connaît ensuite une forte reprise. Ses chiffres de croissance sont toutefois gonflés par les profits des multinationales installées dans le pays pour des raisons fiscales, si bien qu’ils mesurent mal le niveau de vie réel des Irlandais.</p>

<h3>Le Portugal et l’Espagne</h3>
<p><b>Le Portugal</b> n’a connu ni bulle immobilière spectaculaire ni comptes truqués. Son problème est une croissance très faible depuis l’entrée dans l’euro, à peine 1 % par an en moyenne, une économie peu compétitive face à l’Europe de l’Est et à l’Asie, et une dette publique et privée qui s’accumule. En mai 2011, contaminé par la panique grecque, il doit accepter un plan d’aide de 78 milliards d’euros. Il en sort en mai 2014.</p>
<p><b>L’Espagne</b> avait, comme l’Irlande, une dette publique modérée, inférieure à 40 % du PIB en 2007. Mais une immense bulle immobilière avait fait de la construction le moteur de l’économie. Quand elle éclate, des millions d’emplois disparaissent, et les caisses d’épargne régionales, les cajas, croulent sous les crédits impayés. En mai 2012, l’État doit nationaliser Bankia, née de la fusion de plusieurs cajas et introduite en Bourse moins d’un an plus tôt. En juillet 2012, l’Espagne obtient une aide européenne pour ses banques, jusqu’à 100 milliards d’euros, dont elle utilisera environ 41. Elle sort du programme en janvier 2014.</p>
<p>Le coût social est énorme. Le chômage espagnol dépasse 26 % en 2013, et plus d’un jeune sur deux est sans emploi. Des centaines de milliers de familles sont expulsées de leur logement faute de pouvoir rembourser leur crédit. Le 15 mai 2011, des dizaines de milliers de jeunes occupent la Puerta del Sol, à Madrid, et d’autres places du pays. Le mouvement des Indignés en naît.</p>

<h3>L’Italie, trop grande pour être sauvée</h3>
<p>L’Italie inquiète d’une autre manière. Ses banques sont relativement saines et son déficit modéré. Mais sa dette publique, d’environ 120 % du PIB en 2011, représente près de 1 900 milliards d’euros, l’un des plus gros montants du monde, et sa croissance est quasi nulle depuis dix ans. Aucun fonds européen n’est assez grand pour la sauver.</p>
<p>À l’été 2011, la panique gagne l’Italie. En août, la BCE écrit au gouvernement de Silvio Berlusconi une lettre confidentielle qui énumère les réformes attendues. Le 9 novembre, le taux à dix ans de l’Italie dépasse 7 %, un niveau jugé intenable, et son écart avec l’Allemagne atteint environ 5,5 points. Berlusconi démissionne le 12 novembre. L’économiste Mario Monti, ancien commissaire européen, forme un gouvernement de techniciens, qui réforme les retraites et augmente les impôts. En Grèce, au même moment, l’ancien vice-président de la BCE Lucas Papadémos prend la tête du gouvernement. Pour beaucoup de citoyens, la démocratie paraît suspendue aux marchés.</p>

<h3>Chypre, la fin du tabou des dépôts</h3>
<p>À Chypre, le secteur bancaire représentait plus de sept fois le PIB de l’île. Ses banques avaient attiré de gros dépôts étrangers, notamment russes, et acheté beaucoup d’obligations grecques. La restructuration grecque de 2012 leur inflige des pertes de plusieurs milliards d’euros, qu’elles ne peuvent pas absorber.</p>
<p>En mars 2013, les Européens et le FMI acceptent de prêter 10 milliards d’euros, mais pas davantage, de peur que la dette chypriote devienne insoutenable. Le reste doit venir des banques elles-mêmes. Un premier accord prévoit une taxe sur tous les dépôts, y compris les petits, de 6,75 % jusqu’à 100 000 euros et de 9,9 % au-delà. L’idée provoque un tollé dans toute l’Europe, car elle remet en cause la garantie des dépôts. Le Parlement chypriote la rejette.</p>
<p>L’accord final, conclu le 25 mars 2013, épargne les dépôts de moins de 100 000 euros. Mais la deuxième banque du pays, Laiki, est fermée, et ses gros déposants subissent de lourdes pertes. À la Bank of Cyprus, 47,5 % des dépôts au-delà de 100 000 euros sont convertis en actions. C’est le premier grand <dfn data-g="bail-in">renflouement interne</dfn> de la zone euro, qui fait payer les créanciers plutôt que les contribuables. Les banques restent fermées près de deux semaines, et Chypre devient le premier pays de la zone euro à imposer un contrôle des capitaux, qui durera jusqu’en 2015.</p>

<h3>Comment l’Europe a improvisé ses pare-feu</h3>
<p>Au début de la crise, la zone euro n’a ni fonds de sauvetage, ni règles pour aider un pays en difficulté. Les traités interdisent même qu’un État prenne en charge les dettes d’un autre. L’Europe va donc construire ses outils en pleine tempête, souvent en retard sur les marchés.</p>
<h4>Des fonds de sauvetage</h4>
<p>En mai 2010, les Européens créent un fonds provisoire, le Fonds européen de stabilité financière, capable de prêter jusqu’à 440 milliards d’euros. En octobre 2012, il est remplacé par un fonds permanent, le Mécanisme européen de stabilité, le MES, doté d’une capacité de prêt de 500 milliards d’euros. Ces fonds empruntent sur les marchés avec la garantie des États membres, puis prêtent aux pays en difficulté, à des taux bien plus bas que ceux du marché.</p>
<h4>La BCE, d’abord hésitante</h4>
<p>La BCE commence par acheter en 2010 des obligations des pays attaqués, en quantités limitées. Mais en avril et en juillet 2011, en pleine crise, son président Jean-Claude Trichet relève ses taux par crainte de l’inflation, une décision que la plupart des économistes jugent aujourd’hui comme une erreur. Son successeur, Mario Draghi, arrivé en novembre 2011, les baisse aussitôt et prête aux banques près de 1 000 milliards d’euros sur trois ans.</p>
<p>Le vrai tournant vient le 26 juillet 2012. À Londres, Draghi déclare que la BCE est prête à faire « tout ce qu’il faudra » pour préserver l’euro, et il ajoute que ce sera assez. En septembre, la BCE annonce qu’elle pourra acheter sans limite les obligations d’un État qui accepte un programme d’aide. Les taux italiens et espagnols reculent aussitôt. La BCE n’aura jamais besoin d’utiliser cet instrument. La promesse d’un <a href="#c-preteur-dernier-ressort">prêteur en dernier ressort</a> a suffi à briser la panique. En 2015, la BCE lance un vaste programme d’achats d’obligations publiques, l’assouplissement quantitatif. La Bundesbank et une partie de l’opinion allemande y voient un financement déguisé des États. La Cour de justice de l’Union européenne juge pourtant ces instruments conformes aux traités.</p>
<h4>Des règles plus strictes</h4>
<p>En contrepartie de la solidarité, les pays du Nord exigent plus de discipline. En 2011, un ensemble de règlements renforce la surveillance des budgets et des déséquilibres, y compris ceux de l’immobilier et des échanges extérieurs. En 2012, vingt-cinq pays signent un traité qui impose une « règle d’or ». Le déficit <dfn data-g="solde-structurel">structurel</dfn>, c’est-à-dire hors effets de la conjoncture, ne doit pas dépasser 0,5 % du PIB. Les projets de budget sont désormais examinés par la Commission européenne avant même d’être votés par les parlements nationaux.</p>
<h4>L’union bancaire</h4>
<p>Enfin, pour briser le cercle vicieux entre les banques et les États, la zone euro crée une <dfn data-g="union-bancaire">union bancaire</dfn>. Depuis novembre 2014, la BCE surveille directement les plus grandes banques. Depuis 2016, une autorité commune peut organiser la liquidation d’une banque en faisant d’abord payer ses actionnaires et ses créanciers, sur le modèle chypriote. Le troisième pilier prévu, une garantie européenne commune des dépôts, n’a toujours pas vu le jour.</p>
${table(["Pays", "Aide", "Origine de la crise", "Sortie du programme"], [
  ["Grèce", "288,7 milliards d’euros prêtés en trois plans (2010, 2012, 2015), et décote de 53,5 % pour les créanciers privés en 2012", "Déficits et dette publics, comptes falsifiés, faible compétitivité", "Août 2018"],
  ["Irlande", "85 milliards d’euros (2010)", "Bulle immobilière, garantie des banques par l’État", "Décembre 2013"],
  ["Portugal", "78 milliards d’euros (2011)", "Croissance faible, dette publique et privée", "Mai 2014"],
  ["Espagne", "41 milliards d’euros utilisés sur 100 (2012), pour les banques", "Bulle immobilière, caisses d’épargne en faillite", "Janvier 2014"],
  ["Chypre", "10 milliards d’euros (2013), et pertes pour les gros déposants", "Banques géantes exposées à la Grèce", "Mars 2016"],
  ["Italie", "Pas de programme, achats de la BCE", "Dette publique très élevée, croissance nulle", "Sans objet"]
])}

<h3>Les conséquences sociales</h3>
<p>La crise de la dette est, pour des millions d’Européens, d’abord une crise de l’emploi. Dans la zone euro, le chômage atteint environ 12 % en 2013, son plus haut niveau depuis la création de la monnaie unique. Mais derrière cette moyenne, les écarts sont immenses.</p>
${figChomage}
<p><b>Une génération sacrifiée ?</b> Les jeunes sont les premiers touchés. En 2013, plus d’un jeune actif sur deux est au chômage en Grèce et en Espagne, et plus d’un sur trois en Italie et au Portugal. Les économistes redoutent un effet d’<a href="#c-hysterese">hystérèse</a>. Un chômage qui dure abîme les compétences, décourage et laisse des traces sur les salaires pendant des années, même après la reprise. Beaucoup de jeunes diplômés partent. Des centaines de milliers d’Espagnols, de Portugais, de Grecs et d’Irlandais s’installent en Allemagne, au Royaume-Uni ou en Suisse, et une partie d’entre eux ne revient pas.</p>
<p><b>Salaires, retraites et services publics.</b> Les plans d’aide imposent des baisses de salaires publics, de pensions et de dépenses de santé et d’éducation. En Grèce, les dépenses publiques de santé reculent fortement, et des médecins dénoncent les pénuries de médicaments dans les hôpitaux. La pauvreté et les inégalités augmentent dans les pays du Sud.</p>
<p><b>La crise, révélateur de faiblesses réelles.</b> Les défenseurs des programmes rappellent que les plans ont aussi forcé des réformes longtemps repoussées. Système fiscal grec inefficace, administration lourde, retraites très coûteuses au Portugal et en Grèce, marchés du travail rigides. L’Irlande, l’Espagne et le Portugal ont retrouvé une croissance solide dans la seconde moitié des années 2010.</p>

<h3>Les conséquences politiques</h3>
<p><b>Des gouvernements emportés.</b> Entre 2010 et 2012, presque tous les gouvernements des pays en crise tombent, souvent lors d’élections anticipées. En Grèce et en Italie, des gouvernements de techniciens remplacent un temps les dirigeants élus.</p>
<p><b>De nouveaux partis.</b> Le paysage politique est bouleversé. En Grèce, Syriza passe de moins de 5 % des voix en 2009 au pouvoir en 2015, tandis que le parti socialiste, qui gouvernait en 2009, s’effondre. En Espagne, Podemos naît en 2014 du mouvement des Indignés. En Italie, le Mouvement 5 étoiles devient l’un des premiers partis du pays. En Allemagne, l’Alternative pour l’Allemagne est fondée en 2013 par des opposants aux plans de sauvetage, avant de se réorienter vers d’autres thèmes.</p>
<p><b>Un fossé entre le Nord et le Sud.</b> La crise ravive les stéréotypes. Dans une partie de la presse du Nord, les pays du Sud sont présentés comme dépensiers et paresseux. Au Sud, l’Allemagne et la troïka sont accusées d’imposer une austérité punitive. Les responsables européens passent des nuits entières à négocier, et les décisions sont prises de plus en plus par les gouvernements des grands pays, plutôt que par les institutions communes.</p>
<p><b>Mais l’euro reste soutenu.</b> Malgré tout, aucun pays ne quitte l’euro, et les enquêtes Eurobaromètre montrent qu’une majorité d’habitants de la zone, y compris en Grèce, continue de soutenir la monnaie unique. Beaucoup craignent qu’une sortie provoque une dévaluation brutale, la ruine des épargnants et une crise plus grave encore.</p>

<h3>Et la Suisse ?</h3>
<p>La Suisse ne fait pas partie de la zone euro, mais elle y réalise une grande partie de son commerce. La crise la touche d’abord par sa monnaie. Pendant la tourmente, les investisseurs cherchent des placements sûrs, et le franc suisse joue, comme dans les années 1930, le rôle de valeur refuge. Il s’envole. En 2007, un euro valait environ 1,68 franc. En août 2011, il en vaut presque un.</p>
<p>Pour les exportateurs suisses, l’industrie des machines, l’horlogerie ou la chimie, le choc est brutal. Leurs produits deviennent beaucoup plus chers à l’étranger, ou leurs marges fondent. Le tourisme souffre aussi, car un séjour en Suisse coûte d’un coup bien plus cher aux Européens. Et les prix commencent à baisser en Suisse, ce qui fait craindre la déflation.</p>
<p>Le 6 septembre 2011, la Banque nationale suisse prend une décision exceptionnelle. Elle fixe un <dfn data-g="cours-plancher">cours plancher</dfn> et s’engage à acheter autant d’euros que nécessaire pour que l’euro ne descende pas sous 1,20 franc. Le pari réussit pendant plus de trois ans, mais au prix d’achats massifs d’euros. Les réserves de devises de la BNS font plus que doubler.</p>
<p>Le 15 janvier 2015, alors que la BCE s’apprête à lancer ses achats massifs d’obligations, qui vont faire baisser l’euro, la BNS abandonne le cours plancher par surprise et abaisse son taux d’intérêt à −0,75 %. En quelques minutes, l’euro passe un moment sous la parité, avant de se stabiliser entre 1,05 et 1,08 franc dans les mois suivants. Le choc pèse sur l’industrie et le tourisme pendant plusieurs années.</p>
${figFranc}
<p>À Genève, la crise de l’euro a eu des effets très concrets. Les frontaliers payés en francs ont vu leur pouvoir d’achat en euros augmenter fortement. Les Genevois sont allés plus souvent faire leurs courses en France voisine, au détriment des commerces du canton. Et les entreprises exportatrices ont dû baisser leurs prix en euros, comprimer leurs coûts ou délocaliser une partie de leur production.</p>

<h3>Le débat des économistes</h3>
<h4>L’austérité, remède ou poison ?</h4>
<p>C’est la grande question de la crise. Pour les défenseurs de la discipline, nombreux en Allemagne et aux Pays-Bas, les pays en crise avaient vécu au-dessus de leurs moyens et n’avaient pas d’autre choix que de réduire leurs dépenses. Personne n’était prêt à leur prêter davantage. En 2010, les économistes Alberto Alesina et Silvia Ardagna soutiennent même qu’une réduction des dépenses peut relancer la croissance, en rassurant les investisseurs. On parle d’« austérité expansionniste ».</p>
<p>Les critiques, comme <a href="#eco-krugman">Paul Krugman</a> et <a href="#eco-stiglitz">Joseph Stiglitz</a>, répondent qu’imposer l’austérité à plusieurs pays en même temps, en pleine récession et sans possibilité de dévaluer, ne pouvait qu’aggraver la crise. Quand l’État dépense moins, les revenus baissent, puis les recettes fiscales, et la dette rapportée au PIB peut même augmenter. C’est le raisonnement de Keynes sur le <a href="#c-multiplicateur">multiplicateur</a>.</p>
<p>Deux épisodes marquent ce débat. En janvier 2013, Olivier Blanchard et Daniel Leigh, économistes du FMI, reconnaissent que le Fonds a sous-estimé l’effet des baisses de dépenses sur la croissance. Le multiplicateur était plus proche de 1,5 que de 0,5. En avril 2013, des chercheurs de l’université du Massachusetts découvrent une erreur de tableur dans une étude célèbre de Carmen Reinhart et Kenneth Rogoff, qui semblait montrer que la croissance s’effondrait au-delà d’une dette de 90 % du PIB. Corrigée, l’étude ne montre plus de seuil aussi net. Le FMI lui-même publie en 2013 une évaluation qui admet des « échecs notables » du premier programme grec.</p>
<h4>Fallait-il restructurer plus tôt ?</h4>
<p>Beaucoup d’économistes jugent qu’il aurait fallu réduire la dette grecque dès 2010, plutôt que de prêter à un pays déjà insolvable. Ce retard aurait permis aux banques françaises et allemandes de se débarrasser de leurs obligations grecques, transférant le risque aux contribuables européens. D’autres répondent qu’une restructuration en 2010, alors que l’Europe n’avait aucun pare-feu, aurait pu déclencher une panique générale, comme Lehman Brothers en 2008.</p>
<h4>La Grèce aurait-elle dû sortir de l’euro ?</h4>
<p>Pour certains économistes, comme l’Allemand Hans-Werner Sinn, une sortie temporaire de l’euro aurait permis à la Grèce de dévaluer et de retrouver sa compétitivité plus vite. Pour la plupart, elle aurait provoqué une panique bancaire, la ruine des épargnants, une flambée des prix importés et une dette restée en euros, donc encore plus lourde. Et elle aurait montré que l’euro n’était pas irréversible, ce qui aurait pu déclencher une panique sur d’autres pays.</p>
<h4>Une monnaie fragile par nature ?</h4>
<p>Paul De Grauwe a montré en 2011 pourquoi la zone euro était si vulnérable. Un pays qui a sa propre banque centrale peut toujours payer sa dette dans sa monnaie. Un pays de la zone euro, non. Les investisseurs peuvent donc craindre un défaut et, en fuyant, le provoquer. C’est ce qui explique que l’Espagne, moins endettée que le Royaume-Uni, ait subi des taux bien plus élevés. La promesse de Draghi a précisément comblé ce vide.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste discuté"], [
  ["Les multiplicateurs budgétaires étaient élevés en pleine crise. L’austérité simultanée a aggravé la récession plus que prévu.", "Les pays du Sud avaient-ils une autre option que l’austérité, faute de prêteurs ?"],
  ["La promesse de la BCE en 2012 a arrêté la panique sans coûter un euro d’achat.", "Jusqu’où une banque centrale peut-elle aller sans financer les États ?"],
  ["Aucun pays n’a quitté l’euro, et les cinq pays aidés sont sortis de leur programme.", "Faut-il plus de solidarité, avec un budget et une garantie des dépôts communs, ou plus de discipline ?"]
])}

<h3>Ce que la crise a laissé</h3>
<p>Dix ans plus tard, la zone euro est mieux armée. Elle dispose d’un fonds de sauvetage permanent, d’une supervision bancaire commune et d’une banque centrale qui a montré qu’elle jouerait le rôle de prêteur en dernier ressort. En 2020, face à la pandémie, les pays de l’Union européenne vont plus loin encore en empruntant ensemble 750 milliards d’euros pour financer un plan de relance. En 2022, la BCE se dote d’un nouvel instrument pour contenir les écarts de taux entre pays.</p>
<p>Mais la crise a laissé des traces. Au milieu des années 2020, la dette publique grecque tourne encore autour de 150 % du PIB, l’italienne autour de 135 %. Une partie des jeunes partis à l’étranger n’est pas revenue. Et la méfiance entre le Nord et le Sud resurgit à chaque nouvelle discussion sur la solidarité européenne.</p>

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["1999-2008", "Taux bas pour tous, bulles immobilières en Espagne et en Irlande, déficits en Grèce et au Portugal."],
  ["30 septembre 2008", "L’Irlande garantit les dettes de ses banques."],
  ["Octobre 2009", "La Grèce révèle l’ampleur de son déficit."],
  ["2 mai 2010", "Premier plan d’aide à la Grèce, 110 milliards d’euros."],
  ["Mai 2010", "Création du Fonds européen de stabilité financière. La BCE commence à acheter des obligations."],
  ["Novembre 2010", "Plan d’aide à l’Irlande."],
  ["Avril et juillet 2011", "La BCE relève ses taux."],
  ["Mai 2011", "Plan d’aide au Portugal. Mouvement des Indignés en Espagne."],
  ["6 septembre 2011", "La BNS fixe un cours plancher de 1,20 franc pour un euro."],
  ["Novembre 2011", "Démission de Berlusconi, gouvernements Monti en Italie et Papadémos en Grèce."],
  ["Février-mars 2012", "Baisse du salaire minimum grec, restructuration de la dette privée, deuxième plan."],
  ["Juillet 2012", "Aide aux banques espagnoles. Le 26, Draghi promet « tout ce qu’il faudra »."],
  ["Octobre 2012", "Création du Mécanisme européen de stabilité."],
  ["Mars 2013", "Sauvetage de Chypre, pertes pour les gros déposants."],
  ["2013", "Le chômage atteint son sommet dans la zone euro."],
  ["Novembre 2014", "La BCE prend la surveillance des grandes banques."],
  ["15 janvier 2015", "La BNS abandonne le cours plancher."],
  ["Juin-juillet 2015", "Contrôle des capitaux en Grèce, référendum, troisième plan."],
  ["20 août 2018", "La Grèce sort de son dernier programme."],
  ["2020", "Plan de relance européen financé par une dette commune."]
])}

<h3>S’exercer</h3>
${exo(1, "Le prix de la défiance · découverte", `<p>En novembre 2011, l’Italie emprunte à dix ans à environ 7 %, l’Allemagne à environ 1,8 %. Cette année-là, l’Italie doit emprunter environ 200 milliards d’euros à dix ans pour rembourser des dettes arrivées à échéance.</p>
<ol><li>Calculez l’écart de taux entre l’Italie et l’Allemagne, en points de pourcentage, puis en points de base (1 point = 100 points de base).</li><li>Combien l’Italie paierait-elle d’intérêts chaque année sur ces 200 milliards à 7 % ? Et à 4 %, son taux de 2010 ?</li><li>Quel est le surcoût annuel ? Que représente-t-il sur les dix ans de vie de ces obligations ?</li><li>Expliquez pourquoi ce surcoût peut rendre la dette insoutenable, et ainsi justifier la peur des investisseurs.</li></ol>`,
`<ol><li>7 − 1,8 = <b>5,2 points</b>, soit <b>520 points de base</b>.</li><li>À 7 %, 200 × 0,07 = <b>14 milliards</b> par an. À 4 %, 200 × 0,04 = <b>8 milliards</b>.</li><li>Surcoût, <b>6 milliards</b> par an, soit <b>60 milliards</b> sur dix ans, pour une seule année d’emprunts. Comme l’Italie renouvelle une partie de sa dette chaque année, le surcoût s’accumule.</li><li>Plus les taux montent, plus les intérêts pèsent sur le budget, plus le déficit et la dette augmentent, ce qui justifie encore la méfiance des investisseurs et fait encore monter les taux. La peur du défaut peut provoquer le défaut. C’est pourquoi la promesse de la BCE, en faisant baisser les taux, a pu à elle seule désamorcer la crise.</li></ol>`)}
${exo(2, "La décote grecque de 2012 · intermédiaire", `<p>Une caisse de pension détient des obligations grecques d’une valeur nominale de 10 millions d’euros. Lors de la restructuration de mars 2012, chaque obligation est échangée ainsi. 53,5 % de la valeur nominale sont effacés, 15 % sont remplacés par des titres à court terme du fonds européen, jugés sûrs, et 31,5 % par de nouvelles obligations grecques à longue échéance.</p>
<ol><li>Calculez le montant reçu en titres du fonds européen et en nouvelles obligations grecques.</li><li>Juste après l’échange, les nouvelles obligations grecques se vendent sur le marché à environ 25 % de leur valeur nominale. Que vaut alors le portefeuille de la caisse ? Quelle est sa perte réelle, en pourcentage ?</li><li>Pourquoi la perte réelle est-elle bien supérieure à la décote officielle de 53,5 % ?</li><li>Les caisses de pension grecques et les banques chypriotes détenaient beaucoup d’obligations grecques. Montrez comment la restructuration a pu provoquer d’autres crises.</li></ol>`,
`<ol><li>Titres du fonds européen, 10 × 0,15 = <b>1,5 million</b>. Nouvelles obligations grecques, 10 × 0,315 = <b>3,15 millions</b> de valeur nominale.</li><li>Valeur, 1,5 + 3,15 × 0,25 ≈ 1,5 + 0,79 = <b>2,29 millions</b>. Perte réelle, (10 − 2,29) ÷ 10 ≈ <b>77 %</b>.</li><li>La décote officielle ne porte que sur la valeur nominale. Mais les nouvelles obligations rapportent peu d’intérêts, ne seront remboursées que dans de nombreuses années, et le marché doute encore de la Grèce. Leur valeur actuelle est donc très inférieure à leur valeur nominale.</li><li>Les caisses de pension grecques, qui devaient placer leurs réserves en obligations de l’État, ont perdu une grande partie de leurs actifs, ce qui a menacé les retraites. Les banques chypriotes ont perdu plusieurs milliards et ont dû être sauvées en 2013, aux frais de leurs gros déposants. Une restructuration fait toujours des perdants, et la question est de savoir lesquels.</li></ol>`)}
${exo(3, "Chypre et les gros déposants · intermédiaire", `<p>En mars 2013, trois clients ont un compte à la Bank of Cyprus. Andreas a 20 000 euros, Maria 150 000 euros, une société étrangère 2 millions d’euros.</p>
<ol><li>Selon le premier plan, rejeté par le Parlement, chaque dépôt aurait été taxé à 6,75 % jusqu’à 100 000 euros et à 9,9 % au-delà. Calculez la perte de chacun.</li><li>Selon l’accord final, les dépôts jusqu’à 100 000 euros sont protégés, et 47,5 % de la part au-delà sont convertis en actions de la banque. Calculez la somme convertie pour chacun.</li><li>Pourquoi le premier plan a-t-il suscité la panique dans toute la zone euro, et pas seulement à Chypre ?</li><li>Quels sont les avantages et les risques de faire payer les gros déposants plutôt que les contribuables ?</li></ol>`,
`<ol><li>Andreas, 20 000 × 6,75 % = <b>1 350 euros</b>. Maria, 6 750 + 50 000 × 9,9 % = 6 750 + 4 950 = <b>11 700 euros</b>. La société, 6 750 + 1 900 000 × 9,9 % = 6 750 + 188 100 = <b>194 850 euros</b>.</li><li>Andreas, <b>rien</b>. Maria, 50 000 × 47,5 % = <b>23 750 euros</b>. La société, 1 900 000 × 47,5 % = <b>902 500 euros</b>. Ces sommes deviennent des actions dont la valeur est très incertaine.</li><li>Il touchait les petits épargnants, que la garantie des dépôts jusqu’à 100 000 euros devait protéger. Partout en Europe, les déposants pouvaient se demander si leur propre compte était vraiment sûr. Une telle peur peut déclencher des paniques bancaires dans d’autres pays.</li><li>Avantages, les contribuables ne paient pas pour les erreurs des banques, et les gros déposants, mieux informés, ont intérêt à surveiller la solidité de leur banque, ce qui réduit l’aléa moral. Risques, les gros déposants, souvent des entreprises, peuvent perdre de quoi payer leurs salaires, et la crainte d’un tel sort peut les pousser à retirer leur argent dès la première rumeur, ce qui précipite la crise. C’est pourquoi le renflouement interne doit suivre des règles claires, connues d’avance.</li></ol>`)}
${exo(4, "Le franc fort vu de Genève · découverte", `<p>Une entreprise horlogère genevoise vend chaque année pour 2 millions d’euros de montres dans la zone euro. Ses coûts, salaires, loyers et composants, sont en francs et s’élèvent à 2,2 millions de francs. Une frontalière qui travaille pour elle gagne 6 000 francs par mois.</p>
<ol><li>Calculez le chiffre d’affaires en francs et le bénéfice de l’entreprise lorsque l’euro vaut 1,20 franc, puis 1,05 franc.</li><li>À 1,05 franc, de combien l’entreprise devrait-elle augmenter ses prix en euros pour retrouver le même chiffre d’affaires en francs qu’à 1,20 ? Pourquoi est-ce risqué ?</li><li>Que vaut le salaire de la frontalière en euros à 1,20, puis à 1,05 ? Que se passe-t-il pour son pouvoir d’achat en France voisine ?</li><li>Pourquoi la BNS jugeait-elle nécessaire de fixer un cours plancher en 2011 ? Quel en était le coût pour elle ?</li></ol>`,
`<ol><li>À 1,20, chiffre d’affaires 2 × 1,20 = 2,4 millions de francs, bénéfice 2,4 − 2,2 = <b>0,2 million</b>. À 1,05, chiffre d’affaires 2,1 millions, bénéfice 2,1 − 2,2 = <b>−0,1 million</b>, une perte.</li><li>Il faudrait encaisser 2,4 ÷ 1,05 ≈ 2,29 millions d’euros, soit une hausse des prix d’environ <b>14 %</b>. Les concurrents de la zone euro ne subissent pas cette hausse, et les clients risquent de se détourner. L’entreprise devra plutôt réduire ses marges ou ses coûts.</li><li>À 1,20, 6 000 ÷ 1,20 = <b>5 000 euros</b>. À 1,05, 6 000 ÷ 1,05 ≈ <b>5 714 euros</b>. Son pouvoir d’achat en France augmente d’environ 14 %, sans changement de salaire.</li><li>L’envol du franc menaçait l’industrie d’exportation, le tourisme et l’emploi, et risquait de faire baisser les prix en Suisse. Pour tenir le cours, la BNS a dû acheter des centaines de milliards d’euros en créant des francs. Elle s’exposait à de lourdes pertes si l’euro baissait, ce qui a pesé dans sa décision d’abandonner le cours plancher en 2015.</li></ol>`)}
${exo(5, "La règle d’or et le déficit structurel · avancé", `<p>Un pays de la zone euro a un déficit public de 4 % du PIB. Son économie est en récession, et sa production est inférieure de 5 % à son niveau normal, ce qu’on appelle un écart de production de −5 %. On estime que chaque point d’écart de production dégrade le solde budgétaire de 0,5 point de PIB, car les impôts baissent et les allocations chômage augmentent.</p>
<ol><li>Calculez la part du déficit due à la conjoncture, puis le déficit structurel.</li><li>Le traité de 2012 limite le déficit structurel à 0,5 % du PIB. Quel effort budgétaire le pays doit-il faire ?</li><li>Il réduit ses dépenses de 1 point de PIB. Avec un multiplicateur de 1,5, que devient la production ? Calculez le nouvel écart de production et le nouveau déficit total, en supposant que le déficit structurel baisse bien de 1 point.</li><li>L’écart de production est une estimation. Pourquoi cette incertitude pose-t-elle problème pour appliquer la règle ?</li></ol>`,
`<ol><li>Part conjoncturelle, 5 × 0,5 = <b>2,5 points</b>. Déficit structurel, 4 − 2,5 = <b>1,5 % du PIB</b>.</li><li>Il doit réduire son déficit structurel de 1,5 − 0,5 = <b>1 point de PIB</b>, par des baisses de dépenses ou des hausses d’impôts.</li><li>La production baisse de 1 × 1,5 = 1,5 %. L’écart de production passe à −6,5 %, et la part conjoncturelle du déficit à 6,5 × 0,5 = 3,25 points. Déficit total, 0,5 + 3,25 = <b>3,75 % du PIB</b>. Le déficit total ne baisse que de 0,25 point pour un effort de 1 point, car la récession s’aggrave. C’est ce qui s’est produit dans plusieurs pays du Sud entre 2010 et 2013.</li><li>Personne ne connaît avec précision le niveau normal de la production. Si on le surestime, la récession paraît plus profonde et le déficit structurel plus faible, et inversement. Pendant la crise, les estimations ont souvent été révisées après coup. Une règle fondée sur une grandeur que l’on ne mesure pas directement peut conduire à des efforts trop forts ou trop faibles.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-et2-dette-dyn">sur la dynamique de la dette</a>, <a href="#ex-et3-multi-ouvert">sur le multiplicateur en économie ouverte</a>, <a href="#ex-mo2-franc-refuge">sur le franc valeur refuge</a> et <a href="#ex-mo1-franc-fort">sur le franc fort</a>, ainsi que l’exercice 3 de la page <a href="#t-euro">sur l’euro</a>, consacré à la dette grecque, prolongent ce dossier.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Mécanisme européen de stabilité, <i>Safeguarding the Euro in Times of Crisis</i>, 2019, et fiches sur les programmes d’aide à la Grèce, à l’Irlande, au Portugal, à l’Espagne et à Chypre (${src("https://www.esm.europa.eu/assistance/greece", "lire")}).</li>
<li>Eurostat, dette et déficit publics, chômage et chômage des jeunes par pays.</li>
<li>Fonds monétaire international, <i>Greece. Ex Post Evaluation of Exceptional Access under the 2010 Stand-By Arrangement</i>, juin 2013.</li>
<li>Olivier J. Blanchard et Daniel Leigh, « Growth Forecast Errors and Fiscal Multipliers », FMI, document de travail n° 13/1, 2013.</li>
<li>Thomas Herndon, Michael Ash et Robert Pollin, « Does High Public Debt Consistently Stifle Economic Growth? A Critique of Reinhart and Rogoff », PERI, 2013.</li>
<li>Alberto Alesina et Silvia Ardagna, « Large Changes in Fiscal Policy. Taxes versus Spending », <i>Tax Policy and the Economy</i>, vol. 24, 2010.</li>
<li>Paul De Grauwe, « The Governance of a Fragile Eurozone », CEPS, 2011.</li>
<li>Joseph E. Stiglitz, <i>L’Euro. Comment la monnaie unique menace l’avenir de l’Europe</i>, Les Liens qui libèrent, 2016 ; Hans-Werner Sinn, <i>The Euro Trap</i>, Oxford University Press, 2014.</li>
<li>Mario Draghi, discours à la Global Investment Conference, Londres, 26 juillet 2012 (${src("https://www.ecb.europa.eu/press/key/date/2012/html/sp120726.en.html", "lire")}).</li>
<li>Banque nationale suisse, communiqués du 6 septembre 2011 et du 15 janvier 2015 sur le cours plancher (${src("https://www.snb.ch/fr/publications/communication/press-releases/2015/pre_20150115", "lire")}).</li>
<li>Eurofound, notes sur la baisse du salaire minimum grec de février 2012.</li>
<li>Adam Tooze, <i>Crashed</i>, Les Belles Lettres, 2018, chapitres sur la zone euro.</li>
</ul>

${retenir([
  "Avec l’euro, les pays du Sud et l’Irlande ont emprunté presque au même taux que l’Allemagne. L’argent facile a nourri des bulles immobilières, des déficits et une perte de compétitivité.",
  "De 2010 à 2013, la Grèce, l’Irlande, le Portugal, l’Espagne et Chypre ont dû être aidés. Leurs crises avaient des origines différentes, finances publiques, banques ou croissance, mais la même panique les a réunies.",
  "Les plans d’aide, assortis d’austérité, ont été suivis d’une récession profonde. La Grèce a perdu un quart de sa production, et le chômage a dépassé 25 % en Grèce et en Espagne, plus de 50 % chez les jeunes.",
  "La promesse de la BCE de faire « tout ce qu’il faudra », en 2012, a arrêté la panique. L’Europe s’est dotée d’un fonds de sauvetage, d’une union bancaire et de règles budgétaires plus strictes.",
  "En Suisse, le franc refuge s’est envolé, et la BNS a maintenu un cours plancher de 1,20 franc de 2011 à 2015. Le rôle de l’austérité et ce qui manque encore à l’euro restent débattus."
], `les notions <a href="#c-taux-de-change">taux de change</a>, <a href="#c-preteur-dernier-ressort">prêteur en dernier ressort</a>, <a href="#c-multiplicateur">multiplicateur</a>, <a href="#c-alea-moral">aléa moral</a> et <a href="#c-hysterese">hystérèse</a>, la page <a href="#t-euro">sur l’euro</a> et le dossier <a href="#dc-subprimes-2008">sur la crise des subprimes</a>.`)}
`
  };
})();
