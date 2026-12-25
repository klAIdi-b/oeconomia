/* Œconomia, dossiers de crise : le krach de 1929 et la Grande Dépression (14.12.2026).
   Dossier complet de la rubrique Crises, chargé à la demande (table TOURNANTS de chargement.js, rubrique « crises »). */
(function () {
  const { T, S, M, fig, arrow } = OEC.pfx;
  const essentiel = (pts) => `<div class="essentiel"><span>L’essentiel</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const exo = (n, titre, enonce, corrige) => `<div class="exo-t"><b class="exo-n">Exercice ${n} · ${titre}</b>${enonce}<details class="corrige"><summary>Voir le corrigé</summary>${corrige}</details></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const B = (c) => `style="fill:${c}; font:700 12.5px Geist, sans-serif"`;
  const nb = (v) => String(v).replace(".", ",");

  /* Glossaire de secours (chaque dossier garde ses propres définitions, car il peut être ouvert seul) */
  const G = OEC.glossaire = OEC.glossaire || {};
  const g = (k, nom, def) => { if (!G[k]) G[k] = [nom, def]; };
  g("pib", "PIB", "Produit intérieur brut. Valeur de tout ce qu’un pays produit en une année. On l’utilise pour mesurer la taille d’une économie et comparer des dépenses entre elles.");
  g("deflation", "Déflation", "Baisse générale et durable des prix. Elle paraît agréable pour le consommateur, mais elle alourdit les dettes, pousse à reporter les achats et fait reculer les profits et l’emploi.");
  g("achat-marge", "Achat sur marge", "Achat d’actions en n’apportant qu’une partie du prix, le reste étant prêté par le courtier. Si le cours baisse, l’acheteur doit compléter son apport, sinon ses titres sont vendus d’office.");
  g("appel-marge", "Appel de marge", "Demande du courtier à un client qui a acheté à crédit et dont les titres ont baissé. Le client doit verser de l’argent tout de suite, faute de quoi ses actions sont vendues, quel qu’en soit le prix.");
  g("indice-boursier", "Indice boursier", "Nombre qui résume l’évolution du cours d’un groupe d’actions. Le Dow Jones suit trente grandes entreprises américaines depuis 1928, après en avoir suivi douze puis vingt.");
  g("panique-bancaire", "Panique bancaire", "Ruée des déposants qui veulent retirer leur argent en même temps, par peur que leur banque fasse faillite. Comme une banque prête l’essentiel des dépôts, elle ne peut pas rembourser tout le monde à la fois, et la peur peut provoquer la faillite qu’elle redoutait.");
  g("masse-monetaire", "Masse monétaire", "Ensemble de l’argent dont disposent les ménages et les entreprises, les billets et les pièces, mais surtout les dépôts en banque, qui en forment la plus grande partie.");
  g("etalon-or", "Étalon-or", "Système dans lequel chaque monnaie vaut un poids d’or fixe. La banque centrale doit pouvoir échanger ses billets contre de l’or, ce qui limite la quantité de monnaie qu’elle peut créer.");
  g("devaluation", "Dévaluation", "Baisse décidée de la valeur d’une monnaie par rapport aux autres, ou par rapport à l’or. Les exportations deviennent moins chères à l’étranger, les importations plus chères.");
  g("protectionnisme", "Protectionnisme", "Politique qui protège les producteurs nationaux de la concurrence étrangère, par des droits de douane, des quotas ou des interdictions d’importer.");
  g("reparations", "Réparations", "Sommes que l’Allemagne vaincue devait verser aux Alliés après la Première Guerre mondiale, fixées en 1921 à 132 milliards de marks-or, puis réduites en 1924 et 1929 et abandonnées en 1932.");
  g("taux-escompte", "Taux d’escompte", "Taux auquel la banque centrale prête aux banques. C’était dans les années 1920 le principal instrument de la Réserve fédérale.");
  g("taux-reel", "Taux d’intérêt réel", "Taux d’intérêt moins l’inflation. Quand les prix baissent, le taux réel devient plus élevé que le taux affiché, car on rembourse avec une monnaie qui vaut plus qu’au moment de l’emprunt.");
  g("garantie-depots", "Garantie des dépôts", "Promesse publique de rembourser les déposants jusqu’à un certain montant si leur banque fait faillite. Elle ôte aux petits déposants toute raison de se ruer aux guichets.");

  /* =====================================================================
     Figure 1. Le Dow Jones, 1925-1935
     ===================================================================== */
  const DJ = [[1925, 120.5], [1926, 156.7], [1927, 157.2], [1928, 202.4], [1929, 300], [1929.67, 381.2], [1930, 248.5], [1931, 164.6], [1932, 77.9], [1932.52, 41.2], [1933, 59.9], [1934, 99.9], [1935, 104]];
  const figDow = fig(340, (() => {
    const L = 64, R = 612, X = (t) => L + (t - 1925) * (R - L) / 10, Y = (v) => 290 - v * 0.62;
    let s = `<text x="20" y="24" ${T}>Le Dow Jones, du 1er janvier 1925 au 1er janvier 1935</text>`;
    [0, 100, 200, 300, 400].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${v}</text>`; });
    for (let a = 1925; a <= 1935; a++) s += `<text x="${X(a)}" y="${Y(0) + 20}" text-anchor="middle" ${M}>${a % 2 ? a : ""}</text>`;
    s += `<rect x="${X(1929.67)}" y="${Y(400)}" width="${X(1932.52) - X(1929.67)}" height="${Y(0) - Y(400)}" style="fill:var(--serial); opacity:.07"/>`;
    s += `<polyline points="${DJ.map(([t, v]) => `${X(t)},${Y(v)}`).join(" ")}" style="fill:none; stroke:var(--serial); stroke-width:2.6; stroke-linejoin:round"/>`;
    DJ.forEach(([t, v]) => { s += `<circle cx="${X(t)}" cy="${Y(v)}" r="3" style="fill:var(--serial)"><title>${Number.isInteger(t) ? "1er janvier " + t : t < 1930 ? "3 septembre 1929" : "8 juillet 1932"} : ${nb(v)} points</title></circle>`; });
    s += `<text x="${X(1929.67)}" y="${Y(381.2) - 10}" text-anchor="middle" style="fill:var(--serial); font:700 11.5px Geist, sans-serif">381 · 3 sept. 1929</text>`;
    s += `<text x="${X(1932.52)}" y="${Y(41.2) + 18}" text-anchor="middle" style="fill:var(--serial); font:700 11.5px Geist, sans-serif">41 · 8 juill. 1932</text>`;
    s += `<text x="${(X(1929.67) + X(1932.52)) / 2 + 30}" y="${Y(290)}" text-anchor="middle" ${S}>−89 % en moins</text><text x="${(X(1929.67) + X(1932.52)) / 2 + 30}" y="${Y(290) + 15}" text-anchor="middle" ${S}>de trois ans</text>`;
    return s;
  })(), "Le Dow Jones est multiplié par plus de trois entre 1925 et l’été 1929. Le krach d’octobre n’est que le début de la chute, qui se poursuit, avec des rebonds trompeurs, jusqu’en juillet 1932. Il faudra attendre novembre 1954 pour que l’indice retrouve son sommet de 1929. Cours de clôture au 1er janvier de chaque année, sommet et creux, d’après S&P Dow Jones Indices.", "Courbe du Dow Jones : environ 120 points début 1925, 300 début 1929, sommet de 381 le 3 septembre 1929, chute à 248 début 1930, 78 début 1932, creux de 41 le 8 juillet 1932, puis remontée vers 100 en 1934.");

  /* =====================================================================
     Figure 2. Le triangle des dettes de guerre
     ===================================================================== */
  const figTriangle = fig(330, (() => {
    const box = (x, y, w, t, st, c) => `<rect x="${x}" y="${y}" width="${w}" height="56" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:1.8"/><text x="${x + w / 2}" y="${y + 23}" text-anchor="middle" ${B("var(--ink)")}>${t}</text><text x="${x + w / 2}" y="${y + 41}" text-anchor="middle" ${S}>${st}</text>`;
    let s = `<text x="20" y="24" ${T}>Un circuit de dettes qui tourne grâce aux prêts américains, 1924-1929</text>`;
    s += box(225, 48, 190, "États-Unis", "banques de New York", "var(--plum)");
    s += box(30, 214, 200, "Allemagne", "doit payer les réparations", "var(--serial)");
    s += box(410, 214, 200, "France, Royaume-Uni", "doivent leurs dettes de guerre", "var(--gold)");
    s += arrow(255, 108, 150, 208, "var(--plum)") + arrow(234, 242, 404, 242, "var(--serial)") + arrow(490, 208, 385, 108, "var(--gold)");
    s += `<text x="168" y="150" text-anchor="end" ${B("var(--plum)")}>prêts privés</text><text x="320" y="232" text-anchor="middle" ${B("var(--serial)")}>réparations</text><text x="472" y="150" ${B("var(--gold)")}>remboursements</text>`;
    s += `<text x="20" y="300" style="fill:var(--ink); font:600 12px Geist, sans-serif">Quand l’argent américain cesse d’arriver, en 1928-1929, tout le circuit se grippe.</text>`;
    s += `<text x="20" y="318" ${S}>L’Allemagne ne peut plus payer, la France et le Royaume-Uni non plus, et la crise saute l’Atlantique.</text>`;
    return s;
  })(), "Les banques américaines prêtent à l’Allemagne, qui paie les réparations à la France et au Royaume-Uni, qui remboursent à leur tour leurs dettes de guerre aux États-Unis. Ce circuit, organisé par les plans Dawes (1924) et Young (1929), dépend entièrement de la confiance des prêteurs américains. Schéma d’Œconomia.", "Schéma en triangle : les États-Unis prêtent à l’Allemagne, l’Allemagne paie des réparations à la France et au Royaume-Uni, qui remboursent leurs dettes de guerre aux États-Unis.");

  /* =====================================================================
     Figure 3. La spirale de la dépression
     ===================================================================== */
  const figSpirale = fig(360, (() => {
    const cx = 320, cy = 190, bw = 214, bh = 50;
    const etapes = [["Des banques font faillite", "les déposants se ruent aux guichets"], ["La monnaie se contracte", "dépôts perdus, crédit coupé"], ["Les prix baissent", "la déflation s’installe"], ["Les dettes pèsent plus lourd", "on rembourse en argent plus cher"], ["Les emprunteurs font défaut", "fermes, entreprises, ménages"]];
    const pts = [[320, 68], [516, 160], [462, 300], [178, 300], [124, 160]];
    /* flèche entre deux boîtes, tracée seulement dans l’espace libre qui les sépare */
    const sortie = (dx, dy) => Math.min(Math.abs(dx) > 0 ? (bw / 2 + 8) / Math.abs(dx) : 9, Math.abs(dy) > 0 ? (bh / 2 + 8) / Math.abs(dy) : 9);
    let s = `<text x="20" y="24" ${T}>La spirale de la dette et de la déflation, 1930-1933</text>`;
    pts.forEach(([x, y], i) => { const [x2, y2] = pts[(i + 1) % 5]; const dx = x2 - x, dy = y2 - y, t = sortie(dx, dy); s += arrow(x + dx * t, y + dy * t, x2 - dx * t, y2 - dy * t, "var(--serial)"); });
    pts.forEach(([x, y], i) => { s += `<rect x="${x - bw / 2}" y="${y - bh / 2}" width="${bw}" height="${bh}" rx="10" style="fill:var(--card); stroke:var(--serial); stroke-width:1.8"/><text x="${x}" y="${y - 4}" text-anchor="middle" ${B("var(--ink)")}>${etapes[i][0]}</text><text x="${x}" y="${y + 13}" text-anchor="middle" ${S}>${etapes[i][1]}</text>`; });
    s += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" style="fill:var(--ink-soft); font:600 11.5px Geist, sans-serif">chaque tour</text><text x="${cx}" y="${cy + 14}" text-anchor="middle" style="fill:var(--ink-soft); font:600 11.5px Geist, sans-serif">aggrave le suivant</text>`;
    return s;
  })(), "Irving Fisher décrit en 1933 ce cercle vicieux, que Milton Friedman et Anna Schwartz complètent en 1963 par le rôle de la monnaie. Il ne s’arrête que lorsque quelqu’un le brise, en garantissant les dépôts, en créant de la monnaie ou en sortant de l’étalon-or. Schéma d’Œconomia.", "Schéma circulaire en cinq étapes : des banques font faillite, la monnaie se contracte, les prix baissent, les dettes pèsent plus lourd, les emprunteurs font défaut, ce qui fait tomber d’autres banques.");

  /* =====================================================================
     Figure 4. La spirale du commerce mondial
     ===================================================================== */
  const COM = [[1929, 2998], [1930, 2739], [1931, 1839], [1932, 1206], [1933, 992]];
  const mil = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  const figCommerce = fig(320, (() => {
    const L = 76, R = 612, W = (R - L) / COM.length, Y = (v) => 266 - v * 0.072;
    let s = `<text x="20" y="24" ${T}>Importations mensuelles de 75 pays, en janvier de chaque année</text>`;
    [0, 1000, 2000, 3000].forEach((v) => { s += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" ${M}>${mil(v)}</text>`; });
    COM.forEach(([a, v], i) => {
      const x = L + i * W + W * 0.22, w = W * 0.56;
      s += `<rect x="${x}" y="${Y(v)}" width="${w}" height="${Y(0) - Y(v)}" rx="2" style="fill:var(--serial); opacity:${1 - i * 0.12}"><title>Janvier ${a} : ${mil(v)} millions de dollars-or</title></rect>`;
      s += `<text x="${x + w / 2}" y="${Y(v) - 6}" text-anchor="middle" style="fill:var(--ink); font:700 11.5px Geist, sans-serif">${mil(v)}</text><text x="${x + w / 2}" y="${Y(0) + 18}" text-anchor="middle" ${M}>${a}</text>`;
    });
    s += `<text x="20" y="310" ${S}>En millions de dollars-or. En quatre ans, la valeur des échanges mondiaux fond des deux tiers.</text>`;
    return s;
  })(), "La chute vient de la baisse des prix, de l’effondrement de la production et de la vague de protectionnisme qui suit le tarif Smoot-Hawley. Charles Kindleberger a rendu ces chiffres célèbres en les dessinant sous la forme d’une spirale qui se resserre mois après mois. D’après la Société des Nations, reprise par Kindleberger, <i>The World in Depression</i>, 1973.", "Graphique en barres : les importations mondiales passent d’environ 3 milliards de dollars-or par mois en janvier 1929 à 2,7 en 1930, 1,8 en 1931, 1,2 en 1932 et moins de 1 milliard en janvier 1933.");

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["krach-1929"] = {
    auteurs: ["keynes", "friedman", "galbraith", "hayek", "minsky"],
    notions: ["demande-effective", "multiplicateur", "paradoxe-epargne", "preteur-dernier-ressort", "instabilite-financiere", "theorie-quantitative"],
    liens: { questions: ["crises", "monnaie", "etat"], crises: ["krach29"], lab: 1, tournants: ["new-deal", "etalon-or", "hyperinflation-1923", "bretton-woods", "gatt-omc"] },
    quiz: { theme: "finance", quiz: [
      { q: "Pourquoi l’achat d’actions à crédit a-t-il rendu le krach d’octobre 1929 si brutal ?", o: ["Parce que les courtiers ont refusé de vendre les actions de leurs clients", "Parce que la baisse des cours a forcé des milliers d’acheteurs à vendre en même temps", "Parce que la Réserve fédérale a interdit les achats d’actions en octobre", "Parce que les entreprises ont racheté leurs propres actions à bas prix"], c: 1,
        e: "Un acheteur qui n’a apporté que 10 ou 20 % du prix perd tout son apport dès que le cours baisse d’autant. Le courtier lui adresse un appel de marge. S’il ne peut pas payer, ses titres sont vendus d’office. Ces ventes forcées font encore baisser les cours, ce qui déclenche d’autres appels de marge. C’est cet engrenage qui transforme une baisse en avalanche les 24 et 29 octobre." },
      { q: "Selon Milton Friedman et Anna Schwartz, quelle est la principale cause de la gravité de la Grande Dépression ?", o: ["L’excès de dépenses publiques de l’administration Hoover", "La hausse des salaires imposée par les syndicats américains", "La contraction d’un tiers de la masse monétaire, que la Réserve fédérale n’a pas empêchée", "La concurrence des produits européens sur le marché américain"], c: 2,
        e: "Dans leur <i>Histoire monétaire des États-Unis</i> (1963), Friedman et Schwartz montrent que les paniques bancaires de 1930 à 1933 ont fait fondre les dépôts, et donc la masse monétaire, d’environ un tiers. Pour eux, la Réserve fédérale aurait pu l’éviter en prêtant massivement aux banques. En 2002, Ben Bernanke, alors gouverneur de la Fed, leur a donné raison publiquement." },
      { q: "Qu’est-ce que la « déflation par la dette » décrite par Irving Fisher en 1933 ?", o: ["Une baisse des prix qui alourdit les dettes et provoque des faillites, qui font encore baisser les prix", "Une politique qui consiste à rembourser la dette publique en baissant les impôts", "Une hausse des prix qui permet aux emprunteurs de rembourser plus facilement", "Une baisse des taux d’intérêt qui pousse les ménages à s’endetter davantage"], c: 0,
        e: "Quand les prix baissent, une dette fixe en dollars pèse plus lourd, car il faut vendre davantage de blé ou d’heures de travail pour rembourser la même somme. Les emprunteurs vendent leurs biens en catastrophe et font défaut, ce qui fait encore baisser les prix et tomber les banques. Plus on rembourse, plus la dette réelle augmente." },
      { q: "Pourquoi les pays qui ont quitté l’étalon-or tôt, comme le Royaume-Uni en 1931, se sont-ils relevés plus vite ?", o: ["Parce qu’ils ont pu vendre leur or à un prix très élevé aux États-Unis", "Parce qu’ils ont retrouvé la liberté de baisser leurs taux et de créer de la monnaie", "Parce que la Société des Nations leur a accordé des prêts sans intérêt", "Parce que leurs exportations ont été dispensées de droits de douane"], c: 1,
        e: "Sous l’étalon-or, une banque centrale qui perd de l’or doit relever ses taux et réduire la monnaie, même en pleine crise. En quittant l’or, un pays retrouve la maîtrise de sa politique monétaire et laisse sa monnaie baisser. Barry Eichengreen et Jeffrey Sachs ont montré en 1985 que plus un pays sortait tôt, plus sa reprise était précoce. La France et la Suisse, restées dans le bloc or jusqu’en 1936, ont stagné le plus longtemps." },
      { q: "Quelle réforme née de la crise de 1929 empêche aujourd’hui encore les paniques bancaires de petits déposants ?", o: ["L’interdiction des actions en Bourse", "Le retour à l’étalon-or", "La garantie publique des dépôts bancaires", "La suppression des banques privées"], c: 2,
        e: "En 1933, la loi Glass-Steagall crée aux États-Unis une assurance fédérale des dépôts, gérée par la FDIC à partir de 1934. Les petits déposants n’ont plus de raison de se ruer aux guichets. Les faillites bancaires, qui se comptaient par milliers, deviennent rares. Presque tous les pays ont depuis adopté un système semblable, la Suisse compris." }
    ]},
    decouvrir: { crise: "krach29", quiz: [0, 1, 4], html: `
<h3>Riche avec l’argent des autres</h3>
<p>New York, été 1929. Imaginons un employé de bureau qui a mis 1 000 dollars de côté. Son courtier lui en prête 9 000, et il achète pour 10 000 dollars d’actions. Quelques semaines plus tard, les cours ont monté de 10 %. Il a doublé sa mise sans quitter sa chaise. Qui aurait envie de s’arrêter là ?</p>
<p>Il faut dire que l’époque rend optimiste. L’automobile, la radio et l’électricité ont changé la vie des Américains, qui paient volontiers leurs achats à crédit. À la Bourse, les cours ont plus que triplé depuis 1925. Peu de gens possèdent réellement des actions, mais tout le monde en parle, et les journaux racontent l’histoire de cireurs de chaussures devenus riches. À la mi-octobre, Irving Fisher, l’économiste le plus célèbre du pays, assure encore que les cours ont atteint « ce qui ressemble à un plateau durablement élevé ».</p>
<h3>Six jours d’octobre</h3>
<p>Malheureusement, le même calcul fonctionne aussi à l’envers. Il suffit que les cours baissent de 10 % pour que notre employé ait tout perdu. Son courtier lui réclame alors de l’argent qu’il n’a pas, et ses actions sont vendues d’office. Or ils sont des milliers dans son cas. Toutes ces ventes font baisser les cours un peu plus, ce qui oblige d’autres personnes à vendre à leur tour.</p>
<p>Le jeudi 24 octobre, puis le lundi 28 et le mardi 29, c’est l’avalanche. À la mi-novembre, la Bourse a perdu près de la moitié de sa valeur de septembre.</p>
<!--courbe-->
<h3>Le pire arrive ensuite</h3>
<p>On croit souvent que tout s’est joué pendant ces quelques jours. Pourtant, la Bourse remonte au cours de l’hiver, et en mars 1930, le président Hoover promet que les effets du krach auront disparu dans les soixante jours. La crise va durer des années.</p>
<p>Les familles inquiètes renoncent à la voiture neuve. Les usines vendent moins, elles licencient, et ceux qui ont perdu leur emploi achètent encore moins. Puis la peur gagne les banques. À cette époque, quand une banque ferme, ses clients peuvent perdre leurs économies. À la moindre rumeur, on court donc retirer son argent, et même une banque solide ne peut pas rembourser tout le monde le même jour, puisqu’elle a prêté la plus grande partie des dépôts. Environ 9 000 banques font ainsi faillite entre 1930 et 1933.</p>
<p>L’argent devient rare, et les prix baissent. On pourrait croire à une bonne nouvelle, mais pas quand on a des dettes. En 1929, un fermier qui devait 1 000 dollars pouvait s’en acquitter avec 1 000 boisseaux de blé. Trois ans plus tard, il lui en fallait 2 500. En 1933, un travailleur américain sur quatre est au chômage.</p>
<h3>Une crise qui traverse l’océan</h3>
<p>Les banques américaines avaient beaucoup prêté à l’étranger, et surtout à l’Allemagne. Quand elles réclament leur argent, la crise voyage avec elles. Chaque pays ferme ses frontières aux produits des autres, et l’<a href="#t-etalon-or">étalon-or</a>, qui lie les monnaies entre elles, empêche les gouvernements de réagir librement. Au début de 1932, près d’un Allemand actif sur trois n’a plus de travail. Le parti nazi, qui avait réuni 2,6 % des voix en 1928, en obtient 37,3 % en juillet 1932. La crise n’explique pas tout, mais peu d’historiens doutent qu’elle ait pesé lourd.</p>
<h3>Pouvait-on l’éviter ?</h3>
<p>Le krach, peut-être pas. La catastrophe qui a suivi, beaucoup d’économistes pensent que oui, même s’ils n’accusent pas tous le même coupable. Pour <a href="#eco-keynes">Keynes</a>, plus personne ne dépensait, et l’État aurait dû le faire à la place des autres au lieu de chercher à équilibrer son budget. Pour Milton <a href="#eco-friedman">Friedman</a>, la faute revient à la banque centrale américaine, qui a laissé tomber les banques et fondre d’un tiers la quantité de monnaie. D’autres montrent du doigt l’étalon-or, car les pays qui l’ont quitté tôt se sont relevés plus vite.</p>
<p>On en a tout de même tiré des leçons. Dès 1933, les États-Unis décident de garantir les dépôts, si bien que les petits épargnants n’ont plus de raison de courir au guichet. Presque tous les pays ont fait de même depuis. Et quand la finance mondiale a de nouveau tremblé, en <a href="#dc-subprimes-2008">2008</a>, les banques centrales savaient ce qu’il ne fallait pas refaire.</p>
<h3>À retenir</h3>
<p>Le krach de 1929 vient d’actions achetées avec de l’argent emprunté. S’il s’est transformé en Grande Dépression, c’est surtout parce que les banques sont tombées les unes après les autres et que l’on a trop tardé à réagir.</p>
` },
    html: `
${essentiel([
  `Dans les années 1920, les États-Unis connaissent une forte croissance, portée par l’automobile, l’électricité et le crédit. À Wall Street, on achète des actions à crédit, et le Dow Jones est multiplié par plus de trois entre 1925 et l’été 1929.`,
  `Les 24 et 29 octobre 1929, la Bourse s’effondre. Mais le krach n’est que le début. Le pire vient de 1930 à 1933, quand environ 9 000 banques font faillite, que la <dfn data-g="masse-monetaire">masse monétaire</dfn> recule d’un tiers et que les prix chutent d’un quart.`,
  `En 1933, la production américaine a reculé de plus d’un quart et un actif sur quatre est au chômage. Par l’<dfn data-g="etalon-or">étalon-or</dfn>, l’arrêt des prêts américains et le <dfn data-g="protectionnisme">protectionnisme</dfn>, la crise a fait le tour du monde, de Berlin à Genève.`,
  `Les économistes en débattent encore. Effondrement de la demande pour Keynes, contraction monétaire pour Friedman, spirale des dettes pour Fisher, carcan de l’or pour Eichengreen. Ces explications se complètent plus qu’elles ne s’opposent.`,
  `La crise a changé l’économie pour un siècle. Garantie des dépôts, surveillance des banques, banques centrales prêteuses en dernier ressort, politique budgétaire active. En 2008, ces leçons ont évité qu’une crise financière comparable ne tourne à la dépression.`
])}

<h3>Les années 1920, une prospérité à crédit</h3>
<p>Au sortir de la Grande Guerre, les États-Unis sont devenus la première puissance économique du monde et son principal créancier. Les années 1920, les « Roaring Twenties », y sont des années de croissance rapide. L’électricité entre dans les usines et les maisons, la production à la chaîne d’Henry Ford fait baisser le prix des voitures, et la radio, le réfrigérateur ou l’aspirateur deviennent des objets de consommation courante. Entre 1922 et 1929, la production industrielle américaine augmente de plus de moitié.</p>
<p>Cette consommation nouvelle repose largement sur le crédit. On achète sa voiture, sa radio et son piano à tempérament, en payant chaque mois. Le crédit gagne aussi l’immobilier. En Floride, de 1924 à 1926, les terrains changent de mains plusieurs fois avant même d’être bâtis, jusqu’à ce que la bulle crève et qu’un ouragan achève de la dégonfler.</p>
<p>La prospérité a pourtant ses zones d’ombre. Les agriculteurs, qui forment encore un quart de la population active, s’endettent pendant la guerre pour produire davantage, puis voient les prix agricoles s’effondrer dès 1920. Beaucoup de petites banques rurales, très nombreuses aux États-Unis, en sont fragilisées bien avant 1929. Et les revenus se concentrent au sommet. La part du revenu national perçue par le 1 % le plus riche atteint en 1928 un niveau qu’elle ne retrouvera qu’au début du XXIe siècle.</p>
<p><b>Un monde suspendu aux prêts américains.</b> L’Europe, elle, se reconstruit à crédit. L’Allemagne doit payer des <dfn data-g="reparations">réparations</dfn> à la France et au Royaume-Uni, qui doivent eux-mêmes rembourser aux États-Unis ce qu’ils ont emprunté pendant la guerre. À partir du plan Dawes de 1924, les banques américaines prêtent massivement à l’Allemagne. L’argent fait ainsi le tour de l’Atlantique.</p>
${figTriangle}
<p>Le système tient tant que les capitaux américains continuent d’affluer. Or, à partir de 1928, les épargnants américains préfèrent placer leur argent à Wall Street, où les gains paraissent plus faciles. Les prêts à l’Allemagne se tarissent avant même le krach, et l’économie allemande ralentit dès 1928.</p>

<h3>La bulle de Wall Street</h3>
<p>À partir de 1927, la Bourse de New York s’emballe. Les cours montent bien plus vite que les profits des entreprises. RCA, l’entreprise de la radio, voit son action multipliée par cinq environ entre le début de 1928 et l’été 1929, sans avoir jamais versé de dividende. Les journaux racontent l’histoire de chauffeurs, de cireurs de chaussures et d’infirmières devenus riches en Bourse. En réalité, seuls quelques millions d’Américains détiennent des actions, mais la Bourse devient un sujet de conversation national.</p>
<p><b>L’achat sur marge.</b> La hausse est alimentée par le crédit. Pour acheter des actions, il suffit souvent d’apporter 10 à 20 % du prix, le courtier prêtant le reste. C’est l’<dfn data-g="achat-marge">achat sur marge</dfn>. Tant que les cours montent, le levier démultiplie les gains. Avec 1 000 dollars d’apport, on achète pour 10 000 dollars d’actions, et une hausse de 10 % double la mise. Les prêts aux courtiers passent d’environ 3,5 milliards de dollars au début de 1927 à plus de 8 milliards à l’automne 1929. Une partie de cet argent vient d’entreprises et de banques étrangères, attirées par des taux qui dépassent 10 %.</p>
<p><b>Des fonds empilés.</b> Les « investment trusts », ancêtres des fonds de placement, se multiplient en 1928 et 1929. Certains achètent les actions d’autres trusts, qui en achètent d’autres encore, avec de l’argent emprunté à chaque étage. La Goldman Sachs Trading Corporation, lancée en décembre 1928, voit son action doubler en quelques semaines, avant de perdre plus de 98 % de sa valeur. L’économiste John Kenneth Galbraith en a fait le symbole de la folie de l’époque dans <i>La Crise économique de 1929</i> (1954).</p>
${figDow}
<p><b>Le dilemme de la Réserve fédérale.</b> Créée en 1913, la Réserve fédérale, la Fed, s’inquiète de la spéculation. Mais si elle relève fortement ses taux pour freiner la Bourse, elle risque de casser l’économie tout entière. Elle hésite, puis relève son <dfn data-g="taux-escompte">taux d’escompte</dfn> de 3,5 % à 5 % en 1928, et à 6 % en août 1929. Ces hausses ne freinent guère la Bourse, où l’on espère des gains de 20 ou 30 % par an. En revanche, elles renchérissent le crédit pour l’industrie, le bâtiment et les autres pays, qui doivent relever leurs propres taux pour retenir leur or. L’activité américaine commence d’ailleurs à fléchir dès l’été 1929, avant le krach.</p>

<h3>Octobre 1929, les jours noirs</h3>
<p>Le 3 septembre 1929, le Dow Jones atteint 381 points. Le 15 octobre, l’économiste <a href="#eco-fisher">Irving Fisher</a>, le plus célèbre des États-Unis, affirme que les cours ont atteint « ce qui ressemble à un plateau durablement élevé ». Les jours suivants, les cours glissent, et les courtiers multiplient les <dfn data-g="appel-marge">appels de marge</dfn>.</p>
<p><b>Le jeudi noir.</b> Le jeudi 24 octobre, la panique éclate dès l’ouverture. Près de 13 millions d’actions changent de mains, un record. Les téléscripteurs, qui impriment les cours, accumulent plus d’une heure de retard, si bien que personne ne sait plus ce que valent ses titres. À midi, les présidents des grandes banques de New York se réunissent chez J. P. Morgan et forment un fonds de soutien. Leur représentant traverse la salle de la Bourse et achète ostensiblement des actions au-dessus du cours. La séance se termine presque à l’équilibre.</p>
<p><b>Le lundi et le mardi noirs.</b> Le répit ne dure pas. Le lundi 28 octobre, le Dow Jones perd près de 13 %, et le mardi 29, encore près de 12 %, avec plus de 16 millions de titres échangés. Les banquiers ne peuvent plus rien. Les acheteurs à crédit, incapables de couvrir leurs pertes, voient leurs titres vendus au prix du marché, ce qui fait encore chuter les cours. Mi-novembre, l’indice a perdu près de la moitié de sa valeur de septembre.</p>
<p>La Fed de New York réagit pourtant correctement. Son président, George Harrison, prête aux banques de la ville pour qu’elles puissent reprendre les crédits des courtiers en difficulté. Aucune grande banque ne tombe à l’automne 1929, et la Bourse remonte d’environ 50 % jusqu’en avril 1930. Beaucoup pensent alors que le pire est passé. En mars 1930, le président Herbert Hoover assure que les effets du krach seront dissipés dans les soixante jours.</p>

<h3>Du krach à la dépression, 1930-1933</h3>
<p>Le krach n’explique pas à lui seul la Grande Dépression. En 1987, la Bourse de New York perdra 22,6 % en une seule journée sans provoquer de récession. Ce qui transforme 1929 en catastrophe, c’est ce qui se passe ensuite.</p>
<h4>La demande s’effondre</h4>
<p>Les ménages qui ont perdu en Bourse, et ceux qui craignent pour leur emploi, cessent d’acheter des voitures, des maisons et des biens durables. L’économiste Christina Romer a montré que l’incertitude née du krach a suffi à faire chuter ces achats dès la fin de 1929. Les entreprises, qui voient leurs ventes baisser, réduisent leurs investissements et licencient. Les salariés licenciés achètent moins à leur tour. Keynes analysera ce mécanisme en 1936 sous le nom de <a href="#c-demande-effective">demande effective</a>. Quand chacun cherche à épargner en même temps, la dépense totale recule, les revenus aussi, et l’épargne totale finit par baisser. C’est le <a href="#c-paradoxe-epargne">paradoxe de l’épargne</a>.</p>
<h4>Les paniques bancaires</h4>
<p>Aux États-Unis, il existe alors environ 25 000 banques, souvent minuscules, rattachées à une seule ville et sans aucune garantie pour leurs déposants. Quand une banque ferme, ses clients perdent tout ou partie de leur argent. À la première rumeur, les déposants se précipitent donc aux guichets. C’est la <dfn data-g="panique-bancaire">panique bancaire</dfn>. Une banque même saine ne peut pas rembourser tout le monde à la fois, car elle a prêté l’essentiel des dépôts.</p>
<p>Quatre vagues de paniques se succèdent. La première, à l’automne 1930, emporte en décembre la Bank of United States, à New York, l’une des plus grandes du pays, avec 400 000 déposants. La deuxième frappe au printemps 1931, la troisième à l’automne 1931, et la dernière pendant l’hiver 1932-1933, jusqu’à la fermeture de toutes les banques du pays en mars 1933. En quatre ans, environ 9 000 banques font faillite, plus d’un tiers du total.</p>
<p>Chaque faillite détruit de la monnaie, car les dépôts perdus disparaissent. Les banques survivantes, elles, gardent leurs liquidités au lieu de prêter, et les ménages conservent leurs billets sous le matelas. Résultat, la masse monétaire américaine recule d’environ un tiers entre 1929 et 1933. Les entreprises, même solides, ne trouvent plus de crédit.</p>
<h4>La déflation et le poids des dettes</h4>
<p>Avec moins d’argent en circulation et moins d’acheteurs, les prix baissent. Entre 1929 et 1933, les prix à la consommation américains reculent d’environ un quart, les prix agricoles de plus de moitié. Cette <dfn data-g="deflation">déflation</dfn> pourrait sembler une bonne nouvelle pour les consommateurs. Elle est en réalité dévastatrice.</p>
<p>Prenons un agriculteur qui doit rembourser 1 000 dollars. En 1929, il lui faut vendre 1 000 boisseaux de blé à 1 dollar. En 1932, le boisseau ne vaut plus que 40 cents, et il lui en faut 2 500. Sa dette n’a pas bougé en dollars, mais elle a plus que doublé en blé. L’économiste Irving Fisher, ruiné par le krach, décrit en 1933 ce mécanisme de « déflation par la dette ». Les débiteurs vendent leurs biens en catastrophe pour rembourser, ce qui fait encore baisser les prix. Plus on rembourse, plus la dette réelle s’alourdit.</p>
<p>La déflation pèse aussi sur l’investissement. Si les prix baissent de 10 % par an, emprunter à 3 % revient à payer un <dfn data-g="taux-reel">taux réel</dfn> de 13 %. Aucun projet ou presque n’est rentable à ce prix. Et pourquoi acheter aujourd’hui ce qui coûtera moins cher demain ?</p>
${figSpirale}
<h4>Les erreurs de politique économique</h4>
<p>La spirale aurait pu être brisée. Elle a au contraire été aggravée par trois séries de décisions.</p>
<p><b>La Fed reste passive.</b> Face aux paniques, la Réserve fédérale ne joue pas son rôle de <a href="#c-preteur-dernier-ressort">prêteur en dernier ressort</a>. Beaucoup de ses dirigeants pensent que les faillites assainissent le système. Pire, en octobre 1931, quand le Royaume-Uni quitte l’étalon-or et que l’or quitte les États-Unis, la Fed relève son taux d’escompte de 1,5 % à 3,5 % pour défendre le dollar, en pleine dépression.</p>
<p><b>Le budget à l’équilibre.</b> L’orthodoxie de l’époque veut que l’État équilibre son budget, surtout en temps de crise. Quand les recettes fiscales s’effondrent, Hoover fait voter en 1932 une forte hausse des impôts. Le secrétaire au Trésor Andrew Mellon aurait conseillé de « liquider le travail, liquider les actions, liquider les fermiers », c’est-à-dire de laisser la crise purger l’économie. La formule, rapportée par Hoover dans ses mémoires, résume la doctrine « liquidationniste » que défendaient aussi, en Europe, certains économistes de l’école autrichienne.</p>
<p><b>Le tarif Smoot-Hawley.</b> En juin 1930, malgré une pétition de plus de mille économistes, Hoover signe une loi qui relève les droits de douane sur plus de 20 000 produits. Les partenaires des États-Unis répliquent. Le Canada, l’Europe et bientôt le Royaume-Uni, qui abandonne en 1932 un siècle de libre-échange, ferment à leur tour leurs marchés. La plupart des historiens jugent que ce tarif n’a pas causé la dépression, mais qu’il a aggravé l’effondrement du commerce mondial et ruiné la coopération internationale.</p>
${table(["États-Unis", "1929", "1933", "Variation"], [
  ["PIB réel", "100", "environ 74", "plus d’un quart en moins"],
  ["Prix à la consommation", "100", "environ 76", "environ −24 %"],
  ["Production industrielle", "100", "environ 53 au creux de 1932", "près de la moitié en moins"],
  ["Taux de chômage", "3 %", "25 %", "un actif sur quatre"],
  ["Nombre de banques", "environ 25 000", "environ 14 000", "plus d’un tiers disparaissent"],
  ["Masse monétaire", "100", "environ 67", "environ un tiers en moins"]
])}
<p>Derrière ces chiffres, la misère est massive. Des millions de familles perdent leur logement ou leur ferme. Des bidonvilles, surnommés « Hoovervilles », poussent à la périphérie des villes. Les soupes populaires se multiplient, et des centaines de milliers de jeunes parcourent le pays en sautant dans les trains de marchandises. Dans les Grandes Plaines, la sécheresse et les tempêtes de poussière, le Dust Bowl, chassent des familles entières vers la Californie, comme celles que décrit John Steinbeck dans <i>Les Raisins de la colère</i> (1939).</p>

<h3>Comment la crise a fait le tour du monde</h3>
<p>La crise de 1929 est devenue mondiale par trois canaux.</p>
<p><b>Les capitaux.</b> Les banques américaines, en difficulté, rapatrient leurs prêts. L’Allemagne, l’Autriche et l’Amérique latine, qui vivaient de l’argent américain, perdent leur source de financement du jour au lendemain. Plusieurs pays d’Amérique latine cessent de payer leur dette dès 1931.</p>
<p><b>L’or.</b> Presque tous les pays avaient rétabli l’étalon-or dans les années 1920. Or ce système transmet les crises (voir le grand tournant <a href="#t-etalon-or">sur l’étalon-or</a>). Un pays qui perd de l’or doit relever ses taux et réduire sa monnaie, même s’il est en récession. La déflation américaine se propage ainsi à tous les pays liés au dollar par l’or.</p>
<p><b>Le commerce.</b> Les pays en crise achètent moins aux autres, et le protectionnisme ferme les marchés. Les exportateurs de matières premières, du café brésilien au blé argentin, voient leurs prix s’effondrer.</p>
${figCommerce}
<h4>1931, l’Europe s’effondre</h4>
<p>En mai 1931, le Creditanstalt, la première banque d’Autriche, révèle des pertes énormes. Sa faillite déclenche une panique qui gagne l’Allemagne. En juillet, la Danatbank, l’une des grandes banques de Berlin, ferme ses portes, et le gouvernement doit fermer toutes les banques pendant plusieurs jours. Le président américain Hoover propose un moratoire d’un an sur les réparations et les dettes de guerre, mais la France tarde à l’accepter, et le geste arrive trop tard.</p>
<p>La panique atteint ensuite Londres, qui détient beaucoup de créances bloquées en Allemagne. Le 21 septembre 1931, le Royaume-Uni suspend la convertibilité de la livre en or. La livre perd environ un quart de sa valeur. Pour beaucoup, c’est un séisme, car la livre était le pilier du système monétaire depuis un siècle. Une vingtaine de pays suivent le Royaume-Uni.</p>
<h4>L’Allemagne, de la déflation au nazisme</h4>
<p>L’Allemagne est l’un des pays les plus touchés. Le chancelier Heinrich Brüning, qui gouverne par décrets à partir de 1930, mène une politique de déflation. Il baisse les salaires, les traitements des fonctionnaires et les allocations, et augmente les impôts, pour équilibrer le budget et montrer que l’Allemagne ne peut pas payer davantage de réparations. Le chômage dépasse 6 millions de personnes au début de 1932, près d’un actif sur trois.</p>
<p>La crise nourrit les partis extrêmes. Le parti nazi passe de 2,6 % des voix en 1928 à 18,3 % en septembre 1930, puis à 37,3 % en juillet 1932. Hitler devient chancelier le 30 janvier 1933. Les historiens soulignent que la crise n’explique pas tout, mais peu doutent qu’elle ait joué un rôle décisif. Le souvenir de cette période, plus encore que celui de l’hyperinflation de 1923, explique en partie l’attachement de l’Allemagne à la stabilité (voir le grand tournant <a href="#t-hyperinflation-1923">sur l’hyperinflation de 1923</a>).</p>
<h4>Ceux qui sortent de l’or, et ceux qui restent</h4>
<p>En 1985, Barry Eichengreen et Jeffrey Sachs ont fait une observation devenue classique. Plus un pays a quitté l’étalon-or tôt, plus sa reprise a été précoce. En sortant de l’or, un pays retrouve la liberté de baisser ses taux, de créer de la monnaie et de laisser sa monnaie baisser.</p>
${table(["Pays", "Sortie de l’or ou dévaluation", "Ce qui suit"], [
  ["Royaume-Uni", "Septembre 1931", "Taux d’intérêt bas, essor de la construction, reprise dès 1932-1933."],
  ["Japon", "Décembre 1931", "Dévaluation et dépenses publiques du ministre Takahashi Korekiyo, l’une des reprises les plus rapides."],
  ["Allemagne", "1931, contrôle des changes sans dévaluer", "Déflation jusqu’en 1932, puis reprise portée par les grands travaux et le réarmement."],
  ["États-Unis", "Avril 1933", "Forte reprise de 1933 à 1937, puis rechute en 1937-1938."],
  ["France", "Septembre 1936", "Crise tardive mais longue, production encore inférieure à 1929 en 1938."],
  ["Suisse", "Septembre 1936", "Stagnation jusqu’en 1936, puis reprise rapide."]
])}
<p>Les pays du « bloc or », la France, la Belgique, les Pays-Bas, l’Italie, la Pologne et la Suisse, s’accrochent à l’or par fierté et par peur de l’inflation. Ils le paient d’une déflation prolongée jusqu’en 1935-1936.</p>

<h3>La Suisse dans la crise</h3>
<p>La crise frappe la Suisse plus tard que les États-Unis, mais plus longtemps. Les industries d’exportation, l’horlogerie, les machines, le textile et la broderie, sont touchées dès 1930, car leurs clients étrangers n’achètent plus et ferment leurs frontières. Le marché intérieur, en revanche, tient jusqu’en 1931, grâce à la construction de logements. Le creux est atteint en 1932, puis l’économie stagne jusqu’en 1936, alors que la plupart des autres pays se redressent. En janvier 1936, la Suisse compte environ 124 000 chômeurs.</p>
<p>Au début des années 1930, le franc suisse joue déjà le rôle de valeur refuge, et les capitaux étrangers affluent. Mais ce franc fort pénalise les exportateurs et le tourisme. Le Conseil fédéral et la Banque nationale refusent pourtant de dévaluer. La Suisse rejoint en 1933 le bloc or et mène une politique de déflation, avec des baisses de salaires et de prix. Ses défenseurs invoquent la « dignité monétaire » du pays, et la confiance que le franc inspire.</p>
<p>Les banques ne sont pas épargnées. Leur bilan total recule d’un cinquième entre 1930 et 1934. À Genève, la Banque d’escompte suisse ferme ses portes en 1934, et la Confédération doit soutenir la Banque populaire suisse. Ces difficultés débouchent sur la loi fédérale sur les banques de 1934, qui crée une surveillance bancaire et inscrit dans la loi le secret bancaire.</p>
<p>La crise fait aussi monter les tensions politiques. Entre 1930 et 1938, le Conseil fédéral et le Parlement soustraient 91 lois et arrêtés au référendum, en invoquant l’urgence. À Genève, le 9 novembre 1932, la troupe tire sur une manifestation antifasciste à Plainpalais et fait treize morts.</p>
<p>Le 26 septembre 1936, dans la foulée de la dévaluation du franc français, le Conseil fédéral se résout à dévaluer le franc suisse d’environ 30 %. La reprise suit rapidement, aidée aussi par la course aux armements en Europe. Avec le recul, les historiens jugent que la Suisse, restée trop longtemps fidèle à l’or et à la déflation, a connu l’un des bilans les plus lourds des années 1929-1938.</p>

<h3>Comment on en est sorti</h3>
<p>Aux États-Unis, le tournant vient en mars 1933 avec l’arrivée de Franklin Roosevelt. Il ferme toutes les banques le 6 mars, ne rouvre que celles jugées solides, fait garantir les dépôts, sort le dollar de l’or en avril et lance de grands programmes d’emplois publics. La production repart vite, le chômage recule de 25 % en 1933 à environ 14 % en 1937 (voir le grand tournant <a href="#t-new-deal">sur le New Deal</a>).</p>
<p>La reprise est cependant interrompue en 1937-1938. Le gouvernement réduit ses dépenses pour revenir à l’équilibre budgétaire, et la Fed double les réserves que les banques doivent conserver. L’économie rechute, et le chômage remonte vers 19 %. Pour beaucoup d’économistes, cette rechute montre que la politique économique compte autant dans la sortie d’une crise que dans son déclenchement.</p>
<p>Partout, la dépression ne prend vraiment fin qu’avec le réarmement, puis la Seconde Guerre mondiale. Aux États-Unis, le chômage tombe sous 2 % en 1943. La guerre a montré, de la manière la plus tragique, ce qu’une dépense publique massive pouvait faire à l’emploi.</p>

<h3>Pourquoi la crise a-t-elle été si grave ? Le débat des économistes</h3>
<p>La Grande Dépression est la crise fondatrice de la macroéconomie. Ben Bernanke a dit que la comprendre était le « Saint Graal » de la discipline. Les grandes explications se sont succédé, et elles se complètent largement.</p>
<p><b>L’effondrement de la demande.</b> Pour <a href="#eco-keynes">John Maynard Keynes</a>, dont la <i>Théorie générale</i> paraît en 1936, une économie peut rester durablement en sous-emploi si la demande est trop faible. Les salaires et les prix qui baissent n’y changent rien, et peuvent même aggraver les choses. Seul l’État peut alors relancer la dépense, en investissant et en acceptant un déficit. Le <a href="#c-multiplicateur">multiplicateur</a> fait qu’une dépense publique crée plus de revenu qu’elle ne coûte. Pour les keynésiens, c’est l’attachement à l’équilibre budgétaire qui a prolongé la crise.</p>
<p><b>La contraction monétaire.</b> En 1963, <a href="#eco-friedman">Milton Friedman</a> et Anna Schwartz publient une <i>Histoire monétaire des États-Unis</i> qui change la lecture de la crise. Pour eux, la dépression n’était pas inévitable. Elle vient de la chute d’un tiers de la masse monétaire, que la Fed aurait pu empêcher en prêtant aux banques et en achetant des titres. Ils parlent de « Grande Contraction ». En 2002, pour les 90 ans de Friedman, Ben Bernanke, alors gouverneur de la Fed, leur rend hommage par ces mots, « Vous avez raison, nous l’avons fait. Nous en sommes vraiment désolés. Mais grâce à vous, nous ne le referons pas. »</p>
<p><b>Les dettes et le crédit.</b> Irving Fisher, en 1933, insiste sur la spirale de la dette et de la déflation. Cinquante ans plus tard, Ben Bernanke ajoute que les faillites bancaires ont détruit bien plus que de la monnaie. Elles ont détruit la connaissance que chaque banque avait de ses clients, si bien que même les entreprises solides n’obtenaient plus de crédit. Ce travail lui vaudra le prix Nobel en 2022. <a href="#eco-minsky">Hyman Minsky</a> verra dans 1929 l’exemple même de l’<a href="#c-instabilite-financiere">instabilité financière</a>, où la confiance des années calmes pousse à l’endettement excessif.</p>
<p><b>Le carcan de l’or.</b> Pour Barry Eichengreen (<i>Golden Fetters</i>, 1992) et Peter Temin, l’étalon-or est le cœur de l’affaire. Il a transmis la crise d’un pays à l’autre, et il a empêché les banques centrales de réagir. La meilleure preuve en est que les pays ont commencé à se relever dès qu’ils l’ont quitté.</p>
<p><b>L’absence de chef d’orchestre.</b> Charles Kindleberger (<i>The World in Depression</i>, 1973) propose une explication plus politique. Le Royaume-Uni n’avait plus les moyens de stabiliser l’économie mondiale, et les États-Unis n’en avaient pas encore la volonté. Personne n’a joué le rôle de prêteur en dernier ressort international ni gardé les marchés ouverts.</p>
<p><b>La lecture autrichienne.</b> Pour <a href="#eco-hayek">Friedrich Hayek</a> et Ludwig von Mises, le mal vient du crédit trop abondant des années 1920, qui a lancé des investissements mal orientés. La crise est la correction inévitable de ces erreurs, et vouloir l’empêcher ne ferait que la prolonger. Cette lecture a perdu beaucoup de terrain, car les faits montrent que les pays qui ont soutenu leur économie se sont relevés plus vite. Mais elle rappelle que la crise trouve sa source dans les excès du boom.</p>
${table(["Ce que les faits ont tranché", "Ce qui reste discuté"], [
  ["Le krach boursier seul n’explique pas la dépression. Ce sont les faillites bancaires et la contraction du crédit qui l’ont rendue si profonde.", "Le poids exact de chaque cause, la demande, la monnaie, les dettes ou l’or."],
  ["Les pays sortis tôt de l’étalon-or se sont relevés plus tôt.", "Le New Deal a-t-il accéléré la reprise, ou certaines de ses mesures l’ont-elles freinée ?"],
  ["La passivité de la Réserve fédérale face aux paniques a aggravé la crise.", "Jusqu’où une banque centrale doit-elle aller pour sauver les banques sans encourager leurs excès ?"]
])}

<h3>Ce que 1929 a changé</h3>
<p>Peu d’événements ont autant transformé l’économie. Presque toutes les institutions qui encadrent aujourd’hui la finance et la politique économique sont nées de cette crise ou de son souvenir.</p>
<ul>
<li><b>La garantie des dépôts.</b> Créée aux États-Unis en 1933, gérée par la FDIC à partir de 1934, elle met fin aux paniques des petits déposants. La Suisse garantit aujourd’hui les dépôts jusqu’à 100 000 francs par client et par banque.</li>
<li><b>La séparation des banques.</b> La loi Glass-Steagall de 1933 sépare les banques de dépôt et les banques d’investissement, pour que l’argent des déposants ne serve pas à spéculer. Elle sera abrogée en 1999.</li>
<li><b>Le contrôle des marchés.</b> La Securities and Exchange Commission, créée en 1934, surveille la Bourse, oblige les entreprises à publier leurs comptes et encadre l’achat sur marge.</li>
<li><b>Le rôle des banques centrales.</b> Elles doivent prêter sans compter en cas de panique, comme l’avait recommandé Walter Bagehot dès 1873, et éviter à tout prix la déflation.</li>
<li><b>Un État qui amortit les chocs.</b> L’assurance chômage, les retraites publiques et les impôts progressifs soutiennent automatiquement les revenus en récession. Ce sont les « stabilisateurs automatiques ».</li>
<li><b>La coopération internationale.</b> Le souvenir des dévaluations en chaîne et du protectionnisme inspire en 1944 les accords de Bretton Woods, avec le FMI et la Banque mondiale, puis en 1947 le GATT (voir les grands tournants <a href="#t-bretton-woods">sur Bretton Woods</a> et <a href="#t-gatt-omc">du GATT à l’OMC</a>).</li>
</ul>
<p>En 2008, quand une nouvelle crise financière éclate, la Fed est dirigée par Ben Bernanke, spécialiste de la Grande Dépression. Les banques centrales baissent leurs taux vers zéro et créent massivement de la monnaie, les États sauvent leurs banques et laissent filer leurs déficits, et les grands pays s’engagent à ne pas fermer leurs frontières. La production mondiale recule, mais il n’y a pas de seconde Grande Dépression (voir le dossier <a href="#dc-subprimes-2008">sur la crise des subprimes</a>).</p>

<h3>Chronologie</h3>
${table(["Date", "Événement"], [
  ["1924", "Plan Dawes, les banques américaines prêtent massivement à l’Allemagne."],
  ["1927-1929", "Envolée de la Bourse de New York, essor de l’achat sur marge."],
  ["Août 1929", "La Fed relève son taux d’escompte à 6 %. L’activité américaine fléchit."],
  ["3 septembre 1929", "Le Dow Jones atteint son sommet, 381 points."],
  ["24 octobre 1929", "Jeudi noir, près de 13 millions d’actions échangées."],
  ["28 et 29 octobre 1929", "Lundi et mardi noirs, le Dow Jones perd environ 23 % en deux jours."],
  ["Juin 1930", "Tarif douanier Smoot-Hawley."],
  ["Décembre 1930", "Faillite de la Bank of United States, à New York."],
  ["Mai 1931", "Faillite du Creditanstalt à Vienne, la panique gagne l’Allemagne."],
  ["21 septembre 1931", "Le Royaume-Uni quitte l’étalon-or."],
  ["Octobre 1931", "La Fed relève son taux pour défendre le dollar."],
  ["8 juillet 1932", "Le Dow Jones touche le fond, 41 points."],
  ["9 novembre 1932", "Fusillade de Plainpalais, à Genève."],
  ["30 janvier 1933", "Hitler devient chancelier."],
  ["Mars 1933", "Roosevelt ferme toutes les banques, début du New Deal."],
  ["Juin 1933", "Loi Glass-Steagall, garantie des dépôts et séparation des banques."],
  ["1934", "Loi fédérale suisse sur les banques."],
  ["26 septembre 1936", "La Suisse dévalue le franc d’environ 30 %."],
  ["1937-1938", "Rechute de l’économie américaine."],
  ["Novembre 1954", "Le Dow Jones retrouve enfin son sommet de 1929."]
])}

<h3>S’exercer</h3>
${exo(1, "Acheter des actions à crédit · découverte", `<p>En août 1929, Mme Miller achète 100 actions à 100 dollars. Elle n’apporte que 10 % du prix, et son courtier lui prête le reste.</p>
<ol><li>Combien Mme Miller apporte-t-elle, et combien emprunte-t-elle ?</li><li>Le cours monte à 120 dollars. Elle vend tout et rembourse le courtier. Quel est son gain, et que représente-t-il par rapport à son apport ?</li><li>Le cours baisse au contraire à 90 dollars. Que vaut son apport ? Pourquoi le courtier lui adresse-t-il un appel de marge ?</li><li>Elle ne peut pas payer et ses actions sont vendues. Expliquez pourquoi des milliers de situations comme la sienne ont rendu le krach d’octobre si brutal.</li></ol>`,
`<ol><li>Les actions valent 100 × 100 = 10 000 dollars. Elle apporte <b>1 000 dollars</b> et emprunte <b>9 000 dollars</b>.</li><li>Elle vend 12 000 dollars et rembourse 9 000 dollars. Il lui reste 3 000 dollars, soit un gain de <b>2 000 dollars</b>, ou <b>200 %</b> de son apport, pour une hausse de 20 % seulement. C’est l’effet de levier.</li><li>Les actions valent 9 000 dollars, autant que sa dette. Son apport vaut <b>zéro</b>. Le courtier, qui risque de ne pas être remboursé si le cours baisse encore, lui demande de verser de l’argent tout de suite.</li><li>Quand les cours baissent, les acheteurs à crédit reçoivent tous des appels de marge en même temps. Ceux qui ne peuvent pas payer voient leurs titres vendus, quel qu’en soit le prix. Ces ventes forcées font baisser encore les cours, ce qui déclenche d’autres appels de marge. La baisse s’auto-entretient.</li></ol>`)}
${exo(2, "La déflation et le poids des dettes · intermédiaire", `<p>Un fermier du Kansas a emprunté 3 000 dollars en 1928 au taux de 6 % par an. Il paie chaque année les intérêts et compte rembourser le capital en 1933. Le prix du boisseau de blé passe de 1 dollar en 1929 à 0,40 dollar en 1932.</p>
<ol><li>Combien paie-t-il d’intérêts chaque année ? Combien de boisseaux doit-il vendre pour les payer en 1929, puis en 1932 ?</li><li>De combien le poids réel de sa dette, mesuré en blé, a-t-il augmenté entre 1929 et 1932 ?</li><li>En 1932, l’indice général des prix baisse d’environ 10 % sur l’année. Quel est le taux d’intérêt réel d’un prêt à 6 % ? Utilisez l’approximation taux réel ≈ taux nominal − inflation.</li><li>Beaucoup de fermiers vendent alors leur bétail et leurs machines pour rembourser. Montrez, avec le raisonnement d’Irving Fisher, pourquoi ce comportement, rationnel pour chacun, aggrave la crise pour tous.</li></ol>`,
`<ol><li>Intérêts, 3 000 × 0,06 = <b>180 dollars</b> par an. En 1929, il faut vendre <b>180 boisseaux</b>. En 1932, 180 ÷ 0,40 = <b>450 boisseaux</b>.</li><li>Le poids réel de la dette est multiplié par 1 ÷ 0,40 = 2,5. Il a augmenté de <b>150 %</b>. Le capital de 3 000 dollars représente 3 000 boisseaux en 1929, mais 7 500 en 1932.</li><li>Taux réel ≈ 6 − (−10) = <b>16 %</b>. Avec la déflation, emprunter coûte très cher en réalité, même à un taux affiché modéré.</li><li>En vendant en masse, les fermiers font baisser les prix du bétail, des machines et des terres. Les prix baissent encore, la dette réelle de tous s’alourdit, les fermes hypothéquées valent moins que leurs prêts, et les banques rurales font faillite. Ce qui est raisonnable pour un fermier isolé devient destructeur quand tous le font en même temps. Plus on rembourse, plus la dette réelle augmente.</li></ol>`)}
${exo(3, "Les paniques bancaires et la masse monétaire · avancé", `<p>On note B la monnaie émise par la banque centrale (billets et réserves des banques), c le rapport entre les billets détenus par le public et ses dépôts, et r le rapport entre les réserves des banques et les dépôts. La masse monétaire, billets plus dépôts, vaut alors M = B × (1 + c) ÷ (c + r).</p>
<ol><li>En 1929, on retient c = 0,10 et r = 0,08. Calculez le multiplicateur (1 + c) ÷ (c + r), puis M si B = 7 milliards de dollars.</li><li>En 1933, après les paniques, le public garde plus de billets et les banques plus de réserves, c = 0,30 et r = 0,15. B est passé à 8 milliards. Calculez M. De combien a-t-elle varié ?</li><li>La banque centrale a pourtant augmenté B. Pourquoi la masse monétaire a-t-elle quand même reculé ?</li><li>De combien aurait-il fallu augmenter B pour maintenir M à son niveau de 1929 ? Que reprochent Friedman et Schwartz à la Réserve fédérale ?</li></ol>`,
`<ol><li>Multiplicateur, 1,10 ÷ 0,18 ≈ <b>6,1</b>. M ≈ 7 × 6,1 ≈ <b>42,8 milliards de dollars</b>.</li><li>Multiplicateur, 1,30 ÷ 0,45 ≈ 2,9. M ≈ 8 × 2,9 ≈ <b>23,1 milliards</b>. Elle a reculé d’environ <b>46 %</b>. Ces valeurs sont choisies pour l’exercice. Dans la réalité, la masse monétaire a baissé d’environ un tiers.</li><li>Par peur des faillites, les ménages ont retiré leurs dépôts pour garder des billets (c augmente) et les banques ont gardé leurs liquidités au lieu de prêter (r augmente). Le multiplicateur s’est effondré, bien plus que B n’a augmenté. Chaque franc de monnaie centrale soutenait beaucoup moins de crédit.</li><li>Il faudrait B = 42,8 ÷ 2,9 ≈ <b>14,8 milliards</b>, presque le double de son niveau de 1933. Friedman et Schwartz reprochent à la Fed de ne pas l’avoir fait. En prêtant massivement aux banques et en achetant des titres, elle aurait pu compenser la chute du multiplicateur, calmer les paniques et éviter la déflation.</li></ol>`)}
${exo(4, "Rester dans l’or ou en sortir · intermédiaire", `<p>En 1931, un pays lié à l’or perd des réserves, car les capitaux partent vers les pays jugés plus sûrs. Son économie est déjà en récession et ses prix baissent.</p>
<ol><li>Que doit faire sa banque centrale pour respecter les règles de l’étalon-or ? Quel effet cela a-t-il sur l’activité ?</li><li>Le pays décide au contraire de quitter l’or et sa monnaie perd 30 % de sa valeur. Donnez deux effets favorables à l’économie.</li><li>Donnez un argument que les partisans du bloc or, en France ou en Suisse, opposaient à la dévaluation.</li><li>Pourquoi, selon Eichengreen, des dévaluations en ordre dispersé ont-elles aussi eu un coût pour le monde ?</li></ol>`,
`<ol><li>Elle doit relever ses taux pour retenir l’or et réduire la quantité de monnaie, car celle-ci doit rester couverte par l’or. Le crédit devient plus cher et plus rare, ce qui aggrave la récession et la déflation.</li><li>La banque centrale peut baisser ses taux et créer de la monnaie, ce qui soutient le crédit et arrête la déflation. Et les exportations deviennent moins chères à l’étranger, ce qui aide les entreprises exportatrices.</li><li>La dévaluation ruinerait la confiance dans la monnaie et les épargnants, ferait monter le prix des importations et risquerait de rallumer l’inflation. En Suisse, on parlait de « dignité monétaire ». En France, le souvenir de la dépréciation du franc des années 1920 restait vif.</li><li>Un pays qui dévalue gagne des parts de marché au détriment de ses voisins, qui sont poussés à dévaluer ou à fermer leurs frontières. Ces « dévaluations compétitives » ont alimenté le protectionnisme. Une sortie coordonnée de l’or, avec une relance commune, aurait été plus efficace. C’est l’une des leçons retenues à Bretton Woods.</li></ol>`)}
<p>Pour aller plus loin, les exercices <a href="#ex-fi2-levier">sur l’effet de levier</a>, <a href="#ex-fi2-panique">sur les paniques financières</a>, <a href="#ex-mo2-taux-reel">sur le taux d’intérêt réel</a> et <a href="#ex-co3-smoot">sur le tarif Smoot-Hawley</a> prolongent ce dossier.</p>

<h3>Sources</h3>
<ul class="sources-dossier">
<li>Milton Friedman et Anna J. Schwartz, <i>A Monetary History of the United States, 1867-1960</i>, Princeton University Press, 1963, chapitre 7, « The Great Contraction ».</li>
<li>John Kenneth Galbraith, <i>La Crise économique de 1929. Anatomie d’une catastrophe financière</i>, Payot, 1961 (éd. originale 1954).</li>
<li>Charles P. Kindleberger, <i>The World in Depression, 1929-1939</i>, University of California Press, 1973.</li>
<li>Barry Eichengreen, <i>Golden Fetters. The Gold Standard and the Great Depression, 1919-1939</i>, Oxford University Press, 1992.</li>
<li>Barry Eichengreen et Jeffrey Sachs, « Exchange Rates and Economic Recovery in the 1930s », <i>Journal of Economic History</i>, vol. 45, n° 4, 1985.</li>
<li>Irving Fisher, « The Debt-Deflation Theory of Great Depressions », <i>Econometrica</i>, vol. 1, n° 4, 1933.</li>
<li>Ben S. Bernanke, « Nonmonetary Effects of the Financial Crisis in the Propagation of the Great Depression », <i>American Economic Review</i>, vol. 73, n° 3, 1983 ; discours en l’honneur de Milton Friedman, 8 novembre 2002 (${src("https://www.federalreserve.gov/boarddocs/speeches/2002/20021108/", "lire")}).</li>
<li>Christina D. Romer, « The Great Crash and the Onset of the Great Depression », <i>Quarterly Journal of Economics</i>, vol. 105, n° 3, 1990.</li>
<li>Peter Temin, <i>Lessons from the Great Depression</i>, MIT Press, 1989.</li>
<li>Dictionnaire historique de la Suisse, articles « Crise économique mondiale » et « Dévaluation de 1936 » (${src("https://hls-dhs-dss.ch/fr/articles/026894/", "lire")}, ${src("https://hls-dhs-dss.ch/fr/articles/045078/", "lire")}).</li>
<li>U.S. Bureau of Economic Analysis, comptes nationaux ; U.S. Census Bureau, <i>Historical Statistics of the United States</i>.</li>
</ul>

${retenir([
  "Les années 1920 américaines sont prospères, mais à crédit. L’achat d’actions sur marge gonfle une bulle boursière, et l’Europe dépend des prêts américains.",
  "Le krach des 24 et 29 octobre 1929 n’est que le début. Les paniques bancaires de 1930 à 1933, la contraction d’un tiers de la monnaie et la déflation transforment la crise en Grande Dépression.",
  "La crise devient mondiale par l’arrêt des prêts américains, l’étalon-or et le protectionnisme. Les pays sortis tôt de l’or, comme le Royaume-Uni, se relèvent plus vite que ceux du bloc or, comme la France et la Suisse.",
  "Keynes, Friedman, Fisher, Bernanke et Eichengreen proposent des explications qui se complètent, l’effondrement de la demande, la contraction monétaire, le poids des dettes et le carcan de l’or.",
  "La crise a fait naître la garantie des dépôts, la surveillance bancaire, le rôle de prêteur en dernier ressort des banques centrales et les stabilisateurs automatiques, des leçons appliquées en 2008."
], `les notions <a href="#c-demande-effective">demande effective</a>, <a href="#c-paradoxe-epargne">paradoxe de l’épargne</a>, <a href="#c-preteur-dernier-ressort">prêteur en dernier ressort</a> et <a href="#c-instabilite-financiere">instabilité financière</a>, les grands tournants <a href="#t-new-deal">sur le New Deal</a> et <a href="#t-etalon-or">sur l’étalon-or</a>, et le dossier <a href="#dc-subprimes-2008">sur la crise des subprimes</a>.`)}
`
  };
})();
