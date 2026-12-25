/* Œconomia, grands tournants : la révolution conservatrice, Thatcher, Reagan et le tournant libéral (1979-1990) (11.12.2026).
   Sujet complet, chargé à la demande (table TOURNANTS de chargement.js). Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (n° 77). */
(function () {
  const { T, S, M, fig, arrow } = OEC.pfx;
  const essentiel = (pts) => `<div class="essentiel"><span>L’essentiel</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const exo = (n, titre, enonce, corrige) => `<div class="exo-t"><b class="exo-n">Exercice ${n} · ${titre}</b>${enonce}<details class="corrige"><summary>Voir le corrigé</summary>${corrige}</details></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const nb = (v) => String(v).replace(".", ",");

  /* Glossaire de secours (chaque sujet garde ses propres définitions, car il peut être ouvert seul) */
  const G = OEC.glossaire = OEC.glossaire || {};
  const g = (k, nom, def) => { if (!G[k]) G[k] = [nom, def]; };
  g("pib", "PIB", "Produit intérieur brut. Valeur de tout ce qu’un pays produit en une année. On l’utilise pour mesurer la taille d’une économie et comparer des dépenses entre elles.");
  g("inflation", "Inflation", "Hausse générale et durable des prix. Avec la même somme d’argent, on achète moins de choses.");
  g("stagflation", "Stagflation", "Situation où la production stagne ou recule et où le chômage monte, alors que l’inflation reste forte. Le mot réunit stagnation et inflation.");
  g("taux-chomage", "Taux de chômage", "Part des personnes sans emploi qui en cherchent un, dans la population active (ceux qui ont un emploi ou en cherchent un).");
  g("masse-monetaire", "Masse monétaire", "Quantité totale de monnaie en circulation dans un pays, billets et dépôts en banque.");
  g("taux-interet", "Taux d’intérêt", "Prix de l’argent emprunté, en pour cent par an. Quand la banque centrale relève ses taux, le crédit coûte plus cher, on emprunte et on dépense moins.");
  g("taux-reel", "Taux d’intérêt réel", "Taux d’intérêt moins l’inflation. Il mesure ce que coûte vraiment un emprunt, puisque l’inflation réduit la valeur de ce qu’on rembourse.");
  g("monetarisme", "Monétarisme", "Courant de pensée, mené par Milton Friedman, selon lequel l’inflation vient d’une création excessive de monnaie. La banque centrale devrait faire croître la masse monétaire à un rythme régulier et modéré.");
  g("economie-offre", "Économie de l’offre", "Courant qui veut relancer la croissance en encourageant la production, par des impôts plus bas, moins de règles et plus de concurrence, plutôt qu’en soutenant la demande.");
  g("taux-marginal", "Taux marginal d’imposition", "Taux d’impôt payé sur le dernier franc gagné. Avec un taux marginal de 60 %, chaque franc gagné en plus n’en laisse que 40 centimes.");
  g("recession", "Récession", "Recul de la production d’un pays pendant plusieurs mois. Une dépression est une récession très profonde et très longue.");
  g("deficit-public", "Déficit public", "Écart entre les dépenses et les recettes de l’État sur une année, quand les dépenses sont plus élevées. Il est financé par l’emprunt.");
  g("dette-publique", "Dette publique", "Total de ce que l’État a emprunté et pas encore remboursé. On la compare souvent au PIB.");
  g("privatisation", "Privatisation", "Vente par l’État de tout ou partie d’une entreprise publique à des actionnaires privés.");
  g("dereglementation", "Déréglementation", "Suppression ou allègement des règles publiques qui encadrent un secteur, par exemple les prix, l’entrée de nouveaux concurrents ou les horaires.");
  g("syndicat", "Syndicat", "Association de salariés qui négocie avec les employeurs les salaires et les conditions de travail.");
  g("coefficient-gini", "Coefficient de Gini", "Mesure des inégalités de revenu, de 0 (tout le monde gagne la même chose) à 1 (une seule personne gagne tout). Plus il est élevé, plus les revenus sont inégaux.");
  g("desinflation", "Désinflation", "Baisse du rythme de l’inflation. Les prix montent encore, mais moins vite. À ne pas confondre avec la déflation, où les prix baissent.");
  g("banque-centrale", "Banque centrale", "Institution qui émet la monnaie d’un pays et veille à sa valeur, par exemple la Réserve fédérale aux États-Unis, la Bundesbank en Allemagne ou la Banque nationale suisse.");

  /* =====================================================================
     Figure 1. Le taux d’impôt le plus élevé sur le revenu
     ===================================================================== */
  const US = [70, 70, 70, 70, 70, 70, 70, 50, 50, 50, 50, 50, 38.5, 28, 28, 28, 31, 31];
  const UK = [83, 83, 83, 83, 60, 60, 60, 60, 60, 60, 60, 60, 60, 40, 40, 40, 40, 40];
  const figTaux = fig(330, (() => {
    const L = 60, R = 610, X = (i) => L + 16 + i * ((R - L - 32) / 17), Y = (v) => 282 - v * 2.8;
    let s = `<text x="20" y="24" ${T}>Le taux d’impôt le plus élevé sur le revenu, 1975-1992</text>`;
    [0, 20, 40, 60, 80].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v} %</text>`; });
    for (let i = 0; i < 18; i += 3) s += `<text x="${X(i)}" y="${Y(0) + 16}" text-anchor="middle" ${M}>${1975 + i}</text>`;
    const step = (d, c) => { let p = ""; d.forEach((v, i) => { p += `${i ? "" : "M"}${i ? ` L${X(i) - (X(1) - X(0)) / 2},${Y(d[i - 1])} L${X(i) - (X(1) - X(0)) / 2},${Y(v)}` : `${X(0)},${Y(v)}`}`; }); p += ` L${X(d.length - 1)},${Y(d[d.length - 1])}`; return `<path d="${p}" style="fill:none; stroke:${c}; stroke-width:2.6"/>` + d.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="2.5" style="fill:${c}"><title>${1975 + i} : ${nb(v)} %</title></circle>`).join(""); };
    s += step(UK, "var(--serial)") + step(US, "var(--plum)");
    s += `<text x="${X(0)}" y="${Y(83) - 8}" style="fill:var(--serial); font:600 11px Geist, sans-serif">Royaume-Uni 83 %</text>`;
    s += `<text x="${X(0)}" y="${Y(70) + 16}" style="fill:var(--plum); font:600 11px Geist, sans-serif">États-Unis 70 %</text>`;
    s += `<text x="${X(4) + 4}" y="${Y(60) + 16}" ${S}>Thatcher, 1979</text><text x="${X(7) + 4}" y="${Y(50) + 16}" ${S}>Reagan, 1981</text>`;
    s += `<text x="${X(13) - 6}" y="${Y(40) - 8}" ${S}>40 %</text><text x="${X(13) - 6}" y="${Y(28) + 16}" ${S}>28 %</text>`;
    return s;
  })(), "Taux marginal le plus élevé de l’impôt fédéral sur le revenu aux États-Unis et de l’impôt sur le revenu au Royaume-Uni. La baisse votée en août 1981 aux États-Unis ne s’applique qu’à partir de 1982, d’où le décalage avec le texte. Au Royaume-Uni, une surtaxe de 15 % s’ajoutait jusqu’en 1984 sur les revenus du capital les plus élevés. Les années britanniques sont des années fiscales, d’avril à avril. D’après l’Internal Revenue Service et HM Revenue and Customs.", "Graphique en escaliers : au Royaume-Uni, le taux le plus élevé passe de 83 % à 60 % en 1979, puis à 40 % en 1988 ; aux États-Unis, de 70 % à 50 % en 1982, puis à 28 % en 1988.");

  /* =====================================================================
     Figure 2. Inflation et chômage au Royaume-Uni
     ===================================================================== */
  const INF = [24.2, 16.5, 15.8, 8.3, 13.4, 18.0, 11.9, 8.6, 4.6, 5.0, 6.1, 3.4, 4.2, 4.9, 7.8, 9.5, 5.9, 3.7];
  const CHO = [4.3, 5.4, 5.6, 5.4, 5.4, 6.8, 9.6, 10.7, 11.5, 11.8, 11.4, 11.3, 10.4, 8.6, 7.2, 7.1, 8.9, 9.9];
  const figRU = fig(340, (() => {
    const L = 60, R = 610, X = (i) => L + 16 + i * ((R - L - 32) / 17), Y = (v) => 282 - v * 9.6;
    let s = `<text x="20" y="24" ${T}>Inflation et chômage au Royaume-Uni, 1975-1992</text>`;
    [0, 5, 10, 15, 20, 25].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v} %</text>`; });
    for (let i = 0; i < 18; i += 3) s += `<text x="${X(i)}" y="${Y(0) + 16}" text-anchor="middle" ${M}>${1975 + i}</text>`;
    s += `<rect x="${X(4)}" y="44" width="${X(15) - X(4)}" height="${Y(0) - 44}" style="fill:var(--note-soft); opacity:.4"/><text x="${(X(4) + X(15)) / 2}" y="58" text-anchor="middle" ${S}>Margaret Thatcher, 1979-1990</text>`;
    const line = (d, c, nom) => `<polyline points="${d.map((v, i) => `${X(i)},${Y(v)}`).join(" ")}" style="fill:none; stroke:${c}; stroke-width:2.5"/>` + d.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="2.8" style="fill:${c}"><title>${1975 + i}, ${nom} : ${nb(v)} %</title></circle>`).join("");
    s += line(INF, "var(--serial)", "inflation") + line(CHO, "var(--plum)", "chômage");
    s += `<line x1="${L}" y1="316" x2="${L + 22}" y2="316" style="stroke:var(--serial); stroke-width:2.5"/><text x="${L + 28}" y="320" ${S}>inflation (hausse annuelle des prix de détail)</text>`;
    s += `<line x1="${L + 320}" y1="316" x2="${L + 342}" y2="316" style="stroke:var(--plum); stroke-width:2.5"/><text x="${L + 348}" y="320" ${S}>taux de chômage</text>`;
    return s;
  })(), "L’inflation, proche de 18 % en 1980, tombe sous 5 % en 1983. Le chômage, lui, double et reste au-dessus de 10 % de 1982 à 1987. La remontée de l’inflation en 1989-1990 suit un boom du crédit et de l’immobilier. Moyennes annuelles arrondies, indice des prix de détail et taux de chômage au sens du BIT, d’après l’Office for National Statistics.", "Graphique en deux courbes : l’inflation britannique passe de 18 % en 1980 à moins de 5 % en 1983, puis remonte vers 9,5 % en 1990 ; le chômage monte de 5 % en 1979 à près de 12 % en 1984, puis redescend vers 7 % en 1990.");

  /* =====================================================================
     Figure 3. La courbe de Laffer
     ===================================================================== */
  const figLaffer = fig(330, (() => {
    const L = 80, R = 580, X = (t) => L + t * (R - L) / 100, Y = (v) => 280 - v * 9;
    const rec = (t) => 0.1 * t * (100 - t) / 10;
    let s = `<text x="20" y="24" ${T}>La courbe de Laffer : quand baisser l’impôt peut rapporter plus</text>`;
    s += `<line x1="${L}" y1="${Y(0)}" x2="${R}" y2="${Y(0)}" style="stroke:var(--ink-soft)"/><line x1="${L}" y1="${Y(0)}" x2="${L}" y2="44" style="stroke:var(--ink-soft)"/>`;
    [0, 25, 50, 75, 100].forEach((t) => { s += `<text x="${X(t)}" y="${Y(0) + 16}" text-anchor="middle" ${M}>${t} %</text>`; });
    let p = ""; for (let t = 0; t <= 100; t += 2) p += `${X(t)},${Y(rec(t))} `;
    s += `<polyline points="${p}" style="fill:none; stroke:var(--gold); stroke-width:3"/>`;
    s += `<line x1="${X(50)}" y1="${Y(25)}" x2="${X(50)}" y2="${Y(0)}" style="stroke:var(--ink-soft); stroke-dasharray:4 4"/><text x="${X(50)}" y="${Y(25) - 10}" text-anchor="middle" style="fill:var(--ink); font:600 11px Geist, sans-serif">recettes maximales</text>`;
    s += `<circle cx="${X(30)}" cy="${Y(rec(30))}" r="5" style="fill:var(--plum)"/><text x="${X(30) - 8}" y="${Y(rec(30)) - 10}" text-anchor="end" style="fill:var(--plum); font:600 11px Geist, sans-serif">baisser le taux ici</text><text x="${X(30) - 8}" y="${Y(rec(30)) + 4}" text-anchor="end" ${S}>fait baisser les recettes</text>`;
    s += `<circle cx="${X(80)}" cy="${Y(rec(80))}" r="5" style="fill:var(--serial)"/><text x="${X(80) + 8}" y="${Y(rec(80)) - 10}" style="fill:var(--serial); font:600 11px Geist, sans-serif">baisser le taux ici</text><text x="${X(80) + 8}" y="${Y(rec(80)) + 4}" ${S}>fait monter les recettes</text>`;
    s += `<text x="${R}" y="${Y(0) + 34}" text-anchor="end" ${M}>taux d’impôt →</text><text x="20" y="48" ${M}>recettes</text>`;
    s += `<text x="${X(50)}" y="${Y(0) + 34}" text-anchor="middle" ${S}>Où se trouve le sommet ? C’est tout le débat.</text>`;
    return s;
  })(), "À 0 %, l’impôt ne rapporte rien. À 100 %, personne n’a plus intérêt à travailler ou à déclarer son revenu, et il ne rapporte rien non plus. Entre les deux, les recettes passent par un maximum. Courbe schématique, dont la forme et le sommet réels sont inconnus et discutés. D’après Arthur Laffer, popularisé par Jude Wanniski (1978).", "Courbe en cloche : les recettes fiscales montent avec le taux d’impôt jusqu’à un sommet, puis redescendent jusqu’à zéro à 100 % ; un point à gauche du sommet montre qu’une baisse d’impôt y réduit les recettes, un point à droite qu’elle les augmente.");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["thatcher-reagan"] = {
    auteurs: ["friedman", "hayek", "keynes", "piketty"],
    notions: ["politique-monetaire", "taux-naturel", "choix-public", "equivalence-ricardienne", "hysterese"],
    liens: { questions: ["etat", "inegalites"], crises: [], lab: 1, tournants: ["trente-glorieuses", "new-deal", "bretton-woods", "dette-1982", "consensus-washington"] },
    quiz: { theme: "etat", quiz: [
      { q: "Que fait Paul Volcker, président de la Réserve fédérale, à partir d’octobre 1979 ?", o: ["Il baisse les taux pour relancer l’emploi", "Il rattache de nouveau le dollar à l’or", "Il laisse les taux monter pour casser l’inflation", "Il finance directement le déficit de l’État"], c: 2,
        e: "Volcker freine fortement la croissance de la monnaie et laisse les taux d’intérêt monter jusqu’à près de 20 %. Le crédit devient très cher, la récession de 1981-1982 est dure, mais l’inflation tombe d’environ 13 % à environ 3 %. Il ne revient pas à l’or et ne finance pas l’État." },
      { q: "Que dit l’idée de la courbe de Laffer ?", o: ["Toute baisse d’impôt augmente les recettes de l’État", "Les impôts n’ont aucun effet sur le travail et l’épargne", "L’impôt sur le revenu devrait être remplacé par la TVA", "Au-delà d’un certain taux, baisser l’impôt peut augmenter les recettes"], c: 3,
        e: "Si le taux est très élevé, les gens travaillent, investissent ou déclarent moins, et une baisse peut rapporter plus. Mais en dessous du sommet, une baisse fait perdre des recettes. Toute la question est de savoir où se trouve le sommet. Pour la plupart des contribuables, les taux de 1981 étaient bien en dessous du sommet. Pour le taux le plus élevé, 70 %, les estimations du sommet vont d’environ 40 % à plus de 70 %, et le débat reste ouvert." },
      { q: "Qu’est-ce que le « Right to Buy » introduit au Royaume-Uni en 1980 ?", o: ["Le droit des salariés d’acheter des actions de leur entreprise", "Le droit des communes d’acheter des terrains privés", "Le droit des étrangers d’acheter des entreprises anglaises", "Le droit des locataires de logements sociaux d’acheter leur logement"], c: 3,
        e: "Les locataires des logements construits par les communes peuvent les acheter avec un fort rabais, qui augmente avec la durée de location. Plus d’un million de familles deviennent ainsi propriétaires. Mais le parc de logements sociaux se réduit, car les communes n’ont pas pu reconstruire autant." },
      { q: "Que demandent les 364 économistes britanniques qui signent une lettre ouverte en mars 1981 ?", o: ["Qu’on accélère la privatisation des chemins de fer", "Qu’on cesse de freiner l’économie en pleine récession", "Qu’on rétablisse l’étalon-or pour arrêter l’inflation", "Qu’on supprime le salaire minimum pour créer des emplois"], c: 1,
        e: "Dans le <i>Times</i>, 364 économistes affirment que la politique monétaire et budgétaire du gouvernement aggravera la récession et le chômage sans base théorique solide. La croissance repart pourtant dès le milieu de 1981, mais le chômage continue de monter pendant plusieurs années. Les deux camps ont longtemps débattu de qui avait eu raison." },
      { q: "Pourquoi le dollar s’envole-t-il entre 1981 et 1985 ?", o: ["Les États-Unis ont fortement réduit leurs importations", "La Réserve fédérale a acheté massivement des devises étrangères", "Des taux réels très élevés attirent les capitaux du monde entier", "Le prix du pétrole, payé en dollars, s’est effondré dès 1981"], c: 2,
        e: "La politique monétaire stricte de Volcker et les gros déficits de Reagan poussent les taux d’intérêt réels américains très haut. Les épargnants du monde entier achètent des dollars pour placer leur argent aux États-Unis. Le dollar monte d’environ moitié, ce qui gêne les exportateurs américains. En 1985, l’accord du Plaza organise sa baisse." }
    ]},
    html: `
${essentiel([
  "À la fin des années 1970, les pays riches sont englués dans la stagflation, avec une inflation forte et un chômage qui monte. Les recettes keynésiennes de l’après-guerre semblent ne plus marcher.",
  "En 1979, Margaret Thatcher devient Première ministre au Royaume-Uni. En 1981, Ronald Reagan devient président des États-Unis. Inspirés par Friedman et Hayek, ils veulent réduire le rôle de l’État dans l’économie.",
  "Leur programme a quatre volets : casser l’inflation par une monnaie stricte, baisser les impôts, surtout les plus élevés, privatiser et déréglementer, et réduire le pouvoir des syndicats.",
  "L’inflation est vaincue, mais au prix d’une récession dure et d’un chômage élevé. La croissance revient au milieu des années 1980, tandis que les inégalités augmentent fortement et que les États-Unis accumulent les déficits.",
  "Leur héritage dépasse leur pays. Le tournant libéral gagne une grande partie du monde dans les années 1980 et 1990. Les économistes débattent encore de ce qui revient à ces politiques et de leur coût social."
])}

<h3>Le monde de 1979</h3>
<p>Que faire quand le remède aggrave le mal ? À la fin des années 1970, les pays riches en sont là. Les chocs pétroliers ont fait monter les prix, la croissance a ralenti et le chômage augmente (voir le grand tournant <a href="#t-trente-glorieuses">sur les Trente Glorieuses et les chocs pétroliers</a>). Les économistes parlent de <dfn data-g="stagflation">stagflation</dfn>, un mot qui réunit stagnation et inflation. Or, les gouvernements qui relancent la demande pour combattre le chômage obtiennent surtout plus d’<dfn data-g="inflation">inflation</dfn>.</p>
<p><b>Au Royaume-Uni</b>, la situation est particulièrement tendue. En 1976, le pays a dû demander un prêt au Fonds monétaire international, une humiliation pour l’ancienne grande puissance. L’inflation a dépassé 20 % en 1975, un rythme auquel les prix doublent en moins de quatre ans. Les syndicats sont très puissants et les grèves nombreuses. Pendant l’hiver 1978-1979, que la presse appelle « l’hiver du mécontentement », les grèves du secteur public paralysent le pays, et les ordures s’entassent dans les rues.</p>
<p><b>Aux États-Unis</b>, l’inflation dépasse 13 % en 1980. Le président démocrate Jimmy Carter parle en 1979 d’une crise de confiance du pays. Le changement ne vient pourtant pas seulement de ses adversaires : Carter a déjà commencé à alléger les règles dans le transport aérien et le transport routier, et c’est aussi lui qui choisit, en juillet 1979, Paul Volcker, lequel prend en août la tête de la <dfn data-g="banque-centrale">banque centrale</dfn>, la Réserve fédérale.</p>
<p><b>Les idées ont changé.</b> Depuis 1947, <a href="#eco-hayek">Friedrich Hayek</a> réunit dans la Société du Mont-Pèlerin des économistes et des intellectuels attachés au libéralisme. <a href="#eco-friedman">Milton Friedman</a> défend le <dfn data-g="monetarisme">monétarisme</dfn>, selon lequel l’inflation vient d’une création excessive de monnaie. L’école du <a href="#c-choix-public">choix public</a>, autour de James Buchanan, soutient quant à elle que les élus et les fonctionnaires défendent aussi leurs propres intérêts, et que l’État a tendance à grossir.</p>
<p>Des centres de réflexion, comme l’Institute of Economic Affairs à Londres, diffusent ces idées auprès des politiques. Le prix Nobel consacre Hayek en 1974, puis Friedman en 1976. Il ne leur manque plus que des dirigeants pour les appliquer.</p>

<h3>Deux dirigeants, un même programme</h3>
<p>Le 4 mai 1979, Margaret Thatcher, fille d’un épicier de Grantham, devient la première femme Première ministre du Royaume-Uni. Elle restera au pouvoir onze ans. On raconte qu’elle aurait un jour posé sur la table <i>La Constitution de la liberté</i> de Hayek en déclarant que c’était là ce que son parti croyait. Face aux critiques, elle répète qu’il n’y a pas d’autre choix, ce qui lui vaut le surnom de « TINA », pour <i>There is no alternative</i>.</p>
<p>Outre-Atlantique, le 20 janvier 1981, Ronald Reagan, ancien acteur et ancien gouverneur de Californie, devient président des États-Unis. Dans son discours d’investiture, il déclare que « dans la crise actuelle, l’État n’est pas la solution à notre problème ; l’État est le problème ».</p>
<p>Les deux dirigeants partagent un même diagnostic. À leurs yeux, l’État s’est trop étendu, et les impôts élevés découragent le travail et l’investissement. Les règles étouffent les entreprises, les syndicats empêchent les salaires de s’adapter, et l’inflation ruine l’épargne. Leur programme tient en quatre volets.</p>

<h3>Premier volet, casser l’inflation</h3>
<p><b>Le choc Volcker.</b> Le 6 octobre 1979, Paul Volcker annonce que la Réserve fédérale va désormais viser la quantité de monnaie plutôt que le niveau des taux. Concrètement, elle limite la monnaie que les banques peuvent prêter ; l’argent devient rare, et son prix, le taux d’intérêt, monte. Elle laisse ainsi les <dfn data-g="taux-interet">taux d’intérêt</dfn> grimper jusqu’à près de 20 % en 1980 et 1981.</p>
<p>Emprunter devient ruineux, si bien que les entreprises investissent moins et que les ménages achètent moins de maisons et de voitures. La <dfn data-g="recession">récession</dfn> de 1981-1982 est la plus dure depuis les années 1930, et le chômage atteint 10,8 % à la fin de 1982. Plus d’un actif sur dix.</p>
<p>L’inflation finit pourtant par céder, d’environ 13,5 % en 1980 à environ 3 % en 1983. On parle de <dfn data-g="desinflation">désinflation</dfn>, car les prix montent encore, mais beaucoup moins vite. Reagan soutient Volcker malgré l’impopularité de la récession. Pour beaucoup d’économistes, la victoire sur l’inflation revient d’abord à la Réserve fédérale.</p>
<p>Mais pourquoi casser l’inflation coûte-t-il des emplois ? Parce que les habitudes ont la vie dure. Les salariés et les entreprises s’attendent à ce que les prix continuent de monter de 10 % par an, et fixent salaires et prix en conséquence. Quand la monnaie se raréfie, les ventes baissent avant même que ces habitudes changent ; les entreprises produisent moins et licencient. Tant que tout le monde ne croit pas à la baisse de l’inflation, le chômage reste élevé (voir la notion de <a href="#c-courbe-phillips">courbe de Phillips</a>).</p>
<p><b>Le monétarisme britannique.</b> Au Royaume-Uni, le gouvernement Thatcher fixe en 1980 des objectifs de croissance de la <dfn data-g="masse-monetaire">masse monétaire</dfn> pour plusieurs années. Les taux d’intérêt montent. La livre, portée aussi par le pétrole de la mer du Nord, s’apprécie fortement, si bien que les produits britanniques deviennent chers à l’étranger et que l’industrie perd ses clients étrangers. Entre 1979 et 1981, la production manufacturière recule d’environ 15 %.</p>
<p>En mars 1981, en pleine récession, le gouvernement augmente encore les impôts pour réduire le déficit. Le 30 mars, 364 économistes britanniques publient dans le <i>Times</i> une lettre qui affirme que cette politique aggravera la crise sans base théorique solide. Avaient-ils raison ? La croissance repart dès le milieu de 1981. Le chômage, lui, continue de monter jusqu’en 1984, et il dépasse 3 millions de personnes pendant plusieurs années. Quant aux objectifs monétaires, souvent manqués, ils sont abandonnés peu à peu au milieu des années 1980.</p>
${figRU}

<h3>Deuxième volet, baisser les impôts</h3>
<p><b>Aux États-Unis.</b> En août 1981, Reagan fait voter une grande baisse de l’impôt sur le revenu. Tous les taux baissent d’environ un quart en trois ans, et le <dfn data-g="taux-marginal">taux marginal</dfn> le plus élevé passe de 70 % à 50 %. En 1986, une seconde réforme, votée avec les démocrates, simplifie l’impôt. Il ne reste officiellement que deux taux, 15 % et 28 %, avec une tranche à 33 % pour une partie des revenus élevés, et de nombreuses niches fiscales, ces déductions qui permettent de payer moins d’impôt, disparaissent.</p>
<p><b>Au Royaume-Uni.</b> Dès son premier budget, en juin 1979, le gouvernement Thatcher fait passer le taux d’impôt le plus élevé de 83 % à 60 % et le taux de base de 33 % à 30 %. Pour compenser, il augmente fortement la TVA, la taxe sur la valeur ajoutée comprise dans le prix des achats, de 8 % ou 12,5 % selon les produits à 15 %. Neuf ans plus tard, en 1988, le taux le plus élevé descend à 40 %.</p>
${figTaux}
<p><b>L’économie de l’offre.</b> Ces baisses s’appuient sur l’<dfn data-g="economie-offre">économie de l’offre</dfn>. Pour ses partisans, des impôts trop élevés découragent de travailler davantage, d’investir et de prendre des risques, et ils poussent à cacher ses revenus ou à les placer dans des niches fiscales. En baissant les taux, on relancerait donc la production.</p>
<p>L’économiste Arthur Laffer va plus loin. Un État peut-il gagner plus en taxant moins ? Selon lui, oui, quand les taux sont très élevés, car les revenus déclarés et soumis à l’impôt, ce qu’on appelle la base imposable, augmentent alors assez pour compenser la baisse du taux.</p>
${figLaffer}
<p>Les adversaires de Reagan, et même son rival républicain de 1980, George H. W. Bush, ont parlé d’« économie vaudou ». L’expérience a tranché une partie du débat. Aux États-Unis, la baisse de 1981 n’a pas augmenté les recettes, elle les a réduites, et le gouvernement a dû relever certains impôts dès 1982. Pour les revenus les plus élevés, en revanche, la baisse des taux a fait apparaître beaucoup plus de revenus déclarés, ce qui a limité la perte de recettes.</p>
<p><b>Les déficits.</b> Reagan baisse les impôts, mais dans le même temps il augmente fortement les dépenses militaires, dans la course aux armements avec l’URSS, et il ne parvient pas à réduire autant les dépenses sociales. Le <dfn data-g="deficit-public">déficit public</dfn> fédéral atteint environ 6 % du <dfn data-g="pib">PIB</dfn> en 1983. La <dfn data-g="dette-publique">dette publique</dfn> détenue par le public passe d’environ un quart du PIB en 1981 à environ 40 % à la fin de la décennie. Le parti de la rigueur budgétaire a créé, paradoxalement, les plus gros déficits américains en temps de paix depuis la guerre.</p>
<p><b>Le dollar fort.</b> La combinaison d’une monnaie stricte et de gros déficits pousse les <dfn data-g="taux-reel">taux d’intérêt réels</dfn> américains très haut. Les capitaux du monde entier affluent, et le dollar monte d’environ moitié entre 1980 et 1985. Les exportateurs américains en font les frais, et le déficit commercial se creuse. Il faut attendre septembre 1985 pour que les grands pays signent à New York l’accord du Plaza, destiné à faire baisser le dollar.</p>

<h3>Troisième volet, moins d’État dans l’économie</h3>
<p><b>Les privatisations.</b> Le Royaume-Uni lance la plus vaste vague de <dfn data-g="privatisation">privatisations</dfn> du monde occidental. British Telecom est vendue en 1984, British Gas en 1986, British Airways et Rolls-Royce en 1987, puis l’acier, l’eau et l’électricité. Les actions sont souvent vendues aux particuliers à prix attractif, avec de grandes campagnes de publicité. Le gouvernement veut en effet créer une « démocratie de propriétaires », et le nombre de petits actionnaires est multiplié par trois environ.</p>
<p><b>Pourquoi privatiser ?</b> Les partisans des privatisations avancent trois arguments. Une entreprise privée, qui doit faire des bénéfices et peut faire faillite, a davantage intérêt à réduire ses coûts et à innover. Elle échappe aux pressions des élus, qui peuvent pousser à garder des emplois ou des tarifs bas pour des raisons électorales. Enfin, la vente rapporte de l’argent à l’État.</p>
<p>Les critiques répondent que l’eau, l’électricité ou le rail sont des monopoles naturels, où un seul réseau dessert tout le monde : sans concurrence, une entreprise privée peut faire payer cher un service dont personne ne peut se passer. C’est pourquoi le Royaume-Uni a créé des autorités de régulation, qui fixent les prix maximaux et surveillent la qualité. Le bilan varie selon les secteurs. Les télécommunications ont beaucoup gagné à la concurrence ; la privatisation des chemins de fer, en 1994-1997, reste, elle, très discutée.</p>
<p><b>Le droit d’acheter son logement.</b> Une loi de 1980, le <i>Right to Buy</i>, permet aux locataires des logements sociaux des communes d’acheter leur logement avec un fort rabais, qui augmente avec la durée de location. Plus d’un million de familles deviennent propriétaires dans les années 1980. Mais les communes ne peuvent pas reconstruire autant de logements sociaux, et leur nombre baisse durablement.</p>
<p><b>La déréglementation.</b> Aux États-Unis, la <dfn data-g="dereglementation">déréglementation</dfn> commencée sous Carter se poursuit dans le transport, les télécommunications et la banque. Au Royaume-Uni, le contrôle des changes est supprimé dès octobre 1979, ce qui permet aux capitaux d’entrer et de sortir librement. En 1986, le « Big Bang » ouvre la Bourse de Londres à la concurrence et à l’informatique, et la City redevient l’une des deux premières places financières du monde.</p>

<h3>Quatrième volet, affronter les syndicats</h3>
<p>En août 1981, les contrôleurs aériens américains font grève, alors que la loi l’interdit aux fonctionnaires fédéraux. Reagan licencie plus de 11 000 d’entre eux et les remplace. Le message est entendu dans tout le pays, et le nombre de grandes grèves s’effondre dans les années suivantes.</p>
<p>Au Royaume-Uni, plusieurs lois des années 1980 encadrent l’action des <dfn data-g="syndicat">syndicats</dfn>. Elles imposent un vote à bulletin secret avant une grève et interdisent les grèves de solidarité. En mars 1984, les mineurs se mettent en grève contre la fermeture de puits de charbon jugés non rentables. Le conflit dure un an, émaillé de violents affrontements, et se termine en mars 1985 par la défaite du syndicat.</p>
<p>La plupart des mines ferment dans les années suivantes, et des régions entières perdent leur principale source d’emplois. Entre 1979 et 1990, le nombre de syndiqués britanniques tombe d’environ 13 millions à moins de 10 millions.</p>

<h3>Un contre-exemple, la France de 1981 à 1983</h3>
<p>Pouvait-on faire autrement ? En mai 1981, la France élit François Mitterrand, qui fait le choix inverse. Le gouvernement de Pierre Mauroy relance la demande : il augmente le salaire minimum et les prestations sociales, embauche des fonctionnaires, abaisse l’âge de la retraite à 60 ans, réduit la semaine de travail à 39 heures et nationalise de grands groupes industriels et la plupart des banques.</p>
<p>Le problème, c’est que les autres pays freinent au même moment. Une partie de la demande française se porte sur des produits importés, si bien que le déficit commercial se creuse. L’inflation reste au-dessus de 10 % et le franc est attaqué. Il doit être dévalué trois fois en dix-huit mois, et chaque fois son cours officiel face au mark allemand est abaissé.</p>
<p>En mars 1983, Mitterrand choisit de rester dans le système monétaire européen, qui liait entre elles les monnaies européennes par des cours presque fixes, et change de politique. C’est le « tournant de la rigueur ». Pour beaucoup d’observateurs, l’épisode montre qu’un pays ouvert ne peut plus mener seul une politique de relance quand ses voisins font le contraire.</p>

<h3>Les résultats</h3>
<p><b>L’inflation vaincue.</b> C’est le succès le moins contesté. Aux États-Unis comme au Royaume-Uni, l’inflation tombe à quelques pour cent au milieu des années 1980. Au Royaume-Uni, elle remonte certes vers 9,5 % en 1990 après un boom du crédit et de l’immobilier, avant de retomber. La stabilité des prix devient l’objectif principal des banques centrales, qui gagnent peu à peu leur indépendance face aux gouvernements.</p>
<p><b>Le chômage.</b> Le prix de la désinflation est lourd, puisque le chômage dépasse 10 % dans les deux pays au début des années 1980. Leurs chemins se séparent ensuite. Aux États-Unis, il redescend vite, à environ 5 % en 1989 ; au Royaume-Uni, il reste au-dessus de 10 % jusqu’en 1987. Dans les anciennes régions industrielles, le chômage de longue durée s’installe. Des économistes y voient une forme d’<a href="#c-hysterese">hystérèse</a>, un chômage qui persiste parce que les chômeurs de longue durée perdent leurs compétences et leurs contacts.</p>
<p><b>La croissance.</b> Aux États-Unis, la reprise est forte, avec une croissance de plus de 7 % en 1984, puis une longue expansion jusqu’en 1990. Au Royaume-Uni, la croissance moyenne des années 1980 n’est pas plus rapide que celle des décennies précédentes. Mais la productivité, en retard depuis longtemps sur celle de ses voisins, progresse plus vite qu’en France ou en Allemagne. Le pays change aussi de visage : l’industrie perd une grande partie de ses emplois, tandis que la finance et les services en gagnent.</p>
<p><b>Les inégalités.</b> C’est le résultat le plus net. Au Royaume-Uni, le <dfn data-g="coefficient-gini">coefficient de Gini</dfn> des revenus passe d’environ 0,25 en 1979 à environ 0,34 en 1990, l’une des hausses les plus rapides jamais mesurées dans un pays riche. Aux États-Unis, la part des revenus allant au 1 % le plus riche augmente fortement. Les causes sont multiples, et leur poids respectif reste débattu : on cite les baisses d’impôt, l’affaiblissement des syndicats, le progrès technique et la mondialisation.</p>
<p><b>La fin.</b> Reagan quitte la Maison-Blanche en janvier 1989, encore populaire. Thatcher, elle, tombe en novembre 1990, lâchée par son parti. En cause, des désaccords sur l’Europe et une réforme très impopulaire des impôts locaux, la « poll tax », un impôt du même montant pour chaque adulte.</p>

<h3>Ce qui est resté</h3>
<p>Le tournant libéral survit à ses fondateurs, et ce sont parfois leurs adversaires qui le prolongent. Au Royaume-Uni, le travailliste Tony Blair, au pouvoir de 1997 à 2007, garde la plus grande partie des privatisations et des lois syndicales, et rend la Banque d’Angleterre indépendante dès 1997. Aux États-Unis, le démocrate Bill Clinton déclare en 1996 que « l’ère du gouvernement omniprésent est terminée ». Dans le reste du monde, les années 1980 et 1990 voient se multiplier les privatisations, l’ouverture des marchés de capitaux et l’indépendance des banques centrales, en Europe, en Amérique latine et dans les anciens pays communistes.</p>
<p>La crise financière de 2008 a relancé le débat. Pour certains, la déréglementation financière commencée dans les années 1980 a préparé la crise (voir la crise <a href="#dc-subprimes-2008">des subprimes</a>). D’autres répondent que les crises financières existaient bien avant 1980, et que les règles en vigueur en 2008 étaient nombreuses mais mal conçues.</p>
<p>Les taux d’impôt les plus élevés, eux, ne sont jamais revenus aux niveaux des années 1970. En 2026, ils s’établissent à 37 % pour l’impôt fédéral américain et à 45 % au Royaume-Uni, loin des 70 % et 83 % de la fin des années 1970.</p>

<h3>Ce qu’en disent les économistes aujourd’hui</h3>
<p>Le remède valait-il son prix ? Plus de quarante ans après, les deux récits s’affrontent encore.</p>
<p><b>Les libéraux.</b> Pour Friedman, Hayek et leurs héritiers, ces politiques ont sauvé les deux pays d’un déclin annoncé. Elles ont vaincu l’inflation, libéré l’initiative et rendu aux entreprises la capacité de s’adapter. Ils peuvent s’appuyer sur la longue expansion américaine des années 1980 et 1990 et sur le redressement de la productivité britannique. Les privatisations, ajoutent-ils, ont souvent amélioré la qualité des services, par exemple dans les télécommunications.</p>
<p><b>Les keynésiens.</b> Les keynésiens, eux, jugent que la désinflation aurait pu être moins coûteuse. Ils rappellent que la reprise américaine de 1983-1984 doit beaucoup aux déficits de Reagan, c’est-à-dire à une relance keynésienne qui ne disait pas son nom. Paul Krugman a critiqué l’économie de l’offre, dont les promesses sur les recettes fiscales ne se sont pas réalisées. Ils estiment aussi que le chômage de masse britannique a laissé des traces durables dans les régions industrielles.</p>
<p><b>Les recherches sur les inégalités.</b> <a href="#eco-piketty">Thomas Piketty</a>, Emmanuel Saez et Stefanie Stantcheva ont montré en 2014 que les pays qui ont le plus baissé leurs taux d’impôt les plus élevés depuis les années 1960 ont vu la part du 1 % le plus riche augmenter le plus, sans croître plus vite. Pour eux, les baisses d’impôt ont surtout encouragé les dirigeants à négocier des rémunérations plus élevées. D’autres économistes estiment que la hausse des inégalités vient surtout du progrès technique et de la mondialisation, qui touchaient tous les pays riches.</p>
<p><b>Les débats sur la dette.</b> Selon l’<a href="#c-equivalence-ricardienne">équivalence ricardienne</a>, défendue par Robert Barro, des baisses d’impôt financées par la dette ne relancent pas la demande, car les ménages épargnent en prévision des impôts futurs. Or, l’épargne américaine a baissé dans les années 1980, ce qui n’a pas confirmé cette idée. Ses partisans répondent que d’autres causes ont pesé sur l’épargne à la même époque.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste ouvert"], [
  ["Une politique monétaire très stricte a vaincu l’inflation au début des années 1980, au prix d’une récession dure.", "La désinflation aurait-elle pu être obtenue avec moins de chômage, par exemple avec une politique des revenus, où l’État, les patrons et les syndicats s’entendent pour modérer ensemble les prix et les salaires ?"],
  ["Les baisses d’impôt de 1981 n’ont pas financé elles-mêmes leur coût. Les déficits américains ont fortement augmenté.", "Les baisses d’impôt ont-elles stimulé durablement le travail, l’investissement et la croissance, et de combien ?"],
  ["Les inégalités de revenu ont fortement augmenté au Royaume-Uni et aux États-Unis dans les années 1980.", "Quelle part de cette hausse revient aux politiques publiques, et quelle part au progrès technique et à la mondialisation ?"]
])}

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["1947", "Hayek fonde la Société du Mont-Pèlerin."],
  ["1976", "Le Royaume-Uni demande un prêt au FMI."],
  ["Hiver 1978-1979", "« L’hiver du mécontentement » au Royaume-Uni."],
  ["4 mai 1979", "Margaret Thatcher devient Première ministre."],
  ["Juin 1979", "Premier budget Thatcher, taux le plus élevé de 83 % à 60 %, TVA à 15 %."],
  ["6 octobre 1979", "Paul Volcker change la politique de la Réserve fédérale."],
  ["Octobre 1979", "Le Royaume-Uni supprime le contrôle des changes."],
  ["1980", "Loi sur le droit d’acheter son logement social."],
  ["20 janvier 1981", "Ronald Reagan devient président."],
  ["30 mars 1981", "Lettre des 364 économistes dans le <i>Times</i>."],
  ["Mai 1981", "Élection de François Mitterrand en France."],
  ["Août 1981", "Grande baisse d’impôts aux États-Unis. Licenciement des contrôleurs aériens."],
  ["1981-1982", "Récession, chômage américain à 10,8 %."],
  ["Mars 1983", "Tournant de la rigueur en France."],
  ["1984", "Privatisation de British Telecom. Début de la grève des mineurs."],
  ["Septembre 1985", "Accord du Plaza pour faire baisser le dollar."],
  ["1986", "Réforme fiscale américaine. « Big Bang » à la Bourse de Londres."],
  ["1988", "Taux le plus élevé à 40 % au Royaume-Uni et à 28 % aux États-Unis."],
  ["Novembre 1990", "Démission de Margaret Thatcher."]
])}

<h3>S’exercer</h3>
${exo(1, "La courbe de Laffer · découverte", `<p>Les revenus imposables d’un groupe de contribuables valent 100 milliards. L’État y applique un taux de 70 %.</p>
<ol><li>Combien l’impôt rapporte-t-il ?</li><li>Le taux passe à 50 %. Les contribuables travaillent un peu plus et déclarent davantage, et leurs revenus imposables passent à 110 milliards. Combien l’impôt rapporte-t-il maintenant ? L’État gagne-t-il ou perd-il ?</li><li>Quels revenus imposables faudrait-il à 50 % pour rapporter autant qu’à 70 % ? De combien en pour cent les revenus devraient-ils augmenter ?</li><li>À quelle condition une baisse d’impôt peut-elle augmenter les recettes ?</li></ol>`,
`<ol><li>0,70 × 100 = <b>70 milliards</b>.</li><li>0,50 × 110 = <b>55 milliards</b>. L’État <b>perd</b> 15 milliards, même si les revenus ont augmenté.</li><li>Il faudrait 70 ÷ 0,50 = <b>140 milliards</b>, soit une hausse de <b>40 %</b> des revenus imposables. C’est beaucoup.</li><li>Il faut que les revenus imposables réagissent très fortement au taux, ce qui arrive surtout quand le taux de départ est très élevé. C’est le cas à droite du sommet de la courbe de Laffer. Pour l’ensemble des contribuables américains de 1981, la réaction a été bien trop faible. Elle a été plus forte pour les revenus les plus élevés, qui peuvent plus facilement changer la façon dont ils déclarent leurs revenus.</li></ol>`)}
${exo(2, "Taux réels et dollar fort · intermédiaire", `<p>Le taux d’intérêt réel vaut à peu près le taux d’intérêt moins l’inflation. Le taux directeur est le taux, piloté par la Réserve fédérale, auquel les banques se prêtent de l’argent d’un jour à l’autre. Voici des moyennes annuelles arrondies pour les États-Unis.</p>
<div class="tablewrap"><table class="positions"><thead><tr><th></th><th>Taux directeur de la Réserve fédérale</th><th>Inflation</th></tr></thead><tbody><tr><td>1975</td><td>5,8 %</td><td>9,1 %</td></tr><tr><td>1981</td><td>16,4 %</td><td>10,3 %</td></tr><tr><td>1983</td><td>9,1 %</td><td>3,2 %</td></tr></tbody></table></div>
<ol><li>Calculez le taux réel pour chaque année.</li><li>Que signifie un taux réel négatif pour un emprunteur et pour un épargnant ?</li><li>En 1983, un épargnant allemand obtient un taux réel d’environ 2 % chez lui. Pourquoi a-t-il intérêt à placer son argent aux États-Unis ? Quel est l’effet sur le dollar ?</li><li>Quel est l’effet d’un dollar fort sur un fabricant américain de tracteurs qui exporte en Europe ?</li></ol>`,
`<ol><li>1975, 5,8 − 9,1 = <b>−3,3 %</b>. 1981, 16,4 − 10,3 = <b>+6,1 %</b>. 1983, 9,1 − 3,2 = <b>+5,9 %</b>.</li><li>Avec un taux réel négatif, l’emprunteur rembourse une somme qui vaut moins que ce qu’il a emprunté. Emprunter est avantageux. L’épargnant, lui, perd du pouvoir d’achat en plaçant son argent.</li><li>Aux États-Unis, il obtient près de 6 % réels, trois fois plus. Pour placer son argent, il doit acheter des dollars. Comme beaucoup font de même, la demande de dollars augmente et le dollar monte.</li><li>Un tracteur vendu 50 000 dollars coûte plus cher en marks ou en francs quand le dollar monte. Si le dollar passe par exemple de 2 à 3 marks, le tracteur passe de 100 000 à 150 000 marks pour un acheteur allemand. Le fabricant perd des clients face aux concurrents européens ou japonais, ou doit baisser ses prix en dollars et ses marges.</li></ol>`)}
${exo(3, "Les déficits de Reagan · avancé", `<p>On utilise une règle approchée pour l’évolution de la dette publique en pour cent du PIB, d. D’une année à l’autre, Δd ≈ b − n × d, où b est le déficit total en pour cent du PIB et n la croissance du PIB nominal (production et prix), écrite sous forme décimale (0,08 pour 8 %). L’idée est simple. Le déficit ajoute de la dette, alors que la croissance du PIB fait baisser le poids de la dette existante.</p>
<ol><li>En 1983, la dette vaut environ 33 % du PIB, le déficit environ 6 % et la croissance nominale environ 8 %. Calculez la variation de la dette en points de PIB.</li><li>Quel déficit permettrait de stabiliser la dette à 40 % du PIB avec une croissance nominale de 7 % ?</li><li>La baisse d’impôts de 1981 coûte environ 2 % du PIB par an. Supposons qu’elle augmente le PIB de 1 % et que l’État prélève environ 19 % du PIB en impôts. Quelle part de son coût revient-elle à l’État sous forme de recettes supplémentaires ?</li><li>Robert Barro soutient que les ménages épargnent les baisses d’impôt financées par la dette, en prévision des impôts futurs. Si c’était vrai, que deviendraient la demande et les taux d’intérêt ? Comment l’épargne américaine a-t-elle réellement évolué dans les années 1980 ?</li></ol>`,
`<ol><li>Δd ≈ 6 − 0,08 × 33 = 6 − 2,64 = <b>+3,4 points</b>. La dette monte d’environ 33 % à 36,4 % du PIB en un an.</li><li>Il faut b = n × d = 0,07 × 40 = <b>2,8 % du PIB</b>. Avec un déficit plus élevé, la dette continue de monter.</li><li>1 % de PIB en plus rapporte 0,19 × 1 = <b>0,19 % du PIB</b> de recettes. Sur un coût de 2 %, cela représente 0,19 ÷ 2 = environ <b>10 %</b>. La baisse d’impôt ne se finance donc qu’en petite partie par la croissance qu’elle crée.</li><li>Les ménages épargneraient toute la baisse d’impôt. La demande ne changerait pas, et l’épargne en plus financerait la dette sans faire monter les taux. Dans les années 1980, l’épargne des ménages américains a au contraire baissé, et les taux réels sont restés élevés. L’équivalence ricardienne ne s’est donc pas vérifiée pleinement dans ce cas.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-mo2-taux-reel">sur le taux d’intérêt réel</a>, <a href="#ex-et2-dette-dyn">sur la dynamique de la dette</a> et <a href="#ex-em2-nairu">sur le chômage d’équilibre</a>, ainsi que le simulateur du multiplicateur, prolongent ce sujet.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Ronald Reagan, discours d’investiture, 20 janvier 1981, texte sur le site de la Reagan Library (${src("https://www.reaganlibrary.gov/archives/speech/inaugural-address-1981", "lire")}).</li>
<li>Federal Reserve History, « The Great Inflation » et « Volcker’s Announcement of Anti-Inflation Measures » (${src("https://www.federalreservehistory.org/essays/anti-inflation-measures", "lire")}).</li>
<li>Nicholas Crafts, « Economic Growth during the Long Twentieth Century », dans <i>The Cambridge Economic History of Modern Britain</i>, Cambridge University Press, 2014.</li>
<li>Institute for Fiscal Studies, séries sur les inégalités de revenu au Royaume-Uni (${src("https://ifs.org.uk/living-standards-poverty-and-inequality-uk", "lire")}).</li>
<li>Thomas Piketty, Emmanuel Saez et Stefanie Stantcheva, « Optimal Taxation of Top Labor Incomes: A Tale of Three Elasticities », <i>American Economic Journal: Economic Policy</i>, vol. 6, n° 1, 2014.</li>
<li>Martin Feldstein (dir.), <i>American Economic Policy in the 1980s</i>, University of Chicago Press, 1994.</li>
<li>Paul Krugman, <i>Peddling Prosperity</i>, Norton, 1994.</li>
<li>Robert J. Barro, « Are Government Bonds Net Wealth? », <i>Journal of Political Economy</i>, vol. 82, n° 6, 1974.</li>
<li>Peter Diamond et Emmanuel Saez, « The Case for a Progressive Tax », <i>Journal of Economic Perspectives</i>, vol. 25, n° 4, 2011.</li>
<li>Robert J. Barro, « The Ricardian Approach to Budget Deficits », <i>Journal of Economic Perspectives</i>, vol. 3, n° 2, 1989.</li>
<li>Jude Wanniski, <i>The Way the World Works</i>, Basic Books, 1978.</li>
<li>Philip Booth (dir.), <i>Were 364 Economists All Wrong?</i>, Institute of Economic Affairs, 2006.</li>
<li>Charles Moore, <i>Margaret Thatcher: The Authorized Biography</i>, 3 vol., Allen Lane, 2013-2019.</li>
<li>Daniel Yergin et Joseph Stanislaw, <i>La Grande Bataille. Les marchés à l’assaut du pouvoir</i>, Odile Jacob, 2000.</li>
<li>Office for National Statistics, indice des prix de détail et taux de chômage, séries historiques ; Tax Policy Center, taux marginaux historiques de l’impôt fédéral (${src("https://www.taxpolicycenter.org/statistics/historical-highest-marginal-income-tax-rates", "lire")}).</li>
</ul>

${retenir([
  "À la fin des années 1970, la stagflation discrédite les politiques keynésiennes de relance. Les idées de Friedman et de Hayek gagnent du terrain.",
  "Thatcher, à partir de 1979, et Reagan, à partir de 1981, veulent réduire le rôle de l’État : monnaie stricte, baisse des impôts, privatisations et déréglementation, recul des syndicats.",
  "L’inflation est vaincue, surtout grâce à la politique très stricte de la Réserve fédérale de Volcker, au prix d’une récession et d’un chômage élevé.",
  "Les baisses d’impôt n’ont pas financé leur propre coût. Les États-Unis ont accumulé de gros déficits, et le dollar s’est envolé.",
  "Les inégalités ont fortement augmenté. Le tournant libéral a gagné une grande partie du monde ; ses effets, eux, restent débattus."
], `les notions <a href="#c-politique-monetaire">politique monétaire</a>, <a href="#c-taux-naturel">taux de chômage naturel</a>, <a href="#c-choix-public">choix public</a>, <a href="#c-equivalence-ricardienne">équivalence ricardienne</a> et <a href="#c-hysterese">hystérèse</a>, et les grands tournants <a href="#t-trente-glorieuses">sur les Trente Glorieuses et les chocs pétroliers</a>, <a href="#t-new-deal">sur le New Deal</a> et <a href="#t-bretton-woods">sur Bretton Woods</a>.`)}
`
  };
})();
