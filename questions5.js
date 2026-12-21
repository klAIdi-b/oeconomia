/* Œconomia, douzième grande question : comment financer la transition climatique (taxe carbone, quotas, subventions et normes, justice sociale, ajustement aux frontières) (06.12.2026).
   Dossier complet. Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (n° 44 à 50). */
(function () {
  const { T, S, M, fig } = OEC.pfx;
  const essentiel = (pts) => `<div class="essentiel"><span>L’essentiel</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const B = (c) => `style="fill:${c}; font:700 13px Geist, sans-serif"`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;

  /* Glossaire de secours */
  const G = OEC.glossaire = OEC.glossaire || {};
  const g = (k, nom, def) => { if (!G[k]) G[k] = [nom, def]; };
  g("prix-carbone", "Prix du carbone", "Somme à payer pour chaque tonne de CO2 émise, par une taxe ou par l’achat de quotas d’émission. Il fait entrer dans les prix une partie du coût du réchauffement.");
  g("marche-quotas", "Marché de quotas d’émission", "Système où l’autorité fixe un plafond d’émissions, le découpe en quotas et oblige les entreprises à en rendre un par tonne émise. Les quotas s’échangent, ce qui leur donne un prix.");
  g("fuite-carbone", "Fuite de carbone", "Déplacement de la production, et donc des émissions, vers des pays où le carbone ne coûte rien ou presque, quand un pays fait payer ses émissions.");
  g("ajustement-frontieres", "Ajustement carbone aux frontières", "Prélèvement sur certains produits importés, calculé d’après le CO2 émis pour les fabriquer, afin qu’ils paient le même prix du carbone que les produits locaux.");
  g("dividende-carbone", "Dividende carbone", "Restitution des recettes d’une taxe carbone à la population, souvent à parts égales par personne. Les ménages qui émettent moins que la moyenne y gagnent.");
  g("taux-actualisation", "Taux d’actualisation", "Taux qui sert à comparer une somme future à une somme d’aujourd’hui. Plus il est élevé, moins les dommages lointains pèsent dans le calcul présent.");
  g("progres-technique-oriente", "Progrès technique orienté", "Idée selon laquelle les entreprises dirigent leurs recherches vers les techniques les plus rentables. Les prix et les aides publiques peuvent donc orienter l’innovation vers les techniques propres.");

  /* =====================================================================
     Figure 1. Taxe ou quotas : ce que chacun fixe
     ===================================================================== */
  const figTaxeQuotas = fig(320, (() => {
    let s = `<text x="20" y="24" ${T}>Une taxe fixe le prix, un marché de quotas fixe la quantité</text>`;
    const panneau = (dx, titre) => {
      let p = `<text x="${dx + 170}" y="52" text-anchor="middle" ${B("var(--ink)")}>${titre}</text>`;
      p += `<line x1="${dx + 50}" y1="64" x2="${dx + 50}" y2="240" style="stroke:var(--line); stroke-width:1.5"/><line x1="${dx + 50}" y1="240" x2="${dx + 290}" y2="240" style="stroke:var(--line); stroke-width:1.5"/>`;
      p += `<line x1="${dx + 50}" y1="230" x2="${dx + 290}" y2="70" style="stroke:var(--serial); stroke-width:2.5"/>`;
      p += `<line x1="${dx + 50}" y1="200" x2="${dx + 275}" y2="50" style="stroke:var(--serial); stroke-width:2; stroke-dasharray:6 4"/>`;
      p += ``;
      p += `<text x="${dx + 290}" y="258" text-anchor="end" ${M}>tonnes évitées →</text>`;
      p += `<text x="${dx + 56}" y="72" ${M}>€ par tonne</text>`;
      return p;
    };
    s += panneau(0, "Avec une taxe");
    s += `<line x1="50" y1="150" x2="290" y2="150" style="stroke:var(--gold); stroke-width:2.5"/><text x="56" y="144" style="fill:var(--gold); font:700 11.5px Geist, sans-serif">taxe</text>`;
    s += `<line x1="125" y1="150" x2="125" y2="240" style="stroke:var(--ink-soft); stroke-dasharray:2 3"/><line x1="170" y1="150" x2="170" y2="240" style="stroke:var(--ink-soft); stroke-dasharray:2 3"/>`;
    s += `<rect x="125" y="236" width="45" height="8" style="fill:var(--plum); opacity:0.6"/>`;
    s += `<text x="148" y="276" text-anchor="middle" ${S}>réduction incertaine</text>`;
    s += panneau(320, "Avec un plafond de quotas");
    s += `<line x1="490" y1="64" x2="490" y2="240" style="stroke:var(--gold); stroke-width:2.5"/><text x="496" y="236" style="fill:var(--gold); font:700 11.5px Geist, sans-serif">plafond</text>`;
    s += `<line x1="370" y1="150" x2="490" y2="150" style="stroke:var(--ink-soft); stroke-dasharray:2 3"/><line x1="370" y1="120" x2="490" y2="120" style="stroke:var(--ink-soft); stroke-dasharray:2 3"/>`;
    s += `<rect x="366" y="120" width="8" height="30" style="fill:var(--plum); opacity:0.6"/>`;
    s += `<text x="366" y="276" ${S}>prix incertain</text>`;
    s += `<text x="320" y="306" text-anchor="middle" ${S}>Trait plein, réduction facile (coûts bas). Tirets, réduction difficile (coûts élevés).</text>`;
    return s;
  })(), "Schéma de principe, d’après Martin Weitzman (1974). Les deux courbes rouges indiquent combien coûte l’élimination d’une tonne supplémentaire de CO2, selon deux hypothèses, l’une favorable (trait plein), l’autre défavorable (tirets). Les premières tonnes sont bon marché, les suivantes de plus en plus chères. Personne ne connaît d’avance la position exacte de ces courbes. Avec une taxe, les entreprises réduisent leurs émissions tant que c’est moins cher que de payer la taxe. Le prix est connu, mais pas la quantité évitée. Avec un plafond de quotas, c’est l’inverse, la quantité est fixée et le prix s’ajuste sur le marché.", "Deux petits graphiques côte à côte, l’un avec une taxe horizontale, l’autre avec un plafond vertical");

  /* =====================================================================
     Figure 2. Quelques prix du carbone en 2025 et 2026
     ===================================================================== */
  const figPrix = fig(290, (() => {
    let s = `<text x="20" y="24" ${T}>Quelques prix du carbone, en euros par tonne de CO2</text>`;
    const X = (v) => 230 + v * 2;
    const barres = [
      ["Suède, taxe carbone", 133, "133 €", "2026"],
      ["Suisse, taxe CO2", 129, "129 € (120 francs)", "2026"],
      ["Union européenne, quotas", 74, "74 €", "moyenne 2025"],
      ["France, taxe carbone", 44.6, "44,60 €", "gelée depuis 2018"],
      ["Moyenne mondiale", 18, "environ 18 € (21 dollars)", "2026"]
    ];
    [0, 50, 100].forEach((v) => { s += `<line x1="${X(v)}" y1="44" x2="${X(v)}" y2="${50 + barres.length * 42}" style="stroke:var(--line); stroke-width:0.6; stroke-dasharray:3 4"/><text x="${X(v)}" y="${66 + barres.length * 42}" text-anchor="middle" ${M}>${v} €</text>`; });
    barres.forEach(([nom, v, lab, date], i) => {
      const y = 52 + i * 42;
      s += `<text x="220" y="${y + 13}" text-anchor="end" style="fill:var(--ink); font:600 12px Geist, sans-serif">${nom}</text>`;
      s += `<text x="220" y="${y + 28}" text-anchor="end" ${M}>${date}</text>`;
      s += `<rect x="${X(0)}" y="${y}" width="${v * 2}" height="24" rx="4" style="fill:${i === 2 ? "var(--plum)" : i === 4 ? "var(--ink-soft)" : "var(--gold)"}"/>`;
      s += `<text x="${X(v) + 8}" y="${y + 17}" ${S}>${lab}</text>`;
    });
    return s;
  })(), "Taxes carbone au taux principal en avril 2026 (Tax Foundation), prix moyen des quotas européens en 2025 (Autorité européenne des marchés financiers), moyenne mondiale pondérée des prix du carbone selon la Banque mondiale (rapport 2026). Le franc et le dollar sont convertis en euros de façon approchée. Pour comparaison, la commission présidée par Joseph Stiglitz et Nicholas Stern recommandait en 2017 un prix de 50 à 100 dollars la tonne en 2030 pour tenir les objectifs de l’accord de Paris.", "Cinq barres horizontales, de 133 euros pour la Suède à environ 18 euros pour la moyenne mondiale");

  /* =====================================================================
     Figure 3. Une taxe carbone redistribuée à parts égales
     ===================================================================== */
  const figDividende = fig(310, (() => {
    let s = `<text x="20" y="24" ${T}>Une taxe carbone rendue à parts égales, qui gagne et qui perd ?</text>`;
    const Y = (v) => 240 - v * 0.16, X = (i) => 120 + i * 100;
    const paye = [300, 450, 550, 700, 1000], dividende = 600;
    s += `<line x1="70" y1="240" x2="620" y2="240" style="stroke:var(--line); stroke-width:1.5"/>`;
    [0, 500, 1000].forEach((v) => { s += `<text x="62" y="${Y(v) + 4}" text-anchor="end" ${M}>${v}</text>`; });
    s += `<text x="62" y="62" text-anchor="end" ${M}>francs</text>`;
    paye.forEach((v, i) => {
      s += `<rect x="${X(i) - 24}" y="${Y(v)}" width="48" height="${v * 0.16}" rx="3" style="fill:var(--serial)"/>`;
      const net = dividende - v;
      s += `<text x="${X(i)}" y="${Y(Math.max(v, dividende)) - 10}" text-anchor="middle" style="fill:${net >= 0 ? "var(--gold)" : "var(--plum)"}; font:700 12px 'Geist Mono', monospace">${net > 0 ? "+" : net < 0 ? "−" : ""}${Math.abs(net)}</text>`;
      s += `<text x="${X(i)}" y="258" text-anchor="middle" ${M}>${i + 1}${i ? "e" : "er"} cinquième</text>`;
    });
    s += `<line x1="70" y1="${Y(dividende)}" x2="620" y2="${Y(dividende)}" style="stroke:var(--gold); stroke-width:2.5; stroke-dasharray:7 4"/>`;
    s += `<text x="74" y="${Y(dividende) + 16}" style="fill:var(--gold); font:700 11.5px Geist, sans-serif">dividende égal pour tous</text>`;
    s += `<text x="120" y="280" text-anchor="middle" ${S}>revenus les plus bas</text><text x="520" y="280" text-anchor="middle" ${S}>revenus les plus hauts</text>`;
    s += `<text x="320" y="300" text-anchor="middle" ${S}>Barres rouges, la taxe payée par ménage et par an. Au-dessus, le gain ou la perte nette.</text>`;
    return s;
  })(), "Exemple chiffré imaginaire. Les ménages sont rangés en cinq groupes de même taille, des revenus les plus bas aux plus hauts. Les plus aisés émettent davantage, en chauffant de plus grands logements, en roulant et en prenant l’avion plus souvent. Ils paient donc plus de taxe en francs. Si toutes les recettes sont rendues à parts égales, les ménages qui émettent moins que la moyenne reçoivent plus qu’ils n’ont payé. Dans la réalité, les écarts sont aussi grands à l’intérieur de chaque groupe, entre ville et campagne ou entre locataires et propriétaires.", "Cinq barres croissantes, la taxe payée par groupe de revenu, coupées par une ligne horizontale qui représente le dividende");

  /* =====================================================================
     LE DOSSIER
     ===================================================================== */
  OEC.questions.push({
    id: "climat", titre: "Comment financer la transition climatique ?", court: "La transition climatique",
    chapo: "Pour limiter le réchauffement, il faut transformer la façon de produire de l’énergie, de se chauffer, de se déplacer et de fabriquer. Cela coûte cher, et personne ne paie spontanément pour un climat dont tout le monde profite. Sur le diagnostic, une externalité à l’échelle de la planète, les économistes s’accordent ; sur le remède, ils divergent. Faut-il faire payer le carbone par une taxe ou par des quotas, subventionner les techniques propres, imposer des normes, ou investir directement ? Et derrière chaque remède revient la même question : qui supporte la facture ?",
    auteurs: ["stiglitz", "acemoglu", "mazzucato", "ostrom", "hayek", "coase"],
    liens: { debat: "hayek-mazzucato", lab: 0 },
    html: `
${essentiel([
  "Les émissions de gaz à effet de serre sont une externalité : celui qui émet ne paie pas les dégâts qu’il cause aux autres, aujourd’hui et demain. Le marché seul produit donc trop d’émissions.",
  "Faire payer le carbone, par une taxe ou par un marché de quotas, est la solution que recommandent la plupart des économistes, et les études montrent qu’elle réduit les émissions. Le problème, c’est qu’elle est souvent impopulaire, au point que des pays l’ont gelée ou abandonnée.",
  "Les subventions, les normes et l’investissement public ont d’autres défenseurs, pour qui le prix ne suffit pas à déclencher les grands investissements, ou frappe trop les ménages modestes. Les études récentes concluent que les mélanges de mesures réussissent le mieux. Reste à trouver le bon dosage."
])}
<h3>Pourquoi le climat est un problème économique</h3>
<p>Quand une centrale à charbon, une voiture ou une chaudière à mazout émet du CO2, elle contribue au réchauffement de toute la planète. Pourtant, ni le producteur ni l’acheteur ne paient ces dommages futurs, qui retombent sur d’autres. C’est ce que les économistes appellent une <dfn data-g="externalite">externalité</dfn>, et celle-ci est d’une taille peu commune : en 2006, le rapport de l’économiste britannique Nicholas Stern y voit « la plus grande défaillance du marché jamais observée, et la plus étendue ».</p>
<p>À cela s’ajoute que le climat est un <dfn data-g="bien-public">bien public</dfn> mondial. Chaque pays supporte seul le coût de ses efforts, alors que les bénéfices profitent à tous. Chacun est donc tenté de laisser les autres agir, comme dans un <a href="#c-dilemme-prisonnier">dilemme du prisonnier</a>, ce qui explique la lenteur des négociations internationales. Faut-il pour autant tout attendre d’un accord mondial ? En 2009, Elinor Ostrom proposait d’encourager aussi les actions des villes, des régions et des pays, qui apprennent les unes des autres. Quant à la question du financement, elle se pose pour la même raison à l’intérieur de chaque pays, mais aussi entre pays riches et pays pauvres.</p>
<p>Même sur l’urgence, les économistes ne s’entendent pas. William Nordhaus, prix Nobel 2018, travaille sur le climat dès les années 1970 et construit à partir de 1992 des modèles qui comparent le coût de réduire les émissions aux dommages évités. Il en tire une politique graduelle, avec un prix du carbone qui monte peu à peu, alors que Stern recommande une action bien plus rapide.</p>
<p>Comment deux économistes peuvent-ils arriver à des conclusions si éloignées ? Une grande partie de l’écart vient du <dfn data-g="taux-actualisation">taux d’actualisation</dfn>, qui mesure combien pèsent aujourd’hui des dommages subis dans cinquante ou cent ans. Avec un taux de 4 % par an, 100 francs de dommages dans cent ans ne comptent qu’environ 2 francs aujourd’hui ; avec un taux de 1 %, ils en comptent encore environ 37. La différence est considérable. Nordhaus retient un taux proche des rendements observés sur les marchés. Stern, lui, juge contraire à l’éthique de compter moins le bien-être des générations futures pour la seule raison qu’elles viendront plus tard. Ce choix relève donc en partie des valeurs, et pas seulement des faits.</p>

<h3>De quelles sommes parle-t-on ?</h3>
<p>Selon l’Agence internationale de l’énergie, le monde investirait en 2026 environ 2 200 milliards de dollars dans les énergies propres, près de deux fois plus que dans le pétrole, le gaz et le charbon (environ 1 200 milliards). Sous ce nom, on range les renouvelables, le nucléaire, les réseaux électriques, le stockage et les économies d’énergie. Le chiffre est impressionnant. Le Groupe d’experts intergouvernemental sur l’évolution du climat (GIEC) estimait pourtant en 2022 que les investissements pour réduire les émissions devaient être multipliés par trois à six d’ici 2030 pour tenir les objectifs de l’accord de Paris.</p>
<p>D’où vient cet argent ? Pour l’essentiel du privé, qu’il s’agisse d’entreprises d’électricité, d’industriels ou de ménages qui isolent leur maison ou achètent une voiture électrique. Les politiques publiques cherchent donc moins à tout payer qu’à rendre ces investissements rentables ou obligatoires. Elles disposent pour cela de plusieurs instruments : les deux premiers font payer le carbone ; les autres subventionnent, réglementent ou investissent directement.</p>
<p>Entre pays s’ajoute une question de solidarité. À la conférence de Bakou, en 2024, les pays riches se sont engagés à mobiliser au moins 300 milliards de dollars par an d’ici 2035 pour les pays en développement. Ceux-ci en demandaient bien davantage, en rappelant que les pays riches ont émis l’essentiel du CO2 accumulé dans l’atmosphère depuis la révolution industrielle.</p>

<h3>Taxer le carbone</h3>
<p>L’idée remonte à 1920 et à l’économiste britannique Arthur Cecil Pigou. Si une activité impose un coût aux autres, l’État peut la taxer du montant de ce coût, et le pollueur intègre alors le dommage dans ses calculs. C’est ce que l’on appelle une taxe pigouvienne. Appliquée au climat, elle donne un <dfn data-g="prix-carbone">prix du carbone</dfn>, payé pour chaque tonne de CO2 émise. L’exercice « La taxe pigouvienne » permet de faire le calcul (<a href="#ex-et2-pigou">faire l’exercice</a>).</p>
<p>Ses partisans avancent plusieurs arguments. La taxe laisse chacun choisir comment réduire ses émissions, si bien que ceux qui peuvent le faire à bas coût le font en premier, et que l’on obtient une réduction donnée au moindre coût total. De plus, aucune administration ne connaît tous les moyens de réduire les émissions dans chaque usine et chaque ménage, alors qu’un prix transmet l’information à tous. L’idée est chère à Friedrich Hayek, même s’il n’a pas écrit sur le climat. Enfin, la taxe rapporte des recettes, qui peuvent être rendues à la population ou servir à baisser d’autres impôts.</p>
<p>Certains pays n’ont pas attendu. La Suède taxe le carbone depuis 1991, et son taux principal, qui dépasse 130 euros la tonne en 2026, compte parmi les plus élevés du monde. La Suisse prélève depuis 2008 une taxe sur le CO2 des combustibles comme le mazout et le gaz naturel, de 120 francs la tonne depuis 2022. La plus grande partie des recettes est rendue à la population, à parts égales par habitant par le biais des primes d’assurance maladie, ainsi qu’aux entreprises ; le reste finance surtout l’assainissement énergétique des bâtiments.</p>
<p>Les difficultés, elles, sont surtout politiques. En France, la hausse prévue de la taxe carbone sur les carburants déclenche en novembre 2018 le mouvement des gilets jaunes, et depuis, son taux est gelé à 44,60 euros la tonne. Au Canada, une taxe fédérale sur les carburants était pourtant redistribuée pour l’essentiel par des versements aux ménages. Elle tombe elle aussi, après des années de contestation : le nouveau Premier ministre, Mark Carney, la supprime le 1er avril 2025. La tarification des grands émetteurs industriels y est maintenue.</p>

<h3>Les marchés de quotas</h3>
<p>La seconde manière de faire payer le carbone prend le problème par l’autre bout. Elle fixe la quantité plutôt que le prix, comme le propose en 1968 l’économiste canadien John Dales, dans la lignée des travaux de <a href="#eco-coase">Ronald Coase</a> sur les droits de propriété. L’État fixe un plafond total d’émissions et le découpe en quotas, et chaque entreprise concernée doit rendre un quota par tonne émise. Celles qui réduisent leurs émissions à bas coût peuvent revendre leurs quotas en trop à celles pour qui c’est plus cher. C’est de ces échanges, sur un <dfn data-g="marche-quotas">marché de quotas</dfn>, que naît un prix.</p>
<p>Les États-Unis l’adoptent en 1990 pour lutter contre les pluies acides, et leur marché du dioxyde de soufre, ouvert en 1995, est jugé efficace. L’Union européenne lance en 2005 son système d’échange de quotas d’émission, le SEQE-UE, qui couvre aujourd’hui les centrales électriques, l’industrie lourde, l’aviation intérieure à l’Europe et le transport maritime. Mais ses débuts sont laborieux. Distribués gratuitement en trop grand nombre, les quotas voient leur prix tomber presque à zéro en 2007, puis la crise de 2008 le maintient bas pendant des années.</p>
<p>Pour corriger le tir, une réserve de stabilité retire depuis 2019 les quotas excédentaires du marché. Le prix passe brièvement au-dessus de 100 euros en 2023 et s’établit en moyenne à 74 euros en 2025. Selon la Commission européenne, les émissions des secteurs couverts avaient en 2024 baissé d’environ moitié par rapport à 2005. Un second marché, pour les carburants et le chauffage des bâtiments, doit démarrer en 2028, avec un an de retard sur le calendrier initial.</p>
${figTaxeQuotas}
<p>Taxe ou quotas ? L’économiste américain Martin Weitzman montre en 1974 que tout dépend de ce que l’on craint le plus. Si l’on redoute de dépasser un seuil d’émissions, mieux vaut fixer la quantité ; si l’on craint surtout un coût trop élevé pour l’économie, mieux vaut fixer le prix. Or, le CO2 s’accumule pendant des siècles, si bien qu’une tonne de plus ou de moins une année donnée change peu les dégâts. Beaucoup d’économistes en concluent qu’une taxe convient mieux à court terme. Dans la pratique, la frontière entre les deux s’estompe : le marché européen a une réserve qui limite les variations de prix, et certaines taxes sont relevées quand les émissions ne baissent pas assez.</p>
<p>Reste à savoir si ces prix fonctionnent. En 2024, une étude publiée dans Nature Communications a rassemblé 80 évaluations portant sur 21 taxes carbone ou marchés de quotas. Selon elle, ces prix ont réduit les émissions de 5 à 21 % dans les années qui suivent leur introduction. Ces chiffres sont toutefois à prendre avec précaution, car les résultats spectaculaires sont plus souvent publiés que les autres. Même en en tenant compte, l’effet reste de 4 à 15 %. Quant au choix entre taxe et quotas, il compte moins, selon les auteurs, que ne le laisse croire le débat politique.</p>
${figPrix}
<p>Selon la Banque mondiale, 87 taxes carbone ou marchés de quotas couvraient en 2026 un peu plus de 29 % des émissions mondiales, soit près de trois tonnes sur dix. Ils ont rapporté plus de 107 milliards de dollars aux États en 2025. Le prix moyen, lui, est d’environ 21 dollars la tonne. C’est loin des niveaux que la plupart des modèles jugent nécessaires, et des 50 à 100 dollars que la commission Stiglitz et Stern recommandait en 2017 pour 2030.</p>

<h3>Subventionner, réglementer, investir</h3>
<p>Et si un prix du carbone ne suffisait pas ? Ou s’il ne devait jamais atteindre le niveau nécessaire ? C’est ce que pensent d’autres économistes, qui misent alors sur trois autres instruments.</p>
<p><b>Les subventions.</b> L’État peut payer une partie du coût des techniques propres, par des crédits d’impôt, des tarifs garantis pour l’électricité solaire ou éolienne, ou des primes à la rénovation. Les États-Unis l’ont fait à grande échelle avec la loi sur la réduction de l’inflation de 2022, qui misait sur des crédits d’impôt plutôt que sur une taxe. Mais la loi budgétaire signée par Donald Trump le 4 juillet 2025 en a supprimé une partie, notamment l’aide à l’achat de voitures électriques, arrêtée fin septembre 2025, et a réduit la durée des aides à l’éolien et au solaire. L’épisode résume les deux faces des subventions : elles sont populaires, puisque l’on paie au lieu de prélever, mais fragiles, puisqu’elles pèsent sur le budget et dépendent des majorités.</p>
<p><b>L’innovation.</b> En 2012, Daron Acemoglu, Philippe Aghion et deux coauteurs montrent dans un modèle que les entreprises orientent leurs recherches vers les techniques qui rapportent déjà le plus, souvent les techniques polluantes. On parle de <dfn data-g="progres-technique-oriente">progrès technique orienté</dfn>. Selon eux, la meilleure politique combine un prix du carbone et des aides à la recherche propre. Ces aides peuvent rester temporaires, car une fois les techniques propres devenues compétitives, l’innovation continue d’elle-même dans cette direction.</p>
<p>Mariana Mazzucato va plus loin. À ses yeux, l’État doit fixer des missions, comme la décarbonation des transports, et investir directement, à la manière des programmes spatiaux. On cite souvent à l’appui la baisse spectaculaire du prix des panneaux solaires, soutenue par des politiques publiques en Allemagne et en Chine.</p>
<p><b>Les normes.</b> L’État peut aussi interdire ou imposer. Il fixe par exemple des seuils d’émissions pour les voitures neuves, exige l’isolation des nouveaux bâtiments, limite le remplacement des chaudières au mazout ou interdit les ampoules à incandescence. Simples à comprendre, les normes ne font pas apparaître de nouvel impôt, et elles peuvent agir là où les prix agissent mal. Un propriétaire, par exemple, n’a pas intérêt à isoler un logement si c’est son locataire qui paie le chauffage.</p>
<p><b>Les critiques.</b> Les défenseurs du prix du carbone répondent que ces instruments coûtent souvent bien plus cher par tonne évitée. En 2018, une revue de Kenneth Gillingham et James Stock trouve des coûts très variables selon les mesures, de valeurs négatives, quand la mesure fait économiser de l’argent, à plusieurs centaines de dollars par tonne. Les économistes de l’<a href="#c-choix-public">école des choix publics</a> ajoutent que les subventions attirent les groupes de pression et que l’État choisit mal les gagnants. Ceux de la décroissance répondent, à l’inverse, que ni les prix ni les subventions ne suffiront si la consommation d’énergie et de matières continue d’augmenter (exercice <a href="#ex-cr3-decroissance">« Croissance verte ou décroissance ? »</a>).</p>
<p>Que disent les faits ? Une étude publiée en 2024 dans la revue Science, dirigée par Annika Stechemesser, a passé au crible 1 500 politiques climatiques menées dans 41 pays entre 1998 et 2022. Elle n’y trouve que 63 cas de baisse importante des émissions. Or, la plupart de ces succès combinent plusieurs instruments, et les subventions et les normes, en particulier, sont surtout efficaces quand elles s’accompagnent d’un prix de l’énergie ou du carbone. Le Royaume-Uni a ainsi éliminé le charbon de sa production d’électricité en 2024, en combinant un prix plancher du carbone, des aides aux renouvelables et un calendrier de fermeture des centrales.</p>

<h3>Prix du carbone et justice sociale</h3>
<p>Dans les pays riches, une taxe carbone pèse plus lourd, en proportion du revenu, sur les ménages modestes. Ils dépensent une plus grande part de leur budget pour se chauffer et se déplacer, et disposent de moins de moyens pour changer de voiture ou isoler leur logement. Les habitants des campagnes, qui dépendent davantage de la voiture, sont aussi plus touchés que ceux des villes, comme l’ont rappelé les gilets jaunes. Le tableau s’inverse pourtant dans plusieurs pays en développement, où les plus pauvres consomment très peu d’énergie fossile. Les études y trouvent une taxe plutôt progressive, c’est-à-dire qu’elle pèse davantage, en proportion du revenu, sur les ménages aisés.</p>
<p>Tout dépend alors de ce que l’on fait des recettes. Si elles sont rendues à parts égales, sous forme de <dfn data-g="dividende-carbone">dividende carbone</dfn>, la majorité des ménages modestes reçoit plus qu’elle ne paie, car les plus aisés émettent davantage. C’est le principe suisse, et c’était celui du Canada. En janvier 2019, une déclaration publiée dans The Wall Street Journal défend une taxe carbone entièrement redistribuée de cette manière. Signé ensuite par plus de 3 500 économistes américains, dont 28 lauréats du prix Nobel, le texte propose aussi un ajustement aux frontières et l’abandon des normes devenues inutiles. L’Union européenne a de son côté créé un Fonds social pour le climat, financé surtout par le futur marché du chauffage et des carburants, pour aider les ménages et les petites entreprises les plus exposés.</p>
${figDividende}
<p>Redistribuer ne règle pourtant pas tout, soulignent des critiques venues de la gauche. Un dividende ne remplace pas une ligne de bus ou une isolation, et un ménage sans alternative à sa voiture paie la taxe sans pouvoir réduire ses émissions. L’économiste Lucas Chancel montre en outre qu’à l’échelle mondiale, les 10 % les plus émetteurs sont responsables de près de la moitié des émissions. Certains proposent donc de taxer plus fortement les plus gros émetteurs, par exemple les vols fréquents ou les jets privés. Des critiques plus libérales, elles, rappellent qu’une taxe dont les recettes sont redistribuées garde son effet sur les comportements, alors que multiplier les exemptions pour tous les cas difficiles la viderait de sa substance.</p>

<h3>L’ajustement carbone aux frontières</h3>
<p>Un pays qui fait payer le carbone craint que ses usines délocalisent leur production vers des pays où il ne coûte rien. Le climat n’y gagnerait rien, puisque les émissions changeraient seulement de lieu. C’est la <dfn data-g="fuite-carbone">fuite de carbone</dfn>. Pour l’éviter, l’Union européenne a longtemps donné gratuitement une partie des quotas aux industries exposées à la concurrence internationale, mais cette parade a son revers : elle affaiblit leur incitation à réduire leurs émissions.</p>
<p>Elle a donc choisi un autre outil, le mécanisme d’<dfn data-g="ajustement-frontieres">ajustement carbone aux frontières</dfn>. Depuis le 1er janvier 2026, les importateurs d’acier, d’aluminium, de ciment, d’engrais, d’hydrogène et d’électricité doivent déclarer le CO2 émis pour fabriquer ces produits. À partir de février 2027, ils devront acheter des certificats au prix du carbone européen pour les importations de 2026, en déduisant le prix déjà payé dans le pays d’origine. En échange, les quotas gratuits de ces industries disparaissent peu à peu jusqu’en 2034.</p>
<p>Ses partisans y voient une façon de protéger le climat sans pénaliser l’industrie européenne, et d’encourager les autres pays à taxer eux-mêmes leur carbone. William Nordhaus défend depuis 2015 une idée voisine, celle d’un « club climatique » de pays qui taxent le carbone et frappent de droits de douane ceux qui refusent.</p>
<p>Ses critiques, dont l’Inde, la Chine ou l’Afrique du Sud, y voient au contraire une forme de protectionnisme. Selon eux, il contredit le principe des responsabilités communes mais différenciées, inscrit dans les accords sur le climat, qui veut que les pays riches, qui ont le plus émis, fassent davantage. Des juristes discutent de sa compatibilité avec les règles de l’Organisation mondiale du commerce. D’autres soulignent enfin sa complexité, puisqu’il faut mesurer les émissions de chaque usine étrangère.</p>

${table(["Position", "Argument principal", "Qui la défend"], [
  ["Un prix du carbone d’abord", "C’est le moyen le moins coûteux de réduire les émissions, car chacun choisit comment agir. Les recettes peuvent être rendues à la population.", "Nordhaus, déclaration des économistes de 2019, commission Stiglitz et Stern, la plupart des institutions internationales"],
  ["Un prix, mais redistribué", "La taxe n’est acceptable que si elle épargne les ménages modestes, par un dividende ou des aides ciblées.", "Économistes favorables au dividende carbone, modèles suisse et canadien, Fonds social pour le climat de l’Union européenne"],
  ["L’État investisseur et les subventions", "Le prix ne suffit pas à déclencher les grands investissements ni l’innovation. L’État doit fixer des missions et financer.", "Mazzucato, partisans d’un « nouveau pacte vert », loi américaine de 2022"],
  ["Prix et aides à l’innovation ensemble", "Le marché oriente la recherche vers les techniques polluantes. Il faut un prix et des aides temporaires à la recherche propre.", "Acemoglu, Aghion et coauteurs (2012)"],
  ["Les normes plutôt que les prix", "Les normes sont simples, comprises de tous, et agissent là où les prix agissent mal.", "Une partie des écologistes et des responsables politiques, nombreuses lois sur les voitures et les bâtiments"],
  ["Prudence sur les coûts", "Les aides et les normes coûtent cher par tonne évitée et favorisent les groupes de pression. Une politique graduelle vaut mieux.", "Économistes de l’école des choix publics, critiques des subventions"],
  ["Agir plus graduellement, investir dans l’adaptation", "Une réduction très rapide coûterait plus qu’elle ne rapporte. Mieux vaut investir aussi dans l’adaptation et la croissance. Leurs critiques jugent ces calculs trop optimistes sur les dommages.", "Une minorité d’économistes, comme Richard Tol, et l’essayiste Bjørn Lomborg"],
  ["Réduire la consommation", "Aucun instrument ne suffira si la production d’énergie et de matières continue de croître.", "Courants de la décroissance et de la sobriété"]
])}

<h3>Ce que les faits ont tranché, ce qui reste ouvert</h3>
<p><b>Ce que les faits ont tranché.</b> Les émissions de gaz à effet de serre sont une externalité, et sans politique publique elles restent trop élevées. Les prix du carbone réduisent les émissions, même à des niveaux modestes, d’après de nombreuses évaluations, et les politiques qui les ont le plus réduites combinent en général plusieurs instruments. Sans redistribution, une taxe carbone pèse proportionnellement plus sur les ménages modestes des pays riches, et ce point a fait échouer ou reculer plusieurs réformes, en France et au Canada notamment. Enfin, le coût des énergies solaire et éolienne a fortement baissé depuis 2010.</p>
<p><b>Ce qui reste ouvert.</b> Quel poids donner aux générations futures dans le calcul, et donc à quelle vitesse agir ? Faut-il d’abord un prix du carbone, d’abord des investissements publics, ou un dosage, et lequel ? Les subventions et les normes seront-elles assez stables pour guider des investissements qui durent trente ans ? Qui doit payer, entre ménages, entreprises, contribuables et pays riches ou pauvres ? L’ajustement carbone aux frontières poussera-t-il d’autres pays à taxer le carbone, ou déclenchera-t-il des représailles commerciales ? Autant de questions qui mêlent des incertitudes sur les faits et des choix de valeurs, et auxquelles les économistes, comme les citoyens, répondent différemment.</p>

<p>La controverse imaginaire « Qui a inventé l’iPhone : Apple ou l’État ? », entre Friedrich Hayek et Mariana Mazzucato, prolonge le débat sur le rôle de l’État dans l’innovation (<a href="#controverses">voir les controverses</a>). Le dossier « Comment coopérer quand chacun pense d’abord à soi ? », lui, explique pourquoi les accords internationaux sur le climat sont si difficiles (<a href="#q-cooperation">lire le dossier</a>).</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Nicholas Stern, The Economics of Climate Change: The Stern Review, Cambridge University Press, 2007 (rapport remis au gouvernement britannique le 30 octobre 2006).</li>
<li>William Nordhaus, conférence Nobel « Climate Change: The Ultimate Challenge for Economics », 2018 (${src("https://www.nobelprize.org/prizes/economic-sciences/2018/nordhaus/lecture/", "lire")}).</li>
<li>Arthur Cecil Pigou, The Economics of Welfare, 1920 ; John H. Dales, Pollution, Property and Prices, 1968 ; Martin Weitzman, « Prices vs. Quantities », Review of Economic Studies, 1974.</li>
<li>Commission de haut niveau sur les prix du carbone (Joseph Stiglitz et Nicholas Stern), rapport, 2017 (${src("https://www.carbonpricingleadership.org/report-of-the-highlevel-commission-on-carbon-prices", "lire")}).</li>
<li>Agence internationale de l’énergie, World Energy Investment 2026 (${src("https://www.iea.org/reports/world-energy-investment-2026", "lire")}) ; GIEC, sixième rapport d’évaluation, groupe de travail III, résumé pour les décideurs, 2022.</li>
<li>Banque mondiale, State and Trends of Carbon Pricing 2026, communiqué du 19 mai 2026 (${src("https://www.worldbank.org/en/news/press-release/2026/05/19/direct-carbon-pricing-covers-nearly-one-third-of-global-emissions", "lire")}).</li>
<li>Niklas Döbbeling-Hildebrandt et coauteurs, « Systematic review and meta-analysis of ex-post evaluations on the effectiveness of carbon pricing », Nature Communications, 2024 (${src("https://www.nature.com/articles/s41467-024-48512-w", "lire")}).</li>
<li>Annika Stechemesser et coauteurs, « Climate policies that achieved major emission reductions: Global evidence from two decades », Science, 2024 (${src("https://www.inet.ox.ac.uk/publications/climate-policies-that-achieved-major-emission-reductions-global-evidence-from-two-decades", "présentation")}).</li>
<li>Daron Acemoglu, Philippe Aghion, Leonardo Bursztyn et David Hemous, « The Environment and Directed Technical Change », American Economic Review, 2012.</li>
<li>Kenneth Gillingham et James Stock, « The Cost of Reducing Greenhouse Gas Emissions », Journal of Economic Perspectives, 2018.</li>
<li>Mariana Mazzucato, The Entrepreneurial State, 2013, et Mission Economy, 2021.</li>
<li>Elinor Ostrom, « A Polycentric Approach for Coping with Climate Change », Banque mondiale, document de travail 5095, 2009.</li>
<li>Lucas Chancel, « Global carbon inequality over 1990–2019 », Nature Sustainability, 2022.</li>
<li>« Economists’ Statement on Carbon Dividends », The Wall Street Journal, 17 janvier 2019 (${src("https://www.econstatement.org/", "lire")}).</li>
<li>Commission européenne, rapports sur le marché du carbone (2025) et pages sur le mécanisme d’ajustement carbone aux frontières (${src("https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en", "lire")}) ; Autorité européenne des marchés financiers, rapport 2026 sur les marchés du carbone.</li>
<li>Gouvernement suédois, « Sweden’s carbon tax » (${src("https://government.se/carbontax", "lire")}) ; Tax Foundation, « Carbon Taxes in Europe », 2026 ; Office fédéral de l’environnement, taxe sur le CO2 (${src("https://www.bafu.admin.ch/bafu/fr/home/themes/climat/info-specialistes/politique-climatique/taxe-sur-le-co2.html", "lire")}).</li>
<li>Gouvernement du Canada, « Removing the consumer carbon price, effective April 1, 2025 », mars 2025 (${src("https://www.canada.ca/en/department-finance/news/2025/03/removing-the-consumer-carbon-price-effective-april-1-2025.html", "lire")}).</li>
</ul>

${retenir([
  "Les émissions de CO2 sont une externalité mondiale. Sans intervention publique, chacun émet trop, et chaque pays est tenté de laisser agir les autres.",
  "Une taxe carbone fixe le prix et laisse incertaine la quantité évitée ; un marché de quotas fixe la quantité et laisse le prix s’ajuster. Les deux réduisent les émissions, selon les évaluations disponibles.",
  "Subventions, normes et investissement public ont d’autres atouts, en particulier pour l’innovation et l’acceptation politique, mais coûtent souvent plus cher par tonne évitée. Les politiques les plus efficaces combinent plusieurs instruments.",
  "Une taxe carbone pèse plus sur les ménages modestes des pays riches, sauf si ses recettes leur sont rendues. L’ajustement carbone aux frontières, lui, protège l’industrie européenne de la fuite de carbone, mais divise les pays."
], `<a href="#c-externalite">externalité</a>, <a href="#c-bien-public">bien public</a>, <a href="#c-biens-communs">biens communs</a>, <a href="#c-dilemme-prisonnier">dilemme du prisonnier</a>, <a href="#c-elasticite">élasticité</a>, les exercices <a href="#ex-et2-pigou">« La taxe pigouvienne »</a>, <a href="#ex-et2-co2">« Faut-il une taxe carbone plus élevée ? »</a>, <a href="#ex-et3-perte-ext">« Le coût social d’une externalité »</a>, <a href="#ex-et2-coase">« Négocier plutôt que réglementer »</a> et <a href="#ex-vi2-doc-decouplage">« Découplage relatif ou absolu ? »</a>, le <a href="#labo">simulateur de l’offre et de la demande</a>, avec sa taxe, et les portraits de <a href="#eco-mazzucato">Mariana Mazzucato</a>, <a href="#eco-acemoglu">Daron Acemoglu</a>, <a href="#eco-stiglitz">Joseph Stiglitz</a> et <a href="#eco-ostrom">Elinor Ostrom</a>.`)}
`
  });
})();
