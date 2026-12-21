/* Œconomia, quinzième grande question : l’intelligence artificielle va-t-elle détruire des emplois ? (06.12.2026).
   Dossier complet. Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (n° 62 à 65). */
(function () {
  const { T, S, M, fig } = OEC.pfx;
  const essentiel = (pts) => `<div class="essentiel"><span>L’essentiel</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const B = (c) => `style="fill:${c}; font:700 13px Geist, sans-serif"`;

  /* Glossaire de secours */
  const G = OEC.glossaire = OEC.glossaire || {};
  const g = (k, nom, def) => { if (!G[k]) G[k] = [nom, def]; };
  g("chomage-technologique", "Chômage technologique", "Chômage causé par des machines ou des logiciels qui remplacent le travail humain plus vite que l’économie ne crée de nouveaux emplois. L’expression est popularisée par Keynes en 1930.");
  g("approche-taches", "Approche par les tâches", "Manière d’étudier l’automatisation qui découpe chaque métier en tâches. Une machine remplace rarement un métier entier, mais elle peut prendre en charge certaines de ses tâches et en laisser ou en créer d’autres.");
  g("effet-deplacement", "Effet de déplacement", "Baisse de la demande de travail quand des machines prennent en charge des tâches jusque-là faites par des personnes. Daron Acemoglu et Pascual Restrepo l’opposent à l’effet de réintégration.");
  g("effet-reintegration", "Effet de réintégration", "Hausse de la demande de travail quand l’économie crée de nouvelles tâches où les personnes sont plus efficaces que les machines, comme la programmation ou la maintenance des robots au XXe siècle.");
  g("polarisation", "Polarisation de l’emploi", "Recul des emplois moyennement qualifiés et routiniers, au profit des emplois très qualifiés d’un côté et des emplois de service peu qualifiés de l’autre.");

  /* =====================================================================
     Figure 1. Deux effets opposés de l’automatisation
     ===================================================================== */
  const figEffets = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>Ce que fait l’automatisation à l’emploi, selon Acemoglu et Restrepo</text>`;
    s += `<rect x="220" y="44" width="200" height="56" rx="10" style="fill:var(--card); stroke:var(--ink); stroke-width:1.5"/>`;
    s += `<text x="320" y="68" text-anchor="middle" ${B("var(--ink)")}>Une nouvelle technologie</text><text x="320" y="88" text-anchor="middle" ${S}>robot, logiciel, IA</text>`;
    const boite = (x, couleur, titre, l1, l2, signe) => {
      let b = `<rect x="${x}" y="140" width="180" height="92" rx="10" style="fill:var(--card); stroke:${couleur}; stroke-width:2"/>`;
      b += `<text x="${x + 90}" y="164" text-anchor="middle" ${B(couleur)}>${titre}</text>`;
      b += `<text x="${x + 90}" y="186" text-anchor="middle" ${S}>${l1}</text><text x="${x + 90}" y="204" text-anchor="middle" ${S}>${l2}</text>`;
      b += `<text x="${x + 90}" y="224" text-anchor="middle" ${B(couleur)}>${signe}</text>`;
      return b;
    };
    s += boite(20, "var(--serial)", "Déplacement", "des machines prennent", "des tâches humaines", "moins de travail");
    s += boite(230, "var(--note)", "Productivité", "tout coûte moins cher,", "la demande augmente", "plus de travail");
    s += boite(440, "var(--plum)", "Nouvelles tâches", "des métiers apparaissent", "où l’humain excelle", "plus de travail");
    s += `<line x1="270" y1="100" x2="130" y2="138" style="stroke:var(--ink-soft); stroke-width:1.5"/><line x1="320" y1="100" x2="320" y2="138" style="stroke:var(--ink-soft); stroke-width:1.5"/><line x1="370" y1="100" x2="510" y2="138" style="stroke:var(--ink-soft); stroke-width:1.5"/>`;
    s += `<text x="320" y="268" text-anchor="middle" ${S}>L’effet net sur l’emploi et les salaires dépend de l’équilibre entre ces trois forces.</text>`;
    return s;
  })(), "Schéma de principe d’après Daron Acemoglu et Pascual Restrepo (2019). Une technologie qui automatise des tâches réduit la demande de travail pour ces tâches (en rouge). Mais elle rend aussi la production moins chère, ce qui augmente la demande de biens et de travail ailleurs (au centre), et l’économie invente de nouvelles tâches (en violet). Si l’automatisation va plus vite que la création de nouvelles tâches, une part croissante des revenus va aux propriétaires des machines plutôt qu’aux salariés.", "Un rectangle « nouvelle technologie » relié à trois rectangles : déplacement, productivité, nouvelles tâches");

  /* =====================================================================
     Figure 2. La fin des emplois agricoles aux États-Unis
     ===================================================================== */
  const figAgriculture = fig(290, (() => {
    let s = `<text x="20" y="24" ${T}>Part de l’agriculture dans l’emploi aux États-Unis</text>`;
    const d = [[1900, 41], [1930, 21.5], [1945, 16], [1970, 4], [2000, 1.9]];
    const H = (v) => v * 4.2;
    s += `<line x1="60" y1="230" x2="600" y2="230" style="stroke:var(--line); stroke-width:1.5"/>`;
    d.forEach(([an, v], i) => {
      const x = 75 + (an - 1900) * 4.7;
      s += `<rect x="${x}" y="${230 - H(v)}" width="50" height="${H(v)}" rx="4" style="fill:var(--note)"/>`;
      s += `<text x="${x + 25}" y="${222 - H(v)}" text-anchor="middle" ${B("var(--ink)")}>${String(v).replace(".", ",")} %</text>`;
      s += `<text x="${x + 25}" y="248" text-anchor="middle" ${M}>${an}</text>`;
    });
    s += `<text x="330" y="276" text-anchor="middle" ${S}>Des millions d’emplois agricoles ont disparu, sans chômage de masse durable.</text>`;
    return s;
  })(), "D’après le ministère américain de l’Agriculture (Dimitri, Effland et Conklin, 2005). En un siècle, la part des agriculteurs dans l’emploi passe d’environ deux sur cinq à moins de deux sur cent. Les personnes et leurs enfants ont trouvé du travail dans l’industrie puis dans les services. La transition a pourtant été dure pour beaucoup, avec des exodes ruraux et des régions en déclin.", "Cinq barres qui baissent de 41 % en 1900 à 1,9 % en 2000");

  /* =====================================================================
     Figure 3. Des estimations très différentes
     ===================================================================== */
  const figEstimations = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>Quelle part des emplois menacée ou touchée ? Des chiffres très différents</text>`;
    const d = [
      ["Frey et Osborne, 2013", "risque élevé, États-Unis", 47, "var(--serial)"],
      ["Arntz et al. (OCDE), 2016", "risque élevé, 21 pays de l’OCDE", 9, "var(--serial)"],
      ["OCDE, 2019", "risque élevé, pays de l’OCDE", 14, "var(--serial)"],
      ["FMI, 2024", "exposés à l’IA, pays avancés", 60, "var(--plum)"],
      ["FMI, 2024", "exposés à l’IA, monde", 40, "var(--plum)"]
    ];
    d.forEach(([qui, quoi, v, c], i) => {
      const y = 52 + i * 44;
      s += `<text x="20" y="${y + 13}" ${B("var(--ink)")}>${qui}</text><text x="20" y="${y + 30}" ${M}>${quoi}</text>`;
      s += `<rect x="290" y="${y}" width="${v * 4.6}" height="24" rx="4" style="fill:${c}"/>`;
      s += `<text x="${296 + v * 4.6}" y="${y + 17}" ${B("var(--ink)")}>${v} %</text>`;
    });
    s += `<text x="20" y="286" ${S}>En rouge, risque d’automatisation. En violet, exposition, qui peut aussi signifier une aide.</text>`;
    return s;
  })(), "Les chiffres ne mesurent pas la même chose. Carl Frey et Michael Osborne classent des métiers entiers selon leur risque d’automatisation. L’OCDE regarde les tâches que font réellement les personnes, et trouve beaucoup moins d’emplois menacés dans leur ensemble. Le Fonds monétaire international (FMI) mesure l’exposition à l’IA, qui peut se traduire par un remplacement ou par une aide. Aucun de ces chiffres n’est une prévision de chômage.", "Cinq barres horizontales, de 9 % à 60 %, selon les études");

  /* =====================================================================
     LE DOSSIER
     ===================================================================== */
  OEC.questions.push({
    id: "ia-emploi", titre: "L’intelligence artificielle va-t-elle détruire des emplois ?", court: "L’IA et l’emploi",
    chapo: "Depuis 2022, des logiciels d’intelligence artificielle rédigent des textes, traduisent, programment et répondent aux clients. Faut-il craindre un chômage de masse ? La question n’a rien de nouveau : des artisans du textile anglais de 1811 aux ouvriers de l’automobile des années 1980, chaque vague de machines a fait craindre la fin du travail. Jusqu’ici, l’emploi a résisté, mais pas toujours les salaires ni les régions touchées. Reste à savoir, et c’est là que les économistes se divisent, si l’IA sera une technologie comme les autres.",
    auteurs: ["schumpeter", "acemoglu", "keynes", "ricardo", "marx", "solow"],
    liens: { debat: "acemoglu-schumpeter" },
    html: `
${essentiel([
  "Depuis deux siècles, les machines ont détruit d’innombrables emplois sans provoquer de chômage de masse durable. Elles ont rendu les biens moins chers, fait naître de nouveaux métiers et augmenté les revenus.",
  "Mais la transition peut être longue et douloureuse, et les gains ne se partagent pas tout seuls. Les robots industriels, par exemple, ont fait baisser l’emploi et les salaires dans les régions qui les ont adoptés.",
  "Ce qui distingue l’IA des vagues précédentes, c’est qu’elle touche aussi des tâches intellectuelles et qualifiées. Son effet sur la productivité et sur l’emploi reste très incertain, et dépend aussi des choix des entreprises et des États."
])}
<h3>Une peur aussi ancienne que les machines</h3>
<p>Entre 1811 et 1816, des artisans anglais, les luddites, brisent les machines qui menacent leur gagne-pain : métiers à bas, tondeuses mécaniques, métiers à tisser à vapeur. Avaient-ils tort d’avoir peur ? Quelques années plus tard, en 1821, David Ricardo ajoute à ses Principes un chapitre « Des machines ». Il y admet que leur introduction peut nuire à la classe ouvrière, car elle peut réduire la part de la production qui sert à payer les salaires. Il ne demande pas pour autant de les freiner. Karl Marx, lui, voit dans la machine le moyen pour le capital de remplacer les ouvriers et d’entretenir une « armée de réserve » de chômeurs, ces personnes prêtes à travailler dont la présence pèse sur les salaires.</p>
<p>En 1930, en pleine crise, John Maynard Keynes donne à cette crainte un nom encore peu connu à l’époque, le <dfn data-g="chomage-technologique">chômage technologique</dfn>. Il désigne ainsi le chômage qui naît quand on découvre des moyens d’économiser le travail plus vite que de nouveaux usages du travail. Keynes n’y voit pourtant qu’une phase passagère. Il prédit même que, cent ans plus tard, vers 2030, le niveau de vie sera de quatre à huit fois plus élevé, et qu’une semaine de quinze heures suffira à partager le travail qui restera à faire. Nous y sommes presque. La productivité a bien fortement augmenté ; la durée du travail, elle, a beaucoup moins baissé qu’il ne l’imaginait.</p>
${figAgriculture}
<p>L’histoire semble donc donner tort aux pessimistes. Aux États-Unis, l’agriculture employait environ deux personnes sur cinq en 1900, et moins de deux sur cent en 2000. Les emplois perdus ont été remplacés par d’autres, d’abord dans l’industrie, puis dans les services. Le plus frappant, c’est la nouveauté de ces emplois : selon David Autor et ses coauteurs, environ six emplois américains sur dix en 2018 relevaient de métiers qui n’existaient pas en 1940.</p>

<h3>La destruction créatrice</h3>
<p>Pour Joseph Schumpeter, ce renouvellement est le cœur même du capitalisme, et il lui donne en 1942 un nom resté célèbre, la <a href="#c-destruction-creatrice">destruction créatrice</a>. L’innovation détruit des entreprises, des métiers et des savoir-faire, mais elle en crée de nouveaux, plus productifs. Les économistes y ajoutent un mécanisme de compensation, déjà discuté par Ricardo et par Marx. Prenons une machine qui fait le travail de dix personnes. Elle rend le produit moins cher, et les consommateurs dépensent ailleurs l’argent ainsi économisé, ce qui crée des emplois dans d’autres secteurs.</p>
<p>C’est pourquoi les économistes rejettent généralement l’idée d’une quantité fixe de travail à partager : il n’existe pas de stock d’emplois que les machines viendraient grignoter. Cependant, ce mécanisme ne garantit rien aux personnes qui perdent leur emploi, ni d’en retrouver un aussi bien payé, ni de le retrouver dans la même région. La destruction est immédiate et concentrée ; la création, elle, est plus lente et dispersée (<a href="#ex-cr2-vf-innovation">exercice « Innovation et destruction créatrice »</a>).</p>

<h3>Des tâches plutôt que des métiers</h3>
<p>Depuis le début des années 2000, les économistes étudient l’automatisation de plus près, tâche par tâche. Un métier est en effet un ensemble de tâches, et une machine en prend rarement toutes en charge. C’est l’idée de l’<dfn data-g="approche-taches">approche par les tâches</dfn>, développée par David Autor, Frank Levy et Richard Murnane en 2003. Les ordinateurs ont surtout remplacé les tâches routinières, celles qui suivent des règles précises, comme la saisie de données ou certains travaux d’usine. Or, ces emplois se trouvaient souvent au milieu de l’échelle des salaires. D’où une <dfn data-g="polarisation">polarisation</dfn> de l’emploi, avec davantage de postes très qualifiés et de services peu qualifiés, et moins de postes intermédiaires.</p>
<p>Daron Acemoglu et Pascual Restrepo prolongent cette approche en distinguant plusieurs forces. L’automatisation a d’abord un <dfn data-g="effet-deplacement">effet de déplacement</dfn>, car des machines prennent des tâches humaines. Mais elle a aussi un effet de productivité, et l’économie crée de nouvelles tâches où l’humain reste plus efficace, ce qu’ils appellent l’<dfn data-g="effet-reintegration">effet de réintégration</dfn>. Tout dépend de l’équilibre entre ces trois forces.</p>
${figEffets}
<p>Que donne cet équilibre dans la réalité ? Les robots industriels offrent un cas concret, chiffres à l’appui. Selon Acemoglu et Restrepo (2020), aux États-Unis entre 1990 et 2007, chaque robot de plus pour mille travailleurs a fait baisser d’environ 0,2 point la part des adultes qui ont un emploi, et les salaires d’environ 0,4 %, dans les zones les plus équipées. En Allemagne, le bilan est différent : des études y trouvent des pertes dans l’industrie, compensées par des emplois dans les services, et ce sont surtout les jeunes qui entrent sur le marché du travail qui en font les frais.</p>
<p>L’automatisation pèse aussi sur les écarts de salaires. Dans un article de 2022, Acemoglu et Restrepo estiment qu’elle explique de 50 à 70 % de l’évolution de ces écarts entre groupes de travailleurs aux États-Unis de 1980 à 2016.</p>

<h3>En quoi l’IA est-elle différente ?</h3>
<p>Les vagues précédentes touchaient surtout le travail manuel et les tâches routinières. L’IA générative, elle, s’attaque à des tâches que l’on croyait réservées aux personnes qualifiées, comme rédiger, résumer, traduire, programmer ou analyser des documents. Selon le Fonds monétaire international, environ 40 % des emplois dans le monde sont exposés à l’IA, et 60 % dans les pays avancés, soit trois sur cinq.</p>
<p>Ce chiffre, énorme, est toutefois à prendre avec précaution, car être exposé ne veut pas dire être remplacé. Dans les pays avancés, le FMI estime qu’environ la moitié des emplois exposés pourrait en bénéficier, parce que l’IA aiderait la personne à travailler mieux. Pour l’autre moitié, l’IA pourrait prendre en charge des tâches clés et réduire la demande de travail. L’Organisation internationale du travail juge elle aussi que l’IA transformera plus d’emplois qu’elle n’en supprimera, les plus menacées étant selon elle les tâches administratives et de secrétariat.</p>
<p>D’autres études arrivent à des chiffres très différents. En 2013, Carl Frey et Michael Osborne jugeaient 47 % des emplois américains, près de la moitié, à risque élevé d’automatisation, alors que l’OCDE, en regardant les tâches que font réellement les personnes, n’en trouve que 9 à 14 %. D’où vient un tel écart ? Ces études ne mesurent pas la même chose, et aucune n’est une prévision de chômage.</p>
${figEstimations}
<p>Sur le terrain, les premières études montrent des gains réels. Dans le service d’assistance d’une grande entreprise américaine de logiciels, un assistant d’IA a augmenté le nombre de demandes traitées par heure d’environ 15 % en moyenne, et d’environ 30 % pour les employés les moins expérimentés ou les moins qualifiés (Brynjolfsson, Li et Raymond, 2025). Pour des tâches de rédaction professionnelle, une expérience a réduit le temps de travail d’environ 40 % tout en améliorant la qualité (Noy et Zhang, 2023). Dans ces études, l’IA aide surtout les moins expérimentés, ce qui pourrait réduire certains écarts de salaires plutôt que les creuser.</p>
<p>Mais ces expériences portent sur des tâches précises. À plus grande échelle, une étude de 2025 portant sur 25 000 salariés au Danemark ne trouve pour l’instant aucun effet mesurable des assistants d’IA sur les salaires ni sur les heures travaillées (Humlum et Vestergaard).</p>
<p>D’autres restent prudents. En 2024, Daron Acemoglu estime que l’IA, telle qu’elle se diffuse, n’augmenterait la productivité globale des facteurs aux États-Unis que d’environ 0,7 % au plus en dix ans, soit moins de 0,1 % par an. Cette mesure indique ce que l’économie produit de plus avec le même travail et les mêmes machines. Selon lui, l’IA ne peut rentablement prendre en charge qu’une petite part des tâches. D’autres estimations sont bien plus optimistes, comme celle de la banque Goldman Sachs, qui évoque en 2023 une hausse de la production mondiale (le PIB) d’environ 7 % en dix ans.</p>
<p>Le débat a un précédent. En 1987, <a href="#eco-solow">Robert Solow</a> notait déjà que l’on voyait l’ère des ordinateurs partout, sauf dans les statistiques de productivité. Les gains de l’informatique ont fini par apparaître, mais seulement une dizaine d’années plus tard (<a href="#ex-cr1-productivite">exercice « La productivité du travail »</a>).</p>

<h3>Qui gagne, qui perd ?</h3>
<p>Même sans chômage de masse, une technologie peut changer le partage des revenus. Si l’IA remplace surtout du travail, les propriétaires des entreprises et des logiciels captent une plus grande part des gains ; si elle aide surtout les travailleurs, elle peut augmenter les salaires. Les économistes Claudia Goldin et Lawrence Katz ont décrit le XXe siècle comme une course entre l’éducation et la technologie. Tant que le système éducatif forme assez vite aux nouvelles compétences, les gains sont largement partagés ; s’il prend du retard, les inégalités se creusent (<a href="#q-inegalites">dossier sur les inégalités</a>).</p>
<p>Sommes-nous condamnés à subir cette course ? Pour Daron Acemoglu et Simon Johnson, auteurs de Pouvoir et progrès en 2023, la direction du progrès technique n’est pas fixée d’avance. Les entreprises ont le choix entre une IA qui remplace les personnes et une IA qui les aide. Selon eux, les incitations actuelles, comme une fiscalité plus favorable au capital qu’au travail, poussent trop vers le remplacement. Dans le même esprit, Erik Brynjolfsson parle de « piège de Turing » quand on cherche à imiter l’humain plutôt qu’à étendre ses capacités. D’autres économistes, au contraire, jugent très difficile, pour un État, de savoir à l’avance quelles technologies favoriser. Pour eux, la concurrence trouvera elle-même les usages les plus utiles.</p>

<h3>Que faire ?</h3>
<p>Les remèdes proposés dépendent du diagnostic. Les plus confiants dans le marché insistent sur la formation tout au long de la vie, la mobilité et une assurance chômage qui aide à changer de métier. La flexicurité danoise en donne un exemple, puisqu’elle associe des licenciements faciles, une assurance chômage généreuse et un fort soutien pour retrouver un emploi. D’autres proposent de taxer les robots, idée défendue par Bill Gates en 2017, ou l’usage de l’IA. Beaucoup d’économistes objectent qu’un robot est difficile à définir et qu’une telle taxe freinerait la productivité.</p>
<p>D’autres encore veulent partager autrement les gains de l’automatisation, soit par un revenu de base universel, versé à chacun sans condition et financé par ces gains, soit par une réduction de la durée du travail, dans l’esprit de Keynes. Acemoglu et Johnson, eux, veulent agir plus tôt et orienter l’innovation par la fiscalité, la recherche publique et une meilleure représentation des travailleurs. Reste une dernière inquiétude, celle de la concurrence, car le secteur de l’IA est très concentré, ce qui préoccupe les autorités de la concurrence en Europe et aux États-Unis.</p>

${table(["Position", "Argument principal", "Qui la défend"], [
  ["Une technologie comme les autres", "Depuis deux siècles, les machines ont créé plus d’emplois qu’elles n’en ont détruit. L’IA augmentera la productivité et les revenus.", "Tradition schumpétérienne, une grande partie des économistes du courant dominant"],
  ["Un tournant possible", "L’IA touche les tâches intellectuelles et pourrait aller plus vite que la création de nouvelles tâches. La transition pourrait être brutale.", "Erik Brynjolfsson et Andrew McAfee (Le Deuxième Âge de la machine, 2014), une partie de l’industrie de l’IA"],
  ["Des gains modestes", "L’IA ne peut rentablement remplacer qu’une petite part des tâches. Les effets sur la productivité et sur l’emploi seront limités à moyen terme.", "Acemoglu (2024), l’économiste américain Robert Gordon, sceptique sur les gains de productivité"],
  ["Orienter l’innovation", "La technologie peut remplacer ou aider les travailleurs. Les règles et la fiscalité doivent favoriser l’aide.", "Acemoglu et Johnson, Mariana Mazzucato (qui défend un État qui oriente l’innovation), syndicats"],
  ["Laisser faire le marché", "Les États ne savent pas choisir les bonnes technologies. Il vaut mieux faciliter l’adaptation par la formation et la mobilité.", "Économistes libéraux, tradition de Hayek"],
  ["Partager autrement", "Si le travail se raréfie, il faut dissocier revenu et emploi, par un revenu de base ou une réduction du temps de travail.", "Partisans du revenu de base, héritiers de Keynes et de Marx"]
])}

<h3>Ce que les faits ont tranché, ce qui reste ouvert</h3>
<p><b>Ce que les faits ont tranché.</b> Sur le long terme, le progrès technique n’a pas créé de chômage de masse durable, et il a fortement augmenté les revenus moyens. Mais il a aussi détruit des métiers, fait baisser l’emploi et les salaires dans certaines régions, et contribué à la hausse des inégalités de salaires depuis les années 1980. Enfin, une machine remplace rarement un métier entier ; elle remplace plus souvent certaines de ses tâches.</p>
<p><b>Ce qui reste ouvert.</b> L’IA augmentera-t-elle fortement la productivité, ou ses gains resteront-ils modestes ? Créera-t-elle assez de nouvelles tâches pour compenser celles qu’elle prend ? Aidera-t-elle surtout les moins qualifiés ou les plus qualifiés ? Qui captera les gains, les travailleurs, les consommateurs ou quelques grandes entreprises ? Quelle part de la hausse passée des inégalités revient à la technologie, et quelle part au commerce, au recul des syndicats ou au pouvoir des grandes entreprises ? Faut-il orienter son développement, et l’État en est-il capable ? Autant de questions dont personne ne connaît encore les réponses. Les prévisions passées sur la technologie invitent à la modestie : elles se sont souvent trompées, dans un sens comme dans l’autre.</p>

<p>Le dossier « Pourquoi y a-t-il du chômage ? » présente les autres causes du chômage (<a href="#q-chomage">lire le dossier</a>), et le dossier « D’où vient la croissance ? » revient sur le rôle du progrès technique (<a href="#q-croissance">lire le dossier</a>). Dans le ring des controverses, Schumpeter et Acemoglu débattent de l’IA (<a href="#controverses">voir les controverses</a>).</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>David Ricardo, Des principes de l’économie politique et de l’impôt, 3e édition, 1821, chapitre 31 « Des machines » ; Karl Marx, Le Capital, livre I, 1867.</li>
<li>John Maynard Keynes, « Perspectives économiques pour nos petits-enfants », 1930 ; Joseph Schumpeter, Capitalisme, socialisme et démocratie, 1942.</li>
<li>Carolyn Dimitri, Anne Effland et Neilson Conklin, The 20th Century Transformation of U.S. Agriculture and Farm Policy, USDA, 2005.</li>
<li>David Autor, Frank Levy et Richard Murnane, « The Skill Content of Recent Technological Change », Quarterly Journal of Economics, 2003 ; David Autor, Caroline Chin, Anna Salomons et Bryan Seegmiller, « New Frontiers: The Origins and Content of New Work, 1940–2018 », Quarterly Journal of Economics, 2024.</li>
<li>Daron Acemoglu et Pascual Restrepo, « Automation and New Tasks », Journal of Economic Perspectives, 2019 ; « Robots and Jobs », Journal of Political Economy, 2020 ; « Tasks, Automation, and the Rise in US Wage Inequality », Econometrica, 2022.</li>
<li>Wolfgang Dauth, Sebastian Findeisen, Jens Suedekum et Nicole Woessner, « The Adjustment of Labor Markets to Robots », Journal of the European Economic Association, 2021.</li>
<li>Daron Acemoglu, « The Simple Macroeconomics of AI », Economic Policy, 2025 (document de travail de 2024) ; Daron Acemoglu et Simon Johnson, Pouvoir et progrès, 2023.</li>
<li>Carl Frey et Michael Osborne, The Future of Employment, 2013 ; Melanie Arntz, Terry Gregory et Ulrich Zierahn, OCDE, 2016 ; OCDE, Perspectives de l’emploi 2019.</li>
<li>Fonds monétaire international, Gen-AI: Artificial Intelligence and the Future of Work, janvier 2024 ; Organisation internationale du travail, étude sur l’exposition des emplois à l’IA générative, 2023 et 2025.</li>
<li>Erik Brynjolfsson, Danielle Li et Lindsey Raymond, « Generative AI at Work », Quarterly Journal of Economics, 2025 ; Shakked Noy et Whitney Zhang, Science, 2023 ; Anders Humlum et Emilie Vestergaard, « Large Language Models, Small Labor Market Effects », 2025.</li>
<li>Goldman Sachs, « The Potentially Large Effects of Artificial Intelligence on Economic Growth », 2023 ; Robert Solow, New York Times Book Review, 1987.</li>
<li>Claudia Goldin et Lawrence Katz, The Race between Education and Technology, 2008 ; Erik Brynjolfsson, « The Turing Trap », Daedalus, 2022.</li>
</ul>

${retenir([
  "Depuis deux siècles, chaque vague de machines a fait craindre la fin du travail. Les emplois détruits ont été remplacés par d’autres, mais la transition a souvent été dure pour les personnes et les régions touchées.",
  "Une machine remplace des tâches plutôt que des métiers entiers. L’effet net sur l’emploi dépend de l’équilibre entre le déplacement, la productivité et la création de nouvelles tâches.",
  "L’IA touche aussi des tâches intellectuelles, et ses effets sur la productivité, l’emploi et les inégalités sont encore très incertains.",
  "Former, protéger pendant les transitions, orienter l’innovation ou partager autrement les gains : la réponse dépend du diagnostic et des valeurs de chacun."
], `<a href="#c-destruction-creatrice">destruction créatrice</a>, <a href="#c-modele-solow">croissance et modèle de Solow</a>, <a href="#c-hysterese">hystérèse</a>, les exercices <a href="#ex-em3-ia">« L’intelligence artificielle va-t-elle créer un chômage de masse ? »</a>, <a href="#ex-cr2-vf-innovation">« Innovation et destruction créatrice »</a> et <a href="#ex-cr1-productivite">« La productivité du travail »</a>, la controverse « L’IA : destruction créatrice ou destruction tout court ? », et les portraits de <a href="#eco-schumpeter">Joseph Schumpeter</a>, <a href="#eco-acemoglu">Daron Acemoglu</a>, <a href="#eco-keynes">John Maynard Keynes</a>, <a href="#eco-ricardo">David Ricardo</a> et <a href="#eco-marx">Karl Marx</a>.`)}
`
  });
})();
