/* Œconomia, grands tournants : la crise de la dette latino-américaine (1982-1989) (11.12.2026).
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
  g("dette-exterieure", "Dette extérieure", "Ensemble de ce qu’un pays, son État, ses entreprises et ses banques, doit à des prêteurs étrangers. Elle est souvent libellée en monnaie étrangère, par exemple en dollars.");
  g("petrodollars", "Pétrodollars", "Dollars gagnés par les pays exportateurs de pétrole, surtout après les hausses de prix de 1973 et 1979, et placés en grande partie dans les banques occidentales.");
  g("taux-variable", "Taux variable", "Taux d’intérêt d’un prêt qui est révisé régulièrement, par exemple tous les six mois, en suivant un taux de référence du marché. Si les taux du marché montent, l’emprunteur paie plus.");
  g("libor", "LIBOR", "Taux auquel les grandes banques se prêtaient entre elles à Londres. Il servait de référence aux prêts à taux variable dans le monde entier. Il a été abandonné en 2023.");
  g("service-dette", "Service de la dette", "Somme qu’un emprunteur doit payer chaque année, les intérêts plus la part du capital qui arrive à échéance.");
  g("defaut", "Défaut de paiement", "Situation d’un emprunteur qui ne paie pas à temps les intérêts ou le capital qu’il doit. Pour un État, on parle aussi de cessation de paiements.");
  g("reechelonnement", "Rééchelonnement", "Accord entre un débiteur et ses créanciers pour repousser les échéances d’une dette. La dette n’est pas réduite, mais son remboursement est étalé dans le temps.");
  g("fmi", "FMI", "Fonds monétaire international, créé à Bretton Woods en 1944. Il prête aux pays qui manquent de devises pour payer leurs importations ou leurs dettes, en échange d’engagements de politique économique.");
  g("conditionnalite", "Conditionnalité", "Ensemble des engagements qu’un pays doit prendre pour recevoir un prêt du FMI ou de la Banque mondiale, par exemple réduire son déficit ou dévaluer sa monnaie.");
  g("devaluation", "Dévaluation", "Baisse décidée de la valeur d’une monnaie par rapport aux autres. Les exportations deviennent moins chères à l’étranger, les importations plus chères.");
  g("fonds-propres", "Fonds propres", "Argent apporté par les actionnaires d’une banque et bénéfices qu’elle a gardés. Ils servent de coussin pour absorber les pertes. Une banque dont les pertes dépassent ses fonds propres est en faillite.");
  g("substitution-importations", "Substitution aux importations", "Stratégie de développement qui consiste à protéger l’industrie nationale par des droits de douane élevés, pour produire sur place ce qu’on importait auparavant. Elle a dominé l’Amérique latine de 1930 aux années 1980.");
  g("fuite-capitaux", "Fuite des capitaux", "Sortie massive de l’argent des habitants d’un pays vers l’étranger, par crainte d’une dévaluation, de l’inflation ou d’une confiscation.");
  g("surendettement", "Surendettement", "Situation où la dette est si lourde que le débiteur ne peut plus la payer en entier. Les économistes parlent aussi de debt overhang, un poids de la dette qui décourage l’investissement.");
  g("obligation", "Obligation", "Titre de dette. Celui qui l’achète prête de l’argent à l’émetteur, un État ou une entreprise, qui lui verse des intérêts puis le rembourse à une date fixée.");
  g("taux-reel", "Taux d’intérêt réel", "Taux d’intérêt moins l’inflation. Il mesure ce que coûte vraiment un emprunt, puisque l’inflation réduit la valeur de ce qu’on rembourse.");
  g("termes-echange", "Termes de l’échange", "Rapport entre les prix des exportations et ceux des importations d’un pays. Quand les prix de ce qu’il vend baissent, il doit exporter davantage pour acheter la même chose.");

  /* =====================================================================
     Figure 1. Le recyclage des pétrodollars
     ===================================================================== */
  const figCircuit = fig(330, (() => {
    const box = (x, y, w, t, st, c) => `<rect x="${x}" y="${y}" width="${w}" height="56" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:1.8"/><text x="${x + w / 2}" y="${y + 23}" text-anchor="middle" ${B("var(--ink)")}>${t}</text><text x="${x + w / 2}" y="${y + 41}" text-anchor="middle" ${S}>${st}</text>`;
    let s = `<text x="20" y="24" ${T}>Le recyclage des pétrodollars, 1974-1981</text>`;
    s += box(20, 54, 190, "Pays pétroliers", "Arabie saoudite, Koweït…", "var(--gold)");
    s += box(225, 54, 190, "Banques occidentales", "New York, Londres, Zurich", "var(--plum)");
    s += box(430, 54, 190, "Amérique latine", "Mexique, Brésil, Argentine…", "var(--serial)");
    s += arrow(212, 82, 222, 82, "var(--gold)") + arrow(417, 82, 427, 82, "var(--plum)");
    s += `<text x="216" y="132" text-anchor="middle" ${S}>dépôts</text><text x="422" y="132" text-anchor="middle" ${S}>prêts à taux variable</text>`;
    s += arrow(216, 120, 216, 112, "var(--gold)") + arrow(422, 120, 422, 112, "var(--plum)");
    s += box(225, 196, 190, "Pays importateurs", "dont l’Amérique latine", "var(--note)");
    s += arrow(320, 192, 120, 114, "var(--note)");
    s += `<text x="120" y="176" text-anchor="middle" ${S}>paient leur pétrole</text><text x="120" y="190" text-anchor="middle" ${S}>beaucoup plus cher</text>`;
    s += `<text x="20" y="282" style="fill:var(--ink); font:600 12px Geist, sans-serif">Les dollars font le tour du monde.</text>`;
    s += `<text x="20" y="300" ${S}>Les banques prêtent l’argent des pays pétroliers aux pays qui en manquent. Tant que les taux restent bas</text>`;
    s += `<text x="20" y="316" ${S}>et que les matières premières se vendent cher, le circuit tient. En 1981-1982, les deux conditions disparaissent.</text>`;
    return s;
  })(), "Les excédents des pays exportateurs de pétrole sont déposés dans les grandes banques internationales, qui les prêtent à leur tour, notamment aux pays d’Amérique latine. Schéma d’Œconomia.", "Schéma : les pays pétroliers déposent leurs dollars dans les banques occidentales, qui les prêtent à taux variable à l’Amérique latine ; les pays importateurs paient leur pétrole plus cher aux pays pétroliers.");

  /* =====================================================================
     Figure 2. La dette extérieure de l’Amérique latine
     ===================================================================== */
  const DETTE = [[1970, 29], [1978, 159], [1982, 327]];
  const figDette = fig(320, (() => {
    const L = 70, R = 610, Y = (v) => 270 - v * 0.62, W = (R - L) / DETTE.length;
    let s = `<text x="20" y="24" ${T}>Dette extérieure de l’Amérique latine et des Caraïbes</text>`;
    [0, 100, 200, 300].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v}</text>`; });
    DETTE.forEach(([a, v], i) => {
      const x = L + i * W + W * 0.2, w = W * 0.6;
      s += `<rect x="${x}" y="${Y(v)}" width="${w}" height="${Y(0) - Y(v)}" rx="2" style="fill:${a >= 1982 ? "var(--serial)" : "var(--gold)"}; opacity:.85"><title>${a} : environ ${v} milliards de dollars</title></rect>`;
      s += `<text x="${x + w / 2}" y="${Y(v) - 6}" text-anchor="middle" ${M}>${v}</text><text x="${x + w / 2}" y="${Y(0) + 16}" text-anchor="middle" ${M}>${a}</text>`;
    });
    s += `<text x="${R}" y="306" text-anchor="end" ${M}>milliards de dollars courants</text>`;
    return s;
  })(), "La dette est multipliée par plus de dix entre 1970 et 1982. Dette totale, de toutes origines, en ordres de grandeur arrondis, d’après Federal Reserve History, « Latin American Debt Crisis of the 1980s ».", "Graphique en barres : la dette extérieure latino-américaine passe d’environ 29 milliards de dollars en 1970 à 159 en 1978, puis 327 en 1982.");

  /* =====================================================================
     Figure 3. Le piège des taux variables
     ===================================================================== */
  const TAUX = [[1977, 6.4], [1978, 9.1], [1979, 12.0], [1980, 13.8], [1981, 16.6], [1982, 13.4], [1983, 9.8], [1984, 11.1], [1985, 8.5], [1986, 6.7]];
  const figTaux = fig(320, (() => {
    const L = 60, R = 610, W = (R - L) / TAUX.length, Y = (v) => 270 - v * 12;
    let s = `<text x="20" y="24" ${T}>Le taux de référence des prêts en dollars (LIBOR à six mois)</text>`;
    [0, 5, 10, 15].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v} %</text>`; });
    TAUX.forEach(([a, v], i) => {
      const x = L + i * W + W * 0.18, w = W * 0.64;
      s += `<rect x="${x}" y="${Y(v)}" width="${w}" height="${Y(0) - Y(v)}" rx="2" style="fill:${v > 12 ? "var(--serial)" : "var(--plum)"}; opacity:.8"><title>${a} : ${nb(v)} %</title></rect>`;
      s += `<text x="${x + w / 2}" y="${Y(v) - 6}" text-anchor="middle" ${M}>${nb(v)}</text><text x="${x + w / 2}" y="${Y(0) + 16}" text-anchor="middle" ${M}>${a}</text>`;
    });
    s += `<text x="${L + W * 4.5}" y="52" text-anchor="middle" style="fill:var(--ink); font:600 11px Geist, sans-serif">le choc Volcker</text>`;
    return s;
  })(), "Les prêts accordés à taux variable suivent ce taux. Entre 1977 et 1981, il passe de 6 % à près de 17 %, et les intérêts dus par les pays endettés font plus que doubler sur le même capital. Moyennes annuelles arrondies du taux des dépôts en eurodollars à six mois, très proche du LIBOR, d’après la Réserve fédérale (série H.15, reprise par FRED).", "Graphique en barres : le LIBOR à six mois en dollars passe d’environ 6 % en 1977 à 16,6 % en 1981, puis redescend vers 7 % en 1986.");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["dette-1982"] = {
    auteurs: ["krugman", "stiglitz", "minsky", "friedman"],
    notions: ["taux-de-change", "alea-moral", "preteur-dernier-ressort", "instabilite-financiere", "asymetrie-information"],
    liens: { questions: ["crises", "monnaie"], crises: ["dette82"], lab: 3, tournants: ["trente-glorieuses", "thatcher-reagan", "consensus-washington", "bretton-woods", "decolonisation", "crise-asiatique"] },
    quiz: { theme: "crises", quiz: [
      { q: "D’où venait une grande partie de l’argent prêté à l’Amérique latine dans les années 1970 ?", o: ["Des réserves d’or du Fonds monétaire international", "De l’aide publique du plan Marshall", "De l’épargne des ménages latino-américains", "Des pétrodollars déposés dans les banques occidentales"], c: 3,
        e: "Après 1973, les pays exportateurs de pétrole gagnent beaucoup plus qu’ils ne peuvent dépenser. Ils placent ces dollars dans les grandes banques, qui les prêtent à leur tour, notamment au Mexique, au Brésil et à l’Argentine. Le plan Marshall avait pris fin en 1952." },
      { q: "Pourquoi la hausse des taux américains de 1979-1981 frappe-t-elle si fort les pays endettés ?", o: ["Ils doivent rembourser tout leur capital dès la première hausse", "Les États-Unis interdisent alors tout nouveau prêt à l’étranger", "Leurs prêts sont à taux variable et suivent les taux du marché", "Leurs dettes sont libellées dans leur propre monnaie"], c: 2,
        e: "La plupart des prêts bancaires étaient à taux variable, révisé tous les six mois sur le LIBOR. Quand ce taux passe de 6 % à près de 17 %, les intérêts dus sur la même dette font plus que doubler. Les dettes étaient en dollars, ce qui aggrave encore la charge quand le dollar monte." },
      { q: "Que se passe-t-il le 12 août 1982 ?", o: ["Le Brésil abandonne sa monnaie pour le dollar", "Le Mexique annonce qu’il ne peut plus payer", "Les banques américaines annulent la dette mexicaine", "Le FMI exclut l’Argentine de ses membres"], c: 1,
        e: "Le ministre des Finances mexicain, Jesús Silva Herzog, prévient Washington et le FMI que son pays ne peut plus honorer ses échéances. Les banques cessent de prêter à toute la région, et des pays comme le Brésil et l’Argentine se retrouvent à leur tour en difficulté." },
      { q: "Que fait le plan Brady, lancé en 1989 ?", o: ["Il oblige les pays endettés à adopter le dollar", "Il échange les dettes contre des obligations réduites et garanties", "Il fait prêter davantage les banques aux pays qui réforment", "Il interdit aux banques de prêter aux pays en développement"], c: 1,
        e: "Après sept ans de rééchelonnements, le plan Brady reconnaît que toute la dette ne sera pas payée. Les banques échangent leurs créances contre des obligations d’un montant plus faible ou à taux plus bas, garanties par des titres du Trésor américain. Le Mexique est le premier pays à en profiter." },
      { q: "Pourquoi parle-t-on de « décennie perdue » pour l’Amérique latine ?", o: ["Parce que la région n’a pas connu d’élections pendant dix ans", "Parce que le revenu par habitant était plus bas en 1990 qu’en 1980", "Parce que le plan Brady a annulé toute la dette de la région", "Parce que les exportations de la région ont cessé"], c: 1,
        e: "Pour payer les intérêts, les pays doivent réduire leurs importations, leurs investissements et leurs dépenses publiques. Le revenu moyen par habitant de la région recule et ne retrouve qu’au milieu des années 1990 son niveau de 1980. La pauvreté augmente et l’inflation explose dans plusieurs pays." }
    ]},
    decouvrir: { crise: "dette82", quiz: [0, 1, 3], html: `
<h3>Un coup de téléphone</h3>
<p>Le 12 août 1982, le ministre mexicain des Finances appelle Washington. Son pays doit environ 80 milliards de dollars à l’étranger, et il n’a plus de quoi payer ce qu’il devra la semaine suivante. Au bout du fil, l’heure est grave. Le Mexique est un grand producteur de pétrole, et les banques le considéraient quelques mois plus tôt comme l’un de leurs meilleurs clients. S’il ne peut plus payer, qui le pourra ?</p>
<h3>L’argent du pétrole cherche preneur</h3>
<p>Il faut remonter à 1973. Le prix du pétrole bondit, et les pays qui en exportent gagnent soudain plus qu’ils ne peuvent dépenser. Ils placent ces dollars dans les grandes banques de New York et de Londres. Un banquier qui reçoit de l’argent doit bien le prêter à quelqu’un. Or, dans les pays riches, l’économie va mal, et l’on emprunte peu.</p>
<p>L’Amérique latine, au contraire, veut des usines, des barrages et des routes. L’affaire semble bonne pour tout le monde. Emprunter ne coûte presque rien, car les prix montent aussi vite que les intérêts, et l’on se dit qu’un pays, contrairement à une entreprise, ne fait jamais faillite. La dette de la région passe d’environ 29 milliards de dollars en 1970 à 327 milliards en 1982. Une partie construit réellement quelque chose. Une autre repart aussitôt vers Miami ou la Suisse, dans les comptes des plus riches.</p>
<h3>Le piège se referme</h3>
<p>Deux détails du contrat vont tout changer. Les prêts sont en dollars, et leur taux est révisé tous les six mois. C’est un peu comme si l’on achetait sa maison dans la monnaie d’un autre pays, avec une mensualité que ce pays peut augmenter sans nous demander notre avis.</p>
<p>À partir de 1979, les États-Unis relèvent fortement leurs taux pour vaincre leur propre inflation. Celui des prêts à l’Amérique latine passe d’environ 6 % en 1977 à près de 17 % en 1981. Sans avoir emprunté un dollar de plus, un pays paie alors plus du double d’intérêts. Au même moment, le cuivre, le café et le sucre se vendent moins cher, et les dollars rentrent au compte-gouttes.</p>
${figTaux}
<h3>Sept ans à gagner du temps</h3>
<p>Après l’appel du Mexique, les banques cessent de prêter à toute la région. Elles ont de quoi avoir peur, car les plus grandes banques américaines avaient tant prêté qu’elles risquent elles-mêmes la faillite. On repousse donc les échéances. Le Fonds monétaire international, le FMI, avance de l’argent, mais il exige en échange de sévères économies.</p>
<p>Pour trouver des dollars, les pays achètent moins à l’étranger, renoncent à construire et réduisent leurs dépenses publiques. En 1990, le revenu moyen par habitant est inférieur de près de 10 % à celui de 1980, et presque un Latino-Américain sur deux vit dans la pauvreté. On parle de « décennie perdue ».</p>
<p>En 1989, le ministre américain Nicholas Brady finit par dire tout haut ce que chacun savait : la dette ne sera pas remboursée en entier. Les banques acceptent d’en perdre une partie, et ce qui reste leur est garanti.</p>
<h3>À qui la faute ?</h3>
<p>Les uns accusent les banques, qui ont prêté trop vite. D’autres accusent les gouvernements, qui ont gaspillé une partie de l’argent ou l’ont laissé fuir. D’autres encore rappellent que les taux avaient été décidés à Washington. Paul <a href="#eco-krugman">Krugman</a> et Jeffrey Sachs en ont tiré une idée surprenante. Quand une dette est trop lourde, le pays n’a plus de raison de faire des efforts, et le prêteur peut lui-même gagner à en effacer une partie.</p>
<h3>À retenir</h3>
<p>Un pays qui emprunte dans la monnaie d’un autre, à un taux qui peut changer, dépend de décisions qu’il ne prend pas. Et quand une dette est devenue impossible à payer, repousser l’échéance ne la fait pas disparaître.</p>
` },
    html: `
${essentiel([
  "Dans les années 1970, les grandes banques occidentales prêtent massivement aux pays d’Amérique latine. Elles recyclent les pétrodollars des pays exportateurs de pétrole, et les taux d’intérêt réels sont alors très bas.",
  "Ces prêts sont en dollars et à taux variable. Quand la Réserve fédérale relève fortement ses taux en 1979-1981, les intérêts à payer explosent, et au même moment, le prix des matières premières que la région exporte s’effondre.",
  "Le 12 août 1982, le Mexique annonce qu’il ne peut plus payer. Les banques cessent de prêter à toute la région, et une quinzaine de pays doivent renégocier leur dette. Les grandes banques américaines elles-mêmes sont menacées.",
  "Pendant sept ans, le FMI, les gouvernements et les banques gèrent la crise par des rééchelonnements et des plans d’austérité. Ce n’est qu’en 1989, avec le plan Brady, qu’une partie de la dette est réduite.",
  "L’Amérique latine vit une « décennie perdue », avec un revenu par habitant qui recule, une pauvreté en hausse et l’hyperinflation dans plusieurs pays. La crise ouvre la voie aux grandes réformes libérales des années 1990."
])}

<h3>Un matin d’août 1982</h3>
<p>Le jeudi 12 août 1982, le ministre mexicain des Finances, Jesús Silva Herzog, appelle le président de la Réserve fédérale, Paul Volcker, le secrétaire au Trésor américain et le directeur du <dfn data-g="fmi">FMI</dfn>. Son message tient en une phrase : le Mexique, qui doit environ 80 milliards de dollars à l’étranger, n’a plus assez de dollars pour payer les échéances de la semaine suivante.</p>
<p>Huit jours plus tard, le 20 août, Silva Herzog réunit à New York les représentants de plus d’une centaine de banques créancières et leur demande trois mois de répit pour le remboursement du capital. Puis, le 1er septembre, sous les applaudissements du Congrès, le président José López Portillo nationalise les banques mexicaines et instaure le contrôle des changes, qui limite l’achat de devises étrangères.</p>
<p>L’annonce mexicaine fait l’effet d’un coup de tonnerre. Il faut dire que le Mexique n’est pas un petit pays pauvre, mais un grand producteur de pétrole que les banques considéraient quelques mois plus tôt comme l’un de leurs meilleurs clients. Si le Mexique ne peut pas payer, qui le peut ? En quelques semaines, les banques cessent de prêter à toute l’Amérique latine. Le Brésil, l’Argentine, le Venezuela, le Chili et le Pérou se retrouvent à leur tour dans l’impasse. Ainsi commence une crise de la dette qui va durer sept ans.</p>

<h3>Les années 1970, l’argent facile</h3>
<h4>Des pays qui veulent se développer vite</h4>
<p>Depuis les années 1930, la plupart des pays d’Amérique latine suivent une stratégie de <dfn data-g="substitution-importations">substitution aux importations</dfn>. En d’autres termes, ils protègent leur industrie par des droits de douane élevés, pour produire eux-mêmes ce qu’ils importaient auparavant, des voitures, de l’acier, des appareils électriques. L’État y occupe une grande place : propriétaire des grandes entreprises de l’énergie, de l’acier ou des transports, il investit beaucoup.</p>
<p>Et la stratégie donne des résultats. De 1950 à 1980, le <dfn data-g="pib">PIB</dfn> de la région croît d’environ 5,5 % par an. Le Brésil connaît même un « miracle économique », avec plus de 10 % de croissance par an de 1968 à 1973. Ce modèle a pourtant un talon d’Achille. Les industries protégées exportent peu, alors qu’elles ont besoin d’importer des machines, des pièces et du pétrole, si bien qu’il manque toujours des dollars pour payer ces importations.</p>
<h4>Des banques qui ont trop d’argent</h4>
<p>Les chocs pétroliers de 1973 et 1979 changent la donne (voir le grand tournant <a href="#t-trente-glorieuses">sur les Trente Glorieuses et les chocs pétroliers</a>). Les pays exportateurs de pétrole, comme l’Arabie saoudite ou le Koweït, gagnent soudain beaucoup plus qu’ils ne peuvent dépenser. Que faire de cet argent ? Ils déposent ces <dfn data-g="petrodollars">pétrodollars</dfn> dans les grandes banques de New York, de Londres ou de Zurich.</p>
<p>Les banques, elles, doivent faire fructifier ces dépôts. Or, la demande de crédit reste faible dans les pays riches, englués dans la stagflation, ce mélange de croissance faible et d’inflation forte. Les pays d’Amérique latine, au contraire, ont de grands projets et besoin de dollars. Les banques leur prêtent donc, souvent à plusieurs, en se partageant des crédits géants que l’on appelle prêts syndiqués. C’est le « recyclage des pétrodollars », un circuit qu’encouragent les gouvernements occidentaux et le FMI, et qui évite que l’argent du pétrole ne reste inutilisé.</p>
${figCircuit}
<h4>Un pari qui semble sans risque</h4>
<p>Pour les pays emprunteurs, le calcul semble excellent. Dans les années 1970, l’inflation mondiale dépasse souvent le taux d’intérêt, si bien que le <dfn data-g="taux-reel">taux d’intérêt réel</dfn> est proche de zéro, voire négatif. Emprunter ne coûte presque rien, puisque la hausse des prix ronge la valeur de ce qu’on rembourse. À cela s’ajoute que les matières premières que la région exporte se vendent cher, qu’il s’agisse du pétrole mexicain et vénézuélien, du cuivre chilien, du café ou du soja brésiliens.</p>
<p>Pour les banques, le risque paraît faible. Le président de Citibank, Walter Wriston, défendra encore cette idée en 1982, en pleine crise, par une formule restée célèbre, selon laquelle un pays ne fait jamais faillite. Une entreprise peut disparaître ; un État, lui, existe toujours et peut toujours lever des impôts. Et chaque prêt rapporte aux banques des commissions, qu’elles inscrivent tout de suite dans leurs bénéfices.</p>
<p>La <dfn data-g="dette-exterieure">dette extérieure</dfn> de l’Amérique latine passe d’environ 29 milliards de dollars en 1970 à 159 milliards en 1978, puis à environ 327 milliards en 1982. En douze ans, elle a été multipliée par plus de dix.</p>
${figDette}
<p>Où est passé cet argent ? Une partie finance des usines, des barrages, des routes et l’exploitation du pétrole. Une autre paie des déficits publics, des importations de consommation ou des projets mal conçus. Et une part importante ressort aussitôt du pays, car les ménages et les entreprises les plus riches placent leur argent à l’étranger, à Miami ou en Suisse, par crainte d’une dévaluation. C’est ce que les économistes appellent la <dfn data-g="fuite-capitaux">fuite des capitaux</dfn>. Au Mexique, en Argentine et au Venezuela, elle représente une fraction considérable des sommes empruntées.</p>

<h3>1979-1982, le piège se referme</h3>
<p>En trois ans, tout ce qui rendait la dette supportable se retourne.</p>
<p><b>Les taux d’intérêt explosent.</b> En octobre 1979, Paul Volcker décide de casser l’inflation américaine (voir le grand tournant <a href="#t-thatcher-reagan">sur Thatcher et Reagan</a>). Les taux d’intérêt en dollars montent à des niveaux jamais vus. Or, la plupart des prêts à l’Amérique latine sont à <dfn data-g="taux-variable">taux variable</dfn> : leur taux est révisé tous les six mois sur le <dfn data-g="libor">LIBOR</dfn>, le taux auquel les banques se prêtent entre elles à Londres, plus une marge. Le LIBOR passe d’environ 6 % en 1977 à près de 17 % en 1981. À dette égale, sans un dollar d’emprunt de plus, les intérêts à payer font donc plus que doubler.</p>
${figTaux}
<p><b>Le dollar monte.</b> Les dettes sont libellées en dollars. Or, à partir de 1981, le dollar prend de la valeur, et il faut vendre davantage de produits pour obtenir chaque dollar à rembourser.</p>
<p><b>Les prix des exportations s’effondrent.</b> La récession mondiale de 1981-1982 fait baisser la demande de matières premières. Le prix du cuivre, du café, du sucre, et bientôt du pétrole, recule, si bien que les <dfn data-g="termes-echange">termes de l’échange</dfn> de la région se dégradent. Les pays endettés gagnent donc moins de dollars au moment même où ils doivent en payer davantage. L’étau se resserre.</p>
<p><b>Les prêteurs prennent peur.</b> Pendant un temps, les pays empruntent de nouveau pour payer les intérêts de leurs anciennes dettes, avec des prêts de plus en plus courts. En 1982, la guerre des Malouines entre l’Argentine et le Royaume-Uni inquiète les banques, qui commencent à fermer le robinet. Le 12 août, le Mexique jette l’éponge.</p>

<h3>Comment une dette devient impossible à payer, pas à pas</h3>
<p>Pour voir comment le piège fonctionne, prenons un exemple simplifié. Un pays doit 80 milliards de dollars à des banques étrangères, à taux variable. Il exporte chaque année pour 25 milliards de dollars.</p>
<ol>
<li><b>En 1978, tout va bien.</b> Le taux est de 9 %. Les intérêts coûtent 0,09 × 80 = 7,2 milliards par an, soit environ 29 % des exportations. C’est certes lourd, mais le pays peut payer, d’autant que les banques lui prêtent volontiers de quoi rembourser le capital qui arrive à échéance.</li>
<li><b>En 1981, le taux passe à 17 %.</b> Les intérêts montent à 0,17 × 80 = 13,6 milliards, soit 54 % des exportations, si celles-ci ne changent pas.</li>
<li><b>Les exportations baissent.</b> Avec la chute des prix des matières premières, elles tombent à 21 milliards. Les seuls intérêts absorbent désormais 65 % de ce que le pays gagne à l’étranger. Il lui reste très peu pour acheter les machines, les pièces et les médicaments dont il a besoin.</li>
<li><b>Les banques ne prêtent plus.</b> Jusque-là, le pays remboursait les prêts arrivés à échéance avec de nouveaux prêts. Quand les banques refusent, il doit payer aussi le capital. C’est impossible. Le pays est en <dfn data-g="defaut">défaut de paiement</dfn>.</li>
</ol>
<p>Tout le problème tient en une idée : un pays qui doit de l’argent en monnaie étrangère ne peut pas imprimer cette monnaie. Il doit la gagner, en exportant plus qu’il n’importe. Or, le <dfn data-g="service-dette">service de la dette</dfn>, intérêts et capital compris, se paie en dollars. Si les dollars manquent, la dette devient impayable, quel que soit le budget de l’État.</p>
<p>Un État endetté à l’étranger doit donc franchir deux obstacles. Il doit d’abord trouver l’argent dans son budget, par l’impôt ou par des économies, en monnaie nationale. Il doit ensuite échanger cette monnaie contre des dollars, ce qui n’est possible que si le pays tout entier vend plus à l’étranger qu’il n’y achète. C’est ce que les économistes appellent le problème du transfert, que Keynes avait déjà soulevé en 1929, à propos des réparations que devait payer l’Allemagne.</p>

<h3>Les banques au bord du gouffre</h3>
<p>La crise ne menace pas seulement les pays endettés, mais aussi les plus grandes banques du monde. À la fin de 1982, les prêts des neuf plus grandes banques américaines aux pays en développement représentent près de trois fois leurs <dfn data-g="fonds-propres">fonds propres</dfn>. Autrement dit, perdre un gros tiers de ces prêts suffirait à effacer tout leur coussin de sécurité. Si le Mexique, le Brésil et l’Argentine ne remboursaient pas, plusieurs d’entre elles seraient en faillite. Les banques européennes et japonaises sont elles aussi très exposées.</p>
<p>Les autorités américaines choisissent dès lors de gagner du temps, pour éviter de reconnaître des pertes qui feraient sauter les banques. Les régulateurs laissent les banques garder ces prêts dans leurs comptes à leur pleine valeur, alors que sur le marché, la dette latino-américaine se revend bientôt à une fraction de son montant.</p>

<h3>1982-1989, gérer la crise sans réduire la dette</h3>
<h4>La première réponse, prêter encore et exiger l’austérité</h4>
<p>Le FMI, dirigé par le Français Jacques de Larosière, tient le premier rôle. Il prête aux pays en difficulté, mais à condition qu’ils prennent des mesures sévères, ce qu’on appelle la <dfn data-g="conditionnalite">conditionnalité</dfn>. Il exige en même temps des banques qu’elles continuent de prêter un peu, faute de quoi le FMI ne prêtera pas. Les dettes sont <dfn data-g="reechelonnement">rééchelonnées</dfn>, c’est-à-dire que leurs échéances sont repoussées. On gagne du temps, mais rien n’est effacé.</p>
<p>Pour payer leurs intérêts, les pays endettés doivent dégager des excédents commerciaux. Comme leurs exportations progressent peu, faute de demande mondiale, ils y parviennent surtout en important beaucoup moins. L’excédent vient donc d’une baisse de la production et des revenus, qui réduit les achats à l’étranger, ce que les économistes appellent un ajustement par la contraction. Concrètement, les gouvernements <dfn data-g="devaluation">dévaluent</dfn> leur monnaie, réduisent leurs dépenses publiques, augmentent les impôts et freinent les salaires. L’investissement s’effondre.</p>
<p>Pendant toute la décennie, l’Amérique latine envoie plus d’argent à ses créanciers qu’elle n’en reçoit. Ces transferts nets vers l’étranger, c’est-à-dire les intérêts et remboursements versés moins les nouveaux prêts reçus, atteignent plusieurs points de PIB chaque année. C’est le monde à l’envers : une région à revenu moyen finance des pays riches.</p>
<h4>Le plan Baker, 1985</h4>
<p>En octobre 1985, le secrétaire au Trésor américain, James Baker, reconnaît que l’austérité seule ne suffit pas. Il propose que les banques et les institutions internationales prêtent davantage aux pays qui réforment leur économie, pour qu’ils retrouvent la croissance. Mais les banques, méfiantes, prêtent beaucoup moins que prévu, et le plan échoue.</p>
<h4>Les banques acceptent leurs pertes</h4>
<p>En mai 1987, Citicorp, la plus grande banque américaine, met de côté 3 milliards de dollars pour couvrir ses pertes probables sur l’Amérique latine. Les autres banques suivent. Le geste vaut aveu, et désormais, chacun sait que la dette ne sera pas remboursée en entier. Sur le marché, les créances sur l’Amérique latine s’échangent souvent entre 30 et 60 % de leur valeur, si bien qu’une promesse de 100 dollars se revend entre 30 et 60 dollars.</p>
<h4>Le plan Brady, 1989</h4>
<p>En mars 1989, le nouveau secrétaire au Trésor, Nicholas Brady, change de cap. Pour la première fois, l’objectif est de réduire la dette. Les banques peuvent échanger leurs créances contre de nouvelles <dfn data-g="obligation">obligations</dfn>, d’un montant plus faible ou à un taux d’intérêt plus bas. En échange, ces obligations sont garanties par des titres du Trésor américain achetés avec l’aide du FMI et de la Banque mondiale. Les banques perdent une partie de leur argent ; ce qui reste, en revanche, devient sûr.</p>
<p>Le Mexique conclut le premier accord, négocié en juillet 1989 et signé en février 1990. Suivent notamment le Costa Rica, le Venezuela, l’Uruguay, l’Argentine et le Brésil, puis des pays d’autres régions, comme les Philippines, la Pologne ou le Nigeria. Les « obligations Brady » s’échangent bientôt sur un marché actif. Pour beaucoup d’économistes, la crise de la dette se termine vraiment à ce moment-là.</p>

<h3>La décennie perdue</h3>
<p>Que laissent ces années derrière elles ? La Commission économique des Nations unies pour l’Amérique latine, la CEPAL, les a baptisées d’un nom qui est resté, la « décennie perdue ».</p>
<p><b>Le revenu recule.</b> En 1990, le PIB par habitant de la région est inférieur de près de 10 % à son niveau de 1980, selon la CEPAL. En dix ans, le revenu moyen par habitant a donc reculé d’environ un dixième, et il faudra attendre le milieu des années 1990 pour retrouver le niveau d’avant la crise.</p>
<p><b>La pauvreté augmente.</b> Selon la CEPAL, la part des Latino-Américains vivant dans la pauvreté passe d’environ 40 % en 1980 à près de 48 % en 1990. Presque un habitant sur deux. Les salaires réels baissent fortement dans plusieurs pays, et les services publics se dégradent.</p>
<p><b>L’inflation explose.</b> Les gouvernements, privés de crédit extérieur et de recettes, font de plus en plus financer leurs déficits par leur banque centrale, autrement dit par la planche à billets. La Bolivie connaît une <a href="#t-hyperinflation-1923">hyperinflation</a> en 1984-1985, l’Argentine en 1989-1990, le Pérou en 1990. Au Brésil, l’inflation dépasse 1 000 % par an à la fin de la décennie, malgré plusieurs plans et plusieurs changements de monnaie.</p>
<p><b>Les démocraties reviennent.</b> Paradoxalement, la crise accompagne le retour de la démocratie. Les régimes militaires, discrédités par l’échec économique, cèdent la place à des gouvernements élus, en Argentine en 1983, au Brésil en 1985, avec un président civil élu par un collège électoral, au Chili en 1990.</p>
<p><b>La comparaison avec l’Asie.</b> La Corée du Sud était elle aussi très endettée au début des années 1980. Elle a pourtant traversé la période sans crise grave. Pourquoi elle ? Ses exportations, surtout industrielles, pesaient beaucoup plus lourd par rapport à sa dette, si bien qu’elle pouvait gagner les dollars nécessaires. Cette comparaison a beaucoup pesé dans les débats sur le modèle de développement à suivre.</p>

<h3>Ce qu’en disent les économistes aujourd’hui</h3>
<p><b>Une crise de liquidité ou de solvabilité ?</b> Au début, les autorités ont traité la crise comme un problème de liquidité. Les pays auraient seulement manqué de dollars pendant un temps, et il suffisait de leur prêter en attendant le retour de la croissance. Jeffrey Sachs et d’autres économistes ont soutenu très tôt qu’il s’agissait d’un problème de solvabilité.</p>
<p>La différence se comprend avec un ménage. S’il gagne bien sa vie mais doit payer une grosse facture avant sa paie, il a un problème de liquidité, et un prêt de quelques semaines suffit ; si ses dettes dépassent ce qu’il pourra jamais gagner, il a un problème de solvabilité, et lui prêter davantage ne fait que repousser la faillite. Pour Sachs et ceux qui partageaient son avis, la dette était trop lourde pour être payée, et il fallait la réduire. Pour beaucoup d’économistes, le plan Brady leur a donné raison, mais sept ans plus tard.</p>
<p><b>Le poids de la dette.</b> En 1988 et 1989, <a href="#eco-krugman">Paul Krugman</a> et Jeffrey Sachs ont formalisé l’idée de <dfn data-g="surendettement">surendettement</dfn>. Quand la dette est trop lourde, chaque effort supplémentaire du pays, qu’il exporte plus ou lève plus d’impôts, profite d’abord aux créanciers. Ni l’État ni les entreprises n’ont alors intérêt à investir. Dans ce cas, réduire la dette peut profiter à la fois au débiteur et aux créanciers, qui récupèrent plus qu’en laissant le pays s’enfoncer.</p>
<p>Comment peut-on gagner en renonçant à une partie de son dû ? Krugman a représenté cette idée par une courbe de Laffer de la dette. Tant que la dette reste modérée, une dette plus élevée promet aux créanciers des remboursements plus élevés. Au-delà d’un certain seuil, la relation s’inverse : découragé, le pays investit moins, croît moins et finit par rembourser moins.</p>
<p>Imaginons qu’avec une dette de 100 milliards, le marché attende 40 milliards de remboursements. Si la dette est ramenée à 60 milliards et que le pays, de nouveau motivé, peut en payer 50, les créanciers gagnent 10 milliards par rapport à la situation de départ. C’est toute la logique du plan Brady.</p>
<p><b>La responsabilité des prêteurs.</b> Pour beaucoup d’économistes, les banques ont prêté trop et trop vite, sans évaluer correctement le risque. Elles comptaient peut-être sur un sauvetage par les États en cas de problème, ce qui relève de l’<a href="#c-alea-moral">aléa moral</a>. D’autres répondent que les banques ont bel et bien perdu de l’argent, et que les gouvernements emprunteurs ont gaspillé une partie des sommes ou laissé fuir les capitaux.</p>
<p><b>Les erreurs des pays emprunteurs.</b> Les économistes libéraux, et beaucoup d’institutions internationales, voient dans la crise la faillite du modèle de substitution aux importations. À leurs yeux, des économies fermées, qui exportaient peu, des déficits publics importants et des monnaies surévaluées rendaient la région fragile, et la réponse passait par l’ouverture et la discipline budgétaire. Ce diagnostic mène directement au <a href="#t-consensus-washington">consensus de Washington</a>.</p>
<p><b>Les structuralistes.</b> Les économistes de la CEPAL et de l’école structuraliste, héritiers de Raúl Prebisch, soulignent que le choc venait d’abord de l’extérieur, puisque ni les taux américains ni la chute des prix des matières premières ne dépendaient de la région. Pour eux, l’austérité imposée a fait payer aux populations les plus pauvres une crise dont elles n’étaient pas responsables, et a coûté une décennie de développement.</p>
<p><b>Une crise qui se répète.</b> Carmen Reinhart et Kenneth Rogoff ont montré en 2009 que les défauts sur la dette extérieure reviennent par vagues depuis deux siècles. Le scénario se répète souvent : une période d’argent facile et de prix élevés des matières premières précède une hausse des taux dans les pays riches. La crise de 1982 n’est ni la première ni la dernière.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste ouvert"], [
  ["La hausse des taux américains et la chute des prix des matières premières ont rendu la dette impayable pour une grande partie de la région.", "Quelle part revient au choc extérieur, et quelle part aux choix des pays emprunteurs ?"],
  ["Les sept années de rééchelonnement sans réduction de dette n’ont pas suffi. Le plan Brady, qui réduisait la dette, a accompagné la sortie de crise.", "Aurait-on pu réduire la dette dès 1982 sans mettre en faillite les grandes banques ? La sortie de crise doit-elle surtout au plan Brady, ou à la baisse des taux américains et aux réformes des années 1990 ?"],
  ["Le revenu par habitant de l’Amérique latine a reculé dans les années 1980 et la pauvreté a augmenté.", "L’austérité exigée par le FMI était-elle inévitable, ou a-t-elle aggravé la crise ?"]
])}

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["1973-1974", "Premier choc pétrolier. Début du recyclage des pétrodollars."],
  ["1970-1978", "La dette extérieure de l’Amérique latine passe d’environ 29 à 159 milliards de dollars."],
  ["1979", "Second choc pétrolier. En octobre, Paul Volcker relève fortement les taux américains."],
  ["1981", "Le LIBOR à six mois dépasse 16 % en moyenne. Récession mondiale."],
  ["Avril-juin 1982", "Guerre des Malouines."],
  ["12 août 1982", "Le Mexique annonce qu’il ne peut plus payer ses échéances."],
  ["1er septembre 1982", "Nationalisation des banques mexicaines."],
  ["1982-1983", "Le Brésil, l’Argentine, le Venezuela et d’autres pays renégocient leur dette avec le FMI et les banques."],
  ["1983-1985", "Retour de la démocratie en Argentine, puis au Brésil."],
  ["1984-1985", "Hyperinflation en Bolivie."],
  ["Octobre 1985", "Plan Baker."],
  ["Mai 1987", "Citicorp provisionne 3 milliards de dollars de pertes sur l’Amérique latine."],
  ["Mars 1989", "Plan Brady. En juillet, le Mexique négocie le premier accord, signé en février 1990."],
  ["1989-1990", "Hyperinflation en Argentine et au Pérou."],
  ["1990", "Fin de la « décennie perdue ». Le revenu par habitant est encore inférieur à celui de 1980."]
])}

<h3>S’exercer</h3>
${exo(1, "Le prix du taux variable · découverte", `<p>Un pays doit 50 milliards de dollars à des banques étrangères, à taux variable. Il exporte pour 20 milliards de dollars par an.</p>
<ol><li>Le taux est de 8 %. Combien le pays paie-t-il d’intérêts par an ? Quelle part de ses exportations cela représente-t-il ?</li><li>Le taux passe à 16 %. Refaites les deux calculs.</li><li>Les exportations baissent de 20 % à cause de la chute du prix des matières premières. Quelle part des exportations les intérêts absorbent-ils maintenant ?</li><li>Pourquoi le pays ne peut-il pas simplement imprimer de la monnaie pour payer sa dette ?</li></ol>`,
`<ol><li>0,08 × 50 = <b>4 milliards</b> par an, soit 4 ÷ 20 = <b>20 %</b> des exportations.</li><li>0,16 × 50 = <b>8 milliards</b>, soit <b>40 %</b> des exportations. Les intérêts doublent sans que le pays ait emprunté un dollar de plus.</li><li>Les exportations tombent à 20 × 0,8 = 16 milliards. Les intérêts en absorbent 8 ÷ 16 = <b>50 %</b>.</li><li>Sa dette est en dollars. Sa banque centrale peut créer de la monnaie nationale, pas des dollars. Pour obtenir des dollars, le pays doit exporter, emprunter ou puiser dans ses réserves. Imprimer de la monnaie nationale pour acheter des dollars ferait surtout baisser sa monnaie et monter l’inflation.</li></ol>`)}
${exo(2, "Payer en exportant · intermédiaire", `<p>Le Mexique doit payer 10 milliards de dollars d’intérêts par an. En 1981, il exporte pour 20 milliards et importe pour 24 milliards. Les banques ne lui prêtent plus rien.</p>
<ol><li>Quel est son solde commercial en 1981 ? Comment payait-il ses intérêts jusque-là ?</li><li>Pour payer ses intérêts sans nouveaux prêts, quel solde commercial doit-il dégager ? Si ses exportations restent à 20 milliards, à combien doit-il réduire ses importations ? De combien en pour cent ?</li><li>Le pays dévalue sa monnaie, qui passe de 25 à 150 pesos pour un dollar. Une machine importée coûte 100 000 dollars. Combien coûte-t-elle en pesos avant et après ? Quel est l’effet sur l’investissement des entreprises ?</li><li>Expliquez pourquoi on dit que l’ajustement de la balance commerciale s’est fait « par la contraction » plutôt que « par l’expansion ».</li></ol>`,
`<ol><li>Solde commercial, 20 − 24 = <b>−4 milliards</b>, un déficit. Le pays payait ses 10 milliards d’intérêts et couvrait son déficit de 4 milliards avec de nouveaux emprunts, soit 14 milliards par an au total.</li><li>Il lui faut un excédent de <b>10 milliards</b>. Avec 20 milliards d’exportations, les importations doivent tomber à <b>10 milliards</b>, contre 24. C’est une baisse de 14 ÷ 24 = environ <b>58 %</b>.</li><li>Avant, 100 000 × 25 = <b>2,5 millions de pesos</b>. Après, 100 000 × 150 = <b>15 millions de pesos</b>, six fois plus. Les entreprises renoncent à beaucoup d’achats de machines. L’investissement chute, ce qui pèse sur la croissance future.</li><li>Les exportations n’ont pas pu augmenter assez vite, car la demande mondiale était faible et les prix des matières premières bas. L’excédent a donc été obtenu surtout en réduisant les importations, ce qui passe par moins de production, moins d’investissement et moins de consommation. C’est un ajustement par la contraction.</li></ol>`)}
${exo(3, "Le surendettement et la décote · avancé", `<p>Un pays doit 100 milliards de dollars à ses banques créancières. Sur le marché, ses créances s’échangent à 40 % de leur valeur.</p>
<ol><li>Combien le marché estime-t-il que le pays remboursera au total ? Pourquoi le prix est-il si bas ?</li><li>Plan Brady simplifié. Les banques échangent leurs 100 milliards de créances contre 65 milliards de nouvelles obligations garanties, qui valent leur pleine valeur. Les banques gagnent-elles ou perdent-elles par rapport au prix du marché ? Et par rapport à la valeur inscrite dans leurs comptes ?</li><li>Le pays peut investir dans un projet qui augmente ses recettes en dollars de 2 milliards par an. Avec une dette de 100 milliards dont il ne peut rembourser que 40, à qui profite surtout ce supplément ? Pourquoi cela peut-il décourager l’investissement ?</li><li>Expliquez pourquoi une réduction de dette peut profiter à la fois au pays et à ses créanciers. Quelle condition faut-il pour que ce soit le cas ?</li></ol>`,
`<ol><li>Le marché estime que le pays remboursera environ <b>40 milliards</b>, soit 0,40 × 100. Le prix est bas parce que la dette dépasse ce que le pays peut payer, et que personne ne sait quand ni combien il remboursera.</li><li>Par rapport au marché, les banques <b>gagnent</b>, car elles obtiennent 65 milliards sûrs au lieu de 40 milliards incertains. Par rapport à leurs comptes, où la dette était inscrite à 100, elles <b>perdent 35 milliards</b>, qu’elles doivent reconnaître comme une perte.</li><li>Tant que la dette dépasse de loin ce que le pays peut payer, chaque dollar gagné en plus risque d’aller aux créanciers, qui en réclament davantage. Le pays supporte le coût de l’effort, et les créanciers en touchent l’essentiel du fruit. Ni l’État ni les entreprises n’ont alors intérêt à investir. C’est le problème du surendettement.</li><li>Une dette réduite à un niveau que le pays peut payer rend ses efforts utiles pour lui. Il investit et croît de nouveau, et ses créanciers récupèrent plus que la valeur de marché de l’ancienne dette. Il faut pour cela que le pays soit « du mauvais côté » de la courbe, où la dette est si lourde qu’une réduction augmente ce que les créanciers peuvent espérer. Krugman a appelé cette relation la courbe de Laffer de la dette.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-co3-change">sur le taux de change</a>, <a href="#ex-et2-dette-dyn">sur la dynamique de la dette</a> et <a href="#ex-mo2-taux-reel">sur le taux d’intérêt réel</a>, ainsi que le simulateur du marché émergent, prolongent ce sujet.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Federal Deposit Insurance Corporation, <i>History of the Eighties. Lessons for the Future</i>, vol. 1, chap. 5, « The LDC Debt Crisis », 1997 (${src("https://www.fdic.gov/resources/publications/history-eighties/volume-1/history-80s-volume-1-part2-05.pdf", "lire")}).</li>
<li>Federal Reserve History, « Latin American Debt Crisis of the 1980s » (${src("https://www.federalreservehistory.org/essays/latin-american-debt-crisis", "lire")}).</li>
<li>CEPAL, <i>Panorama social de América Latina</i>, éditions des années 1990, et <i>Anuario estadístico de América Latina y el Caribe</i>.</li>
<li>Jeffrey D. Sachs (dir.), <i>Developing Country Debt and Economic Performance</i>, University of Chicago Press, 1989-1990.</li>
<li>Jeffrey D. Sachs, « External Debt and Macroeconomic Performance in Latin America and East Asia », <i>Brookings Papers on Economic Activity</i>, n° 2, 1985.</li>
<li>Paul Krugman, « Financing vs. Forgiving a Debt Overhang », <i>Journal of Development Economics</i>, vol. 29, n° 3, 1988.</li>
<li>William R. Cline, <i>International Debt Reexamined</i>, Institute for International Economics, 1995.</li>
<li>Carlos Marichal, <i>Nueva historia de las grandes crisis financieras</i>, Debate, 2010.</li>
<li>Carmen M. Reinhart et Kenneth S. Rogoff, <i>This Time Is Different. Eight Centuries of Financial Folly</i>, Princeton University Press, 2009.</li>
<li>James M. Boughton, <i>Silent Revolution. The International Monetary Fund 1979-1989</i>, FMI, 2001 (${src("https://www.imf.org/external/pubs/ft/history/2001/", "lire")}).</li>
<li>Réserve fédérale, H.15, taux des dépôts en eurodollars à six mois, série RILSPDEPM06NA (${src("https://fred.stlouisfed.org/series/RILSPDEPM06NA", "FRED")}).</li>
<li>Paul Krugman, « Market-Based Debt-Reduction Schemes », NBER, document de travail n° 2587, 1988.</li>
</ul>

${retenir([
  "Dans les années 1970, les banques recyclent les pétrodollars en prêtant massivement à l’Amérique latine, en dollars et à taux variable.",
  "De 1979 à 1982, la hausse des taux américains, le dollar fort et la chute des prix des matières premières rendent la dette impayable.",
  "Le 12 août 1982, le Mexique annonce qu’il ne peut plus payer. Les banques cessent de prêter à toute la région, et leurs propres fonds propres sont menacés.",
  "Pendant sept ans, on rééchelonne et on impose l’austérité sans réduire la dette. Il faut attendre le plan Brady de 1989 pour qu’une partie de la dette soit enfin réduite.",
  "La « décennie perdue » laisse un revenu par habitant plus bas qu’en 1980 et une pauvreté plus forte. Elle ouvre la voie aux réformes libérales des années 1990."
], `les notions <a href="#c-taux-de-change">taux de change</a>, <a href="#c-alea-moral">aléa moral</a>, <a href="#c-preteur-dernier-ressort">prêteur en dernier ressort</a>, <a href="#c-instabilite-financiere">instabilité financière</a> et <a href="#c-asymetrie-information">asymétrie d’information</a>, et les grands tournants <a href="#t-thatcher-reagan">sur Thatcher et Reagan</a> et <a href="#t-consensus-washington">sur le consensus de Washington</a>.`)}
`
  };
})();
