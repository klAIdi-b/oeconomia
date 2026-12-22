/* Œconomia, grands tournants : du GATT à l’OMC, l’ouverture du commerce mondial (1947-2026) (11.12.2026).
   Sujet complet, chargé à la demande (table TOURNANTS de chargement.js). Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (n° 78). */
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
  g("pib", "PIB", "Produit intérieur brut. Valeur de tout ce qu’un pays produit en une année. On l’utilise pour mesurer la taille d’une économie et comparer des dépenses entre elles.");
  g("droits-douane", "Droits de douane", "Taxes prélevées sur les produits importés. Elles les rendent plus chers et protègent les producteurs nationaux de la concurrence étrangère.");
  g("protectionnisme", "Protectionnisme", "Politique qui protège les producteurs d’un pays contre la concurrence étrangère, par des droits de douane, des quotas ou des règles qui gênent les importations.");
  g("libre-echange", "Libre-échange", "Situation où les biens et les services circulent entre les pays sans droits de douane ni autres obstacles.");
  g("nation-favorisee", "Clause de la nation la plus favorisée", "Règle selon laquelle un avantage commercial accordé à un pays, par exemple un droit de douane plus bas, doit être accordé à tous les autres membres. Elle interdit de traiter un partenaire mieux que les autres.");
  g("traitement-national", "Traitement national", "Règle selon laquelle un produit importé, une fois la frontière passée, doit être traité comme un produit national, par exemple pour les impôts ou les normes.");
  g("consolidation", "Consolidation", "Engagement d’un pays à ne pas relever un droit de douane au-dessus d’un plafond. Le droit appliqué peut être plus bas, mais pas plus haut sans compensation.");
  g("cycle", "Cycle de négociations", "Longue négociation entre tous les membres du GATT ou de l’OMC, qui aboutit à un accord d’ensemble, par exemple pour baisser les droits de douane. On dit aussi round, en anglais.");
  g("quota", "Quota", "Limite fixée à la quantité d’un produit qu’on peut importer pendant une période.");
  g("subvention", "Subvention", "Aide versée par l’État à une entreprise ou à un secteur. À l’exportation, elle permet de vendre à l’étranger moins cher que le coût de production.");
  g("dumping", "Dumping", "Vente d’un produit à l’étranger à un prix inférieur à celui pratiqué sur le marché national, ou à son coût de production.");
  g("propriete-intellectuelle", "Propriété intellectuelle", "Droits qui protègent les créations de l’esprit, comme les brevets sur les inventions, les droits d’auteur ou les marques.");
  g("represailles", "Représailles", "Mesures qu’un pays prend contre un autre en réponse à une décision qu’il juge déloyale, par exemple en relevant à son tour ses droits de douane.");
  g("union-douaniere", "Union douanière", "Groupe de pays qui suppriment les droits de douane entre eux et appliquent les mêmes droits aux produits venant de l’extérieur, comme l’Union européenne.");
  g("avantage-comparatif", "Avantage comparatif", "Idée de David Ricardo selon laquelle chaque pays gagne à se spécialiser dans ce qu’il produit relativement le mieux, même s’il est moins efficace que ses partenaires en tout.");
  g("perte-seche", "Perte sèche", "Perte de bien-être que personne ne récupère, ni les consommateurs, ni les producteurs, ni l’État. Elle mesure le gaspillage causé par une taxe ou un droit de douane.");
  g("valeur-ajoutee", "Valeur ajoutée", "Valeur qu’une entreprise ajoute aux biens qu’elle achète. C’est la différence entre le prix de ce qu’elle vend et le prix de ce qu’elle a acheté pour le produire.");

  /* =====================================================================
     Figure 1. Les huit cycles du GATT
     ===================================================================== */
  const CYCLES = [["Genève", "1947", 23], ["Annecy", "1949", 13], ["Torquay", "1950-1951", 38], ["Genève", "1956", 26], ["Dillon", "1960-1961", 26], ["Kennedy", "1964-1967", 62], ["Tokyo", "1973-1979", 102], ["Uruguay", "1986-1994", 123]];
  const figCycles = fig(340, (() => {
    const L = 60, R = 612, W = (R - L) / CYCLES.length, Y = (v) => 262 - v * 1.6;
    let s = `<text x="20" y="24" ${T}>Les huit cycles du GATT et le nombre de pays participants</text>`;
    [0, 50, 100].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v}</text>`; });
    CYCLES.forEach(([n, d, p], i) => {
      const x = L + i * W + W * 0.18, w = W * 0.64, c = i < 5 ? "var(--gold)" : i < 7 ? "var(--plum)" : "var(--serial)";
      s += `<rect x="${x}" y="${Y(p)}" width="${w}" height="${Y(0) - Y(p)}" rx="2" style="fill:${c}; opacity:.85"><title>${n}, ${d} : ${p} pays</title></rect>`;
      s += `<text x="${x + w / 2}" y="${Y(p) - 6}" text-anchor="middle" ${M}>${p}</text>`;
      s += `<text x="${x + w / 2}" y="${Y(0) + 16}" text-anchor="middle" style="fill:var(--ink); font:600 11px Geist, sans-serif">${n}</text><text x="${x + w / 2}" y="${Y(0) + 30}" text-anchor="middle" ${M}>${d}</text>`;
    });
    s += `<rect x="${L}" y="314" width="12" height="10" style="fill:var(--gold)"/><text x="${L + 17}" y="323" ${S}>droits de douane seuls</text>`;
    s += `<rect x="${L + 170}" y="314" width="12" height="10" style="fill:var(--plum)"/><text x="${L + 187}" y="323" ${S}>plus dumping et obstacles non tarifaires</text>`;
    s += `<rect x="${L + 420}" y="314" width="12" height="10" style="fill:var(--serial)"/><text x="${L + 437}" y="323" ${S}>naissance de l’OMC</text>`;
    return s;
  })(), "Les premiers cycles ne portent que sur les droits de douane des produits industriels. À partir du Kennedy Round, les négociations s’élargissent. Le cycle d’Uruguay ajoute l’agriculture, les services, la propriété intellectuelle et crée l’OMC. D’après l’Organisation mondiale du commerce, « The GATT years ».", "Graphique en barres : 23 pays à Genève en 1947, 13 à Annecy, 38 à Torquay, 26 à Genève en 1956 et au Dillon Round, 62 au Kennedy Round, 102 au Tokyo Round et 123 au cycle d’Uruguay.");

  /* =====================================================================
     Figure 2. La clause de la nation la plus favorisée
     ===================================================================== */
  const figNPF = fig(330, (() => {
    const box = (x, y, t, st, c) => `<rect x="${x}" y="${y}" width="150" height="50" rx="9" style="fill:var(--card); stroke:${c}; stroke-width:1.8"/><text x="${x + 75}" y="${y + 21}" text-anchor="middle" ${B("var(--ink)")}>${t}</text><text x="${x + 75}" y="${y + 38}" text-anchor="middle" ${S}>${st}</text>`;
    let s = `<text x="20" y="24" ${T}>La nation la plus favorisée : un avantage pour un est un avantage pour tous</text>`;
    s += `<text x="160" y="56" text-anchor="middle" style="fill:var(--serial); font:700 12px Geist, sans-serif">Sans la clause</text><text x="480" y="56" text-anchor="middle" style="fill:var(--gold); font:700 12px Geist, sans-serif">Avec la clause</text>`;
    s += `<line x1="320" y1="44" x2="320" y2="300" style="stroke:var(--line); stroke-dasharray:4 4"/>`;
    s += box(85, 74, "Pays A importe", "des vélos", "var(--ink-soft)") + box(405, 74, "Pays A importe", "des vélos", "var(--ink-soft)");
    [["Pays B", "allié · 5 %"], ["Pays C", "voisin · 20 %"], ["Pays D", "rival · 40 %"]].forEach(([p, t], i) => {
      const x = 20 + i * 100;
      s += `<rect x="${x}" y="214" width="90" height="46" rx="8" style="fill:var(--card); stroke:var(--serial); stroke-width:1.5"/><text x="${x + 45}" y="234" text-anchor="middle" ${B("var(--ink)")}>${p}</text><text x="${x + 45}" y="251" text-anchor="middle" ${S}>${t}</text>`;
      s += arrow(x + 45, 212, 160, 128, "var(--serial)");
    });
    ["Pays B", "Pays C", "Pays D"].forEach((p, i) => {
      const x = 340 + i * 100;
      s += `<rect x="${x}" y="214" width="90" height="46" rx="8" style="fill:var(--card); stroke:var(--gold); stroke-width:1.5"/><text x="${x + 45}" y="234" text-anchor="middle" ${B("var(--ink)")}>${p}</text><text x="${x + 45}" y="251" text-anchor="middle" ${S}>5 % pour tous</text>`;
      s += arrow(x + 45, 212, 480, 128, "var(--gold)");
    });
    s += `<text x="160" y="286" text-anchor="middle" ${S}>chaque partenaire a son droit de douane,</text><text x="160" y="300" text-anchor="middle" ${S}>on achète au mieux traité, pas au moins cher</text>`;
    s += `<text x="480" y="286" text-anchor="middle" ${S}>la baisse accordée à B profite à tous,</text><text x="480" y="300" text-anchor="middle" ${S}>on achète au producteur le plus efficace</text>`;
    return s;
  })(), "La clause de la nation la plus favorisée, l’article premier du GATT, interdit les traitements de faveur. Une baisse négociée avec un pays s’étend automatiquement à tous les membres. Les unions douanières et les zones de libre-échange, comme l’Union européenne, sont la principale exception autorisée. Schéma d’Œconomia.", "Schéma en deux parties : sans la clause, le pays A applique 5 % aux vélos du pays B, 20 % à ceux de C et 40 % à ceux de D ; avec la clause, les trois pays paient tous 5 %.");

  /* =====================================================================
     Figure 3. Le règlement des différends à l’OMC
     ===================================================================== */
  const figDiff = fig(330, (() => {
    const steps = [["1. Consultations", "60 jours"], ["2. Groupe spécial", "trois experts"], ["3. Appel", "sept juges"], ["4. Conformité", "le perdant s’adapte"], ["5. Représailles", "si rien ne change"]];
    let s = `<text x="20" y="24" ${T}>Comment l’OMC tranche un conflit commercial</text>`;
    steps.forEach(([t, st], i) => {
      const x = 20 + i * 122, c = i === 2 ? "var(--serial)" : "var(--plum)";
      s += `<rect x="${x}" y="60" width="110" height="64" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:1.8"/><text x="${x + 55}" y="86" text-anchor="middle" style="fill:var(--ink); font:700 11.5px Geist, sans-serif">${t}</text><text x="${x + 55}" y="106" text-anchor="middle" ${S}>${st}</text>`;
      if (i < 4) s += arrow(x + 111, 92, x + 121, 92, "var(--ink-soft)");
    });
    s += `<rect x="264" y="146" width="110" height="64" rx="10" style="fill:var(--note-soft); opacity:.5"/><text x="319" y="170" text-anchor="middle" style="fill:var(--serial); font:700 11px Geist, sans-serif">Bloqué depuis</text><text x="319" y="186" text-anchor="middle" style="fill:var(--serial); font:700 11px Geist, sans-serif">décembre 2019</text><text x="319" y="202" text-anchor="middle" ${S}>faute de juges</text>`;
    s += arrow(319, 144, 319, 126, "var(--serial)");
    s += `<text x="20" y="246" style="fill:var(--ink); font:600 12px Geist, sans-serif">La nouveauté de 1995 : le perdant ne peut plus bloquer la décision.</text>`;
    s += `<text x="20" y="266" ${S}>Sous le GATT, un rapport n’était adopté que si tous les membres, y compris le pays condamné, l’acceptaient.</text>`;
    s += `<text x="20" y="284" ${S}>À l’OMC, il est adopté sauf si tous les membres s’y opposent. Les États-Unis bloquant la nomination des juges,</text>`;
    s += `<text x="20" y="302" ${S}>un perdant peut faire appel « dans le vide ». Une cinquantaine de membres, dont l’UE, la Chine et la Suisse,</text>`;
    s += `<text x="20" y="320" ${S}>ont créé en 2020 un arrangement d’arbitrage provisoire. Ils sont 62 en septembre 2026.</text>`;
    return s;
  })(), "Le règlement des différends est souvent présenté comme le cœur de l’OMC. Depuis que l’Organe d’appel n’a plus assez de juges, le système fonctionne en partie à vide. Schéma d’Œconomia d’après l’Organisation mondiale du commerce.", "Schéma en cinq étapes : consultations, groupe spécial, appel, mise en conformité, représailles ; l’étape de l’appel est bloquée depuis décembre 2019.");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["gatt-omc"] = {
    auteurs: ["ricardo", "krugman", "stiglitz", "smith"],
    notions: ["avantage-comparatif", "rendements-croissants", "dilemme-prisonnier", "surplus", "jeux-repetes"],
    liens: { questions: ["commerce"], crises: ["krach29"], lab: 2, tournants: ["bretton-woods", "plan-marshall", "consensus-washington", "decolonisation", "chine"] },
    quiz: { theme: "commerce", quiz: [
      { q: "Pourquoi les pays créent-ils le GATT en 1947 ?", o: ["Pour fixer le cours des monnaies par rapport à l’or", "Pour éviter de revivre la guerre commerciale des années 1930", "Pour remplacer l’Organisation des Nations unies", "Pour financer la reconstruction de l’Europe"], c: 1,
        e: "Après le tarif Smoot-Hawley de 1930 et les représailles qui ont suivi, le commerce mondial s’était effondré pendant la Grande Dépression. Les vainqueurs de 1945 veulent des règles pour faire baisser les droits de douane et empêcher qu’un pays ne les relève à sa guise. Les monnaies relèvent du FMI, la reconstruction du plan Marshall." },
      { q: "Que dit la clause de la nation la plus favorisée ?", o: ["Chaque pays peut choisir ses partenaires préférés", "Les pays les plus pauvres ne paient aucun droit de douane", "Le pays le plus riche fixe les règles du commerce", "Un avantage accordé à un membre doit l’être à tous les membres"], c: 3,
        e: "C’est l’article premier du GATT. Si un pays baisse son droit de douane sur les vélos d’un partenaire, il doit le baisser pour tous les membres. La clause empêche les traitements de faveur et étend chaque concession à tout le monde. Les unions douanières et des préférences pour les pays pauvres sont des exceptions autorisées." },
      { q: "Qu’ajoute la création de l’OMC en 1995 par rapport au GATT ?", o: ["Un tribunal dont le perdant ne peut plus bloquer la décision", "La suppression de tous les droits de douane dans le monde", "Une monnaie commune pour le commerce international", "L’interdiction de toutes les subventions agricoles"], c: 0,
        e: "L’OMC couvre aussi les services et la propriété intellectuelle, et surtout elle dispose d’un règlement des différends plus contraignant. Sous le GATT, un pays condamné pouvait bloquer l’adoption du rapport. À l’OMC, la décision est adoptée sauf si tous les membres s’y opposent. Les droits de douane, eux, n’ont pas disparu." },
      { q: "Pourquoi le cycle de Doha, lancé en 2001, n’a-t-il jamais abouti ?", o: ["Parce que riches et émergents s’opposent sur l’agriculture", "Parce que l’OMC a été dissoute en 2008", "Parce que les pays riches voulaient supprimer toute aide à l’agriculture", "Parce que la Chine a refusé de rejoindre l’OMC"], c: 0,
        e: "Les pays en développement demandaient la baisse des subventions agricoles des pays riches. Les pays riches demandaient en échange l’ouverture des marchés industriels des grands émergents, comme l’Inde, le Brésil ou la Chine. Les négociations ont échoué en 2008. Seuls des accords plus limités ont été conclus depuis, comme celui de Bali en 2013." },
      { q: "Que montre l’étude du « choc chinois » de David Autor et ses coauteurs ?", o: ["Que l’entrée de la Chine à l’OMC n’a eu aucun effet sur l’emploi", "Que les importations chinoises ont fait monter les salaires de tous les ouvriers", "Que les régions exposées aux importations chinoises ont perdu des emplois", "Que le commerce avec la Chine a fait baisser le PIB américain"], c: 2,
        e: "Le commerce apporte des gains à l’ensemble du pays, avec des prix plus bas et de nouveaux débouchés. Mais Autor, Dorn et Hanson ont montré en 2013 que les régions industrielles les plus exposées aux importations chinoises ont perdu des emplois pendant longtemps, sans que leurs habitants retrouvent facilement du travail ailleurs. Les gains et les pertes ne tombent pas sur les mêmes personnes." }
    ]},
    html: `
${essentiel([
  "Dans les années 1930, la guerre des droits de douane, ouverte par le tarif américain Smoot-Hawley de 1930, aggrave la Grande Dépression, et le commerce mondial s’effondre.",
  "En 1947, vingt-trois pays signent à Genève l’Accord général sur les tarifs douaniers et le commerce, le GATT. Ses règles principales tiennent en peu de mots : pas de discrimination entre partenaires, des droits de douane plafonnés, et des baisses négociées ensemble.",
  "En huit cycles de négociations, de 1947 à 1994, les droits de douane sur les produits industriels des pays riches tombent à quelques pour cent, et le commerce mondial croît plus vite que la production.",
  "En 1995, l’Organisation mondiale du commerce, l’OMC, remplace le GATT. Elle couvre aussi les services, l’agriculture et la propriété intellectuelle, et elle a un tribunal dont les décisions s’imposent. La Chine la rejoint en 2001.",
  "Depuis 2008, pourtant, le système est en panne. Le cycle de Doha a échoué, le tribunal d’appel est bloqué depuis 2019, et les grandes puissances relèvent de nouveau leurs droits de douane. Les économistes débattent des gains du commerce et de ceux qui en paient le prix."
])}

<h3>Le souvenir des années 1930</h3>
<p>Plus de mille économistes signent une pétition pour demander au président des États-Unis de ne pas signer une loi. Il la signe quand même. Nous sommes en juin 1930, le président s’appelle Herbert Hoover, et la loi est le tarif Smoot-Hawley, du nom de ses deux auteurs au Congrès, qui relève les <dfn data-g="droits-douane">droits de douane</dfn> sur plus de 20 000 produits. Le Canada, la France, l’Espagne, l’Italie et bien d’autres répondent par des <dfn data-g="represailles">représailles</dfn>. En 1932, le Royaume-Uni abandonne à son tour le <dfn data-g="libre-echange">libre-échange</dfn>, qu’il pratiquait depuis près d’un siècle, et réserve des tarifs préférentiels à son empire.</p>
<p>Chacun espère protéger ses emplois en fermant ses frontières. Le problème, c’est que quand tout le monde fait de même, chacun perd ses débouchés. Entre 1929 et 1933, le commerce mondial recule d’environ un quart en volume et des deux tiers en valeur, en partie à cause de la crise elle-même, en partie à cause du <dfn data-g="protectionnisme">protectionnisme</dfn>. L’ampleur de ce rôle reste certes discutée, et l’économiste Douglas Irwin estime que le tarif Smoot-Hawley n’a eu qu’un effet limité sur la Dépression elle-même.</p>
<p>La situation ressemble à un <a href="#c-dilemme-prisonnier">dilemme du prisonnier</a> : chaque pays a intérêt à se protéger quoi que fassent les autres, mais tous se retrouvent plus pauvres que s’ils avaient coopéré (voir la crise <a href="#crise-krach29">de 1929</a>).</p>
<p>Le secrétaire d’État américain Cordell Hull, prix Nobel de la paix en 1945, en tire une conviction : le commerce libre favorise la paix, et la guerre commerciale prépare la guerre tout court. Dès 1934, il fait voter une loi qui permet au président de négocier des baisses de droits de douane, pays par pays.</p>

<h3>1947, la naissance du GATT</h3>
<h4>L’organisation qui n’a pas vu le jour</h4>
<p>À Bretton Woods, en 1944, les Alliés créent le FMI et la Banque mondiale (voir le grand tournant <a href="#t-bretton-woods">sur Bretton Woods</a>). Ils prévoient une troisième institution, l’Organisation internationale du commerce, dont la charte est signée à La Havane en 1948. Mais le Congrès américain, qui la juge trop ambitieuse, ne la ratifie pas, et en 1950, le président Truman renonce à la lui soumettre de nouveau. L’organisation ne verra jamais le jour.</p>
<h4>Un accord provisoire qui dure quarante-sept ans</h4>
<p>Que reste-t-il alors ? Un accord d’attente. Vingt-trois pays avaient en effet négocié à Genève une série de baisses de droits de douane, inscrites dans un accord signé le 30 octobre 1947 et entré en vigueur le 1er janvier 1948, l’Accord général sur les tarifs douaniers et le commerce, en anglais <i>General Agreement on Tariffs and Trade</i>, le GATT. Conçu comme provisoire, il va pourtant servir de règle du commerce mondial jusqu’en 1994, avec un petit secrétariat installé à Genève.</p>
<h4>Les règles du jeu, pas à pas</h4>
<p><b>Ne pas discriminer.</b> La règle la plus importante est la <dfn data-g="nation-favorisee">clause de la nation la plus favorisée</dfn>. Son nom est trompeur, car elle ne favorise personne : si un pays accorde un avantage à un partenaire, il doit l’accorder à tous les membres. Une baisse négociée entre deux pays profite donc à tout le monde. S’y ajoute le <dfn data-g="traitement-national">traitement national</dfn>, selon lequel un produit importé, une fois la frontière passée, doit être traité comme un produit national, par exemple pour les impôts.</p>
${figNPF}
<p><b>Plafonner les droits de douane.</b> Chaque pays inscrit dans une liste les droits de douane maximaux qu’il s’engage à ne pas dépasser. C’est la <dfn data-g="consolidation">consolidation</dfn>. Il peut appliquer moins, mais pas davantage sans compenser ses partenaires, si bien que les entreprises savent à quoi s’attendre d’une année à l’autre.</p>
<p><b>Préférer les droits de douane aux quotas.</b> Le GATT interdit en principe les <dfn data-g="quota">quotas</dfn>, qui limitent directement les quantités. Un droit de douane, lui, laisse jouer les prix et se négocie plus facilement à la baisse.</p>
<p><b>Négocier ensemble et dans la réciprocité.</b> Les baisses s’échangent, chaque pays ouvrant son marché en contrepartie de l’ouverture des autres. Les négociations se déroulent par <dfn data-g="cycle">cycles</dfn>, où tous les membres négocient en même temps.</p>
<p><b>Prévoir des exceptions.</b> Les règles ont leurs soupapes. Les pays peuvent former des <dfn data-g="union-douaniere">unions douanières</dfn> ou des zones de libre-échange, qui suppriment les droits de douane entre eux seulement, et c’est ce qui permet la création du Marché commun européen en 1957. Ils peuvent aussi se protéger temporairement en cas d’afflux brutal d’importations ou de <dfn data-g="dumping">dumping</dfn>.</p>
<p>À partir des années 1960 et 1970, les pays en développement obtiennent à leur tour le droit de protéger davantage leurs industries et de recevoir des préférences sans devoir rendre la pareille. Une dérogation de 1971, rendue permanente en 1979 par la « clause d’habilitation », autorise les pays riches à leur accorder des droits de douane plus bas qu’aux autres membres. C’est, là encore, une exception à la clause de la nation la plus favorisée.</p>
<h4>Pourquoi ouvrir ses frontières ?</h4>
<p>Qu’a-t-on à gagner à commercer avec ses voisins ? L’idée qu’il y a un gain remonte à <a href="#eco-smith">Adam Smith</a> et surtout à <a href="#eco-ricardo">David Ricardo</a>. Selon la théorie de l’<dfn data-g="avantage-comparatif">avantage comparatif</dfn>, chaque pays gagne à se spécialiser dans ce qu’il produit relativement le mieux et à acheter le reste à l’étranger, même s’il est moins efficace que ses partenaires en tout (voir la notion d’<a href="#c-avantage-comparatif">avantage comparatif</a>).</p>
<p>Ricardo l’illustre lui-même par un exemple resté célèbre. Le Portugal produit le vin et le drap avec moins de travail que l’Angleterre, mais son avance est bien plus grande pour le vin. S’il se consacre au vin et achète le drap anglais, les deux pays obtiennent ensemble plus de vin et plus de drap qu’en produisant chacun tout. À cela s’ajoute un second argument, l’apport de <a href="#eco-krugman">Paul Krugman</a> et de la théorie des <a href="#c-rendements-croissants">rendements croissants</a> : le commerce permet de produire en plus grande série, ce qui fait baisser les coûts, et d’offrir aux consommateurs plus de choix.</p>
<p>Que fait, à l’inverse, un droit de douane ? Concrètement, il renchérit le produit importé, et les producteurs nationaux peuvent alors relever leurs prix eux aussi. Ils y gagnent, tout comme l’État, qui encaisse une recette ; les consommateurs, eux, paient plus cher et achètent moins. Or, leur perte, que les économistes mesurent par le <a href="#c-surplus">surplus</a> des consommateurs, dépasse ce que gagnent les producteurs et l’État. La différence, que personne ne récupère, s’appelle la <dfn data-g="perte-seche">perte sèche</dfn>, dont l’exercice 2 fait le calcul.</p>
<p>Il faut dire que l’ouverture fait aussi des perdants, car les entreprises et les salariés des secteurs exposés à la concurrence étrangère peuvent perdre leur emploi. Le GATT a donc été conçu comme un compromis, où l’on ouvre peu à peu en gardant des filets de sécurité, et où chaque gouvernement reste libre de mener sa politique sociale. Le politologue John Ruggie a appelé ce compromis le « libéralisme encastré ». L’image dit que le marché reste pris dans un cadre plus large : on ouvre les frontières, mais chaque pays garde les moyens de protéger l’emploi et de financer sa protection sociale.</p>

<h3>1947-1994, huit cycles de négociations</h3>
<p>Les cinq premiers cycles, de 1947 à 1961, portent sur les droits de douane des produits industriels, négociés produit par produit. Le Kennedy Round, de 1964 à 1967, réunit soixante-deux pays et innove en baissant les droits de douane de façon linéaire, d’environ un tiers sur la plupart des produits. Il adopte aussi un premier accord sur le dumping. Le Tokyo Round, de 1973 à 1979, s’attaque ensuite à ce qu’on appelle les obstacles non tarifaires, ces barrières qui ne sont pas des droits de douane, comme les normes techniques, les marchés publics ou les <dfn data-g="subvention">subventions</dfn>.</p>
${figCycles}
<p>Combien les droits de douane ont-ils baissé ? On lit souvent qu’ils dépassaient 40 % en moyenne en 1947. Or, les économistes Chad Bown et Douglas Irwin ont montré en 2015 que ce chiffre est exagéré, et que la moyenne se situait plutôt, selon leurs calculs, autour de 22 %. Quant au cycle d’Uruguay, il prévoit de ramener les droits de douane des pays riches sur les produits industriels de 6,3 % à 3,8 % en moyenne, une baisse étalée sur cinq ans à partir de 1995.</p>
<p>Le commerce mondial suit le mouvement. De 1950 à 1973, il croît d’environ 8 % par an en volume, presque deux fois plus vite que la production. Les règles n’expliquent certes pas tout, car la baisse des coûts de transport, avec le conteneur à partir des années 1960, joue aussi un grand rôle. La part des échanges dans le <dfn data-g="pib">PIB</dfn> mondial augmente ainsi presque sans interruption jusqu’en 2008.</p>
<p>La Suisse, elle, prend son temps. Elle adhère au GATT à titre provisoire en 1958, puis pleinement en 1966, en obtenant de garder une forte protection de son agriculture, un point qui reste sensible dans toutes ses négociations commerciales.</p>
<h4>Les angles morts du GATT</h4>
<p>Le GATT laisse pourtant de côté trois grands domaines. L’agriculture, d’abord : les pays riches subventionnent massivement leurs paysans et protègent leurs marchés, à commencer par la Politique agricole commune européenne, créée en 1962. Le textile, ensuite : les pays riches imposent des quotas aux pays pauvres, dans le cadre de l’Accord multifibres de 1974. Or, ce sont justement les produits que les pays en développement auraient pu exporter. Les services, enfin, comme la banque, l’assurance ou les télécommunications, échappent aux règles.</p>
<p>Les pays pauvres butent aussi sur un autre obstacle, l’escalade tarifaire. Beaucoup de pays riches taxent peu ou pas du tout les matières premières, mais davantage les produits transformés. Un pays peut ainsi exporter facilement ses fèves de cacao ou son coton brut, mais beaucoup plus difficilement son chocolat ou ses vêtements. La protection réelle de l’industrie de transformation est alors bien plus forte que le taux affiché, comme le montre l’exercice 3.</p>
<p>Dans les années 1980, les règles sont aussi contournées. Les États-Unis obtiennent du Japon qu’il limite « volontairement » ses exportations de voitures à partir de 1981. Ces accords d’autolimitation sont une forme de quota qui ne dit pas son nom.</p>

<h3>1995, l’Organisation mondiale du commerce</h3>
<p>Le cycle d’Uruguay, lancé à Punta del Este en 1986, est le plus ambitieux de tous. Il dure huit ans, réunit cent vingt-trois pays et s’achève par l’accord de Marrakech, signé le 15 avril 1994. Le provisoire prend fin. Le 1er janvier 1995, l’Organisation mondiale du commerce, l’OMC, remplace le GATT, et s’installe à Genève, au Centre William Rappard, au bord du lac.</p>
<p><b>Plus de domaines.</b> L’OMC couvre désormais l’agriculture, avec des engagements de baisse des subventions et des droits de douane, ainsi que le textile, dont les quotas doivent disparaître en dix ans. Elle s’étend aussi aux services, avec l’Accord général sur le commerce des services, et à la <dfn data-g="propriete-intellectuelle">propriété intellectuelle</dfn>, avec l’accord sur les aspects des droits de propriété intellectuelle qui touchent au commerce. Cet accord, les ADPIC, impose à tous les membres de protéger les brevets pendant au moins vingt ans.</p>
<p><b>Un vrai tribunal.</b> La grande nouveauté est le règlement des différends. Sous le GATT, un pays condamné pouvait bloquer l’adoption du rapport qui le condamnait ; à l’OMC, c’est l’inverse, la décision s’impose sauf si tous les membres s’y opposent. Un Organe d’appel de sept juges peut revoir les décisions. Et si le perdant ne change pas sa loi, le gagnant peut être autorisé à prendre des représailles. Des centaines de différends ont ainsi été portés devant l’OMC, entre pays riches comme entre pays riches et pays en développement.</p>
${figDiff}
<p><b>Un engagement unique.</b> Au GATT, chaque pays pouvait choisir les accords qu’il signait, comme à la carte. À l’OMC, c’est menu imposé : les membres doivent accepter l’ensemble des accords d’un bloc. C’est un grand marchandage, où les pays en développement obtiennent l’ouverture des marchés agricoles et textiles du Nord en échange de leur engagement sur les services et la propriété intellectuelle.</p>
<p><b>La Chine entre dans le jeu.</b> Le 11 décembre 2001, après quinze ans de négociations, la Chine devient membre de l’OMC. Elle s’engage à baisser fortement ses droits de douane et à ouvrir de nombreux secteurs. Ses exportations explosent alors, et en quelques années, elle devient le premier exportateur mondial de marchandises. La Russie entre à son tour en 2012. L’OMC compte 166 membres en 2026, qui réalisent l’essentiel du commerce mondial.</p>

<h3>Le temps des contestations</h3>
<p><b>Seattle, 1999.</b> En novembre 1999, la conférence ministérielle de l’OMC à Seattle doit lancer un nouveau cycle. Mais des dizaines de milliers de manifestants, syndicalistes, écologistes et militants altermondialistes, bloquent la ville. Ils reprochent à l’OMC de faire passer le commerce avant l’environnement, les droits des travailleurs et la santé. La conférence échoue, aussi à cause des désaccords entre pays.</p>
<p><b>Les médicaments.</b> Comment se soigner quand le traitement est hors de prix ? La question se pose au début des années 2000, en pleine épidémie de sida, quand l’accord sur les brevets permet aux laboratoires de fixer des prix élevés pour les nouveaux médicaments, et que le prix des traitements est hors de portée pour l’Afrique. En 2001, la déclaration de Doha confirme que chaque pays peut autoriser la fabrication de copies d’un médicament breveté, par une licence obligatoire. Elle confirme aussi qu’il décide lui-même de ce qui constitue une urgence de santé publique.</p>
<p><b>Le cycle de Doha.</b> Lancé en novembre 2001 à Doha, au Qatar, ce cycle est baptisé « cycle du développement ». Les pays en développement demandent la baisse des subventions agricoles des pays riches ; en face, les pays riches veulent l’ouverture des marchés industriels et des services des grands émergents, comme l’Inde, le Brésil ou la Chine. En juillet 2008, faute de compromis, les négociations échouent. Depuis, seuls des accords plus limités ont été conclus, sur la facilitation des formalités douanières à Bali en 2013, sur la fin des subventions aux exportations agricoles à Nairobi en 2015, ou sur les subventions à la pêche à Genève en 2022.</p>
<p><b>Les accords régionaux.</b> Faute d’accord mondial, les pays multiplient les accords bilatéraux et régionaux. L’Union européenne en a signé avec la Corée du Sud, le Canada, le Japon ou le Mercosur. Ces accords vont certes souvent plus loin que l’OMC, mais ils morcellent les règles du commerce mondial.</p>

<h3>Depuis 2018, le retour des droits de douane</h3>
<p><b>Le tribunal bloqué.</b> Les États-Unis reprochent depuis longtemps à l’Organe d’appel de sortir de son rôle et de créer des règles que les pays n’ont jamais acceptées. Dès 2017, ils bloquent la nomination de nouveaux juges, si bien que le 11 décembre 2019, il n’en reste plus assez pour statuer. Dès lors, un pays condamné peut faire appel « dans le vide » et échapper à toute décision. En 2020, une cinquantaine de membres, dont l’Union européenne, la Chine et la Suisse, créent un arrangement d’arbitrage provisoire pour les appels entre eux. En septembre 2026, ils sont 62.</p>
<p><b>La guerre commerciale sino-américaine.</b> En 2018 et 2019, les États-Unis relèvent leurs droits de douane sur des centaines de milliards de dollars d’importations chinoises, en accusant la Chine de subventionner ses entreprises et de forcer les transferts de technologie. La Chine riposte par des représailles.</p>
<p><b>2025, un tournant.</b> En avril 2025, les États-Unis annoncent des droits de douane sur les importations de presque tous les pays, avec des taux différents selon chaque partenaire. C’est une rupture frontale avec la clause de la nation la plus favorisée. Le droit de douane moyen effectif des États-Unis atteint alors son plus haut niveau depuis les années 1930.</p>
<p>La Suisse est l’un des pays les plus touchés, avec un droit de 39 % sur une grande partie de ses exportations à partir d’août 2025, ramené à 15 % après un accord-cadre conclu le 14 novembre 2025. L’histoire ne s’arrête pas là. Le 20 février 2026, la Cour suprême des États-Unis juge que la loi d’urgence invoquée par le président ne l’autorise pas à fixer des droits de douane, et Washington les remplace par d’autres instruments. Depuis le 24 juillet 2026, les produits suisses paient un droit pouvant aller jusqu’à 12,5 %, et les négociations sur un accord se poursuivent.</p>

<h3>Ce qu’en disent les économistes aujourd’hui</h3>
<p><b>Les gains du commerce.</b> La grande majorité des économistes jugent que l’ouverture des échanges a fortement contribué à la croissance mondiale depuis 1945. Elle a fait baisser les prix, permis aux entreprises de se spécialiser et aidé des centaines de millions de personnes, surtout en Asie, à sortir de la pauvreté.</p>
<p>Pour eux, le GATT et l’OMC ont surtout servi à rendre l’ouverture durable, en empêchant les gouvernements de céder aux pressions protectionnistes. Comme dans un jeu répété, la règle rend la coopération plus facile à tenir (voir la notion de <a href="#c-jeux-repetes">jeux répétés</a>) : les pays savent qu’ils se retrouveront au cycle suivant, et celui qui relève ses droits de douane aujourd’hui s’expose à des représailles demain.</p>
<p><b>Un effet difficile à mesurer.</b> En 2004, l’économiste Andrew Rose a pourtant trouvé que les membres du GATT ne commerçaient pas beaucoup plus que les autres pays. Le GATT n’aurait-il donc servi à rien ? Arvind Subramanian et Shang-Jin Wei ont répondu en 2007 que l’effet était réel, mais inégal, fort pour les pays industrialisés qui ont vraiment baissé leurs droits de douane, beaucoup plus faible pour les pays en développement, qui étaient dispensés de le faire.</p>
<p><b>Ceux qui perdent.</b> Les gains du commerce sont dispersés sur tout le pays ; les pertes, elles, sont concentrées sur certaines régions et certains métiers. David Autor, David Dorn et Gordon Hanson ont montré en 2013 que les régions américaines les plus exposées aux importations chinoises après 2001 ont perdu des emplois industriels pour longtemps, et que les salariés licenciés ont souvent eu du mal à retrouver du travail. Pour beaucoup d’économistes, il aurait fallu des aides bien plus fortes pour les régions touchées. Pour d’autres, ce choc a nourri le rejet du libre-échange et explique en partie le retour du protectionnisme.</p>
<p><b>Des règles injustes pour les pays pauvres ?</b> <a href="#eco-stiglitz">Joseph Stiglitz</a> et l’économiste sud-coréen Ha-Joon Chang reprochent aux règles de l’OMC de priver les pays pauvres des outils qu’ont utilisés les pays riches pour se développer, comme la protection des industries naissantes, défendue dès 1841 par l’Allemand Friedrich List. À leurs yeux, les règles sur les brevets profitent surtout aux entreprises des pays riches. Les défenseurs de l’OMC répondent que les règles laissent une large marge aux pays pauvres, et que la Chine, la Corée du Sud ou le Vietnam ont prospéré en s’ouvrant.</p>
<p><b>Le trilemme de Rodrik.</b> L’économiste Dani Rodrik estime qu’on ne peut pas avoir à la fois une intégration économique très poussée, la souveraineté des États et la démocratie. On peut en avoir deux, mais pas les trois à la fois, d’où le nom de trilemme. Prenons une règle commune qui interdit une aide que les électeurs d’un pays réclament. Soit le pays respecte la règle, et ses électeurs n’obtiennent pas ce qu’ils veulent ; soit il l’ignore, et l’intégration recule.</p>
<p>Selon lui, l’OMC des années 1990 a voulu aller trop loin dans l’intégration, au détriment de la liberté des pays de choisir leur modèle social. Le compromis du GATT, plus modeste, laissait plus de place à chacun.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste ouvert"], [
  ["Les droits de douane des pays riches sur les produits industriels sont passés d’environ 20 % à quelques pour cent entre 1947 et la fin des années 1990, et le commerce mondial a crû plus vite que la production.", "Quelle part de la croissance du commerce revient au GATT et à l’OMC, et quelle part à la baisse des coûts de transport ?"],
  ["Les régions les plus exposées à la concurrence des importations chinoises ont perdu durablement des emplois industriels aux États-Unis.", "Fallait-il ralentir l’ouverture, ou mieux aider ceux qui en perdaient ?"],
  ["Le cycle de Doha a échoué et l’Organe d’appel est paralysé depuis 2019.", "Le système multilatéral peut-il survivre à la rivalité entre les États-Unis et la Chine ?"]
])}

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["Juin 1930", "Tarif Smoot-Hawley aux États-Unis. Représailles en chaîne."],
  ["1934", "Loi américaine qui permet de négocier des baisses de droits de douane."],
  ["30 octobre 1947", "Signature du GATT à Genève par vingt-trois pays."],
  ["1948", "Charte de La Havane, jamais ratifiée par les États-Unis."],
  ["1957", "Traité de Rome, union douanière européenne."],
  ["1964-1967", "Kennedy Round, baisse linéaire des droits de douane."],
  ["1966", "La Suisse devient membre à part entière du GATT."],
  ["1973-1979", "Tokyo Round, obstacles non tarifaires."],
  ["1986-1994", "Cycle d’Uruguay. Accord de Marrakech le 15 avril 1994."],
  ["1er janvier 1995", "Naissance de l’Organisation mondiale du commerce."],
  ["Novembre 1999", "Échec de la conférence de Seattle."],
  ["Novembre 2001", "Lancement du cycle de Doha."],
  ["11 décembre 2001", "La Chine devient membre de l’OMC."],
  ["Juillet 2008", "Échec des négociations de Doha."],
  ["2018-2019", "Guerre commerciale entre les États-Unis et la Chine."],
  ["11 décembre 2019", "L’Organe d’appel n’a plus assez de juges."],
  ["Avril 2025", "Les États-Unis relèvent leurs droits de douane sur presque tous leurs partenaires."],
  ["Février 2026", "La Cour suprême des États-Unis annule les droits de douane fondés sur la loi d’urgence."]
])}

<h3>S’exercer</h3>
${exo(1, "La nation la plus favorisée · découverte", `<p>Le pays A importe des vélos. Un vélo coûte, avant droits de douane, 200 francs s’il vient du pays B, 180 francs du pays C et 160 francs du pays D, le producteur le plus efficace.</p>
<ol><li>Sans la clause, A applique un droit de 5 % aux vélos de B, son allié, 20 % à ceux de C et 40 % à ceux de D. Calculez le prix de chaque vélo, droits compris. Chez qui les importateurs achètent-ils ?</li><li>Avec la clause de la nation la plus favorisée, le droit de 5 % s’applique à tous. Refaites le calcul. Chez qui achète-t-on maintenant ?</li><li>Combien chaque vélo coûte-t-il de moins aux consommateurs de A avec la clause ?</li><li>Pourquoi dit-on que la clause favorise le producteur le plus efficace ?</li></ol>`,
`<ol><li>B, 200 × 1,05 = <b>210 francs</b>. C, 180 × 1,20 = <b>216 francs</b>. D, 160 × 1,40 = <b>224 francs</b>. Les importateurs achètent chez <b>B</b>, le moins efficace des trois, parce qu’il est le mieux traité.</li><li>B, 210 francs. C, 180 × 1,05 = <b>189 francs</b>. D, 160 × 1,05 = <b>168 francs</b>. On achète chez <b>D</b>.</li><li>210 − 168 = <b>42 francs</b> de moins par vélo, soit 20 %.</li><li>Quand tous les fournisseurs paient le même droit, c’est le coût de production qui décide, et le producteur le moins cher l’emporte. Sans la clause, ce sont les relations politiques qui décident, et le consommateur paie plus cher un produit fabriqué de façon moins efficace.</li></ol>`)}
${exo(2, "Ce que coûte un droit de douane · intermédiaire", `<p>Dans un petit pays, la demande de chaussures est Q<sub>d</sub> = 100 − P et l’offre nationale Q<sub>o</sub> = P − 20, avec P en francs et Q en millions de paires. Le prix mondial est de 40 francs, et le pays peut importer autant qu’il veut à ce prix.</p>
<ol><li>Sans droit de douane, combien de paires sont consommées, produites dans le pays et importées ?</li><li>Le pays impose un droit de 10 francs par paire. Le prix intérieur passe à 50 francs. Refaites les calculs.</li><li>Combien l’État encaisse-t-il ? De combien le surplus des consommateurs baisse-t-il ? De combien celui des producteurs nationaux augmente-t-il ?</li><li>Calculez la perte sèche, c’est-à-dire ce que personne ne récupère. D’où vient-elle ?</li></ol>`,
`<ol><li>Consommation, 100 − 40 = <b>60 millions</b>. Production nationale, 40 − 20 = <b>20 millions</b>. Importations, 60 − 20 = <b>40 millions</b>.</li><li>Consommation, 100 − 50 = <b>50 millions</b>. Production, 50 − 20 = <b>30 millions</b>. Importations, 50 − 30 = <b>20 millions</b>.</li><li>Recettes de l’État, 10 × 20 = <b>200 millions de francs</b>. Les consommateurs perdent le trapèze entre 40 et 50 francs, (60 + 50) ÷ 2 × 10 = <b>550 millions</b>. Les producteurs gagnent (20 + 30) ÷ 2 × 10 = <b>250 millions</b>.</li><li>Perte sèche, 550 − 200 − 250 = <b>100 millions de francs</b>. Elle a deux sources. D’une part, des chaussures produites dans le pays pour plus cher qu’à l’étranger, 10 × 10 ÷ 2 = 50 millions. D’autre part, des consommateurs qui renoncent à acheter, 10 × 10 ÷ 2 = 50 millions. C’est le gaspillage causé par la <dfn data-g="perte-seche">perte sèche</dfn>.</li></ol>`)}
${exo(3, "L’escalade tarifaire · avancé", `<p>Un pays riche n’applique aucun droit de douane sur les fèves de cacao, mais un droit de 30 % sur le chocolat. Une tablette de chocolat vaut 10 francs sur le marché mondial, dont 6 francs de fèves et 4 francs de <dfn data-g="valeur-ajoutee">valeur ajoutée</dfn>, le travail de transformation.</p>
<ol><li>Quel est le prix d’une tablette importée, droits compris ? À combien un chocolatier du pays riche peut-il vendre la sienne en restant compétitif ?</li><li>Le chocolatier national achète les fèves 6 francs, sans droit. Quelle valeur ajoutée peut-il dégager ? Comparez-la aux 4 francs du marché mondial.</li><li>Le taux de protection effective mesure de combien la protection augmente la valeur ajoutée possible. Calculez-le. Pourquoi est-il bien supérieur à 30 % ?</li><li>Le Ghana et la Côte d’Ivoire produisent environ la moitié du cacao mondial, mais exportent surtout des fèves. En quoi l’escalade tarifaire peut-elle freiner leur industrialisation ? Quelle règle du GATT et de l’OMC leur permet malgré tout d’obtenir des tarifs plus bas ?</li></ol>`,
`<ol><li>10 × 1,30 = <b>13 francs</b>. Le chocolatier national peut vendre jusqu’à <b>13 francs</b>.</li><li>Il peut dégager 13 − 6 = <b>7 francs</b> de valeur ajoutée, contre 4 francs au prix mondial.</li><li>(7 − 4) ÷ 4 = <b>75 %</b>. Le droit de 30 % porte sur la valeur de toute la tablette, mais il ne protège en réalité que l’étape de transformation, qui ne représente que 40 % du prix. La protection de cette étape est donc beaucoup plus forte que le taux affiché.</li><li>Il est facile d’exporter des fèves, sans droit, mais difficile d’exporter du chocolat, fortement taxé. Les pays producteurs restent cantonnés à la matière première et ne développent pas l’industrie de transformation, qui crée plus d’emplois et de valeur. Les préférences commerciales accordées aux pays en développement, permises par une exception aux règles du GATT depuis 1971 et 1979, leur permettent d’exporter à des droits plus bas, voire nuls. Le Ghana et la Côte d’Ivoire ont aussi conclu avec l’Union européenne des accords de partenariat économique, qui suppriment les droits de douane sur leurs exportations.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-co2-tarif-effets">sur les effets d’un droit de douane</a>, <a href="#ex-co3-smoot">sur le tarif Smoot-Hawley</a> et <a href="#ex-co2-ricardo">sur l’avantage comparatif de Ricardo</a>, ainsi que le simulateur de l’avantage comparatif, prolongent ce sujet.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Organisation mondiale du commerce, « Comprendre l’OMC », et « The GATT years: from Havana to Marrakesh » (${src("https://www.wto.org/french/thewto_f/whatis_f/tif_f/fact4_f.htm", "lire")}).</li>
<li>Douglas A. Irwin, <i>Clashing over Commerce. A History of US Trade Policy</i>, University of Chicago Press, 2017.</li>
<li>Chad P. Bown et Douglas A. Irwin, « The GATT’s Starting Point: Tariff Levels circa 1947 », NBER, document de travail n° 21782, 2015.</li>
<li>Douglas A. Irwin, Petros C. Mavroidis et Alan O. Sykes, <i>The Genesis of the GATT</i>, Cambridge University Press, 2008.</li>
<li>Andrew K. Rose, « Do We Really Know That the WTO Increases Trade? », <i>American Economic Review</i>, vol. 94, n° 1, 2004.</li>
<li>Arvind Subramanian et Shang-Jin Wei, « The WTO Promotes Trade, Strongly but Unevenly », <i>Journal of International Economics</i>, vol. 72, n° 1, 2007.</li>
<li>David H. Autor, David Dorn et Gordon H. Hanson, « The China Syndrome: Local Labor Market Effects of Import Competition in the United States », <i>American Economic Review</i>, vol. 103, n° 6, 2013.</li>
<li>John G. Ruggie, « International Regimes, Transactions, and Change: Embedded Liberalism in the Postwar Economic Order », <i>International Organization</i>, vol. 36, n° 2, 1982.</li>
<li>Dani Rodrik, <i>The Globalization Paradox</i>, Norton, 2011 ; voir aussi <i>La Mondialisation sur la sellette. Plaidoyer pour une économie saine</i>, De Boeck Supérieur, 2018 (traduction de <i>Straight Talk on Trade</i>, 2017).</li>
<li>Ha-Joon Chang, <i>Kicking Away the Ladder</i>, Anthem Press, 2002.</li>
<li>Marc Levinson, <i>The Box. How the Shipping Container Made the World Smaller and the World Economy Bigger</i>, Princeton University Press, 2006.</li>
<li>Secrétariat d’État à l’économie (SECO), dossiers sur l’OMC et sur les droits de douane américains (${src("https://www.seco.admin.ch/", "lire")}).</li>
</ul>

${retenir([
  "La guerre commerciale des années 1930 a aggravé la Grande Dépression. Le GATT, signé en 1947, veut empêcher qu’elle se reproduise.",
  "Ses règles principales sont la non-discrimination entre partenaires, des droits de douane plafonnés et des baisses négociées ensemble, cycle après cycle.",
  "En huit cycles, de 1947 à 1994, les droits de douane industriels des pays riches tombent à quelques pour cent, et le commerce mondial croît plus vite que la production.",
  "L’OMC, créée en 1995, étend les règles à l’agriculture, aux services et à la propriété intellectuelle, avec un tribunal contraignant. La Chine y entre en 2001.",
  "Depuis 2008, le système est en panne : Doha a échoué, l’Organe d’appel est bloqué depuis 2019, et les droits de douane remontent. Les gains du commerce sont réels ; leur partage, lui, reste inégal."
], `les notions <a href="#c-avantage-comparatif">avantage comparatif</a>, <a href="#c-rendements-croissants">rendements croissants</a>, <a href="#c-dilemme-prisonnier">dilemme du prisonnier</a>, <a href="#c-surplus">surplus</a> et <a href="#c-jeux-repetes">jeux répétés</a>, et les grands tournants <a href="#t-bretton-woods">sur Bretton Woods</a>, <a href="#t-consensus-washington">sur le consensus de Washington</a> et <a href="#t-decolonisation">sur la décolonisation</a>.`)}
`
  };
})();
