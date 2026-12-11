/* Œconomia, grands tournants : la décolonisation et la naissance de l’économie du développement (1945-1980) (11.12.2026).
   Sujet complet, chargé à la demande (table TOURNANTS de chargement.js). Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (n° 79). */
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
  g("colonie", "Colonie", "Territoire gouverné par un État étranger, qui en contrôle la politique, l’administration et souvent l’économie.");
  g("economie-traite", "Économie de traite", "Organisation économique de nombreuses colonies, où l’essentiel de l’activité consiste à produire quelques matières premières pour l’exportation, comme l’arachide, le cacao ou le caoutchouc, et à importer des produits manufacturés.");
  g("termes-echange", "Termes de l’échange", "Rapport entre les prix des exportations et ceux des importations d’un pays. Quand les prix de ce qu’il vend baissent, il doit exporter davantage pour acheter la même chose.");
  g("substitution-importations", "Substitution aux importations", "Stratégie de développement qui consiste à protéger l’industrie nationale par des droits de douane élevés, pour produire sur place ce qu’on importait auparavant.");
  g("planification", "Planification", "Organisation de l’économie selon un plan fixé par l’État, qui décide des grands investissements et des objectifs de production pour plusieurs années.");
  g("dualisme", "Économie duale", "Économie qui juxtapose deux secteurs très différents, un secteur moderne, industriel et urbain, à forte productivité, et un secteur traditionnel, surtout agricole, à faible productivité.");
  g("nationalisation", "Nationalisation", "Transfert à l’État de la propriété d’une entreprise privée, souvent étrangère, avec ou sans indemnisation des anciens propriétaires.");
  g("aide-developpement", "Aide publique au développement", "Dons et prêts à conditions avantageuses que les États riches et les institutions internationales accordent aux pays pauvres pour soutenir leur développement.");
  g("rente", "Rente", "Revenu tiré de la possession d’une ressource rare, comme un gisement de pétrole ou de diamants, plutôt que d’un effort de production.");
  g("malediction-ressources", "Malédiction des ressources", "Constat selon lequel de nombreux pays riches en pétrole ou en minerais croissent moins vite que les autres, à cause de la corruption, des conflits ou de la négligence des autres secteurs.");
  g("institutions", "Institutions", "Règles qui organisent la vie d’une société, comme les lois, le droit de propriété, la justice et la façon dont le pouvoir est exercé et contrôlé.");
  g("franc-cfa", "Franc CFA", "Monnaie créée en 1945 pour les colonies françaises d’Afrique, aujourd’hui utilisée par quatorze pays d’Afrique de l’Ouest et d’Afrique centrale. Son cours est fixe par rapport à l’euro, garanti par la France.");
  g("epargne", "Épargne", "Part du revenu qui n’est pas consommée. Elle permet de financer l’investissement.");
  g("investissement", "Investissement", "Achat de biens qui servent à produire davantage plus tard, comme des machines, des usines, des routes ou des bâtiments.");

  /* =====================================================================
     Figure 1. Le nombre de membres de l’ONU
     ===================================================================== */
  const ONU = [[1945, 51], [1950, 60], [1955, 76], [1960, 99], [1965, 117], [1970, 127], [1975, 144], [1980, 154], [1990, 159], [2000, 189], [2011, 193]];
  const figOnu = fig(320, (() => {
    const L = 60, R = 612, W = (R - L) / ONU.length, Y = (v) => 266 - v * 1.1;
    let s = `<text x="20" y="24" ${T}>Le nombre d’États membres de l’ONU</text>`;
    [0, 50, 100, 150, 200].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v}</text>`; });
    ONU.forEach(([a, v], i) => {
      const x = L + i * W + W * 0.18, w = W * 0.64, c = a >= 1955 && a <= 1975 ? "var(--serial)" : "var(--gold)";
      s += `<rect x="${x}" y="${Y(v)}" width="${w}" height="${Y(0) - Y(v)}" rx="2" style="fill:${c}; opacity:.85"><title>${a} : ${v} membres</title></rect>`;
      s += `<text x="${x + w / 2}" y="${Y(v) - 6}" text-anchor="middle" ${M}>${v}</text><text x="${x + w / 2}" y="${Y(0) + 16}" text-anchor="middle" ${M}>${a}</text>`;
    });
    s += `<text x="${L + 4.5 * W}" y="52" text-anchor="middle" style="fill:var(--serial); font:600 11px Geist, sans-serif">la grande vague des indépendances</text>`;
    s += `<text x="${R}" y="306" text-anchor="end" ${M}>la hausse de 1990 à 2000 vient surtout de la fin de l’URSS et de la Yougoslavie</text>`;
    return s;
  })(), "Le nombre de membres de l’ONU passe de 76 en 1955 à 144 en 1975, quand l’Asie puis l’Afrique accèdent à l’indépendance. En 1960, dix-sept États rejoignent l’organisation, seize pays africains et Chypre. D’après les Nations unies, « Croissance du nombre d’États Membres ».", "Graphique en barres : l’ONU compte 51 membres en 1945, 76 en 1955, 99 en 1960, 127 en 1970, 154 en 1980 et 193 depuis 2011.");

  /* =====================================================================
     Figure 2. Le modèle de Lewis
     ===================================================================== */
  const figLewis = fig(340, (() => {
    const box = (x, y, w, t, st, c) => `<rect x="${x}" y="${y}" width="${w}" height="64" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:1.8"/><text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" ${B("var(--ink)")}>${t}</text><text x="${x + w / 2}" y="${y + 42}" text-anchor="middle" ${S}>${st}</text><text x="${x + w / 2}" y="${y + 56}" text-anchor="middle" ${S}></text>`;
    let s = `<text x="20" y="24" ${T}>Le modèle d’Arthur Lewis (1954) : sortir de la pauvreté par le transfert de travail</text>`;
    s += box(20, 60, 250, "Secteur traditionnel", "agriculture de subsistance, beaucoup de bras", "var(--gold)");
    s += box(370, 60, 250, "Secteur moderne", "usines, mines, plantations, villes", "var(--plum)");
    s += arrow(272, 92, 368, 92, "var(--ink-soft)");
    s += `<text x="320" y="82" text-anchor="middle" ${S}>des travailleurs</text><text x="320" y="110" text-anchor="middle" ${S}>partent</text>`;
    s += `<text x="145" y="150" text-anchor="middle" ${S}>productivité presque nulle</text><text x="145" y="166" text-anchor="middle" ${S}>pour les derniers arrivés</text>`;
    s += `<text x="495" y="150" text-anchor="middle" ${S}>salaire à peine plus élevé,</text><text x="495" y="166" text-anchor="middle" ${S}>productivité bien plus forte</text>`;
    s += `<rect x="370" y="190" width="250" height="50" rx="10" style="fill:var(--card); stroke:var(--serial); stroke-width:1.8"/><text x="495" y="212" text-anchor="middle" ${B("var(--ink)")}>Profits élevés</text><text x="495" y="229" text-anchor="middle" ${S}>réinvestis dans de nouvelles usines</text>`;
    s += arrow(598, 126, 598, 188, "var(--serial)");
    s += `<path d="M 620 215 C 650 215, 650 100, 622 96" style="fill:none; stroke:var(--serial); stroke-width:1.6; stroke-dasharray:4 3"/>`;
    s += `<text x="20" y="276" style="fill:var(--ink); font:600 12px Geist, sans-serif">Tant qu’il reste des bras inutiles à la campagne, les salaires montent peu.</text>`;
    s += `<text x="20" y="296" ${S}>Les profits du secteur moderne grossissent et financent de nouveaux investissements, qui attirent encore</text>`;
    s += `<text x="20" y="314" ${S}>des travailleurs. Le processus s’arrête quand le surplus de main-d’œuvre est épuisé et que les salaires montent,</text>`;
    s += `<text x="20" y="332" ${S}>ce que les économistes appellent le point de Lewis.</text>`;
    return s;
  })(), "Arthur Lewis, économiste né à Sainte-Lucie, a reçu le prix Nobel en 1979, avec Theodore Schultz, pour ses travaux sur le développement, dont ce modèle est le plus connu. Il explique comment un pays pauvre peut s’industrialiser en faisant passer les travailleurs de l’agriculture vers l’industrie. Schéma d’Œconomia d’après Lewis (1954).", "Schéma : des travailleurs passent du secteur traditionnel, où leur productivité est presque nulle, au secteur moderne, où elle est bien plus forte ; les profits y sont réinvestis dans de nouvelles usines, ce qui attire encore des travailleurs.");

  /* =====================================================================
     Figure 3. Ghana et Corée du Sud
     ===================================================================== */
  const DIV = [["Ghana", 1960, 1378], ["Corée du Sud", 1960, 1226], ["Ghana", 2008, 1650], ["Corée du Sud", 2008, 19614]];
  const figDiv = fig(320, (() => {
    const L = 100, R = 612, X = (v) => L + v * (R - L) / 21000;
    let s = `<text x="20" y="24" ${T}>Ghana et Corée du Sud : partis du même niveau, arrivés très loin l’un de l’autre</text>`;
    [0, 5000, 10000, 15000, 20000].forEach((v) => { s += `<line x1="${X(v)}" y1="44" x2="${X(v)}" y2="262" style="stroke:var(--line)"/><text x="${X(v)}" y="278" text-anchor="middle" ${M}>${v.toLocaleString("fr-CH").replace(/ /g, " ")}</text>`; });
    [[1960, 54], [2008, 160]].forEach(([a, y0]) => { s += `<text x="20" y="${y0 + 36}" style="fill:var(--ink); font:700 13px Geist, sans-serif">${a}</text>`; });
    DIV.forEach(([p, a, v], i) => {
      const y = (a === 1960 ? 54 : 160) + (i % 2) * 40, c = p === "Ghana" ? "var(--gold)" : "var(--plum)";
      s += `<rect x="${L}" y="${y}" width="${X(v) - L}" height="30" rx="3" style="fill:${c}; opacity:.85"><title>${p}, ${a} : environ ${v} dollars</title></rect>`;
      const inside = X(v) > R - 150;
      s += `<text x="${inside ? X(v) - 8 : X(v) + 6}" y="${y + 19}" text-anchor="${inside ? "end" : "start"}" style="fill:${inside ? "#fff" : "var(--ink)"}; font:600 11.5px Geist, sans-serif">${p}, ${v.toLocaleString("fr-CH").replace(/ /g, " ")}</text>`;
    });
    s += `<text x="${R}" y="304" text-anchor="end" ${M}>PIB par habitant en dollars internationaux de 1990 (Maddison)</text>`;
    return s;
  })(), "En 1960, le Ghana, indépendant depuis trois ans, était un peu plus riche par habitant que la Corée du Sud. Un demi-siècle plus tard, le Coréen moyen était environ douze fois plus riche que le Ghanéen moyen. Chiffres arrondis d’après Angus Maddison, <i>Historical Statistics of the World Economy</i>, 2010.", "Graphique en barres : en 1960, PIB par habitant d’environ 1 380 dollars au Ghana et 1 230 en Corée du Sud ; en 2008, environ 1 650 au Ghana et 19 600 en Corée du Sud.");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["decolonisation"] = {
    auteurs: ["acemoglu", "sen", "duflo", "stiglitz"],
    notions: ["institutions-inclusives", "modele-solow", "avantage-comparatif", "rente", "capabilites"],
    liens: { questions: ["commerce", "inegalites"], crises: ["dette82"], lab: 3, tournants: ["gatt-omc", "dette-1982", "consensus-washington", "plan-marshall"] },
    quiz: { theme: "commerce", quiz: [
      { q: "Pourquoi l’économie de nombreuses colonies était-elle fragile au moment de l’indépendance ?", o: ["Elle reposait sur quelques matières premières exportées", "Elle était entièrement fermée au commerce avec le reste du monde", "Elle disposait déjà d’industries trop nombreuses et trop coûteuses", "Elle produisait surtout pour le marché intérieur du pays"], c: 0,
        e: "Les colonies avaient été organisées pour fournir des matières premières, cacao, arachide, cuivre ou caoutchouc, et acheter des produits manufacturés. Les routes et les chemins de fer allaient des mines et des plantations vers les ports. À l’indépendance, ces pays dépendaient d’une poignée de produits dont les prix variaient beaucoup." },
      { q: "Que soutient la thèse de Prebisch et Singer, formulée en 1950 ?", o: ["Que les pays pauvres doivent se spécialiser dans les matières premières", "Que l’aide étrangère suffit à développer un pays pauvre en quelques années", "Que les colonies étaient plus riches que leurs anciennes métropoles", "Que les matières premières perdent de la valeur face aux produits industriels"], c: 3,
        e: "Selon Raúl Prebisch et Hans Singer, les termes de l’échange des pays exportateurs de matières premières se dégradent à long terme. Il faut vendre toujours plus de café ou de cuivre pour acheter le même tracteur. D’où leur conseil de s’industrialiser. La thèse reste discutée, car les prix des matières premières connaissent aussi de longues périodes de hausse." },
      { q: "Selon le modèle d’Arthur Lewis, comment un pays pauvre peut-il s’industrialiser ?", o: ["En renvoyant les travailleurs des villes vers les campagnes", "En faisant passer des paysans vers l’industrie", "En interdisant tout investissement étranger dans le pays", "En augmentant fortement les salaires agricoles dès le départ"], c: 1,
        e: "Dans le modèle de Lewis, l’agriculture compte beaucoup de travailleurs dont le départ ne réduit presque pas la production. L’industrie peut les embaucher à un salaire à peine plus élevé. Ses profits sont réinvestis, ce qui crée de nouveaux emplois, jusqu’à ce que le surplus de main-d’œuvre soit épuisé." },
      { q: "Que demandent les pays du tiers-monde avec le « nouvel ordre économique international » de 1974 ?", o: ["La suppression de l’ONU et du FMI, jugés trop occidentaux", "Des prix stables pour leurs matières premières", "Le retour de leurs anciennes métropoles à leur tête", "L’adoption du dollar comme monnaie commune du Sud"], c: 1,
        e: "Encouragés par le succès de l’OPEP en 1973, les pays du Sud font voter à l’ONU une déclaration qui réclame des prix stables et justes pour les matières premières, le droit de nationaliser leurs ressources, plus d’aide et une plus grande place dans les institutions comme le FMI et la Banque mondiale. Ces demandes restent pour l’essentiel sans effet après la crise de la dette de 1982." },
      { q: "Comment Daron Acemoglu, Simon Johnson et James Robinson expliquent-ils les écarts de richesse entre anciennes colonies ?", o: ["Par le climat tropical et les maladies, qui freinent la production", "Par la religion majoritaire de la population", "Par la taille et la forme du territoire de chaque pays", "Par les institutions héritées de la colonisation"], c: 3,
        e: "Selon leur étude de 2001, là où les colons européens se sont installés en nombre, ils ont créé des institutions qui protégeaient la propriété et limitaient le pouvoir. Là où ils ne venaient que pour extraire des richesses, ils ont mis en place des institutions extractives, souvent reprises par les élites après l’indépendance. Leur thèse est influente, mais discutée. Ils s’opposent à ceux qui, comme Jeffrey Sachs, insistent sur le climat et les maladies." }
    ]},
    html: `
${essentiel([
  "De 1945 à 1975, plus de quatre-vingts pays d’Asie, d’Afrique et des Caraïbes deviennent indépendants. En 1960, l’« année de l’Afrique », dix-sept pays africains accèdent à l’indépendance.",
  "Ces nouveaux pays héritent d’économies tournées vers l’exportation de quelques matières premières, avec peu d’industrie, peu d’écoles et des frontières tracées par les colonisateurs.",
  "Leur volonté de se développer vite donne naissance à une nouvelle branche de la science économique, l’économie du développement, avec Arthur Lewis, Raúl Prebisch, Ragnar Nurkse ou Walt Rostow.",
  "La plupart des nouveaux États choisissent un État très présent, la planification, la protection de l’industrie et la nationalisation des ressources. Ils s’organisent aussi pour peser ensemble, à Bandung en 1955, à la CNUCED en 1964 ou avec le « nouvel ordre économique international » de 1974.",
  "Les résultats divergent fortement. Une partie de l’Asie rattrape les pays riches, alors que beaucoup de pays africains stagnent après 1975. Les économistes débattent encore du poids de l’héritage colonial, des institutions, des politiques choisies et de l’aide."
])}

<h3>Un monde qui change de visage</h3>
<p>En 1945, une grande partie de l’humanité vit encore dans des <dfn data-g="colonie">colonies</dfn>. Le Royaume-Uni gouverne l’Inde, une grande partie de l’Afrique et de nombreuses îles. La France possède l’Indochine, l’Afrique du Nord, l’Afrique occidentale et équatoriale et Madagascar. Les Pays-Bas contrôlent l’Indonésie, la Belgique le Congo, le Portugal l’Angola et le Mozambique.</p>
<p>Trente ans plus tard, presque tous ces territoires sont indépendants. L’Inde et le Pakistan en 1947, l’Indonésie en 1949, le Ghana en 1957, premier pays d’Afrique subsaharienne à se libérer d’une puissance européenne. En 1960, l’« année de l’Afrique », dix-sept pays africains accèdent à l’indépendance, dont le Nigeria, le Congo belge, le Sénégal, la Côte d’Ivoire et Madagascar. L’Algérie suit en 1962, après huit ans de guerre, puis les colonies portugaises en 1974 et 1975.</p>
<p>Certaines indépendances sont négociées, d’autres arrachées par la guerre, en Indochine, en Algérie, au Kenya ou en Angola. Dans tous les cas, les nouveaux dirigeants veulent prouver que l’indépendance politique peut s’accompagner du développement économique. Le Ghanéen Kwame Nkrumah résume cette ambition par une formule célèbre, adaptée de l’Évangile, « Cherchez d’abord le royaume politique, et tout le reste vous sera donné par surcroît ».</p>
${figOnu}

<h3>L’héritage économique des colonies</h3>
<p><b>Une économie de traite.</b> La plupart des colonies avaient été organisées pour produire quelques matières premières destinées à la métropole. L’arachide au Sénégal, le cacao en Gold Coast, l’actuel Ghana, le cuivre au Congo belge et en Rhodésie du Nord, l’actuelle Zambie, le caoutchouc en Malaisie, le café en Ouganda. On parle d’<dfn data-g="economie-traite">économie de traite</dfn>. À l’indépendance, un ou deux produits représentent souvent plus de la moitié des exportations.</p>
<p><b>Des infrastructures tournées vers la mer.</b> Les routes et les chemins de fer reliaient les mines et les plantations aux ports, pas les villes du pays entre elles ni les pays voisins entre eux. Il est souvent plus facile de commercer avec l’ancienne métropole qu’avec le pays d’à côté.</p>
<p><b>Peu d’écoles et peu de cadres.</b> En 1960, le Congo belge, immense pays de 15 millions d’habitants, compte moins d’une trentaine de diplômés universitaires congolais, seize selon le chiffre le plus souvent cité. L’alphabétisation est faible dans la plupart des colonies africaines. Les postes de direction, dans l’administration comme dans les entreprises, étaient réservés aux Européens.</p>
<p><b>Des frontières artificielles.</b> Les frontières africaines ont été tracées par les puissances européennes, notamment lors de la conférence de Berlin de 1884-1885, souvent sans tenir compte des peuples qui vivaient là. Certaines réunissent des groupes rivaux, d’autres coupent des peuples en deux.</p>
<p><b>Des liens monétaires.</b> Les colonies françaises d’Afrique utilisaient depuis 1945 le <dfn data-g="franc-cfa">franc CFA</dfn>, dont le cours fixe était garanti par le Trésor français. Après l’indépendance, la plupart des pays le gardent. Il assure une inflation plus faible que dans les pays voisins, mais ses critiques y voient le maintien d’une dépendance envers la France.</p>
<p>L’héritage n’est pas seulement négatif. La colonisation a aussi laissé des routes, des ports, des hôpitaux, des écoles de missionnaires et l’accès au marché mondial. Mais l’essentiel avait été pensé pour servir les intérêts de la métropole.</p>

<h3>Une nouvelle science, l’économie du développement</h3>
<p>Après 1945, des économistes commencent à se demander comment un pays pauvre peut devenir riche. La question est nouvelle sous cette forme. Elle donne naissance à l’économie du développement.</p>
<h4>Le grand coup de pouce</h4>
<p>En 1943, l’économiste Paul Rosenstein-Rodan soutient qu’une usine isolée ne peut pas réussir dans un pays pauvre. Elle n’aurait pas assez de clients, de fournisseurs, de routes ni d’électricité. Mais si l’on construit en même temps beaucoup d’usines, chacune trouve des clients chez les salariés des autres. Il faut donc un « grand coup de pouce », un effort d’<dfn data-g="investissement">investissement</dfn> massif et coordonné, que seul l’État peut organiser. Ragnar Nurkse parle de même d’un « cercle vicieux de la pauvreté ». Un pays pauvre épargne peu, donc investit peu, donc reste pauvre.</p>
<h4>L’économie duale de Lewis</h4>
<p>En 1954, Arthur Lewis, né à Sainte-Lucie, dans les Caraïbes, propose un modèle devenu classique. Les pays pauvres ont une <dfn data-g="dualisme">économie duale</dfn>. Un secteur traditionnel, surtout agricole, emploie beaucoup trop de monde. Si une partie des paysans partait, la production agricole ne baisserait presque pas. Un secteur moderne, fait d’usines, de mines et de plantations, est bien plus productif.</p>
${figLewis}
<p>Le développement consiste à faire passer les travailleurs du premier secteur vers le second. Comme il y a beaucoup de bras inutiles à la campagne, les usines peuvent embaucher à un salaire à peine plus élevé que le revenu agricole. Leurs profits sont élevés et réinvestis, ce qui crée de nouveaux emplois. Le processus continue jusqu’à ce qu’il n’y ait plus de surplus de main-d’œuvre. C’est ce qui s’est passé en Europe au XIXe siècle, au Japon, puis en Corée du Sud et en Chine.</p>
<h4>Les étapes de Rostow</h4>
<p>En 1960, l’Américain Walt Rostow publie <i>Les Étapes de la croissance économique</i>. Selon lui, tous les pays passent par cinq étapes, de la société traditionnelle à la consommation de masse. L’étape décisive est le « décollage », quand l’investissement dépasse 10 % du revenu national et que quelques industries entraînent toute l’économie. Le livre porte le sous-titre « Un manifeste non communiste ». Il veut montrer que le capitalisme offre aux pays pauvres une voie plus sûre que le modèle soviétique.</p>
<h4>Le calcul des planificateurs</h4>
<p>Pour chiffrer leurs plans, beaucoup de gouvernements et d’organismes d’aide utilisent un modèle simple, conçu par les économistes Roy Harrod et Evsey Domar. La croissance y dépend de deux choses. D’abord la part du revenu mise de côté, l’<dfn data-g="epargne">épargne</dfn>, et investie. Ensuite la quantité de capital qu’il faut pour produire un franc de plus. Si l’épargne nationale ne suffit pas à atteindre la croissance visée, l’aide étrangère doit combler la différence. Le raisonnement est séduisant, mais il oublie que chaque machine supplémentaire rapporte moins que la précédente. C’est la leçon du <a href="#c-modele-solow">modèle de Solow</a>, publié en 1956. Selon lui, accumuler du capital ne suffit pas à faire croître durablement le revenu par habitant. Il faut aussi du progrès technique. L’exercice 3 compare les deux approches.</p>
<h4>La critique de Prebisch et de la CEPAL</h4>
<p>En 1950, l’Argentin Raúl Prebisch, à la tête de la Commission économique pour l’Amérique latine, la CEPAL, et l’Allemand Hans Singer, aux Nations unies, publient séparément une thèse qui va marquer le tiers-monde. À long terme, les prix des matières premières baisseraient par rapport à ceux des produits manufacturés. Les <dfn data-g="termes-echange">termes de l’échange</dfn> des pays pauvres se dégraderaient. Il faudrait vendre toujours plus de café ou de cuivre pour acheter le même tracteur.</p>
<p>Leur explication est double. Quand les revenus augmentent, la demande de produits manufacturés augmente plus vite que celle de café ou de sucre. Et les gains de productivité dans l’industrie des pays riches se traduisent par des salaires plus élevés, alors que dans les matières premières, ils se traduisent par des prix plus bas. La conclusion est claire. Pour se développer, il faut s’industrialiser, au besoin en protégeant les industries naissantes, c’est-à-dire en les abritant de la concurrence étrangère le temps qu’elles apprennent à produire aussi bien que leurs rivales. L’Allemand Friedrich List défendait déjà cette idée en 1841. Cette thèse conteste la conclusion qu’on tire souvent de la théorie de l’<a href="#c-avantage-comparatif">avantage comparatif</a>, qui conseille aux pays de se spécialiser dans ce qu’ils produisent le mieux.</p>
<h4>Les théories de la dépendance</h4>
<p>Dans les années 1960 et 1970, des économistes plus radicaux, comme André Gunder Frank, Samir Amin ou Walter Rodney, vont plus loin. Pour eux, le sous-développement n’est pas un retard, mais le résultat d’une relation inégale. Les pays du « centre » se sont enrichis en exploitant ceux de la « périphérie », et le commerce mondial continue de les appauvrir. Le livre de Walter Rodney, <i>Et l’Europe sous-développa l’Afrique</i>, paru en 1972, devient un classique. Leurs critiques font remarquer que les pays d’Asie de l’Est se sont enrichis justement en s’ouvrant au commerce mondial, ce que ces théories jugeaient impossible.</p>

<h3>Les stratégies des nouveaux États</h3>
<h4>L’État aux commandes</h4>
<p>La plupart des nouveaux États choisissent un rôle très fort pour l’État. Le modèle soviétique, qui semble avoir industrialisé l’URSS en quelques décennies, impressionne. En Inde, le Premier ministre Jawaharlal Nehru et le statisticien Prasanta Chandra Mahalanobis lancent en 1956 un deuxième plan quinquennal centré sur l’industrie lourde, l’acier, les machines et l’énergie. La <dfn data-g="planification">planification</dfn> fixe les grands investissements, et un système de licences contrôle les entreprises privées.</p>
<p>Les pays protègent leurs industries par des droits de douane élevés. C’est la stratégie de <dfn data-g="substitution-importations">substitution aux importations</dfn>, déjà suivie en Amérique latine depuis les années 1930. Au lieu d’importer des voitures ou des réfrigérateurs, on taxe fortement ceux qui viennent de l’étranger pour que des usines nationales les fabriquent. Pour ses partisans, c’est le moyen d’apprendre à produire. Pour ses critiques, des usines abritées de la concurrence restent chères et peu efficaces.</p>
<h4>Le socialisme africain</h4>
<p>En Tanzanie, le président Julius Nyerere proclame en 1967, par la déclaration d’Arusha, un « socialisme africain » fondé sur l’Ujamaa, la solidarité villageoise. Des millions de paysans sont regroupés, parfois de force, dans des villages collectifs. La production agricole en souffre. Au Ghana, Kwame Nkrumah lance de grands projets industriels, dont le barrage d’Akosombo sur la Volta, achevé en 1965. L’endettement explose et il est renversé en 1966.</p>
<h4>Reprendre le contrôle des ressources</h4>
<p>Les nouveaux États veulent profiter eux-mêmes de leurs richesses naturelles. En 1956, l’Égypte de Nasser nationalise le canal de Suez. Le Congo nationalise l’Union minière du Haut-Katanga en 1967, la Zambie ses mines de cuivre en 1969-1970, l’Algérie ses hydrocarbures en 1971, le Chili son cuivre la même année. Ces <dfn data-g="nationalisation">nationalisations</dfn> doivent permettre de garder la <dfn data-g="rente">rente</dfn> dans le pays.</p>
<h4>S’unir pour peser</h4>
<p>En avril 1955, vingt-neuf pays d’Asie et d’Afrique se réunissent à Bandung, en Indonésie. C’est la première affirmation du « tiers-monde », une expression inventée en 1952 par le démographe français Alfred Sauvy, sur le modèle du tiers état de 1789. En 1961 naît à Belgrade le mouvement des non-alignés, qui refuse de choisir entre les États-Unis et l’URSS.</p>
<p>En 1964, à l’initiative des pays du Sud, l’ONU crée la Conférence des Nations unies sur le commerce et le développement, la CNUCED, dirigée par Raúl Prebisch. Les pays en développement s’y regroupent dans le « groupe des 77 ». Ils obtiennent en 1968 des préférences commerciales, c’est-à-dire des droits de douane plus bas sur leurs exportations vers les pays riches. En 1970, l’Assemblée générale de l’ONU fixe aux pays riches l’objectif de consacrer 0,7 % de leur revenu national à l’<dfn data-g="aide-developpement">aide publique au développement</dfn>, un chiffre proposé l’année précédente par la commission Pearson. La plupart des pays riches ne l’atteindront jamais.</p>
<p>En mai 1974, encouragés par le succès de l’OPEP, qui vient de quadrupler le prix du pétrole (voir le grand tournant <a href="#t-trente-glorieuses">sur les Trente Glorieuses et les chocs pétroliers</a>), les pays du Sud font voter à l’Assemblée générale de l’ONU une déclaration sur un « nouvel ordre économique international ». Ils réclament des prix stables et justes pour les matières premières, le droit de nationaliser, plus d’aide et une plus grande place dans les institutions internationales.</p>

<h3>Des destins qui divergent</h3>
<p><b>Les premières années.</b> Dans les années 1960, la croissance est souvent honorable. Beaucoup de pays africains connaissent une croissance de plusieurs pour cent par an. Les écoles, les routes, les universités et les hôpitaux se multiplient. L’espérance de vie progresse rapidement.</p>
<p><b>L’Asie de l’Est décolle.</b> La Corée du Sud et Taïwan, anciennes colonies japonaises, puis Singapour, la Malaisie et la Thaïlande, connaissent une croissance très rapide à partir des années 1960. Leurs États sont aussi très interventionnistes. Mais contrairement à beaucoup d’autres pays, ils poussent leurs entreprises à exporter et les jugent sur leurs résultats à l’étranger. Ils investissent massivement dans l’éducation et réalisent souvent une réforme agraire qui distribue les terres aux paysans. Le contraste entre le Ghana et la Corée du Sud, partis d’un niveau de vie comparable en 1960, résume cette divergence.</p>
${figDiv}
<p><b>L’Afrique subsaharienne stagne.</b> Après le milieu des années 1970, une grande partie de l’Afrique subsaharienne s’enfonce. La chute des prix des matières premières, l’endettement, les coups d’État, les guerres civiles et la corruption se combinent. En 2000, le revenu moyen par habitant de la région est plus bas qu’en 1975. Il ne retrouve son niveau de 1974 qu’en 2008. Dans les années 1980, la plupart des pays doivent appliquer des programmes d’ajustement structurel du FMI et de la Banque mondiale (voir le grand tournant <a href="#t-consensus-washington">sur le consensus de Washington</a>).</p>
<p><b>Des exceptions africaines.</b> Le Botswana, l’un des pays les plus pauvres du monde à son indépendance en 1966, connaît l’une des croissances les plus rapides du monde pendant trente ans. Il a su gérer sa rente de diamants avec prudence, en gardant des institutions stables et peu corrompues. Maurice, petite île de l’océan Indien, se développe grâce au textile et au tourisme.</p>
<p><b>La malédiction des ressources.</b> À l’inverse, plusieurs pays très riches en pétrole ou en minerais, comme le Nigeria, l’Angola ou le Congo, ont peu profité de leurs richesses. Les économistes parlent de <dfn data-g="malediction-ressources">malédiction des ressources</dfn>. La rente attire la corruption et les conflits, fait monter la monnaie au détriment des autres exportations, et dispense l’État de bâtir un impôt sur l’activité de ses habitants. Le deuxième mécanisme fonctionne ainsi. Les dollars du pétrole, changés en monnaie locale, font monter son cours, et les produits agricoles ou industriels du pays deviennent trop chers à l’étranger. On parle de « syndrome hollandais ». Quant au troisième, un État qui vit de la rente n’a pas besoin de l’impôt de ses citoyens, et il a donc moins de comptes à leur rendre.</p>

<h3>Ce qu’en disent les économistes aujourd’hui</h3>
<p><b>Le poids des institutions.</b> En 2001, <a href="#eco-acemoglu">Daron Acemoglu</a>, Simon Johnson et James Robinson publient une étude devenue célèbre. Là où les colons européens se sont installés en nombre, comme en Amérique du Nord ou en Australie, ils ont créé des <dfn data-g="institutions">institutions</dfn> qui protégeaient la propriété de tous et limitaient le pouvoir. Là où la maladie les empêchait de s’installer, ils ont mis en place des institutions extractives, conçues pour prélever des richesses. Après l’indépendance, les nouvelles élites ont souvent gardé ces institutions à leur profit. Pour eux, ce sont les <a href="#c-institutions-inclusives">institutions inclusives</a> qui expliquent la richesse à long terme. Ils ont reçu le prix Nobel en 2024. Pour séparer l’effet des institutions de celui du climat ou de la richesse, ils s’appuient sur la mortalité des premiers colons, qui indique où les Européens pouvaient s’installer. Leur méthode a été critiquée, notamment par David Albouy, qui conteste la qualité de leurs données sur la mortalité des colons.</p>
<p><b>Les blessures profondes.</b> Nathan Nunn a montré en 2008 que les régions africaines d’où l’on a déporté le plus d’esclaves sont aujourd’hui les plus pauvres. En 2011, avec Leonard Wantchekon, il a montré que la confiance entre les habitants y reste plus faible. William Easterly et Ross Levine ont souligné en 1997 que la grande diversité ethnique de nombreux pays africains, souvent liée aux frontières coloniales, a rendu plus difficile l’accord sur les biens publics comme les routes ou les écoles.</p>
<p><b>Les erreurs de politique.</b> D’autres économistes, comme Anne Krueger ou Jagdish Bhagwati, insistent sur les erreurs des nouveaux États eux-mêmes. Des industries trop protégées et inefficaces, des prix agricoles fixés trop bas qui ruinaient les paysans, des entreprises publiques déficitaires et des monnaies surévaluées ont freiné la croissance. Une monnaie surévaluée a un cours officiel trop élevé, qui renchérit les exportations et rend les importations artificiellement bon marché. Le contraste avec l’Asie de l’Est, qui exportait, montre selon eux l’importance des choix politiques.</p>
<p><b>Le rôle de l’État.</b> Des économistes comme Alice Amsden, Robert Wade ou Ha-Joon Chang répondent que l’Asie de l’Est ne s’est pas développée par le libre marché, mais par un État très actif, qui protégeait, subventionnait et orientait ses industries. La différence avec l’Afrique ou l’Amérique latine tiendrait moins au degré d’intervention qu’à sa qualité, et à l’exigence de résultats à l’exportation.</p>
<p><b>Le débat sur l’aide.</b> Jeffrey Sachs soutient qu’une aide massive et bien ciblée peut sortir les pays les plus pauvres du « piège de la pauvreté ». William Easterly et l’économiste zambienne Dambisa Moyo jugent au contraire que l’aide a souvent nourri la corruption et découragé les réformes. <a href="#eco-duflo">Esther Duflo</a> et Abhijit Banerjee, prix Nobel en 2019, proposent de sortir de ce débat général en testant chaque programme, une école, un vaccin, un microcrédit, par des expériences rigoureuses, pour savoir ce qui marche vraiment. Comme pour tester un médicament, on tire au sort les villages ou les écoles qui reçoivent le programme, puis on les compare aux autres.</p>
<p><b>Le développement comme liberté.</b> Enfin, <a href="#eco-sen">Amartya Sen</a>, né en Inde britannique en 1933, invite à ne pas mesurer le développement par le seul revenu. Ce qui compte, ce sont les <a href="#c-capabilites">capabilités</a>, ce que les gens peuvent réellement faire et être, se nourrir, se soigner, s’instruire, participer à la vie publique. Son approche a inspiré l’indice de développement humain du PNUD, créé en 1990.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste ouvert"], [
  ["Les anciennes colonies ont connu des destins très différents. Une partie de l’Asie a rattrapé les pays riches, alors que beaucoup de pays d’Afrique subsaharienne se sont appauvris de 1975 à 2000.", "Quelle part revient à l’héritage colonial, et quelle part aux politiques choisies après l’indépendance ?"],
  ["Les pays d’Asie de l’Est qui ont réussi ont beaucoup investi dans l’éducation et poussé leurs entreprises à exporter.", "Leur succès doit-il plus au marché ou à un État interventionniste mais exigeant ?"],
  ["Plusieurs pays très riches en ressources naturelles ont crû moins vite que d’autres, mais le Botswana montre que ce n’est pas une fatalité.", "L’aide au développement accélère-t-elle la croissance, ou décourage-t-elle les réformes ?"]
])}

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["1884-1885", "Conférence de Berlin sur le partage de l’Afrique."],
  ["1943", "Paul Rosenstein-Rodan et le « grand coup de pouce »."],
  ["1945", "Création du franc CFA."],
  ["1947", "Indépendance de l’Inde et du Pakistan."],
  ["1949", "Indépendance de l’Indonésie."],
  ["1950", "Thèse de Prebisch et Singer sur les termes de l’échange."],
  ["1952", "Alfred Sauvy invente l’expression « tiers-monde »."],
  ["1954", "Modèle d’Arthur Lewis."],
  ["Avril 1955", "Conférence de Bandung."],
  ["1956", "Deuxième plan quinquennal indien. Nationalisation du canal de Suez."],
  ["1957", "Indépendance du Ghana."],
  ["1960", "« Année de l’Afrique », dix-sept indépendances. Rostow publie <i>Les Étapes de la croissance économique</i>."],
  ["1961", "Naissance du mouvement des non-alignés."],
  ["1962", "Indépendance de l’Algérie."],
  ["1964", "Création de la CNUCED et du groupe des 77."],
  ["1967", "Déclaration d’Arusha en Tanzanie."],
  ["1974", "Déclaration sur un nouvel ordre économique international."],
  ["1974-1975", "Indépendance des colonies portugaises."]
])}

<h3>S’exercer</h3>
${exo(1, "Les termes de l’échange · découverte", `<p>Un pays exporte du cacao et importe des tracteurs. En 1960, une tonne de cacao se vend 600 dollars et un tracteur coûte 3 000 dollars. En 1970, la tonne de cacao vaut 540 dollars et le tracteur 4 500 dollars.</p>
<ol><li>Combien de tonnes de cacao faut-il vendre pour acheter un tracteur en 1960 ? Et en 1970 ?</li><li>Un indice base 100 compare un prix à celui de l’année de départ. Si un prix passe de 50 à 60 dollars, son indice vaut 60 ÷ 50 × 100 = 120. On calcule l’indice des termes de l’échange en divisant l’indice du prix des exportations par celui du prix des importations, base 100 en 1960. Calculez cet indice en 1970.</li><li>Le pays a-t-il gagné ou perdu ? Comment cela illustre-t-il la thèse de Prebisch et Singer ?</li><li>Pourquoi une forte hausse du prix du cacao, comme en 2024, ne suffit-elle pas à réfuter cette thèse ?</li></ol>`,
`<ol><li>1960, 3 000 ÷ 600 = <b>5 tonnes</b>. 1970, 4 500 ÷ 540 = environ <b>8,3 tonnes</b>.</li><li>Indice du prix des exportations, 540 ÷ 600 × 100 = 90. Indice du prix des importations, 4 500 ÷ 3 000 × 100 = 150. Termes de l’échange, 90 ÷ 150 × 100 = <b>60</b>.</li><li>Le pays a <b>perdu</b>. Il doit vendre deux tiers de cacao en plus pour acheter le même tracteur. C’est exactement ce que décrivent Prebisch et Singer, une dégradation des termes de l’échange qui appauvrit les pays exportateurs de matières premières.</li><li>Leur thèse porte sur une tendance de très long terme. Les prix des matières premières varient beaucoup d’une année à l’autre, avec des envolées et des chutes. Une hausse, même forte, peut être suivie d’une baisse. Pour juger la thèse, il faut regarder des séries sur plusieurs décennies, et les études aboutissent à des conclusions différentes selon les produits et les périodes.</li></ol>`)}
${exo(2, "Le surplus de main-d’œuvre · intermédiaire", `<p>Un pays compte 10 millions de paysans, qui produisent ensemble 10 millions de tonnes de riz par an. Les agronomes estiment que 7 millions de paysans suffiraient pour produire la même quantité. Chaque paysan consomme une tonne de riz par an. Une usine moderne peut produire 3 000 francs par ouvrier et par an, et doit payer chaque ouvrier un peu plus que ce qu’il obtenait à la campagne, soit l’équivalent de 1 000 francs.</p>
<ol><li>Combien de paysans forment le surplus de main-d’œuvre ? Que devient la production de riz s’ils partent ?</li><li>2 millions de paysans partent travailler à l’usine. Quelle valeur produisent-ils ? Quels salaires reçoivent-ils ? Quel profit l’industrie dégage-t-elle ?</li><li>Que se passe-t-il pour le riz ? Les paysans restés à la campagne peuvent-ils nourrir les ouvriers ?</li><li>Pourquoi le modèle prévoit-il que les salaires finiront par monter ? Comment appelle-t-on ce moment ?</li></ol>`,
`<ol><li>10 − 7 = <b>3 millions</b> de paysans. Leur départ ne réduit pas la production, qui reste à <b>10 millions de tonnes</b>, car leur productivité est presque nulle.</li><li>Production, 2 millions × 3 000 = <b>6 milliards de francs</b>. Salaires, 2 millions × 1 000 = <b>2 milliards</b>. Profit, <b>4 milliards de francs</b>, qui peuvent être réinvestis dans de nouvelles usines.</li><li>La production de riz reste de 10 millions de tonnes. Les 8 millions de paysans en mangent 8, il reste <b>2 millions de tonnes</b> à vendre en ville, juste assez pour nourrir les 2 millions d’ouvriers. C’est le surplus agricole qui rend l’industrialisation possible.</li><li>Quand les 3 millions de travailleurs en trop ont quitté la campagne, chaque départ supplémentaire réduit la production agricole. Le riz devient plus rare, son prix monte, et l’industrie doit payer davantage pour attirer des ouvriers. C’est le <b>point de Lewis</b>. Pour la Chine, la date fait débat. Certains économistes chinois le situent dans les années 2000, alors qu’une étude du FMI de 2013 le prévoyait entre 2020 et 2025.</li></ol>`)}
${exo(3, "Le modèle de Harrod-Domar et le besoin d’aide · avancé", `<p>Dans les années 1950 et 1960, beaucoup de planificateurs utilisent le modèle de Harrod-Domar. Le taux de croissance du PIB vaut g = s ÷ v, où s est le taux d’<dfn data-g="epargne">épargne</dfn>, en part du PIB, et v le coefficient de capital, c’est-à-dire le nombre de francs d’investissement nécessaires pour produire un franc de plus chaque année.</p>
<ol><li>Un pays épargne 8 % de son PIB et v vaut 4. Quel est son taux de croissance ? Sa population augmente de 2,5 % par an. Que devient le revenu par habitant ?</li><li>Le gouvernement vise une croissance de 6 % par an. Quel taux d’investissement faut-il ? Si l’épargne nationale reste à 8 %, quel « déficit de financement » l’aide étrangère doit-elle combler, en part du PIB ?</li><li>William Easterly a montré que ce raisonnement a été utilisé pendant des décennies pour calculer les besoins d’aide, alors que la croissance prévue ne suivait pas. Donnez deux raisons pour lesquelles l’aide peut ne pas produire la croissance prévue.</li><li>Comparez avec le <a href="#c-modele-solow">modèle de Solow</a>. Pourquoi, selon ce modèle, l’investissement seul ne peut-il pas soutenir une croissance durable du revenu par habitant ?</li></ol>`,
`<ol><li>g = 8 ÷ 4 = <b>2 %</b> par an. Comme la population croît de 2,5 %, le revenu par habitant <b>baisse</b> d’environ 0,5 % par an.</li><li>Il faut s = g × v = 6 × 4 = <b>24 % du PIB</b>. Avec 8 % d’épargne nationale, l’aide doit combler <b>16 % du PIB</b>, un montant énorme.</li><li>L’aide peut remplacer l’épargne nationale au lieu de s’y ajouter, si le gouvernement ou les ménages épargnent moins quand l’aide arrive. Elle peut être détournée par la corruption ou financer des projets peu productifs, ce qui fait monter v. Elle peut aussi décourager les réformes. Enfin, la croissance dépend aussi de l’éducation, des institutions et du progrès technique, que le modèle ignore.</li><li>Dans le modèle de Solow, les rendements du capital sont décroissants. Chaque machine supplémentaire rapporte moins que la précédente. Accumuler du capital fait croître l’économie pendant un temps, puis la croissance du revenu par habitant ralentit et ne peut continuer que grâce au progrès technique. Le modèle de Harrod-Domar, qui suppose un v constant, surestime donc l’effet durable de l’investissement.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-co2-termes">sur les termes de l’échange</a>, <a href="#ex-cr2-solow">sur le modèle de Solow</a> et <a href="#ex-cr3-coree">sur la croissance coréenne</a>, ainsi que le simulateur du marché émergent, prolongent ce sujet.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Nations unies, « Croissance du nombre d’États Membres de l’Organisation des Nations Unies de 1945 à nos jours » (${src("https://www.un.org/fr/about-us/growth-in-un-membership", "lire")}).</li>
<li>W. Arthur Lewis, « Economic Development with Unlimited Supplies of Labour », <i>The Manchester School</i>, vol. 22, n° 2, 1954.</li>
<li>Paul N. Rosenstein-Rodan, « Problems of Industrialisation of Eastern and South-Eastern Europe », <i>Economic Journal</i>, vol. 53, 1943.</li>
<li>Raúl Prebisch, <i>The Economic Development of Latin America and Its Principal Problems</i>, CEPAL, 1950 ; Hans W. Singer, « The Distribution of Gains between Investing and Borrowing Countries », <i>American Economic Review</i>, vol. 40, n° 2, 1950.</li>
<li>Walt W. Rostow, <i>Les Étapes de la croissance économique</i>, Seuil, 1963 (<i>The Stages of Economic Growth</i>, 1960).</li>
<li>Walter Rodney, <i>Et l’Europe sous-développa l’Afrique</i>, Éditions caribéennes, 1986 (<i>How Europe Underdeveloped Africa</i>, 1972).</li>
<li>Daron Acemoglu, Simon Johnson et James A. Robinson, « The Colonial Origins of Comparative Development », <i>American Economic Review</i>, vol. 91, n° 5, 2001.</li>
<li>David Y. Albouy, « The Colonial Origins of Comparative Development: An Empirical Investigation: Comment », <i>American Economic Review</i>, vol. 102, n° 6, 2012.</li>
<li>Nathan Nunn, « The Long-Term Effects of Africa’s Slave Trades », <i>Quarterly Journal of Economics</i>, vol. 123, n° 1, 2008.</li>
<li>Nathan Nunn et Leonard Wantchekon, « The Slave Trade and the Origins of Mistrust in Africa », <i>American Economic Review</i>, vol. 101, n° 7, 2011.</li>
<li>William Easterly et Ross Levine, « Africa’s Growth Tragedy: Policies and Ethnic Divisions », <i>Quarterly Journal of Economics</i>, vol. 112, n° 4, 1997.</li>
<li>William Easterly, <i>Les Pays pauvres sont-ils condamnés à le rester ?</i>, Éditions d’Organisation, 2006 (<i>The Elusive Quest for Growth</i>, MIT Press, 2001).</li>
<li>Amartya Sen, <i>Un nouveau modèle économique. Développement, justice, liberté</i>, Odile Jacob, 2000.</li>
<li>Abhijit V. Banerjee et Esther Duflo, <i>Repenser la pauvreté</i>, Seuil, 2012.</li>
<li>Angus Maddison, <i>Historical Statistics of the World Economy: 1-2008 AD</i>, 2010 (${src("https://www.rug.nl/ggdc/historicaldevelopment/maddison/", "lire")}).</li>
<li>Frederick Cooper, <i>L’Afrique depuis 1940</i>, Payot, 2008.</li>
</ul>

${retenir([
  "De 1945 à 1975, plus de quatre-vingts pays deviennent indépendants. Ils héritent d’économies tournées vers l’exportation de quelques matières premières.",
  "L’économie du développement naît de leur volonté de rattraper les pays riches. Lewis décrit le passage des travailleurs de l’agriculture vers l’industrie, Prebisch et Singer la dégradation des termes de l’échange.",
  "La plupart des nouveaux États choisissent un État fort, la planification, la protection de l’industrie et la nationalisation des ressources, et s’unissent pour peser à l’ONU et à la CNUCED.",
  "Les destins divergent. Une partie de l’Asie rattrape les pays riches en exportant, alors que beaucoup de pays africains stagnent après 1975.",
  "Les économistes débattent encore du poids des institutions héritées, des choix politiques, des ressources naturelles et de l’aide."
], `les notions <a href="#c-institutions-inclusives">institutions inclusives</a>, <a href="#c-modele-solow">modèle de Solow</a>, <a href="#c-avantage-comparatif">avantage comparatif</a>, <a href="#c-rente">rente</a> et <a href="#c-capabilites">capabilités</a>, et les grands tournants <a href="#t-gatt-omc">sur le GATT et l’OMC</a>, <a href="#t-dette-1982">sur la crise de la dette de 1982</a> et <a href="#t-consensus-washington">sur le consensus de Washington</a>.`)}
`
  };
})();
