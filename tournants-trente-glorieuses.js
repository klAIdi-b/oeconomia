/* Œconomia, grands tournants : les Trente Glorieuses et les chocs pétroliers (1945-1982) (11.12.2026).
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
  g("taux-chomage", "Taux de chômage", "Part des personnes sans emploi qui en cherchent un, dans la population active (ceux qui ont un emploi ou en cherchent un).");
  g("productivite", "Productivité", "Quantité produite par heure de travail. Quand elle augmente, un pays peut produire plus avec le même travail, et les salaires peuvent monter.");
  g("rattrapage", "Rattrapage", "Croissance rapide d’un pays en retard, qui adopte les techniques et l’organisation d’un pays plus avancé au lieu de devoir les inventer. On parle aussi de convergence.");
  g("exode-rural", "Exode rural", "Départ massif des habitants des campagnes vers les villes, où ils trouvent des emplois dans l’industrie et les services.");
  g("fordisme", "Fordisme", "Organisation de l’économie qui associe la production en grande série, des gains de productivité rapides et des salaires qui montent avec eux, ce qui permet aux ouvriers d’acheter ce qu’ils produisent. Le mot vient d’Henry Ford.");
  g("etat-providence", "État-providence", "État qui protège les habitants contre les grands risques de la vie (maladie, vieillesse, chômage, accidents) par des assurances sociales et des aides.");
  g("demande-globale", "Demande globale", "Total des dépenses d’un pays, consommation des ménages, investissement des entreprises, dépenses publiques et exportations nettes.");
  g("opep", "OPEP", "Organisation des pays exportateurs de pétrole, fondée en 1960 par l’Arabie saoudite, l’Irak, l’Iran, le Koweït et le Venezuela. Ses membres se concertent sur leur production pour peser sur le prix du pétrole.");
  g("baril", "Baril", "Unité de mesure du pétrole, égale à environ 159 litres.");
  g("choc-offre", "Choc d’offre", "Événement qui rend la production plus coûteuse ou plus difficile dans tout un pays, comme une forte hausse du prix de l’énergie. Il fait monter les prix et baisser la production en même temps.");
  g("stagflation", "Stagflation", "Situation où la production stagne ou recule et où le chômage monte, alors que l’inflation reste forte. Le mot réunit stagnation et inflation.");
  g("courbe-phillips", "Courbe de Phillips", "Relation observée entre le chômage et l’inflation. Quand le chômage est bas, les salaires et les prix montent plus vite, et inversement.");
  g("anticipations", "Anticipations", "Ce que les gens prévoient pour l’avenir, par exemple la hausse des prix de l’année prochaine. Elles influencent les salaires qu’ils demandent et les prix qu’ils fixent.");
  g("indexation", "Indexation", "Règle qui fait évoluer automatiquement un salaire, une rente ou un prix avec l’indice des prix. Elle protège le pouvoir d’achat, mais transmet l’inflation d’un prix à l’autre.");
  g("termes-echange", "Termes de l’échange", "Rapport entre les prix des exportations et ceux des importations d’un pays. Quand les importations renchérissent plus vite, le pays doit exporter davantage pour acheter la même chose.");
  g("masse-monetaire", "Masse monétaire", "Quantité totale de monnaie en circulation dans un pays, billets et dépôts en banque.");
  g("monetarisme", "Monétarisme", "Courant de pensée, mené par Milton Friedman, selon lequel l’inflation vient d’une création excessive de monnaie. La banque centrale devrait faire croître la masse monétaire à un rythme régulier et modéré.");
  g("taux-interet", "Taux d’intérêt", "Prix de l’argent emprunté, en pour cent par an. Quand la banque centrale relève ses taux, le crédit coûte plus cher, on emprunte et on dépense moins.");

  /* =====================================================================
     Figure 1. La croissance avant et après 1973
     ===================================================================== */
  const CROISS = [["Japon", 8.0, 2.3], ["Allemagne", 5.0, 1.6], ["Italie", 5.0, 2.1], ["France", 4.0, 1.6], ["Suisse", 3.1, 0.6], ["États-Unis", 2.5, 2.0], ["Royaume-Uni", 2.4, 1.8]];
  const figCroissance = fig(330, (() => {
    const L = 150, R = 600, X = (v) => L + v * (R - L) / 9;
    let s = `<text x="20" y="24" ${T}>Croissance annuelle moyenne du PIB par habitant</text>`;
    for (let v = 0; v <= 8; v += 2) s += `<line x1="${X(v)}" y1="40" x2="${X(v)}" y2="282" style="stroke:var(--line)"/><text x="${X(v)}" y="298" text-anchor="middle" ${M}>${v} %</text>`;
    CROISS.forEach(([p, a, b], i) => {
      const y = 46 + i * 34;
      s += `<text x="${L - 8}" y="${y + 15}" text-anchor="end" style="fill:var(--ink); font:600 12px Geist, sans-serif">${p}</text>`;
      s += `<rect x="${L}" y="${y}" width="${X(a) - L}" height="13" rx="2" style="fill:var(--gold)"><title>${p}, 1950-1973 : ${nb(a)} % par an</title></rect><text x="${X(a) + 5}" y="${y + 11}" ${M}>${nb(a)}</text>`;
      s += `<rect x="${L}" y="${y + 14}" width="${X(b) - L}" height="13" rx="2" style="fill:var(--plum); opacity:.8"><title>${p}, 1973-1998 : ${nb(b)} % par an</title></rect><text x="${X(b) + 5}" y="${y + 25}" ${M}>${nb(b)}</text>`;
    });
    s += `<rect x="${L}" y="312" width="14" height="10" style="fill:var(--gold)"/><text x="${L + 20}" y="321" ${S}>1950-1973</text><rect x="${L + 120}" y="312" width="14" height="10" style="fill:var(--plum); opacity:.8"/><text x="${L + 140}" y="321" ${S}>1973-1998</text>`;
    return s;
  })(), "Partout, la croissance par habitant ralentit fortement après 1973. Les pays les plus en retard en 1950, comme le Japon, l’Italie ou l’Allemagne, ont crû le plus vite, ce qui est la marque du rattrapage. Chiffres arrondis d’après Angus Maddison, <i>The World Economy: A Millennial Perspective</i>, OCDE, 2001.", "Graphique en barres : de 1950 à 1973, le PIB par habitant croît de 8 % par an au Japon, de 4 à 5 % en Europe continentale, de 2,5 % aux États-Unis et au Royaume-Uni ; de 1973 à 1998, de 0,6 à 2,3 % seulement.");

  /* =====================================================================
     Figure 2. Le cercle vertueux des Trente Glorieuses
     ===================================================================== */
  const figCercle = fig(360, (() => {
    const cx = 320, cy = 192, r = 128;
    const P = [["Gains de productivité", "grande série, techniques américaines"], ["Hausse des salaires", "négociée avec les syndicats"], ["Consommation de masse", "voiture, frigo, télévision"], ["Ventes et profits élevés", "les usines tournent à plein"], ["Investissement", "machines et usines neuves"]];
    let s = `<text x="20" y="24" ${T}>Le cercle vertueux de la croissance d’après-guerre</text>`;
    const pos = P.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / P.length; return [cx + r * 1.75 * Math.cos(a), cy + r * Math.sin(a)]; });
    pos.forEach(([x, y], i) => {
      const [x2, y2] = pos[(i + 1) % P.length], dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy);
      const t = Math.min(110 / Math.abs(dx || 1e-9), 30 / Math.abs(dy || 1e-9)); s += arrow(x + dx * t, y + dy * t, x2 - dx * t, y2 - dy * t, "var(--gold)");
    });
    pos.forEach(([x, y], i) => { s += `<rect x="${x - 102}" y="${y - 24}" width="204" height="48" rx="10" style="fill:var(--card); stroke:var(--gold); stroke-width:1.8"/><text x="${x}" y="${y - 4}" text-anchor="middle" ${B("var(--ink)")}>${P[i][0]}</text><text x="${x}" y="${y + 13}" text-anchor="middle" ${S}>${P[i][1]}</text>`; });
    s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" style="fill:var(--ink-soft); font:600 11.5px Geist, sans-serif">l’État soutient la demande</text><text x="${cx}" y="${cy + 12}" text-anchor="middle" ${S}>et protège les revenus</text>`;
    return s;
  })(), "Les économistes de l’école de la régulation, comme Michel Aglietta et Robert Boyer, appellent ce cercle le fordisme. Les gains de productivité financent des salaires plus élevés, qui font vendre la production de masse, ce qui pousse à investir et relance la productivité. Schéma d’Œconomia.", "Schéma circulaire : gains de productivité, hausse des salaires, consommation de masse, ventes et profits, investissement, puis de nouveau gains de productivité ; au centre, l’État soutient la demande.");

  /* =====================================================================
     Figure 3. Le prix du pétrole, 1970-1986
     ===================================================================== */
  const PETROLE = [1.80, 2.24, 2.48, 3.29, 11.58, 11.53, 12.80, 13.92, 14.02, 31.61, 36.83, 35.93, 32.97, 29.55, 28.78, 27.56, 14.43];
  const figPetrole = fig(330, (() => {
    const L = 60, R = 610, X = (i) => L + 16 + i * ((R - L - 32) / 16), Y = (v) => 286 - v * 5.6;
    let s = `<text x="20" y="24" ${T}>Le prix du baril de pétrole brut, 1970-1986</text>`;
    [0, 10, 20, 30, 40].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v} $</text>`; });
    PETROLE.forEach((v, i) => { s += `<rect x="${X(i) - 11}" y="${Y(v)}" width="22" height="${Y(0) - Y(v)}" rx="2" style="fill:${i >= 4 && i <= 15 ? "var(--serial)" : "var(--gold)"}; opacity:.8"><title>${1970 + i} : ${nb(v.toFixed(2))} dollars</title></rect>`; if (i % 2 === 0) s += `<text x="${X(i)}" y="${Y(0) + 16}" text-anchor="middle" ${M}>${1970 + i}</text>`; });
    s += `<text x="${X(4)}" y="${Y(11.58) - 26}" text-anchor="middle" style="fill:var(--ink); font:600 11px Geist, sans-serif">premier choc</text><text x="${X(4)}" y="${Y(11.58) - 12}" text-anchor="middle" ${S}>prix × 3,5 (1973-1974)</text>`;
    s += `<text x="${X(10)}" y="${Y(36.83) - 22}" text-anchor="middle" style="fill:var(--ink); font:600 11px Geist, sans-serif">second choc</text><text x="${X(10)}" y="${Y(36.83) - 8}" text-anchor="middle" ${S}>prix × 2,6 (1978-1980)</text>`;
    s += `<text x="${X(16) + 11}" y="${Y(27.56) - 8}" text-anchor="end" ${S}>contre-choc</text>`;
    s += `<text x="${R}" y="322" text-anchor="end" ${M}>dollars courants par baril, moyenne annuelle</text>`;
    return s;
  })(), "En dollars de l’époque. Le prix moyen est multiplié par trois et demi entre 1973 et 1974, puis par deux et demi entre 1978 et 1980, avant de s’effondrer en 1986. Arabian Light jusqu’en 1983, Brent ensuite, d’après la Statistical Review of World Energy (Energy Institute, anciennement BP).", "Graphique en barres : le baril passe d’environ 2 dollars en 1970 à 11,6 en 1974, puis à près de 37 en 1980, avant de retomber à 14 en 1986.");

  /* =====================================================================
     Figure 4. La courbe de Phillips se dérègle (États-Unis)
     ===================================================================== */
  const PHIL = [[1961, 6.7, 1.0], [1962, 5.5, 1.0], [1963, 5.7, 1.3], [1964, 5.2, 1.3], [1965, 4.5, 1.6], [1966, 3.8, 2.9], [1967, 3.8, 3.1], [1968, 3.6, 4.2], [1969, 3.5, 5.5], [1970, 4.9, 5.7], [1971, 5.9, 4.4], [1972, 5.6, 3.2], [1973, 4.9, 6.2], [1974, 5.6, 11.0], [1975, 8.5, 9.1], [1976, 7.7, 5.8], [1977, 7.1, 6.5], [1978, 6.1, 7.6], [1979, 5.8, 11.3], [1980, 7.1, 13.5], [1981, 7.6, 10.3], [1982, 9.7, 6.2], [1983, 9.6, 3.2]];
  const figPhillips = fig(372, (() => {
    const L = 70, R = 600, X = (u) => L + (u - 3) * (R - L) / 7.5, Y = (p) => 320 - p * 20;
    let s = `<text x="20" y="24" ${T}>Chômage et inflation aux États-Unis, 1961-1983</text>`;
    for (let p = 0; p <= 12; p += 2) s += `<line x1="${L}" y1="${Y(p)}" x2="${R}" y2="${Y(p)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(p) + 4}" text-anchor="end" ${M}>${p} %</text>`;
    for (let u = 3; u <= 10; u++) s += `<text x="${X(u)}" y="${Y(0) + 16}" text-anchor="middle" ${M}>${u} %</text>`;
    const pts = (a, b) => PHIL.filter(([y]) => y >= a && y <= b).map(([, u, p]) => `${X(u)},${Y(p)}`).join(" ");
    s += `<polyline points="${pts(1961, 1969)}" style="fill:none; stroke:var(--gold); stroke-width:2"/><polyline points="${pts(1969, 1983)}" style="fill:none; stroke:var(--serial); stroke-width:1.6; stroke-dasharray:4 3"/>`;
    PHIL.forEach(([y, u, p]) => { const c = y <= 1969 ? "var(--gold)" : "var(--serial)"; s += `<circle cx="${X(u)}" cy="${Y(p)}" r="3.5" style="fill:${c}"><title>${y} : chômage ${nb(u)} %, inflation ${nb(p)} %</title></circle>`; if ([1961, 1969, 1974, 1975, 1980, 1982, 1983].includes(y)) s += `<text x="${X(u) + 6}" y="${Y(p) - 5}" style="fill:var(--ink); font:500 10.5px Geist, sans-serif">${y}</text>`; });
    s += `<text x="${X(6.2)}" y="${Y(2.2)}" ${S}>années 1960 : moins de chômage, plus d’inflation</text>`;
    s += `<text x="${X(8.2)}" y="${Y(12)}" ${S}>années 1970 : les deux à la fois</text>`;
    s += `<text x="${R}" y="${Y(0) + 34}" text-anchor="end" ${M}>taux de chômage →</text><text x="${L + 6}" y="48" ${M}>inflation ↑</text>`;
    return s;
  })(), "Dans les années 1960, les points dessinent une courbe de Phillips classique, où moins de chômage va avec plus d’inflation. Dans les années 1970, chômage et inflation montent ensemble. Moyennes annuelles du taux de chômage et de la hausse de l’indice des prix à la consommation, d’après le Bureau of Labor Statistics.", "Nuage de points : de 1961 à 1969, le chômage baisse de 6,7 à 3,5 % pendant que l’inflation monte de 1 à 5,5 % ; ensuite, les points partent vers le haut et la droite, jusqu’à 13,5 % d’inflation avec 7 % de chômage en 1980.");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["trente-glorieuses"] = {
    auteurs: ["keynes", "friedman", "aglietta", "lucas", "solow"],
    notions: ["courbe-phillips", "stagflation", "anticipations-rationnelles", "modele-solow", "mode-regulation"],
    liens: { questions: ["monnaie", "etat"], crises: [], lab: 5, tournants: ["bretton-woods", "plan-marshall", "thatcher-reagan", "dette-1982"] },
    quiz: { theme: "monnaie", quiz: [
      { q: "Pourquoi l’Europe et le Japon ont-ils crû bien plus vite que les États-Unis de 1950 à 1973 ?", o: ["Ils ont inventé plus de techniques nouvelles que les Américains", "L’aide du plan Marshall a financé l’essentiel de leurs investissements", "Ils rattrapaient leur retard en adoptant des techniques déjà connues", "Ils ont fermé leurs frontières aux produits américains"], c: 2,
        e: "Partis de plus bas, ils pouvaient copier les machines et l’organisation américaines et faire passer des millions de paysans vers l’industrie. C’est le rattrapage. L’aide du plan Marshall a compté, mais elle n’a financé qu’une part limitée des investissements européens, et le Japon n’en a pas reçu. Les frontières s’ouvraient au contraire, avec le GATT et le Marché commun." },
      { q: "Qu’appelle-t-on stagflation, comme en 1974-1975 ?", o: ["Une baisse des prix accompagnée d’un fort chômage", "Une croissance rapide avec des prix stables", "Une inflation élevée en même temps qu’une production qui recule", "Une hausse des prix limitée au seul secteur de l’énergie"], c: 2,
        e: "Le mot réunit stagnation et inflation. Jusque-là, on pensait que l’inflation allait avec une économie en surchauffe et un chômage bas. En 1974-1975, la production recule, le chômage monte et l’inflation dépasse pourtant 10 % dans plusieurs pays." },
      { q: "Pourquoi un choc pétrolier fait-il monter à la fois les prix et le chômage ?", o: ["Il pousse les banques centrales à baisser leurs taux", "Il fait augmenter la demande de biens de consommation", "Il rend les produits importés moins chers", "Il renchérit tous les coûts de production"], c: 3,
        e: "C’est un choc d’offre, qui renchérit au contraire les importations. L’énergie entre dans presque tout ce qu’on produit. Quand elle renchérit, les coûts montent, les prix aussi, et les entreprises produisent moins. Une partie du revenu part aussi vers les pays exportateurs de pétrole, ce qui réduit la demande intérieure." },
      { q: "Que prédisait Milton Friedman en 1968 au sujet de la courbe de Phillips ?", o: ["À long terme, plus d’inflation ne réduit pas durablement le chômage", "Plus d’inflation fait baisser le chômage de façon permanente", "Le chômage ne dépend que du prix du pétrole", "L’inflation disparaît d’elle-même quand le chômage monte"], c: 0,
        e: "Selon Friedman, et Edmund Phelps à la même époque, les salariés finissent par prévoir l’inflation et réclament des salaires qui en tiennent compte. Le chômage revient alors à son taux naturel, avec une inflation plus forte. Les années 1970 ont semblé lui donner raison." },
      { q: "Comment la Suisse a-t-elle évité un chômage massif lors de la récession de 1975 ?", o: ["Elle a laissé sa monnaie baisser fortement pour exporter davantage", "Elle a nationalisé ses grandes entreprises industrielles", "Elle a interdit les licenciements pendant deux ans", "Beaucoup de travailleurs étrangers ont dû quitter le pays"], c: 3,
        e: "La production suisse recule fortement en 1975, mais le chômage officiel reste très bas. Une grande partie des emplois perdus étaient occupés par des travailleurs étrangers, dont les permis n’ont pas été renouvelés et qui sont repartis. Le franc, lui, s’est fortement apprécié, ce qui a pesé sur les exportations." }
    ]},
    html: `
${essentiel([
  "De la fin des années 1940 au début des années 1970, l’Europe de l’Ouest et le Japon vivent la croissance la plus rapide de leur histoire, de l’ordre de 4 à 8 % par habitant et par an. L’économiste Jean Fourastié a appelé cette période les « Trente Glorieuses ».",
  "Plusieurs moteurs se combinent : le rattrapage des États-Unis, l’exode rural, la production en grande série, des salaires qui montent avec la productivité, l’ouverture des échanges, l’État-providence et un pétrole bon marché.",
  "Au tournant des années 1970, pourtant, la machine ralentit. La productivité progresse moins vite, l’inflation monte et le système de Bretton Woods s’effondre.",
  "Les chocs pétroliers de 1973 et 1979 multiplient le prix du pétrole par dix en sept ans. Ils provoquent la stagflation, chômage et inflation à la fois, que les politiques keynésiennes de l’époque ne savent pas traiter.",
  "Les idées basculent à leur tour. La courbe de Phillips se dérègle, le monétarisme gagne du terrain et les banques centrales font de la lutte contre l’inflation leur priorité, ce qui ouvre la voie aux années 1980."
])}

<h3>Des années de croissance sans pareille</h3>
<p>Prenons deux villages, Madère et Cessac. Le premier est pauvre et agricole, sans eau courante, avec beaucoup d’enfants qui meurent jeunes ; le second est prospère, avec des voitures, des machines à laver et des emplois dans les bureaux. L’économiste français Jean Fourastié les compare en 1979 dans un livre au titre devenu célèbre, <i>Les Trente Glorieuses, ou la révolution invisible de 1946 à 1975</i>. Coup de théâtre à la fin du livre : il s’agit du même village, Douelle, dans le Lot, en 1946 et en 1975.</p>
<p>En une génération, la vie quotidienne a donc changé plus qu’en un siècle. De 1950 à 1973, le <dfn data-g="pib">PIB</dfn> par habitant augmente en moyenne d’environ 4 % par an en Europe de l’Ouest et de 8 % au Japon, selon les calculs de l’historien de l’économie Angus Maddison. À ce rythme, le niveau de vie double en dix-huit ans en Europe et en neuf ans au Japon. En d’autres termes, un enfant européen né en 1950 vit, à sa majorité, dans un pays à peu près deux fois plus riche. Les États-Unis, eux, sont déjà très riches et croissent moins vite, d’environ 2,5 % par habitant et par an.</p>
<p>L’expression vient de France, mais le phénomène est général. Les Allemands parlent de miracle économique, le <i>Wirtschaftswunder</i>, les Italiens de miracle italien. En Suisse, épargnée par la guerre, la croissance est elle aussi très forte, au point que le pays, pour faire tourner ses usines, fait appel à des centaines de milliers de travailleurs étrangers, venus surtout d’Italie puis d’Espagne.</p>
<p>Le chômage, lui, est très bas. Dans les années 1960, en France, en Allemagne de l’Ouest ou en Suisse, il reste presque toujours sous 3 %, parfois sous 1 %. On parle alors de plein emploi. L’<dfn data-g="inflation">inflation</dfn>, souvent de 3 à 5 % par an, fait certes partie du paysage, mais elle ne semble pas menacer la croissance.</p>
${figCroissance}

<h3>Les moteurs de la croissance, pas à pas</h3>
<h4>Rattraper l’Amérique</h4>
<p>En 1950, un travailleur européen produit en moyenne moins de la moitié de ce que produit un travailleur américain. Paradoxalement, ce retard est une chance. Les Européens et les Japonais n’ont pas à inventer les techniques, puisqu’ils peuvent copier les machines, les méthodes de travail et l’organisation des entreprises américaines. Les missions de productivité du plan Marshall en sont un exemple (voir le grand tournant <a href="#t-plan-marshall">sur le plan Marshall</a>). C’est le <dfn data-g="rattrapage">rattrapage</dfn>.</p>
<p>Mais pourquoi un pays en retard croît-il plus vite ? Le <a href="#c-modele-solow">modèle de Solow</a> l’explique ainsi : quand les machines sont rares, chaque nouvelle machine rapporte beaucoup, et plus le pays s’équipe, plus ce rendement baisse. La croissance ralentit donc à mesure que le retard se comble.</p>
<p>Le retard ne suffit pourtant pas. L’économiste Moses Abramovitz a précisé en 1986 qu’un pays ne rattrape son retard que s’il a les « capacités sociales » pour le faire, c’est-à-dire une population instruite, des entreprises bien organisées et des institutions stables. L’Europe et le Japon les avaient.</p>
<h4>Quitter la terre</h4>
<p>En 1950, une grande partie de la population vit encore de l’agriculture, environ un tiers en France et plus de 40 % en Italie. Or, la <dfn data-g="productivite">productivité</dfn> d’un paysan est faible, et quand il part travailler à l’usine, il produit beaucoup plus. Cet <dfn data-g="exode-rural">exode rural</dfn> fait gagner de la croissance au pays entier, même si rien ne change dans les usines. Dans le même temps, les tracteurs et les engrais font monter la production agricole avec beaucoup moins de bras.</p>
<h4>Produire en masse, consommer en masse</h4>
<p>Les usines adoptent le travail à la chaîne et la production en grande série, inventés aux États-Unis avant la guerre, et les coûts baissent. Les syndicats, puissants, obtiennent que les salaires montent avec la productivité. En France, le salaire minimum est créé en 1950 et suit la croissance à partir de 1970. Dès lors, les ouvriers peuvent s’offrir une voiture, un réfrigérateur, une télévision, et leurs achats font tourner les usines. La boucle est bouclée.</p>
<p>Les économistes de l’école de la régulation, comme <a href="#eco-aglietta">Michel Aglietta</a>, appellent cette organisation le <dfn data-g="fordisme">fordisme</dfn>, du nom d’Henry Ford. Avec la « journée à 5 dollars » de 1914, il disait vouloir payer ses ouvriers assez pour qu’ils achètent ses voitures ; les historiens, eux, y voient surtout un moyen de retenir une main-d’œuvre qui changeait sans cesse d’usine.</p>
<p>Pour les régulationnistes, la croissance d’après-guerre repose sur un compromis entre patrons et salariés. Les salariés acceptent le travail à la chaîne et l’autorité des cadres. En échange, ils reçoivent leur part des gains de productivité.</p>
${figCercle}
<h4>Un État qui soutient la demande et protège</h4>
<p>Après la crise des années 1930 et la guerre, les gouvernements adoptent les idées de <a href="#eco-keynes">Keynes</a> et se donnent pour objectif le plein emploi. Quand l’activité ralentit, ils augmentent les dépenses publiques ou baissent les impôts pour soutenir la <dfn data-g="demande-globale">demande globale</dfn> ; quand elle s’emballe, ils donnent un coup de frein.</p>
<p>Ils bâtissent aussi l’<dfn data-g="etat-providence">État-providence</dfn>. La Sécurité sociale française naît en 1945, le service national de santé britannique en 1948, l’AVS suisse en 1948. Ces assurances protègent contre la maladie et la vieillesse, mais elles ont aussi un effet économique auquel on pense moins : en rendant les revenus plus stables, elles soutiennent la consommation même en cas de ralentissement.</p>
<p>En France, l’État joue un rôle encore plus direct. Il nationalise en 1945 et 1946 les houillères, l’électricité, le gaz, une partie des banques et Renault, tandis que le Commissariat général du Plan, dirigé d’abord par Jean Monnet, fixe des objectifs d’investissement pour les grands secteurs.</p>
<h4>Des échanges ouverts et un pétrole bon marché</h4>
<p>Le système de Bretton Woods assure des taux de change stables (voir le grand tournant <a href="#t-bretton-woods">sur Bretton Woods</a>). Le GATT, signé en 1947, fait baisser les droits de douane cycle après cycle, et en 1957, le traité de Rome crée le Marché commun entre six pays européens. Le commerce mondial augmente alors plus vite que la production.</p>
<p>Enfin, l’énergie ne coûte presque rien. Le pétrole du Moyen-Orient remplace peu à peu le charbon, et en 1970, un <dfn data-g="baril">baril</dfn> de pétrole brut coûte moins de 2 dollars. C’est lui qui nourrit l’automobile, la chimie et le chauffage au mazout. Ce moteur se révélera aussi un point faible.</p>

<h3>Les ombres des Trente Glorieuses</h3>
<p>Glorieuses, mais pour qui ? La période ne l’est pas pour tout le monde. Les travailleurs immigrés, qui occupent les emplois les plus durs, sont souvent mal logés. En France, des bidonvilles existent encore à la périphérie des grandes villes dans les années 1960 ; en Suisse, les saisonniers n’ont pas le droit de faire venir leur famille. Quant aux femmes, nombreuses à entrer dans le salariat, elles restent moins payées que les hommes et souvent cantonnées aux emplois moins qualifiés.</p>
<p>La croissance a aussi un coût pour l’environnement. Les villes s’étendent, les rivières sont polluées et la consommation d’énergie explose. En 1972, un rapport rédigé pour le Club de Rome par une équipe du MIT, <i>Halte à la croissance ?</i> (en anglais <i>The Limits to Growth</i>), lance un avertissement : si la population et la production continuent de croître au même rythme, elles se heurteront aux limites des ressources et de l’environnement. Plus tard, des historiens retourneront la formule de Fourastié en parlant de « Trente Pollueuses ».</p>

<h3>1968-1973, la machine s’enraye</h3>
<p>On pense d’abord au pétrole. Pourtant, avant même le choc pétrolier, trois signes montrent que le cercle vertueux s’essouffle.</p>
<p><b>La productivité ralentit.</b> À mesure que l’Europe et le Japon rattrapent les États-Unis, il y a moins de techniques à copier. L’exode rural, lui aussi, touche à sa fin. Les gains de productivité commencent ainsi à ralentir dans plusieurs pays dès la fin des années 1960.</p>
<p><b>Les salaires et les profits se disputent le gâteau.</b> Les salariés, habitués à des hausses régulières, en réclament davantage. Les grèves se multiplient, en mai 1968 en France, à l’« automne chaud » de 1969 en Italie. Les salaires se mettent à monter plus vite que la productivité, et les profits des entreprises baissent dans plusieurs pays.</p>
<p><b>L’inflation s’installe.</b> Aux États-Unis, la guerre du Vietnam et les programmes sociaux sont financés en partie par la création monétaire, et l’inflation américaine passe de 1 % au début des années 1960 à près de 6 % en 1970. Le problème, c’est que le système de changes fixes la transmet aux autres pays. Pour garder leur monnaie au même cours face au dollar, leurs banques centrales doivent en effet acheter les dollars qui affluent, en créant leur propre monnaie.</p>
<p>Le 15 août 1971, Richard Nixon suspend la convertibilité du dollar en or. Les États-Unis cessent ainsi d’échanger contre de l’or, à un prix fixe, les dollars que leur présentent les banques centrales étrangères. En 1973, les grandes monnaies flottent, c’est-à-dire que leur cours n’est plus fixé et varie chaque jour selon l’offre et la demande. Bretton Woods est mort.</p>

<h3>1973 et 1979, les deux chocs pétroliers</h3>
<p>Le 6 octobre 1973, l’Égypte et la Syrie attaquent Israël. C’est la guerre du Kippour. Les pays arabes exportateurs de pétrole décident de réduire leur production et décrètent un embargo contre les États-Unis et les Pays-Bas, qui soutiennent Israël, tandis que l’<dfn data-g="opep">OPEP</dfn> relève fortement le prix de référence de son pétrole. En quelques mois, le prix du baril est multiplié par quatre, d’environ 3 dollars à près de 12 dollars. Le graphique ci-dessous, qui donne des moyennes annuelles, montre une hausse un peu plus faible, de 3,3 à 11,6 dollars.</p>
<p>Le choc n’est pourtant pas seulement politique. Les pays producteurs voyaient depuis des années la valeur de leurs recettes rongée par l’inflation et la baisse du dollar. Ils reprennent le contrôle de leurs gisements, jusque-là exploités par de grandes compagnies occidentales, et entendent bien en tirer un meilleur prix.</p>
<p>En Europe, on organise des dimanches sans voiture et on limite l’éclairage public. La Suisse en décrète trois, en novembre et décembre 1973. En France, un slogan devient célèbre, « En France, on n’a pas de pétrole, mais on a des idées », et le pays mise alors sur un vaste programme de centrales nucléaires.</p>
<p>Le second choc suit la révolution iranienne de 1979, puis le début de la guerre entre l’Iran et l’Irak en 1980. La production de ces deux grands pays exportateurs s’effondre, et le prix du baril passe d’environ 14 dollars en 1978 à près de 37 dollars en 1980, soit plus du double.</p>
${figPetrole}
<h4>Pourquoi un choc pétrolier fait si mal</h4>
<p>Comment le prix d’un seul produit peut-il faire trembler une économie entière ? Un choc pétrolier frappe de deux façons, et les salaires amplifient le coup.</p>
<p><b>C’est d’abord un choc d’offre.</b> Le pétrole entre dans presque tout ce qu’on produit, l’électricité, le transport, le plastique, les engrais. Quand il renchérit, tous les coûts montent, et les entreprises augmentent leurs prix tout en produisant moins. C’est un <dfn data-g="choc-offre">choc d’offre</dfn>, qui fait monter les prix et baisser la production à la fois.</p>
<p><b>C’est aussi un prélèvement sur le revenu.</b> Les pays importateurs doivent payer beaucoup plus cher le même pétrole, autrement dit leurs <dfn data-g="termes-echange">termes de l’échange</dfn> se dégradent. Une partie de leur revenu part vers les pays producteurs, qui ne peuvent pas tout dépenser tout de suite, si bien que la demande baisse dans les pays importateurs.</p>
<p><b>Les salaires transmettent le choc.</b> Dans les années 1970, beaucoup de salaires sont protégés par l’<dfn data-g="indexation">indexation</dfn>, c’est-à-dire qu’ils suivent automatiquement les prix. Quand le pétrole fait monter les prix, les salaires montent aussi, puis les prix de nouveau. C’est ainsi que le choc pétrolier, au départ ponctuel, se transforme en spirale prix-salaires.</p>
<p>Le résultat est inédit. En 1974 et 1975, la production recule dans la plupart des pays riches, le chômage monte, et l’inflation dépasse 10 % aux États-Unis, en France, en Italie, au Royaume-Uni et au Japon. Un mot, apparu au Royaume-Uni dès 1965, se répand pour décrire cette situation : la <dfn data-g="stagflation">stagflation</dfn>.</p>
<p>Les gouvernements sont alors pris dans un dilemme. S’ils relancent la demande pour sauver les emplois, ils ajoutent de l’inflation à l’inflation ; s’ils freinent pour casser les prix, ils aggravent le chômage. Il faut dire que les outils keynésiens, pensés pour une crise où la demande manque, ne permettent pas de régler les deux problèmes à la fois.</p>
<p>La Suisse est l’un des pays les plus touchés. Sa production recule fortement en 1975, et plus de 300 000 emplois, environ un sur dix, disparaissent de 1973 à 1976. Le chômage officiel reste cependant très bas. Où sont donc passés les chômeurs ? Beaucoup de travailleurs étrangers, dont le permis n’est pas renouvelé, quittent le pays, et l’assurance chômage ne devient obligatoire qu’en 1977. On a parlé d’« exportation du chômage ».</p>

<h3>La courbe de Phillips se dérègle</h3>
<p>En 1958, l’économiste néo-zélandais Alban William Phillips avait montré qu’au Royaume-Uni, sur près d’un siècle, les salaires montaient plus vite quand le chômage était bas. En 1960, les Américains Paul Samuelson et <a href="#eco-solow">Robert Solow</a> en tirent une règle pour la politique économique, une sorte de menu où un gouvernement pourrait choisir entre un peu plus d’inflation et un peu moins de chômage. C’est la <dfn data-g="courbe-phillips">courbe de Phillips</dfn>.</p>
<p>Le menu est tentant. En 1967 et 1968, cependant, <a href="#eco-friedman">Milton Friedman</a> et Edmund Phelps contestent cette idée. Selon eux, le choix n’existe qu’à court terme : si l’inflation monte durablement, les salariés finissent par la prévoir et réclament des hausses de salaire qui en tiennent compte. Les économistes parlent d’<dfn data-g="anticipations">anticipations</dfn>. Le chômage revient alors à son niveau de départ, que Friedman appelle le taux naturel, celui qui subsiste même quand l’économie tourne normalement, le temps que les gens changent d’emploi ou que leurs compétences trouvent preneur. L’inflation, elle, est désormais plus forte.</p>
<p>Prenons un exemple. La banque centrale crée plus de monnaie et les prix montent de 5 %. La première année, les salaires ne suivent pas tout de suite, le travail devient meilleur marché pour les entreprises, et elles embauchent. L’année suivante, les salariés s’attendent à 5 % d’inflation et obtiennent 5 % de plus. Le coût du travail revient à son niveau de départ, les embauches supplémentaires disparaissent, et seule l’inflation reste. Pour garder le chômage plus bas, il faudrait donc, selon ce raisonnement, une inflation toujours plus forte.</p>
<p>Les années 1970 semblent leur donner raison. Aux États-Unis, chômage et inflation montent ensemble, et les gouvernements qui relancent la demande pour combattre le chômage obtiennent surtout plus d’inflation.</p>
${figPhillips}
<p>Au cours des années 1970, <a href="#eco-lucas">Robert Lucas</a>, avec Thomas Sargent et Neil Wallace, va plus loin. Il applique à la macroéconomie l’hypothèse des <a href="#c-anticipations-rationnelles">anticipations rationnelles</a>, proposée par John Muth en 1961. Si les gens comprennent la politique du gouvernement, ils en tiennent compte tout de suite, et une relance prévisible ne trompe personne, même à court terme. Cette idée, très discutée, transforme la recherche en macroéconomie.</p>

<h3>Des réponses différentes selon les pays</h3>
<p><b>Relancer, puis freiner.</b> Après le premier choc, beaucoup de gouvernements relancent la demande, comme on le faisait depuis 1945. En France, le gouvernement Chirac lance un plan de relance en 1975, mais l’inflation reste forte et le déficit commercial se creuse. En 1976, Raymond Barre, nouveau Premier ministre, change de cap et donne la priorité à la lutte contre l’inflation.</p>
<p><b>La rigueur monétaire allemande et suisse.</b> L’Allemagne de l’Ouest et la Suisse choisissent tôt une autre voie. Dès 1974 et 1975, leurs banques centrales annoncent chaque année un objectif de croissance de la <dfn data-g="masse-monetaire">masse monétaire</dfn>, comme le recommande Friedman. L’inflation y redescend plus vite qu’ailleurs, sous 5 % dès 1976 dans les deux pays. Mais il y a un revers de la médaille : le deutsche mark et le franc suisse s’apprécient fortement, c’est-à-dire qu’ils gagnent de la valeur face aux autres monnaies, ce qui pèse sur les exportations des deux pays.</p>
<p><b>Le Japon s’adapte.</b> Très dépendant du pétrole importé, le Japon souffre beaucoup en 1974. Ses entreprises réagissent en économisant l’énergie et en se tournant vers l’électronique et l’automobile de petite cylindrée. Lors du second choc, l’inflation japonaise monte bien moins qu’en 1974, notamment parce que les syndicats acceptent des hausses de salaire modérées.</p>
<p><b>Le choc Volcker.</b> Aux États-Unis, l’inflation atteint 13,5 % en 1980. En octobre 1979, le nouveau président de la Réserve fédérale, Paul Volcker, change de politique et laisse les <dfn data-g="taux-interet">taux d’intérêt</dfn> monter jusqu’à près de 20 %. Le remède est amer. La récession de 1981-1982 est sévère et le chômage dépasse 10 % à la fin de 1982, mais l’inflation tombe à environ 3 % en 1983. Ce choix ouvre la décennie des révolutions conservatrices (voir le grand tournant <a href="#t-thatcher-reagan">sur Thatcher et Reagan</a>).</p>
<p><b>Les pétrodollars.</b> Que faire de tant d’argent ? Les pays producteurs déposent une grande partie de leurs nouvelles recettes dans les banques occidentales, qui les prêtent à leur tour, souvent à des pays d’Amérique latine. Quand les taux d’intérêt américains s’envolent en 1980-1981, ces pays ne peuvent plus payer. En 1982, le Mexique se déclare en défaut de paiement, ce qui ouvre la crise de la dette.</p>
<p>Le prix du pétrole retombe en 1986, quand l’Arabie saoudite augmente sa production, et c’est le contre-choc pétrolier. Mais la croissance d’avant 1973 ne revient pas. En Europe, le chômage reste durablement élevé.</p>

<h3>Ce qu’en disent les économistes aujourd’hui</h3>
<p>Pourquoi la croissance rapide s’est-elle arrêtée ? Les économistes mettent l’accent sur des causes différentes, qui ne s’excluent pas.</p>
<p><b>La fin du rattrapage.</b> Pour beaucoup d’économistes, le ralentissement était inévitable. Les Trente Glorieuses étaient une période exceptionnelle de rattrapage, et une fois le retard sur les États-Unis comblé, la croissance européenne devait rejoindre celle des pays les plus avancés, plus lente. Les chocs pétroliers ont précipité un ralentissement déjà en cours. L’économiste américain Robert Gordon souligne aussi que les grandes inventions de la fin du XIXe siècle, l’électricité, le moteur à explosion ou la chimie, avaient fini de transformer l’économie.</p>
<p><b>Les erreurs de politique monétaire.</b> Pour les <dfn data-g="monetarisme">monétaristes</dfn>, dans la lignée de Friedman, la grande inflation des années 1970 vient d’abord de banques centrales trop accommodantes, qui ont cru pouvoir acheter durablement moins de chômage avec plus d’inflation. Le pétrole, à leurs yeux, a aggravé une inflation qui était déjà là. Les pays qui ont tenu leur monnaie, comme l’Allemagne et la Suisse, ont mieux maîtrisé l’inflation.</p>
<p><b>La crise d’un modèle.</b> Pour l’école de la régulation, autour d’Aglietta, de Robert Boyer et d’Alain Lipietz, ce qui s’est épuisé, c’est le compromis fordiste lui-même. Les gains de productivité ne suffisaient plus à payer à la fois la hausse des salaires et les profits, tandis que la mondialisation et les changes flottants rendaient plus difficile une politique de demande menée dans un seul pays.</p>
<p><b>Les keynésiens.</b> Les keynésiens reconnaissent que la courbe de Phillips simple était fausse et ont intégré les anticipations. Mais ils soulignent qu’un choc d’offre comme celui de 1973 n’a pas de remède indolore : lutter contre l’inflation coûte du chômage, et soutenir l’emploi coûte de l’inflation. Pour eux, le chômage de masse des années 1980 en Europe a montré aussi les limites des politiques purement monétaires.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste ouvert"], [
  ["La croissance rapide de 1950 à 1973 a été surtout un rattrapage des États-Unis, et elle a ralenti partout après 1973.", "Une croissance aussi rapide pourrait-elle revenir en Europe, ou était-elle un épisode unique ?"],
  ["Un choc pétrolier fait monter à la fois les prix et le chômage. La courbe de Phillips simple ne permet pas d’acheter durablement moins de chômage avec plus d’inflation.", "Quelle part de l’inflation des années 1970 revient au pétrole, et quelle part aux banques centrales ?"],
  ["Les pays dont la banque centrale a tenu sa monnaie ont mieux maîtrisé l’inflation après 1974.", "La fin du compromis fordiste était-elle inévitable, ou aurait-on pu le réformer ?"]
])}

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["1945-1946", "Nationalisations et Sécurité sociale en France."],
  ["1947", "Accord du GATT. Annonce du plan Marshall."],
  ["1948", "AVS en Suisse, service national de santé au Royaume-Uni."],
  ["1950-1973", "Croissance la plus rapide de l’histoire en Europe de l’Ouest et au Japon."],
  ["1957", "Traité de Rome, naissance du Marché commun."],
  ["1958", "Article d’Alban William Phillips."],
  ["1967-1968", "Friedman et Phelps critiquent la courbe de Phillips. Mai 68 en France."],
  ["15 août 1971", "Les États-Unis suspendent la convertibilité du dollar en or."],
  ["1972", "Rapport du Club de Rome sur les limites à la croissance."],
  ["Mars 1973", "Les grandes monnaies flottent."],
  ["Octobre 1973", "Guerre du Kippour, embargo, le prix du pétrole est multiplié par quatre."],
  ["1974-1975", "Stagflation dans la plupart des pays riches."],
  ["1979", "Révolution iranienne, second choc pétrolier. Paul Volcker à la Réserve fédérale."],
  ["1979", "Jean Fourastié publie <i>Les Trente Glorieuses</i>."],
  ["1980-1982", "Taux d’intérêt record aux États-Unis, récession, inflation maîtrisée."],
  ["Août 1982", "Le Mexique en défaut de paiement. Crise de la dette."],
  ["1986", "Contre-choc pétrolier."]
])}

<h3>S’exercer</h3>
${exo(1, "Le temps du doublement · découverte", `<p>On utilise la règle de 70. Une grandeur qui croît de x % par an double en environ 70 ÷ x années.</p>
<ol><li>De 1950 à 1973, le PIB par habitant croît d’environ 4 % par an en France, 8 % au Japon et 2,5 % aux États-Unis. En combien d’années double-t-il dans chaque pays ?</li><li>De 1973 à 1998, la croissance française tombe à 1,6 % par an. Combien d’années faut-il alors pour doubler le niveau de vie ?</li><li>Par combien le niveau de vie français est-il multiplié en 23 ans, de 1950 à 1973, à 4 % par an ? Utilisez 1,04<sup>23</sup> ≈ 2,46.</li><li>Pourquoi un pays qui part de plus bas peut-il croître plus vite ?</li></ol>`,
`<ol><li>France, 70 ÷ 4 = <b>17,5 ans</b>. Japon, 70 ÷ 8 = <b>8,75 ans</b>, environ 9 ans. États-Unis, 70 ÷ 2,5 = <b>28 ans</b>.</li><li>70 ÷ 1,6 = environ <b>44 ans</b>, plus de deux fois plus longtemps.</li><li>Le niveau de vie est multiplié par environ <b>2,5</b>. En une génération, il fait plus que doubler.</li><li>Il peut copier des techniques déjà connues au lieu de les inventer, et chaque nouvelle machine rapporte beaucoup quand les machines sont rares. Il peut aussi faire passer des travailleurs de l’agriculture vers l’industrie, où ils produisent plus. C’est le rattrapage.</li></ol>`)}
${exo(2, "La facture pétrolière · intermédiaire", `<p>Un pays européen importe chaque année 1 milliard de barils de pétrole. Son PIB vaut 400 milliards de dollars. Le prix du baril passe de 3 dollars en 1973 à 11,6 dollars en 1974. On suppose qu’il importe la même quantité.</p>
<ol><li>Calculez la facture pétrolière avant et après le choc, en milliards de dollars et en pour cent du PIB.</li><li>Quelle part de son PIB le pays transfère-t-il en plus aux pays producteurs ? Pourquoi parle-t-on d’un prélèvement sur son revenu ?</li><li>Les salaires sont indexés sur les prix. Le pétrole fait monter les prix de 4 %. Décrivez ce qui se passe ensuite, étape par étape.</li><li>Donnez deux façons, pour ce pays, de réduire sa facture pétrolière à long terme.</li></ol>`,
`<ol><li>Avant, 1 × 3 = <b>3 milliards</b>, soit 3 ÷ 400 = <b>0,75 %</b> du PIB. Après, 1 × 11,6 = <b>11,6 milliards</b>, soit <b>2,9 %</b> du PIB.</li><li>2,9 − 0,75 = environ <b>2,15 %</b> du PIB. Pour la même quantité de pétrole, le pays doit céder plus de son revenu. Ce revenu va aux pays producteurs au lieu d’être dépensé dans le pays, comme un impôt payé à l’étranger.</li><li>Les prix montent de 4 %. Les salaires indexés montent aussi de 4 %. Les entreprises, dont les coûts salariaux augmentent, relèvent encore leurs prix. Les salaires suivent de nouveau. C’est la spirale prix-salaires, qui transforme un choc ponctuel en inflation durable.</li><li>Économiser l’énergie, avec des voitures plus sobres et des bâtiments mieux isolés. Produire de l’énergie autrement, comme la France avec le nucléaire. Diversifier ses fournisseurs, par exemple avec le pétrole de la mer du Nord.</li></ol>`)}
${exo(3, "Phillips et les anticipations · avancé", `<p>On suppose que l’inflation suit la relation π = π<sup>a</sup> − 0,5 × (u − 5), où π est l’inflation de l’année, π<sup>a</sup> l’inflation prévue et u le taux de chômage en pour cent. Le chiffre 5 joue ici le rôle du taux naturel de chômage. Quand u vaut 5, l’inflation est égale à ce qu’on avait prévu. Les salariés prévoient chaque année l’inflation de l’année précédente. Au départ, l’inflation vaut 2 %.</p>
<ol><li>Le gouvernement veut maintenir le chômage à 3 %. Calculez l’inflation des années 1, 2 et 3. Que constatez-vous ?</li><li>On repart d’une autre situation, avec un chômage de 5 % et une inflation stable de 6 %. Un choc pétrolier ajoute 4 points à l’inflation donnée par la relation, mais seulement l’année où il se produit. Si la banque centrale laisse le chômage à 5 %, que devient l’inflation l’année du choc et l’année suivante ?</li><li>L’inflation atteint 12 %. La banque centrale veut la ramener à 4 %. De combien de points de chômage au-dessus de 5 % faut-il « payer », en tout, sur l’ensemble des années ?</li><li>Selon la théorie des anticipations rationnelles, une banque centrale très crédible pourrait réduire ce coût. Pourquoi ? Que montre l’expérience de Volcker en 1981-1982 ?</li></ol>`,
`<ol><li>Année 1, π = 2 − 0,5 × (3 − 5) = 2 + 1 = <b>3 %</b>. Année 2, π = 3 + 1 = <b>4 %</b>. Année 3, <b>5 %</b>. L’inflation augmente d’un point chaque année. Pour garder le chômage sous son taux naturel, il faut une inflation toujours plus forte. C’est la thèse de Friedman.</li><li>L’année du choc, π = 6 + 4 = <b>10 %</b>. L’année suivante, les salariés prévoient 10 %, et π = <b>10 %</b> même sans nouveau choc. Le choc est devenu permanent, car il est entré dans les anticipations.</li><li>Chaque point de chômage au-dessus de 5 % pendant un an réduit l’inflation de 0,5 point. Pour la réduire de 8 points, il faut 8 ÷ 0,5 = <b>16 points de chômage-années</b>. On additionne les points de chômage en trop de chaque année, par exemple 4 points pendant 4 ans, ou 8 points pendant 2 ans. Le rapport entre ce coût et la baisse de l’inflation, ici 16 ÷ 8 = 2, s’appelle le ratio de sacrifice.</li><li>Si les salariés et les entreprises croient tout de suite à la baisse de l’inflation, ils modèrent leurs salaires et leurs prix sans attendre, et la désinflation coûte moins de chômage. En 1981-1982, la désinflation américaine a été rapide, mais le chômage a dépassé 10 %. La crédibilité ne s’est pas imposée du jour au lendemain, ce qui donne un argument aux deux camps.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-mo2-phillips">sur la courbe de Phillips</a>, <a href="#ex-cr2-regle-70">sur la règle de 70</a> et <a href="#ex-cr2-convergence">sur la convergence</a>, ainsi que le simulateur de la planche à billets, prolongent ce sujet.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Jean Fourastié, <i>Les Trente Glorieuses, ou la révolution invisible de 1946 à 1975</i>, Fayard, 1979.</li>
<li>Angus Maddison, <i>The World Economy: A Millennial Perspective</i>, OCDE, 2001.</li>
<li>Barry Eichengreen, <i>The European Economy since 1945: Coordinated Capitalism and Beyond</i>, Princeton University Press, 2007.</li>
<li>Moses Abramovitz, « Catching Up, Forging Ahead, and Falling Behind », <i>Journal of Economic History</i>, vol. 46, n° 2, 1986.</li>
<li>Michel Aglietta, <i>Régulation et crises du capitalisme</i>, Calmann-Lévy, 1976 ; Robert Boyer, <i>Théorie de la régulation</i>, La Découverte, 2004.</li>
<li>A. W. Phillips, « The Relation between Unemployment and the Rate of Change of Money Wage Rates in the United Kingdom, 1861-1957 », <i>Economica</i>, vol. 25, n° 100, 1958.</li>
<li>Paul A. Samuelson et Robert M. Solow, « Analytical Aspects of Anti-Inflation Policy », <i>American Economic Review</i>, vol. 50, n° 2, 1960.</li>
<li>Milton Friedman, « The Role of Monetary Policy », <i>American Economic Review</i>, vol. 58, n° 1, 1968 ; Edmund S. Phelps, « Phillips Curves, Expectations of Inflation and Optimal Unemployment over Time », <i>Economica</i>, vol. 34, n° 135, 1967, et « Money-Wage Dynamics and Labor-Market Equilibrium », <i>Journal of Political Economy</i>, vol. 76, n° 4, 1968.</li>
<li>John F. Muth, « Rational Expectations and the Theory of Price Movements », <i>Econometrica</i>, vol. 29, n° 3, 1961.</li>
<li>Daniel M. G. Raff et Lawrence H. Summers, « Did Henry Ford Pay Efficiency Wages? », <i>Journal of Labor Economics</i>, vol. 5, n° 4, 1987.</li>
<li>Robert J. Gordon, <i>The Rise and Fall of American Growth</i>, Princeton University Press, 2016.</li>
<li>Donella H. Meadows et al., <i>The Limits to Growth</i>, Universe Books, 1972.</li>
<li>Céline Pessis, Sezin Topçu et Christophe Bonneuil (dir.), <i>Une autre histoire des « Trente Glorieuses »</i>, La Découverte, 2013.</li>
<li>Energy Institute, <i>Statistical Review of World Energy</i>, série historique des prix du pétrole brut (${src("https://www.energyinst.org/statistical-review", "lire")}).</li>
<li>Bureau of Labor Statistics, taux de chômage et indice des prix à la consommation, moyennes annuelles (${src("https://www.bls.gov/", "lire")}).</li>
<li>Federal Reserve History, « The Great Inflation » et « Oil Shock of 1973-74 » (${src("https://www.federalreservehistory.org/essays/great-inflation", "lire")}).</li>
</ul>

${retenir([
  "De 1950 à 1973, l’Europe de l’Ouest et le Japon connaissent la croissance la plus rapide de leur histoire, surtout parce qu’ils rattrapent les États-Unis.",
  "Le cercle vertueux d’après-guerre associe production en grande série, hausse des salaires avec la productivité, consommation de masse, État-providence, échanges ouverts et pétrole bon marché.",
  "Dès la fin des années 1960, cependant, la productivité ralentit, l’inflation monte et Bretton Woods s’effondre.",
  "Les chocs pétroliers de 1973 et 1979 sont des chocs d’offre, qui font monter à la fois les prix et le chômage. C’est la stagflation.",
  "La courbe de Phillips simple ne résiste pas aux années 1970. Les anticipations d’inflation comptent, et les banques centrales font de la stabilité des prix leur priorité."
], `les notions <a href="#c-courbe-phillips">courbe de Phillips</a>, <a href="#c-stagflation">stagflation</a>, <a href="#c-anticipations-rationnelles">anticipations rationnelles</a>, <a href="#c-modele-solow">modèle de Solow</a> et <a href="#c-mode-regulation">mode de régulation</a>, et les grands tournants <a href="#t-bretton-woods">sur Bretton Woods</a>, <a href="#t-plan-marshall">sur le plan Marshall</a> et <a href="#t-thatcher-reagan">sur Thatcher et Reagan</a>.`)}
`
  };
})();
