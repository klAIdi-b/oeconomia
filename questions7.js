/* Œconomia, quatorzième grande question : pourquoi le logement coûte-t-il si cher ? (06.12.2026).
   Dossier complet. Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (n° 57 à 61). */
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
  g("offre-rigide", "Offre peu élastique", "Offre qui réagit peu à une hausse du prix. Pour le logement, il faut des années pour trouver un terrain, obtenir un permis et construire, si bien qu’une hausse de la demande fait surtout monter les prix.");
  g("rente-fonciere", "Rente foncière", "Revenu que procure la propriété d’un terrain du seul fait de sa rareté et de son emplacement, sans effort de son propriétaire. David Ricardo en a fait l’analyse au début du XIXe siècle.");
  g("controle-loyers", "Contrôle des loyers", "Ensemble de règles qui limitent le niveau ou la hausse des loyers, par un plafond, un gel ou un encadrement par rapport aux loyers du quartier.");
  g("logement-social", "Logement social", "Logement construit ou subventionné par des pouvoirs publics, des coopératives ou des organismes sans but lucratif, et loué en dessous du prix du marché, souvent sous conditions de revenu.");
  g("taux-effort", "Taux d’effort", "Part du revenu disponible d’un ménage consacrée à son logement, loyer ou remboursement d’emprunt et charges compris. Eurostat parle de surcharge au-delà de 40 %, en comptant pour les propriétaires les seuls intérêts de l’emprunt.");

  /* =====================================================================
     Figure 1. La même hausse de la demande, deux offres
     Demande avant : de (60,90) à (230,230) ; après : décalée de 50 vers la droite.
     ===================================================================== */
  const figOffre = fig(310, (() => {
    let s = `<text x="20" y="24" ${T}>La même hausse de la demande, deux offres différentes</text>`;
    const panneau = (dx, titre, offre, p0, p1, q0, q1) => {
      let p = `<text x="${dx + 165}" y="52" text-anchor="middle" ${B("var(--ink)")}>${titre}</text>`;
      p += `<line x1="${dx + 40}" y1="64" x2="${dx + 40}" y2="250" style="stroke:var(--line); stroke-width:1.5"/><line x1="${dx + 40}" y1="250" x2="${dx + 295}" y2="250" style="stroke:var(--line); stroke-width:1.5"/>`;
      p += `<text x="${dx + 46}" y="74" ${M}>prix</text><text x="${dx + 295}" y="268" text-anchor="end" ${M}>logements →</text>`;
      p += `<line x1="${dx + 60}" y1="90" x2="${dx + 230}" y2="230" style="stroke:var(--plum); stroke-width:2.2"/>`;
      p += `<line x1="${dx + 110}" y1="90" x2="${dx + 280}" y2="230" style="stroke:var(--plum); stroke-width:2.2; stroke-dasharray:6 4"/>`;
      p += `<line x1="${dx + offre[0]}" y1="${offre[1]}" x2="${dx + offre[2]}" y2="${offre[3]}" style="stroke:var(--note); stroke-width:2.8"/>`;
      p += `<text x="${dx + 225}" y="246" text-anchor="end" ${M}>demande</text><text x="${dx + offre[4]}" y="${offre[5]}" ${M}>offre</text>`;
      p += `<line x1="${dx + 40}" y1="${p0}" x2="${dx + q0}" y2="${p0}" style="stroke:var(--ink-soft); stroke-dasharray:2 3"/><line x1="${dx + 40}" y1="${p1}" x2="${dx + q1}" y2="${p1}" style="stroke:var(--ink-soft); stroke-dasharray:2 3"/>`;
      p += `<rect x="${dx + 35}" y="${p1}" width="10" height="${p0 - p1}" style="fill:var(--serial); opacity:0.75"/>`;
      return p;
    };
    s += panneau(0, "Offre souple (une petite ville)", [60, 200, 280, 130, 252, 122], 169, 158, 156, 192);
    s += panneau(320, "Offre rigide (un centre-ville)", [172, 70, 168, 240, 180, 80], 180, 140, 169, 170);
    s += `<text x="165" y="292" text-anchor="middle" ${S}>les prix montent un peu, on construit</text>`;
    s += `<text x="485" y="292" text-anchor="middle" ${S}>les prix s’envolent, on construit peu</text>`;
    return s;
  })(), "Schéma de principe. En violet, la demande de logements, avant (trait plein) et après une hausse (tirets), par exemple quand une ville attire de nouveaux emplois. En vert, l’offre. Là où il est facile de construire, l’offre suit, et la hausse de la demande se traduit surtout par davantage de logements ; là où les terrains manquent ou les règles freinent la construction, elle est presque verticale, et la même hausse de la demande fait surtout monter les prix (barre rouge sur l’axe des prix).", "Deux graphiques d’offre et de demande, l’un avec une offre inclinée, l’autre avec une offre presque verticale");

  /* =====================================================================
     Figure 2. Les prix réels des logements depuis 1870
     ===================================================================== */
  const figHistoire = fig(290, (() => {
    let s = `<text x="20" y="24" ${T}>Prix réels des logements dans 14 pays riches, indice 100 en 1900</text>`;
    const X = (an) => 70 + (an - 1870) * 3.8, Y = (v) => 240 - v * 0.55;
    const pts = [[1870, 105], [1890, 100], [1900, 100], [1913, 95], [1930, 90], [1945, 90], [1950, 95], [1960, 105], [1970, 135], [1980, 185], [1990, 210], [2000, 220], [2006, 300], [2012, 290]];
    s += `<line x1="70" y1="240" x2="612" y2="240" style="stroke:var(--line); stroke-width:1.5"/>`;
    [100, 200, 300].forEach((v) => { s += `<line x1="70" y1="${Y(v)}" x2="612" y2="${Y(v)}" style="stroke:var(--line); stroke-width:0.6; stroke-dasharray:3 4"/><text x="62" y="${Y(v) + 4}" text-anchor="end" ${M}>${v}</text>`; });
    [1870, 1900, 1950, 2000].forEach((an) => { s += `<text x="${X(an)}" y="258" text-anchor="middle" ${M}>${an}</text>`; });
    s += `<polyline points="${pts.map(([a, v]) => `${X(a)},${Y(v)}`).join(" ")}" style="fill:none; stroke:var(--serial); stroke-width:2.8"/>`;
    s += `<text x="${X(1902)}" y="${Y(100) - 14}" ${S}>à peu près stable pendant près d’un siècle</text>`;
    s += `<text x="300" y="100" ${S}>puis une forte hausse après 1950</text>`;
    s += `<text x="340" y="278" text-anchor="middle" ${S}>Selon les auteurs, la hausse du prix des terrains explique environ 80 % de la hausse depuis 1950.</text>`;
    return s;
  })(), "Allure simplifiée d’après Katharina Knoll, Moritz Schularick et Thomas Steger (2017), moyenne de 14 pays riches, prix corrigés de l’inflation. Les points sont arrondis et servent seulement à montrer la tendance. Pendant près d’un siècle, les prix réels restent à peu près stables, car les transports ouvrent de nouveaux terrains à la construction. Mais après 1950, ils augmentent fortement, et selon les auteurs, c’est surtout le prix des terrains qui monte, pas celui de la construction.", "Une courbe à peu près plate de 1870 à 1950, puis qui monte fortement jusqu’en 2012");

  /* =====================================================================
     Figure 3. Un loyer plafonné sous le prix du marché
     Équilibre vers (295,148). Plafond à y = 185 : offre à long terme 232, demande 379.
     ===================================================================== */
  const figPlafond = fig(300, (() => {
    let s = `<text x="20" y="24" ${T}>Un loyer plafonné sous le prix du marché, à court et à long terme</text>`;
    s += `<line x1="80" y1="50" x2="80" y2="250" style="stroke:var(--line); stroke-width:1.5"/><line x1="80" y1="250" x2="560" y2="250" style="stroke:var(--line); stroke-width:1.5"/>`;
    s += `<text x="86" y="60" ${M}>loyer</text><text x="560" y="268" text-anchor="end" ${M}>logements loués →</text>`;
    s += `<line x1="120" y1="70" x2="480" y2="230" style="stroke:var(--plum); stroke-width:2.5"/><text x="486" y="234" ${B("var(--plum)")}>demande</text>`;
    s += `<line x1="299" y1="60" x2="291" y2="240" style="stroke:var(--note); stroke-width:2.5"/><text x="300" y="56" ${B("var(--note)")}>offre à court terme</text>`;
    s += `<line x1="150" y1="233" x2="440" y2="63" style="stroke:var(--note); stroke-width:2; stroke-dasharray:6 4"/><text x="446" y="70" ${B("var(--note)")}>offre à long terme</text>`;
    s += `<line x1="80" y1="185" x2="520" y2="185" style="stroke:var(--gold); stroke-width:2.5"/><text x="526" y="189" ${B("var(--gold)")}>plafond</text>`;
    s += `<line x1="232" y1="185" x2="232" y2="250" style="stroke:var(--ink-soft); stroke-dasharray:2 3"/><line x1="379" y1="185" x2="379" y2="250" style="stroke:var(--ink-soft); stroke-dasharray:2 3"/>`;
    s += `<rect x="232" y="246" width="147" height="8" style="fill:var(--serial); opacity:0.75"/>`;
    s += `<text x="305" y="284" text-anchor="middle" ${S}>pénurie à long terme</text>`;
    return s;
  })(), "Schéma de manuel, très simplifié. À court terme, le nombre de logements est presque fixe (trait vert plein). Plafonner le loyer transfère alors de l’argent des propriétaires aux locataires en place, sans réduire l’offre. Mais à ce loyer plus bas, davantage de ménages cherchent un logement, et une file d’attente se forme déjà. À long terme, l’offre réagit (tirets verts). Certains propriétaires vendent, transforment ou entretiennent moins leurs biens, et l’on construit moins de logements locatifs. Au loyer plafonné, la quantité offerte (pointillé de gauche) devient inférieure à la quantité demandée (pointillé de droite), et une pénurie apparaît (barre rouge).", "Une demande décroissante, une offre verticale à court terme, une offre inclinée à long terme, et un plafond horizontal sous l’équilibre");

  /* =====================================================================
     LE DOSSIER
     ===================================================================== */
  OEC.questions.push({
    id: "logement", titre: "Pourquoi le logement coûte-t-il si cher ?", court: "Le logement",
    chapo: "De Zurich à Paris, de Londres à Sydney, se loger dans une grande ville coûte de plus en plus cher. Dans l’Union européenne, environ une personne sur douze consacre plus de 40 % de son revenu à son logement. À qui la faute ? Les uns accusent le manque de constructions et les règles d’urbanisme ; les autres, les taux d’intérêt trop bas, la spéculation ou le recul du logement social. Quant aux remèdes, ils s’opposent tout autant, de la construction massive au plafonnement des loyers.",
    auteurs: ["ricardo", "friedman", "krugman", "piketty"],
    liens: { lab: 0 },
    html: `
${essentiel([
  "Un logement, c’est un bâtiment posé sur un terrain. Sur le long terme, le coût de la construction a peu augmenté ; le prix des terrains bien situés, lui, a beaucoup monté. Ce que l’on paie, c’est d’abord un emplacement.",
  "Dans les villes qui attirent les emplois, la demande augmente plus vite que l’offre, qui réagit lentement. À cela se sont ajoutés les taux d’intérêt très bas des années 2010, qui ont poussé les prix vers le haut, avant que leur remontée de 2022 ne vienne les freiner.",
  "Les économistes s’entendent sur les grandes causes, moins sur le poids de chacune, et moins encore sur les remèdes. Construire davantage, encadrer les loyers, développer le logement social ou taxer le foncier : chaque solution a ses partisans, ses preuves et ses limites."
])}
<h3>Un prix qui est d’abord celui du terrain</h3>
<p>Prenons deux appartements identiques, l’un au centre de Genève, l’autre à une heure de route. Le premier coûte beaucoup plus cher, et pourtant ses murs n’ont rien de particulier. Pourquoi un tel écart ? C’est que le prix d’un logement additionne deux choses : le coût de construction du bâtiment, qui suit à peu près les salaires du secteur et le prix des matériaux, et la valeur du terrain sur lequel il se trouve. Or, cette valeur dépend de l’emplacement, c’est-à-dire de la proximité des emplois, des écoles, des transports et des commerces.</p>
<p>L’idée n’est pas neuve. Dès 1817, David Ricardo l’avait comprise à propos des terres agricoles : les meilleures rapportent à leur propriétaire une <dfn data-g="rente-fonciere">rente</dfn> qui ne récompense aucun effort, mais seulement leur rareté (<a href="#c-rente">voir la notion de rente</a>). En ville, l’emplacement joue le même rôle que la qualité des terres. Dès lors, quand une ville s’enrichit, une grande partie de ce gain revient aux propriétaires des terrains.</p>
<p>Les chiffres vont dans le même sens. En 2017, Katharina Knoll, Moritz Schularick et Thomas Steger ont publié une série des prix des logements qui couvre 14 pays riches et remonte à 1870. Pendant près d’un siècle, une fois l’inflation corrigée, ces prix restent à peu près stables, car les tramways, les trains puis les voitures ouvrent sans cesse de nouveaux terrains à la construction. Mais après 1950, le décor change et les prix augmentent fortement. Selon les auteurs, environ 80 % de cette hausse s’explique par celle du prix des terrains. Ce n’est donc pas tant la pierre qui a renchéri que le sol qui la porte.</p>
${figHistoire}
<p>Cette hausse a enrichi les propriétaires, et le logement occupe une place centrale dans la progression du patrimoine des ménages que Thomas Piketty a mise en lumière. En 2015, l’économiste Matthew Rognlie précise d’où elle vient. La part du revenu national qui rémunère le capital (loyers, intérêts, profits) a certes augmenté dans les pays riches, mais c’est pour l’essentiel grâce au logement.</p>

<h3>Une demande qui augmente, une offre qui suit mal</h3>
<p>Si l’emplacement vaut si cher, c’est aussi parce que beaucoup de monde le convoite. Dans les grandes villes, plusieurs forces poussent la demande vers le haut : les emplois les mieux payés se concentrent dans quelques métropoles, la population augmente et les ménages rapetissent, puisque davantage de personnes vivent seules. En outre, les ménages plus riches consacrent une partie de leur hausse de revenu à se loger plus grand.</p>
<p>Or, l’offre, elle, ne suit pas le même rythme. Il faut trouver un terrain, obtenir un permis, attendre l’issue des recours éventuels, puis mener le chantier, si bien qu’il s’écoule souvent plusieurs années avant que le logement ne soit prêt. Et dans les centres déjà bâtis, il reste peu de place. L’offre est alors <dfn data-g="offre-rigide">peu élastique</dfn>, autrement dit elle réagit peu quand les prix montent, et une hausse de la demande se traduit surtout par une hausse des prix (<a href="#c-elasticite">voir la notion d’élasticité</a>).</p>
${figOffre}
<p>Ce manque de logements disponibles se mesure. En Suisse, seuls 0,93 % des logements étaient vacants au 1er juin 2026, contre 1,00 % un an plus tôt, selon l’Office fédéral de la statistique. C’est moins d’un logement sur cent, et nettement en dessous des 1,5 % autour desquels les spécialistes situent souvent un marché équilibré.</p>

<h3>Les règles d’urbanisme en cause ?</h3>
<p>Pourquoi construit-on si peu là où la demande est si forte ? Pour Edward Glaeser et Joseph Gyourko, économistes à Harvard et à l’Université de Pennsylvanie, le principal coupable des prix élevés, dans les villes américaines les plus chères, c’est la réglementation. Les règles de zonage imposent des maisons individuelles sur de grandes parcelles, limitent la hauteur des immeubles, multiplient les places de parc obligatoires et rendent les permis longs et incertains. Certes, elles protègent la qualité de vie des habitants en place et la valeur de leur bien ; mais elles empêchent d’accueillir de nouveaux venus.</p>
<p>Sur place, les projets se heurtent souvent à l’opposition des habitants, une attitude que les anglophones résument par « pas dans mon jardin ». D’autres habitants leur répondent avec le slogan inverse, « oui dans mon jardin », et forment des mouvements qui militent pour que l’on construise davantage. L’OCDE recommande elle aussi d’assouplir les règles d’urbanisme.</p>
<p>Une expérience revient souvent dans ce débat, celle d’Auckland, en Nouvelle-Zélande. En 2016, la ville autorise la construction d’immeubles plus denses sur une grande partie de son territoire. Selon des chercheurs de l’Université d’Auckland, le nombre de logements autorisés a ensuite environ doublé par rapport au rythme d’avant la réforme.</p>
<p>Ce diagnostic ne fait pourtant pas l’unanimité. Pour l’économiste britannique Josh Ryan-Collins ou l’analyste Ian Mulheirn, le manque de construction n’explique qu’une partie de la hausse. En Angleterre, selon Mulheirn, le nombre de logements a augmenté plus vite que le nombre de ménages depuis le milieu des années 1990, et pourtant les prix y ont fortement monté. Ce qui les a gonflés, pour eux, c’est surtout le crédit et les taux d’intérêt.</p>
<p>Leurs contradicteurs ne s’avouent pas vaincus : la pénurie, répondent-ils, empêche justement de nouveaux ménages de se former, par exemple quand des jeunes restent chez leurs parents. D’autres font enfin remarquer que les logements neufs construits par des promoteurs privés sont souvent chers, et qu’ils ne profitent pas directement aux ménages modestes.</p>

<h3>Le rôle des taux d’intérêt et du crédit</h3>
<p>La plupart des logements s’achètent à crédit, si bien que le prix de l’argent pèse directement sur celui de la pierre. Quand les taux d’intérêt baissent, la même mensualité permet d’emprunter davantage, et les acheteurs peuvent payer plus cher. C’est ainsi qu’entre 2010 et 2021, les taux très bas, avec des taux directeurs (ceux que fixent les banques centrales) parfois négatifs, ont contribué à faire monter les prix dans la plupart des pays riches. Il faut dire que le logement devient aussi un placement recherché quand les autres rapportent peu (<a href="#ex-fi3-hypotheque">exercice « Jusqu’à quel prix peut-on acheter ? »</a>).</p>
<p>À partir de 2022, les taux remontent, et le mécanisme joue en sens inverse. Les prix ont reculé dans plusieurs pays, comme l’Allemagne ou la Suède, et les ventes ont chuté. Une bonne nouvelle pour ceux qui cherchent un logement ? Pas entièrement, car la construction se finance elle aussi à crédit : la hausse des taux la renchérit, et l’offre a encore ralenti. Les crises passées invitent pourtant à ne pas regretter trop vite l’argent facile : il peut nourrir des bulles immobilières, comme en Espagne et aux États-Unis avant 2008 (<a href="#ex-fi3-bulle">exercice sur la bulle espagnole</a>).</p>
<p>Reste un acteur plus discret, la fiscalité. Dans de nombreux pays, les propriétaires peuvent déduire les intérêts de leur emprunt de leur revenu imposable, ce qui encourage l’endettement. La Suisse, elle, s’apprête à changer de système. Les propriétaires qui habitent leur logement y sont encore imposés sur sa valeur locative, un loyer fictif que le fisc ajoute à leur revenu. Le 28 septembre 2025, le peuple a accepté de la supprimer, et avec elle la plupart de ces déductions ; la réforme n’entrera toutefois en vigueur que le 1er janvier 2029.</p>

<h3>Faut-il plafonner les loyers ?</h3>
<p>Si les loyers montent trop vite, pourquoi ne pas les plafonner ? La question paraît simple ; la réponse, elle, est l’une des plus débattues en économie. Il faut dire que le <dfn data-g="controle-loyers">contrôle des loyers</dfn> prend des formes très différentes, du gel pur et simple à l’encadrement des hausses ou du loyer demandé à un nouveau locataire.</p>
<p>Depuis 2015, dans les villes où les logements manquent, l’Allemagne limite le loyer d’un nouveau bail à 10 % au-dessus du loyer de référence du quartier. Paris encadre les loyers depuis 2019, après un premier essai de 2015 à 2017. La Suisse, elle, a son propre système, où les loyers suivent un taux hypothécaire de référence publié par l’Office fédéral du logement. Quand ce taux monte, le bailleur peut augmenter le loyer ; quand il baisse, c’est le locataire qui peut demander une baisse.</p>
${figPlafond}
<p>La plupart des économistes, en particulier ceux qui suivent les manuels les plus répandus, sont hostiles à ce contrôle. Dès 1946, Milton Friedman et George Stigler lui reprochent de provoquer des pénuries. En 2000, Paul Krugman écrit que ses effets comptent parmi les questions les mieux comprises de l’économie, et parmi les moins controversées chez les économistes.</p>
<p>Ces effets, peut-on les chiffrer ? C’est ce qu’ont fait Rebecca Diamond, Tim McQuade et Franklin Qian à San Francisco, dans une étude publiée en 2019. L’extension du contrôle en 1994 a bien permis aux locataires concernés de rester dans leur logement. Le problème, c’est la réaction des propriétaires concernés, qui ont réduit de 15 % l’offre de logements locatifs, en les vendant ou en les transformant. Selon les auteurs, cette baisse aurait fait monter d’environ 5 % les loyers de l’ensemble de la ville. La mesure a protégé les uns ; les autres, eux, en auraient payé une partie du prix.</p>
<p>À Berlin, l’expérience a tourné court. Un gel des loyers adopté en 2020 a été annulé dès 2021 par la Cour constitutionnelle fédérale, qui a jugé que le Land n’était pas compétent. Pendant cette courte période, selon plusieurs études, les offres de logements à louer ont fortement diminué.</p>
<p>Ses défenseurs, comme l’économiste Richard Arnott dès 1995, répondent que ces critiques visent surtout les gels stricts du passé. Les formes modernes, qui encadrent les hausses tout en laissant les loyers suivre les coûts, perturbent selon eux beaucoup moins l’offre. Elles évitent aussi à des familles d’être chassées d’un quartier où elles vivent depuis longtemps, et cela a une valeur que le marché ne compte pas.</p>
<p>En 2024, l’économiste Konstantin Kholodilin a passé en revue plus d’une centaine d’études, et son bilan ne donne entièrement raison à personne. Le contrôle freine bien la hausse des loyers des logements concernés. Cependant, la plupart des études qu’il recense trouvent aussi des effets négatifs sur la mobilité, l’entretien, l’offre locative et les loyers non contrôlés, plus ou moins forts selon la manière dont le contrôle est conçu (<a href="#ex-m3-plafonner-loyers">exercice « Faut-il plafonner les loyers ? »</a>).</p>

<h3>Le logement social et les autres remèdes</h3>
<p>Et si l’on sortait une partie des logements du marché ? C’est la voie du <dfn data-g="logement-social">logement social</dfn>, construit ou subventionné par des pouvoirs publics, des coopératives ou des organismes sans but lucratif, et loué en dessous du prix du marché. Vienne en est l’exemple le plus cité. Selon la municipalité, plus de six habitants sur dix y vivent dans un logement subventionné : la ville possède elle-même quelque 220 000 logements, et elle subventionne environ 200 000 autres logements locatifs ou coopératifs. Les loyers y sont nettement plus bas que dans d’autres capitales.</p>
<p>D’autres pays ont suivi leur propre chemin. À Singapour, environ trois résidents sur quatre vivent dans un logement construit par l’office public, mais le plus souvent ce logement a été acheté, avec un bail de 99 ans. En France, la loi de 2000 sur la solidarité et le renouvellement urbains impose aujourd’hui à la plupart des communes concernées un quart de logements sociaux (un cinquième là où le marché est moins tendu). Beaucoup n’atteignent pas cet objectif.</p>
<p>Le logement social ne fait pourtant pas que des convaincus. Ses critiques rappellent que les listes d’attente sont souvent longues, que les logements ne vont pas toujours aux plus pauvres, et que les locataires qui ont eu la chance d’en obtenir un y restent même quand leur revenu augmente. Sans compter qu’il coûte de l’argent public. Ses défenseurs, eux, répondent qu’un parc important modère les loyers de tout le marché et favorise la mixité sociale.</p>
<p>D’autres pistes sont sur la table. Les aides au logement versées aux ménages modestes allègent leur <dfn data-g="taux-effort">taux d’effort</dfn>, c’est-à-dire la part de leur revenu que prend le logement. Le revers, c’est que lorsque l’offre est rigide, une partie de ces aides peut finir chez les bailleurs, sous forme de loyers plus élevés.</p>
<p>Une idée plus ancienne vient de l’économiste américain Henry George, qui proposait dès 1879 un impôt sur la valeur des terrains : il reprendrait la rente foncière sans décourager la construction. De Milton Friedman à Joseph Stiglitz, des économistes de tous bords l’ont jugée intéressante. Enfin, certaines villes limitent les locations de courte durée aux touristes ou taxent les logements vides, avec des effets plus modestes et discutés.</p>

${table(["Position", "Argument principal", "Qui la défend"], [
  ["Construire plus, assouplir les règles", "Si les prix sont élevés, c’est que l’offre est bloquée par le zonage et les permis. Densifier les villes fait baisser les prix pour tous.", "Glaeser et Gyourko, OCDE, mouvement « oui dans mon jardin »"],
  ["Le crédit d’abord", "Les prix suivent surtout les taux d’intérêt et le crédit. Construire ne suffit pas ; il faut agir aussi sur le crédit et la fiscalité.", "Ryan-Collins, Mulheirn"],
  ["Encadrer les loyers", "Le logement n’est pas un bien comme les autres. Il faut protéger les locataires contre les hausses brutales et l’éviction.", "Richard Arnott, associations de locataires, villes comme Berlin ou Paris, une partie des économistes hétérodoxes"],
  ["Contre le contrôle des loyers", "Plafonner les loyers réduit l’offre, l’entretien et la mobilité, et crée des pénuries.", "Friedman et Stigler, Krugman, Diamond et coauteurs, la plupart des manuels"],
  ["Développer le logement social", "Un grand parc hors marché modère les loyers et garantit un logement aux ménages modestes.", "Modèle viennois, coopératives, loi française sur la solidarité urbaine"],
  ["Taxer la rente foncière", "La hausse des prix enrichit les propriétaires de terrains sans effort de leur part. Un impôt foncier la reprendrait sans freiner la construction.", "Henry George, économistes de bords variés"]
])}

<h3>Ce que les faits ont tranché, ce qui reste ouvert</h3>
<p><b>Ce que les faits ont tranché.</b> Depuis 1950, les prix réels des logements ont fortement augmenté dans les pays riches, et c’est surtout le prix des terrains qui les a tirés vers le haut. Dans les villes attractives, l’offre réagit lentement, et les règles d’urbanisme y contribuent. Les taux d’intérêt bas ont poussé les prix vers le haut ; leur remontée, elle, les a freinés. Quant au contrôle des loyers, il protège les locataires en place, mais il peut réduire l’offre et la mobilité, d’autant plus qu’il est strict.</p>
<p><b>Ce qui reste ouvert.</b> Quel est le poids respectif de l’offre, du crédit et de la fiscalité ? Construire davantage suffit-il à faire baisser les prix pour les ménages modestes ? Un encadrement des loyers bien conçu peut-il protéger les locataires sans freiner la construction ? Quelle place donner au logement social, et à quel coût public ? Comment concilier la densité, qui permet de loger plus de monde, avec la qualité de vie des habitants déjà installés ? Autant de questions qui mêlent des incertitudes sur les faits et des choix entre propriétaires et locataires, entre habitants et nouveaux venus. Les faits peuvent éclairer ces choix ; ils ne les feront pas à notre place.</p>

<p>Le sujet en croise deux autres. Le dossier sur la finance revient sur la crise de 2008, née sur le marché immobilier américain (<a href="#q-finance">lire le dossier</a>) ; celui sur les inégalités prolonge la question du patrimoine (<a href="#q-inegalites">lire le dossier</a>).</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Katharina Knoll, Moritz Schularick et Thomas Steger, « No Price Like Home: Global House Prices, 1870–2012 », American Economic Review, 2017.</li>
<li>Matthew Rognlie, « Deciphering the Fall and Rise in the Net Capital Share: Accumulation or Scarcity? », Brookings Papers on Economic Activity, printemps 2015.</li>
<li>Edward Glaeser et Joseph Gyourko, « The Economic Implications of Housing Supply », Journal of Economic Perspectives, 2018.</li>
<li>Ryan Greenaway-McGrevy et Peter Phillips, « The impact of upzoning on housing construction in Auckland », Journal of Urban Economics, 2023.</li>
<li>Josh Ryan-Collins, Why Can’t You Afford a Home?, 2018 ; Ian Mulheirn, « Tackling the UK housing crisis: is supply the answer? », UK Collaborative Centre for Housing Evidence, 2019.</li>
<li>Milton Friedman et George Stigler, Roofs or Ceilings? The Current Housing Problem, 1946 ; Paul Krugman, « Reckonings; A Rent Affair », The New York Times, 7 juin 2000.</li>
<li>Rebecca Diamond, Tim McQuade et Franklin Qian, « The Effects of Rent Control Expansion on Tenants, Landlords, and Inequality: Evidence from San Francisco », American Economic Review, 2019 (${src("https://www.aeaweb.org/doi/10.1257/aer.20181289", "lire")}).</li>
<li>Richard Arnott, « Time for Revisionism on Rent Control? », Journal of Economic Perspectives, 1995.</li>
<li>Konstantin Kholodilin, « Rent control effects through the lens of empirical research: An almost complete review of the literature », Journal of Housing Economics, 2024.</li>
<li>Office fédéral de la statistique, logements vacants au 1er juin 2026, communiqué du 10 septembre 2026.</li>
<li>Administration fiscale cantonale de Genève, « L’abolition de l’imposition de la valeur locative entrera en vigueur le 1er janvier 2029 », 7 avril 2026 (${src("https://www.ge.ch/actualite/abolition-imposition-valeur-locative-entrera-vigueur-1er-janvier-2029-7-04-2026", "lire")}).</li>
<li>Eurostat, taux de surcharge des coûts du logement (données 2024).</li>
<li>Ville de Vienne, politique du logement social.</li>
<li>Henry George, Progress and Poverty, 1879 ; David Ricardo, Des principes de l’économie politique et de l’impôt, 1817.</li>
</ul>

${retenir([
  "Le prix d’un logement est surtout celui de son emplacement. Depuis 1950, c’est la hausse du prix des terrains qui explique l’essentiel de la hausse des prix dans les pays riches.",
  "Dans les villes attractives, la demande augmente plus vite qu’une offre qui réagit lentement, freinée par le manque de place et les règles d’urbanisme. Les taux d’intérêt et le crédit, eux, amplifient les mouvements de prix.",
  "Le contrôle des loyers protège les locataires en place, mais il peut réduire l’offre et la mobilité. Tout dépend beaucoup de la manière dont il est conçu.",
  "Construire plus, encadrer les loyers, développer le logement social ou taxer le foncier : ces remèdes se complètent ou se concurrencent, selon les écoles et les priorités."
], `<a href="#c-rente">rente</a>, <a href="#c-offre-demande">offre et demande</a>, <a href="#c-elasticite">élasticité</a>, <a href="#c-surplus">surplus</a>, <a href="#c-r-g">r et g</a>, les exercices <a href="#ex-m3-plafonner-loyers">« Faut-il plafonner les loyers ? »</a>, <a href="#ex-m3-penurie">« Mesurer une pénurie due à un plafonnement »</a>, <a href="#ex-m2-vf-prix-reglementes">« Prix plafonds et prix planchers »</a>, <a href="#ex-fi3-hypotheque">« Jusqu’à quel prix peut-on acheter ? »</a> et <a href="#ex-fi3-bulle">« Reconnaître une bulle : l’Espagne de 2000 à 2012 »</a>, et les portraits de <a href="#eco-ricardo">David Ricardo</a>, <a href="#eco-friedman">Milton Friedman</a>, <a href="#eco-krugman">Paul Krugman</a> et <a href="#eco-piketty">Thomas Piketty</a>.`)}
`
  });
})();
