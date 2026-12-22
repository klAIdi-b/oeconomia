/* Œconomia — grandes questions en dossier complet, lot B : le commerce, les inégalités, l’État.
   Remplace le texte (html) des questions correspondantes de questions.js ; titres, chapôs, auteurs et liens sont conservés. */
(function () {
  const { T, S, M, fig, arrow } = OEC.pfx;
  const set = (id, html) => { const q = OEC.questions.find((x) => x.id === id); if (q) q.html = html; };
  const node = (x, y, w, h, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y + h / 2 - 3}" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">${t}</text><text x="${x + w / 2}" y="${y + h / 2 + 15}" text-anchor="middle" ${S}>${sub}</text>`;
  const cards = (items, w, h, y0) => items.map(([n, d, c], i) => {
    const x = 20 + i * (w + 10);
    let s = `<rect x="${x}" y="${y0}" width="${w}" height="${h}" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + w / 2}" y="${y0 + 28}" text-anchor="middle" style="fill:${c}; font:700 13px Geist, sans-serif">${n}</text>`;
    const words = d.split(" "); let line = "", ly = y0 + 56; const max = Math.floor(w / 6.6);
    words.forEach((wd) => { if ((line + wd).length > max) { s += `<text x="${x + w / 2}" y="${ly}" text-anchor="middle" ${S}>${line.trim()}</text>`; ly += 17; line = ""; } line += wd + " "; });
    return s + `<text x="${x + w / 2}" y="${ly}" text-anchor="middle" ${S}>${line.trim()}</text>`;
  }).join("");
  const table = (rows) => `<div class="tablewrap"><table class="positions"><thead><tr><th>Courant</th><th>Réponse</th><th>Auteurs</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>`;
  const suisse = (titre, html) => `<div class="suisse"><span>Le cas suisse</span><h4>${titre}</h4>${html}</div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const essentiel = (pts) => `<div class="essentiel"><span>L’essentiel</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul></div>`;
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;

  /* =====================================================================
     LE COMMERCE
     ===================================================================== */
  const figRicardo = fig(290, (() => {
    let s = `<text x="20" y="24" ${T}>L’exemple de Ricardo (1817) : heures de travail pour produire une unité</text>`;
    s += `<text x="250" y="58" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">Drap</text><text x="460" y="58" text-anchor="middle" style="fill:var(--ink); font:700 12px Geist, sans-serif">Vin</text>`;
    s += `<text x="40" y="96" style="fill:var(--ink); font:700 12px Geist, sans-serif">Angleterre</text><text x="40" y="160" style="fill:var(--ink); font:700 12px Geist, sans-serif">Portugal</text>`;
    const cell = (x, y, v, c, sub) => `<rect x="${x}" y="${y}" width="180" height="50" rx="10" style="fill:var(--card); stroke:${c}; stroke-width:2"/><text x="${x + 90}" y="${y + 24}" text-anchor="middle" style="fill:var(--ink); font:700 15px Geist, sans-serif">${v} heures</text><text x="${x + 90}" y="${y + 41}" text-anchor="middle" style="fill:var(--ink-soft); font:11px Geist, sans-serif">${sub}</text>`;
    s += cell(160, 68, 100, "var(--gold)", "son avantage comparatif") + cell(370, 68, 120, "var(--line)", "");
    s += cell(160, 132, 90, "var(--line)", "") + cell(370, 132, 80, "var(--note)", "son avantage comparatif");
    s += `<text x="20" y="214" ${S}>Le Portugal est plus productif pour les deux biens. Mais, en Angleterre, un drap « coûte » 0,83 vin,</text>`;
    s += `<text x="20" y="232" ${S}>contre 1,125 vin au Portugal. Si l’Angleterre fait du drap et le Portugal du vin, puis qu’ils échangent,</text>`;
    s += `<text x="20" y="250" ${S}>les deux pays obtiennent plus de drap et plus de vin avec le même travail.</text>`;
    return s;
  })(), "Ce qui compte n’est pas l’avantage absolu, être le plus productif, mais l’avantage comparatif : se spécialiser là où l’on est relativement le meilleur, c’est-à-dire là où l’on renonce à le moins d’autres productions. Le simulateur de l’avantage comparatif permet de faire varier les chiffres.", "Tableau des heures de travail de l’exemple de Ricardo");

  const figGagnants = fig(290, (() => {
    let s = `<text x="20" y="24" ${T}>L’ouverture au commerce : un gain d’ensemble, mais des gagnants et des perdants</text>`;
    s += node(170, 44, 300, 56, "Ouverture au commerce", "prix plus bas, spécialisation, plus de choix", "var(--ink-soft)");
    s += node(20, 140, 290, 82, "Gagnants", "consommateurs, entreprises exportatrices", "var(--note)") + `<text x="165" y="214" text-anchor="middle" ${S}>facteur de production abondant</text>`;
    s += node(330, 140, 290, 82, "Perdants", "secteurs concurrencés, leurs régions", "var(--serial)") + `<text x="475" y="214" text-anchor="middle" ${S}>facteur de production rare</text>`;
    s += arrow(250, 102, 170, 138) + arrow(390, 102, 470, 138);
    s += `<text x="20" y="252" ${S}>En théorie, les gains des uns suffisent à compenser les pertes des autres. En pratique, cette</text>`;
    s += `<text x="20" y="270" ${S}>compensation a souvent manqué, ce qui explique le retour du protectionnisme dans le débat politique.</text>`;
    return s;
  })(), "D’après le théorème de Stolper et Samuelson (1941) et les travaux récents sur le « choc chinois ». Dans un pays riche en capital et en main-d’œuvre qualifiée, l’ouverture profite plutôt à ces facteurs, et pèse sur les travailleurs peu qualifiés des industries concurrencées.", "Schéma des gagnants et perdants de l’ouverture");

  set("commerce", `
${essentiel([
  "Les <b>mercantilistes</b> voyaient le commerce comme une rivalité, où il fallait exporter plus qu’importer pour accumuler de l’or. Smith et Ricardo ont montré que l’échange peut au contraire enrichir tous les partenaires, grâce à la division du travail et à l’<b>avantage comparatif</b>.",
  "Les pays qui se sont industrialisés tard, des États-Unis à la Corée du Sud, ont pourtant souvent protégé leurs industries naissantes. Le libre-échange profite à l’ensemble, mais il fait aussi des perdants, concentrés dans certains secteurs et certaines régions.",
  "Beaucoup croyaient le débat clos. Depuis les années 2010, le « choc chinois », les tensions géopolitiques et le retour des droits de douane américains l’ont rouvert."
])}
<h3>Le temps des marchands</h3>
<p>Comment mesurer la puissance d’un État ? Pour les mercantilistes, de <a href="#eco-mun">Thomas Mun</a> en Angleterre à Colbert en France, la réponse est simple : par son stock de métaux précieux, que le commerce extérieur permet d’accroître. Dans Le Trésor de l’Angleterre par le commerce extérieur, publié en 1664, Mun écrit que la règle est de vendre chaque année aux étrangers davantage que ce qu’on leur achète. La recette en découle. Il faut exporter des produits finis, importer des matières premières, protéger les manufactures et développer la marine.</p>
<p>Le commerce est alors pensé comme une rivalité, où ce que l’un gagne, l’autre le perd. Cette vision du monde accompagne la construction des grands États et des empires coloniaux, l’essor des compagnies à monopole comme la Compagnie des Indes orientales et les guerres commerciales entre l’Angleterre, la France et les Provinces-Unies.</p>
<h3>La critique classique</h3>
<p>Le problème, c’est que l’accumulation d’or se détruit elle-même, comme le montre David Hume en 1752. L’or qui afflue fait monter les prix intérieurs, ce qui freine les exportations, attire les importations et finit par faire repartir le métal.</p>
<p><a href="#eco-smith">Adam Smith</a>, lui, déplace la question. La richesse d’une nation n’est pas son stock d’or, mais le produit annuel de son travail. Or, en élargissant le marché, l’échange permet d’approfondir la <a href="#c-division-travail">division du travail</a> et d’accroître la productivité. Aucun chef de famille ne tente de faire lui-même ce qui lui coûterait plus cher que de l’acheter ; il est tout aussi absurde, écrit Smith, de fabriquer chez soi ce qu’on peut acheter moins cher ailleurs. Le mercantilisme est, pour lui, la doctrine de marchands qui ont su faire passer leur intérêt pour celui de la nation.</p>
<h3>L’avantage comparatif</h3>
<p>Mais que se passe-t-il quand un pays produit tout moins bien que son voisin ? En 1817, <a href="#eco-ricardo">Ricardo</a> répond avec l’<dfn data-g="avantage-comparatif">avantage comparatif</dfn>. Même si le Portugal produit drap et vin avec moins de travail que l’Angleterre, les deux pays gagnent à se spécialiser selon leurs coûts relatifs. Le résultat a de quoi surprendre, puisque même un pays moins productif en tout a toujours sa place dans l’échange (<a href="#labo" data-lab="2">le vérifier avec le simulateur</a>).</p>
${figRicardo}
<p>Samuelson racontera qu’un mathématicien l’avait un jour mis au défi de citer une proposition des sciences sociales à la fois vraie et non triviale. Sa réponse fut l’avantage comparatif. Sur le terrain politique, l’idée triomphe en 1846 avec l’abrogation des Corn Laws, qui supprime les droits de douane sur les céréales au Royaume-Uni. La mesure profite aux industriels et aux ouvriers, qui paient leur pain moins cher ; les propriétaires fonciers, eux, en font les frais.</p>
<h3>Le protectionnisme éducateur</h3>
<p>Les pays qui s’industrialisent après l’Angleterre se méfient pourtant de ce libre-échange qui convient si bien au premier arrivé. Alexander Hamilton aux États-Unis (1791), puis Friedrich List en Allemagne (1841), défendent une protection temporaire des industries naissantes, le temps qu’elles atteignent la taille et l’expérience de leurs concurrentes. List a une image frappante pour le dire. L’Angleterre, écrit-il, ressemble à celui qui, arrivé en haut, retire l’échelle pour empêcher les autres de monter. <a href="#eco-mill">John Stuart Mill</a> admet cet argument comme une exception légitime.</p>
<p>L’histoire lui donne en partie raison. Les États-Unis restent très protectionnistes tout au long du XIXe siècle, l’Allemagne protège son industrie à partir de 1879, et le Japon puis la Corée du Sud s’industrialisent après 1950 derrière des protections et avec un fort soutien de l’État.</p>
<p>La médaille a cependant son revers. Beaucoup d’autres pays, en Amérique latine notamment, ont protégé pendant des décennies des industries qui ne sont jamais devenues compétitives. La protection éducative ne réussit donc que si elle est temporaire et accompagnée d’une forte exigence d’exportation.</p>
<h3>Les années 1930 et la construction du libre-échange</h3>
<p>En 1930, les États-Unis adoptent le tarif Smoot-Hawley, qui relève fortement les droits de douane. Les autres pays répliquent. Entre 1929 et 1933, sous l’effet conjoint de la crise et de ces représailles, le commerce mondial s’effondre d’environ deux tiers en valeur. Même <a href="#eco-keynes">Keynes</a>, libre-échangiste dans sa jeunesse, change de ton. Il écrit en 1933 que les idées et l’art devraient être internationaux, mais que les biens devraient être produits chez soi « chaque fois que c’est raisonnablement possible ».</p>
<p>Après la guerre, vingt-trois pays tirent les leçons de cette période et signent en 1947 l’Accord général sur les tarifs douaniers et le commerce (GATT). Cycle de négociation après cycle de négociation, les droits de douane sur les produits industriels baissent, et l’Organisation mondiale du commerce (OMC) naît en 1995. L’entrée de la Chine à l’OMC en 2001 marque l’apogée de cette mondialisation.</p>
<h3>Qui gagne, qui perd</h3>
<p>Si le pays gagne à l’échange, tous ses habitants y gagnent-ils aussi ? Au XXe siècle, les Suédois Eli Heckscher et Bertil Ohlin expliquent le commerce par les dotations en facteurs, chaque pays exportant les biens qui utilisent intensivement ce dont il dispose en abondance, terres, capital ou main-d’œuvre qualifiée. En 1941, <a href="#eco-samuelson">Samuelson</a> en tire avec Wolfgang Stolper une conséquence politique. L’ouverture profite au facteur abondant et nuit au facteur rare. Autrement dit, même quand le pays gagne dans son ensemble, une partie de sa population y perd.</p>
${figGagnants}
<p>Tous les échanges ne font pourtant pas autant de perdants. <a href="#eco-krugman">Krugman</a> montre à partir de 1979 que les <a href="#c-rendements-croissants">rendements croissants</a> expliquent l’essentiel du commerce entre pays riches, qui échangent des produits semblables, par exemple des voitures contre des voitures. Ce commerce intra-branche fait moins de dégâts, car il ne supprime pas des secteurs entiers.</p>
<p>Il en va autrement du « choc chinois », dont David Autor, David Dorn et Gordon Hanson ont mesuré, depuis les années 2010, le prix payé par une partie des Américains. Les pertes d’emplois industriels liées aux importations chinoises ont été concentrées dans certaines régions, durables, et mal compensées. Ces régions ont connu une baisse des salaires, une hausse de la pauvreté et parfois une radicalisation politique.</p>
<p>Le retour des droits de douane américains en 2018, puis à grande échelle en 2025, a rouvert un débat que beaucoup croyaient clos. S’y ajoutent des inquiétudes géopolitiques, celles de dépendre d’un petit nombre de pays pour les matières premières critiques, les puces électroniques ou les médicaments.</p>
<h3>Les positions en présence</h3>
${table([
  ["Mercantilisme", "Le commerce est une rivalité ; il faut des excédents pour accumuler la richesse.", `<a href="#eco-mun">Mun</a>, Colbert`],
  ["Libre-échange classique", "L’échange enrichit tous les partenaires grâce à la spécialisation.", `<a href="#eco-smith">Smith</a>, <a href="#eco-ricardo">Ricardo</a>`],
  ["Protection éducatrice", "Les industries naissantes doivent être protégées temporairement.", `Hamilton, List, <a href="#eco-mill">Mill</a>`],
  ["Économie internationale moderne", "Le commerce est globalement bénéfique, mais il faut compenser les perdants.", `<a href="#eco-samuelson">Samuelson</a>, <a href="#eco-krugman">Krugman</a>`],
  ["Critiques contemporaines", "La mondialisation a eu des coûts locaux sous-estimés et crée des dépendances stratégiques.", "Autor, Rodrik"]
])}
${suisse("Une petite économie très ouverte", `
<p>La Suisse vit largement de ses échanges, puisque ses exportations de biens et de services représentent plus des deux tiers de son produit intérieur brut. Elle est liée à l’Union européenne, son premier partenaire, par un accord de libre-échange de 1972 et par les accords bilatéraux conclus à partir de 1999. En 2014, elle devient l’un des premiers pays européens à appliquer un accord de libre-échange avec la Chine. Depuis le 1er janvier 2024, elle a même supprimé unilatéralement ses droits de douane sur les produits industriels.</p>
<p>Elle n’est pourtant pas libre-échangiste en tout. Son agriculture est l’une des plus protégées du monde, par des droits de douane élevés et des subventions, au nom de la sécurité alimentaire, de l’entretien des paysages et du soutien aux régions de montagne.</p>
<p>L’année 2025 lui rappelle aussi sa fragilité. En août, les États-Unis imposent des droits de douane de 39 % sur de nombreux produits suisses, l’un des taux les plus élevés appliqués à un pays développé, ce qui frappe notamment l’horlogerie et les machines. Une déclaration d’intention de novembre 2025 les ramène à 15 %. En février 2026, la Cour suprême américaine juge que la loi invoquée n’autorisait pas ces droits. Ils sont remplacés par une surtaxe temporaire de 10 %, puis, depuis juillet 2026, par des droits qui portent la charge totale à 12,5 % au plus (état en décembre 2026). Une petite économie ouverte dépend ainsi de règles du commerce mondial qu’elle ne peut pas fixer seule.</p>`)}
<h3>Sources</h3>
<ul class="sources-dossier">
<li>Thomas Mun, England’s Treasure by Forraign Trade, 1664 ; David Hume, « Of the Balance of Trade », 1752 (${src("https://www.econlib.org/library/LFBooks/Hume/hmMPL.html", "lire")}).</li>
<li>Adam Smith, An Inquiry into the Nature and Causes of the Wealth of Nations, 1776 (${src("https://www.gutenberg.org/ebooks/3300", "lire")}) ; David Ricardo, On the Principles of Political Economy and Taxation, 1817 (${src("https://www.econlib.org/library/Ricardo/ricP.html", "lire")}).</li>
<li>Alexander Hamilton, Report on the Subject of Manufactures, 1791 ; Friedrich List, Das nationale System der politischen Ökonomie, 1841.</li>
<li>Département d’État des États-Unis, Office of the Historian, page sur le protectionnisme de l’entre-deux-guerres (${src("https://history.state.gov/milestones/1921-1936/protectionism", "lire")}) ; John Maynard Keynes, « National Self-Sufficiency », The Yale Review, 1933.</li>
<li>Organisation mondiale du commerce, « Les années GATT : de La Havane à Marrakech » (${src("https://www.wto.org/french/thewto_f/whatis_f/tif_f/fact4_f.htm", "lire")}) et fiche sur la Chine, membre depuis 2001 (${src("https://www.wto.org/french/thewto_f/countries_f/china_f.htm", "lire")}).</li>
<li>Wolfgang Stolper et Paul Samuelson, « Protection and Real Wages », The Review of Economic Studies, 1941 (${src("https://doi.org/10.2307/2967638", "lire")}).</li>
<li>Paul Krugman, « Increasing returns, monopolistic competition, and international trade », Journal of International Economics, 1979 (${src("https://doi.org/10.1016/0022-1996(79)90017-5", "lire")}).</li>
<li>David Autor, David Dorn et Gordon Hanson, « The China Syndrome », American Economic Review, 2013 (${src("https://doi.org/10.1257/aer.103.6.2121", "lire")}), et « The China Shock », Annual Review of Economics, 2016 (${src("https://doi.org/10.1146/annurev-economics-080315-015041", "lire")}).</li>
<li>Secrétariat d’État à l’économie, « Suppression des droits de douane sur les produits industriels » (${src("https://www.seco.admin.ch/fr/suppression-droits-de-douane-produits-industriels", "lire")}).</li>
<li>Secrétariat d’État à l’économie, page sur les relations commerciales entre la Suisse et les États-Unis (${src("https://www.seco.admin.ch/fr/relations-commerciales-usa-ch", "lire")}) ; Conseil fédéral, communiqué sur l’abaissement des droits de douane américains à 15 % (${src("https://www.admin.ch/fr/newnsb/L6leIAwrwS1PWKnVDYNOY", "lire")}).</li>
</ul>

${retenir([
  "Pour les mercantilistes, le commerce est une rivalité ; pour Smith et Ricardo, il enrichit tous les partenaires.",
  "L’avantage comparatif montre qu’un pays moins productif en tout gagne quand même à échanger.",
  "Le libre-échange fait des gagnants et des perdants. Reste à savoir si les seconds sont compensés.",
  "Le protectionnisme peut aider des industries naissantes, mais les guerres commerciales des années 1930 ont montré ses dangers."
], `<a href="#c-avantage-comparatif">avantage comparatif</a>, <a href="#c-division-travail">division du travail</a>, <a href="#c-rendements-croissants">rendements croissants</a>, le <a href="#labo" data-lab="2">simulateur de l’avantage comparatif</a> et les portraits de <a href="#eco-ricardo">Ricardo</a>, <a href="#eco-mun">Mun</a> et <a href="#eco-krugman">Krugman</a>.`)}`);

  /* =====================================================================
     LES INÉGALITÉS
     ===================================================================== */
  const figLorenz = fig(300, (() => {
    const X = (p) => 120 + p * 220, Y = (v) => 260 - v * 220;
    const pts = []; for (let p = 0; p <= 1.0001; p += 0.05) pts.push(`${X(p).toFixed(1)},${Y(Math.pow(p, 2.2)).toFixed(1)}`);
    let s = `<text x="20" y="24" ${T}>La courbe de Lorenz et le coefficient de Gini</text>`;
    s += `<line x1="120" y1="40" x2="120" y2="260" style="stroke:var(--line); stroke-width:1.5"/><line x1="120" y1="260" x2="340" y2="260" style="stroke:var(--line); stroke-width:1.5"/>`;
    s += `<polygon points="${pts.join(" ")}" style="fill:color-mix(in srgb, var(--gold) 22%, transparent); stroke:none"/>`;
    s += `<path d="M120,260 L340,40" style="fill:none; stroke:var(--ink-soft); stroke-width:1.5; stroke-dasharray:5 4"/>`;
    s += `<polyline points="${pts.join(" ")}" style="fill:none; stroke:var(--serial); stroke-width:2.5"/>`;
    s += `<text x="112" y="44" text-anchor="end" ${M}>100 %</text><text x="112" y="264" text-anchor="end" ${M}>0</text><text x="340" y="280" text-anchor="middle" ${M}>100 %</text>`;
    s += `<text x="116" y="296" ${M}>part de la population, des plus pauvres aux plus riches</text>`;
    s += `<text x="372" y="70" style="fill:var(--ink-soft); font:700 12px Geist, sans-serif">Diagonale : égalité parfaite</text>`;
    s += `<text x="372" y="88" ${S}>chacun reçoit la même part du revenu</text>`;
    s += `<text x="372" y="134" style="fill:var(--serial); font:700 12px Geist, sans-serif">Courbe de Lorenz</text>`;
    s += `<text x="372" y="152" ${S}>les 50 % les plus pauvres reçoivent</text><text x="372" y="168" ${S}>ici environ 22 % du revenu</text>`;
    s += `<text x="372" y="214" style="fill:var(--gold); font:700 12px Geist, sans-serif">Coefficient de Gini</text>`;
    s += `<text x="372" y="232" ${S}>surface colorée rapportée au triangle :</text><text x="372" y="248" ${S}>de 0 (égalité) à 1 (une personne a tout)</text>`;
    return s;
  })(), "Exemple schématique. Plus la courbe s’éloigne de la diagonale, plus la répartition est inégale. Le coefficient de Gini du revenu disponible, après impôts et prestations, est d’environ 0,25 dans les pays nordiques, 0,30 en Suisse, 0,39 aux États-Unis et dépasse 0,50 en Afrique du Sud ou au Brésil.", "Courbe de Lorenz avec la diagonale d’égalité");

  const figKuznets = fig(270, (() => {
    const X = (a) => 80 + (a - 1900) * 4.8;
    let s = `<text x="20" y="24" ${T}>Deux récits de l’évolution des inégalités dans les pays riches (schéma)</text>`;
    s += `<line x1="70" y1="40" x2="70" y2="220" style="stroke:var(--line); stroke-width:1.5"/><line x1="70" y1="220" x2="600" y2="220" style="stroke:var(--line); stroke-width:1.5"/>`;
    s += `<text x="78" y="44" ${M}>inégalités</text>`;
    [1900, 1950, 2000].forEach((a) => { s += `<text x="${X(a)}" y="238" text-anchor="middle" ${M}>${a}</text>`; });
    s += `<path d="M${X(1900)},150 C${X(1930)},70 ${X(1950)},70 ${X(1990)},190 L${X(2020)},205" style="fill:none; stroke:var(--note); stroke-width:2.5; stroke-dasharray:7 5"/>`;
    s += `<path d="M${X(1900)},70 C${X(1925)},75 ${X(1940)},175 ${X(1960)},180 C${X(1975)},182 ${X(1985)},175 ${X(2020)},95" style="fill:none; stroke:var(--serial); stroke-width:2.5"/>`;
    s += `<text x="${X(1931)}" y="58" style="fill:var(--note); font:700 12px Geist, sans-serif">Kuznets (1955) : la croissance finit par réduire les inégalités</text>`;
    s += `<text x="${X(2008)}" y="80" text-anchor="end" style="fill:var(--serial); font:700 12px Geist, sans-serif">Séries fiscales : courbe en U</text>`;
    return s;
  })(), "Schéma sans échelle. Simon Kuznets disposait de données allant jusqu’aux années 1950, qui montraient une baisse des inégalités. Les séries reconstituées depuis les années 2000 par Piketty, Saez et Atkinson montrent que cette baisse a été suivie d’une remontée depuis 1980 : elle n’était pas le produit naturel du développement.", "Comparaison de la courbe de Kuznets et de la courbe en U");

  set("inegalites", `
${essentiel([
  "Pour les classiques, l’économie est d’abord une question de répartition du produit entre salaires, profits et rentes. Au XXe siècle, cette question passe au second plan, avec l’idée que la croissance finirait par réduire les inégalités (Kuznets).",
  "Le débat est aussi moral. Pour Rawls, les inégalités ne sont justes que si elles profitent aux plus défavorisés ; pour Hayek, la « justice sociale » n’a pas de sens dans une économie de marché ; pour Sen, il faut se demander « l’égalité de quoi ? ».",
  "Depuis les années 2000, les données fiscales ont montré une forte remontée des inégalités depuis 1980, surtout aux États-Unis. Ses causes et ses effets sur la croissance font débat."
])}
<h3>La répartition au cœur de l’économie classique</h3>
<p>Pour les classiques, l’économie est d’abord une affaire de partage entre classes sociales. <a href="#eco-smith">Smith</a> observe que les maîtres s’entendent pour contenir les salaires, alors que les ouvriers n’ont pas le droit de se coaliser. Il juge qu’aucune société ne peut être florissante et heureuse si la plupart de ses membres sont pauvres et misérables.</p>
<p><a href="#eco-ricardo">Ricardo</a> écrit en 1817 que déterminer les lois qui règlent la répartition est « le principal problème de l’économie politique ». Il analyse le partage du produit entre <a href="#c-rente">rente</a>, profit et salaire, et sa prédiction n’a rien de rassurant pour les industriels : à mesure qu’il faudra cultiver des terres moins fertiles, la rente des propriétaires fonciers grandira aux dépens des profits.</p>
<p>Peut-on y changer quelque chose ? En 1848, <a href="#eco-mill">John Stuart Mill</a> trace une ligne de partage. Les lois de la production s’imposent comme des lois physiques ; la répartition, elle, relève des institutions humaines, et peut donc être réformée par l’impôt sur les héritages, l’éducation ou les coopératives. <a href="#eco-marx">Marx</a> va beaucoup plus loin. Il fait de l’exploitation, c’est-à-dire l’appropriation de la <a href="#c-plus-value">plus-value</a> par les capitalistes, le ressort même du système, et annonce une polarisation croissante entre une bourgeoisie de plus en plus riche et un prolétariat de plus en plus nombreux.</p>
<h3>Mesurer les inégalités</h3>
<p>Encore faut-il pouvoir mesurer les inégalités. Au début du XXe siècle, les statisticiens s’en donnent les outils. L’Américain Max Lorenz propose en 1905 une courbe qui représente la part du revenu reçue par chaque fraction de la population, et l’Italien Corrado Gini en tire en 1912 un indicateur unique, le coefficient qui porte son nom. On utilise aussi des rapports simples, comme le revenu des 10 % les plus riches divisé par celui des 10 % les plus pauvres, ou la part du revenu reçue par le 1 % le plus aisé.</p>
${figLorenz}
<p>Attention toutefois, car tous ces chiffres ne mesurent pas la même chose. Il faut distinguer les inégalités de revenus de celles de patrimoines, toujours beaucoup plus fortes, et les inégalités avant et après impôts et prestations sociales.</p>
<p>Il faut aussi distinguer les inégalités à l’intérieur des pays et entre les pays. Depuis 1980, les premières ont souvent augmenté ; les secondes, elles, ont diminué avec l’essor de la Chine et de l’Inde. L’économiste Branko Milanović l’a résumé par sa « courbe de l’éléphant ». Entre 1988 et 2008, les classes moyennes asiatiques et les plus riches du monde ont vu leurs revenus progresser fortement, tandis que les classes moyennes et populaires des pays riches stagnaient.</p>
<h3>Une loi naturelle ?</h3>
<p>À la fin du XIXe siècle, à Lausanne, <a href="#eco-pareto">Pareto</a> fait une observation troublante. Dans tous les pays et à toutes les époques qu’il étudie, la distribution des hauts revenus suit une même loi mathématique. Il en conclut que les réformes y changent peu. Son critère d’<dfn data-g="optimum-pareto">optimum</dfn>, qui écarte toute comparaison entre individus, permet en outre à l’économie du bien-être de se tenir à distance de la question de l’équité. Une situation peut en effet être efficace au sens de Pareto, et pourtant très inégale.</p>
<p>En 1955, Simon Kuznets avance une hypothèse plus optimiste. Les inégalités augmenteraient dans les premières phases de l’industrialisation, quand une partie de la population quitte l’agriculture pour des emplois mieux payés. Elles diminueraient ensuite, quand la majorité a rejoint les secteurs modernes et que l’éducation se diffuse (<a href="#c-courbe-kuznets">voir courbe de Kuznets</a>). La croissance finirait donc par résoudre le problème qu’elle a créé. Kuznets lui-même présentait son hypothèse avec prudence, mais elle devient pendant des décennies une sorte de loi.</p>
<h3>Le dilemme entre égalité et efficacité ?</h3>
<p>Et si réduire les inégalités coûtait de la richesse ? En 1975, l’économiste américain Arthur Okun publie Égalité et efficacité : le grand compromis, où il compare la redistribution à un « seau percé ». Quand on transfère de l’argent des riches vers les pauvres, une partie se perd en route, à cause des coûts administratifs et de la baisse des incitations à travailler et à investir. Toute la question est alors de savoir quelle perte on accepte pour gagner en égalité.</p>
<p>Des travaux plus récents nuancent ce dilemme. Des études du Fonds monétaire international, à partir de 2014, suggèrent que des inégalités élevées peuvent au contraire freiner la croissance, en empêchant les enfants des familles modestes d’accéder à l’éducation, en fragilisant la demande ou en favorisant l’endettement et l’instabilité politique.</p>
<p>Les données de l’économiste Miles Corak ont par ailleurs donné la « courbe de Gatsby le Magnifique », ainsi baptisée par Alan Krueger en 2012. Elle montre que les pays les plus inégaux sont aussi ceux où la position sociale se transmet le plus d’une génération à l’autre.</p>
<h3>Justice sociale ou mirage ?</h3>
<p>Quelles règles choisirait-on si l’on ignorait la place que l’on occupera dans la société ? C’est l’expérience de pensée que propose en 1971 le philosophe John Rawls, dans sa Théorie de la justice. Derrière ce « voile d’ignorance », pense-t-il, des personnes raisonnables n’accepteraient les inégalités que si elles profitent aux plus défavorisés.</p>
<p><a href="#eco-hayek">Hayek</a> conteste, lui, l’idée même de justice sociale. Dans un ordre de marché, la répartition résulte de décisions dont aucune ne vise un résultat d’ensemble. Parler de justice sociale à son propos n’aurait donc pas plus de sens que de parler de la justice du climat. Robert Nozick ajoute qu’une répartition est juste si elle résulte d’échanges libres à partir de possessions légitimes, quelle qu’en soit la forme.</p>
<p><a href="#eco-sen">Amartya Sen</a> déplace le débat avec une question simple en apparence, « l’égalité de quoi ? ». Pour lui, ce qui importe n’est pas le revenu en lui-même, mais les <dfn data-g="capabilites">capabilités</dfn>, c’est-à-dire ce que chacun est réellement en mesure d’être et de faire. Une personne handicapée, par exemple, a besoin de plus de ressources qu’une autre pour atteindre les mêmes libertés.</p>
<h3>Le retour des données</h3>
<p>À partir des années 2000, <a href="#eco-piketty">Thomas Piketty</a>, Emmanuel Saez, Anthony Atkinson et leurs collègues plongent dans les archives fiscales pour reconstituer des séries de revenus et de patrimoines sur un siècle. Le résultat dessine une courbe en U. Forte à la Belle Époque, la concentration se réduit brutalement entre 1914 et 1945 sous l’effet des guerres, de l’inflation et de l’impôt progressif, avant de remonter depuis 1980, de façon très marquée aux États-Unis.</p>
<p>Piketty en propose une explication. Lorsque <dfn data-g="r-g">r > g</dfn>, autrement dit quand le rendement du capital dépasse la croissance de l’économie, les patrimoines hérités dominent. Vue sous cet angle, la courbe de Kuznets apparaît comme le produit d’une période exceptionnelle.</p>
${figKuznets}
<p>Ces travaux sont cependant discutés. La hausse du capital tient beaucoup au logement, et <a href="#eco-acemoglu">Daron Acemoglu</a> et James Robinson contestent que r > g soit une loi générale. Pour eux, ce sont les <a href="#c-institutions-inclusives">institutions</a> qui déterminent si la richesse se transforme en pouvoir politique et verrouille la société. Acemoglu insiste aussi sur la direction du progrès technique, qui peut accroître ou réduire la part des travailleurs (<a href="#controverses" data-debat="acemoglu-schumpeter">voir son débat avec Schumpeter</a>).</p>
<p>La hausse récente reçoit encore d’autres explications, comme le progrès technique favorable aux plus qualifiés, la mondialisation, l’affaiblissement des syndicats, la baisse des impôts sur les hauts revenus, et les marchés où « le gagnant rafle tout ». <a href="#eco-duflo">Esther Duflo</a>, enfin, rappelle qu’au-delà des grandes tendances, la pauvreté se combat aussi par des politiques précises dont on peut mesurer l’effet.</p>
<h3>Les positions en présence</h3>
${table([
  ["Économie classique", "La répartition entre classes est le problème central de l’économie.", `<a href="#eco-ricardo">Ricardo</a>, <a href="#eco-mill">Mill</a>`],
  ["Marxisme", "Les inégalités naissent de l’exploitation et s’aggravent avec l’accumulation.", `<a href="#eco-marx">Marx</a>`],
  ["Optimisme de la croissance", "Les inégalités reculent naturellement avec le développement.", "Kuznets"],
  ["Libéralisme", "La justice tient aux règles et aux échanges libres, pas aux résultats.", `<a href="#eco-hayek">Hayek</a>, Nozick`],
  ["Égalitarisme libéral et capabilités", "Les inégalités doivent profiter aux plus défavorisés ; il faut égaliser les libertés réelles.", `Rawls, <a href="#eco-sen">Sen</a>`],
  ["Nouvelle économie des inégalités", "Les inégalités dépendent de l’impôt, des institutions et du poids du patrimoine.", `<a href="#eco-piketty">Piketty</a>, Saez, <a href="#eco-acemoglu">Acemoglu</a>`]
])}
${suisse("Peu d’inégalités de revenus, beaucoup d’inégalités de patrimoine", `
<p>Mesurées par le coefficient de Gini du revenu disponible, les inégalités de revenus en Suisse sont proches de la moyenne européenne, autour de 0,30, et ont relativement peu varié depuis plusieurs décennies, selon les travaux de Reto Föllmi et Isabel Martínez. Le tableau change pour le patrimoine, qui y est l’un des plus concentrés d’Europe, notamment à cause des héritages et des grandes fortunes familiales.</p>
<p>Les Suisses ont souvent eu leur mot à dire sur ces questions, dans les urnes. En 2013, l’initiative « 1:12 », qui voulait limiter le salaire le plus élevé d’une entreprise à douze fois le plus bas, est rejetée par environ 65 % des votants. En 2014, un salaire minimum national de 4 000 francs par mois l’est par environ 76 %.</p>
<p>D’autres mesures passent pourtant. Plusieurs cantons ont adopté leur propre salaire minimum, Neuchâtel en premier en 2017, puis Genève en 2020, avec l’un des montants les plus élevés du monde. En 2024, les votants acceptent une 13e rente de l’AVS, contre l’avis du Conseil fédéral. Ces votes montrent une préférence pour des mesures ciblées plutôt que pour des plafonds généraux.</p>`)}
<h3>Sources</h3>
<ul class="sources-dossier">
<li>David Ricardo, On the Principles of Political Economy and Taxation, 1817 (${src("https://www.econlib.org/library/Ricardo/ricP.html", "lire")}) ; John Stuart Mill, Principles of Political Economy, 1848 (${src("https://www.gutenberg.org/ebooks/30107", "lire")}).</li>
<li>Simon Kuznets, « Economic Growth and Income Inequality », American Economic Review, 1955 ; Arthur Okun, Equality and Efficiency: The Big Tradeoff, 1975.</li>
<li>John Rawls, A Theory of Justice, 1971 (${src("https://plato.stanford.edu/entries/rawls/", "présentation dans la Stanford Encyclopedia of Philosophy")}) ; Robert Nozick, Anarchy, State, and Utopia, 1974 ; Friedrich Hayek, The Mirage of Social Justice, 1976.</li>
<li>Amartya Sen, « Equality of What? », conférence Tanner, 1979.</li>
<li>Thomas Piketty et Emmanuel Saez, « Income Inequality in the United States, 1913-1998 », The Quarterly Journal of Economics, 2003 (${src("https://doi.org/10.1162/00335530360535135", "lire")}) ; Thomas Piketty, Le Capital au XXIe siècle, 2013.</li>
<li>Christoph Lakner et Branko Milanović, « Global Income Distribution: From the Fall of the Berlin Wall to the Great Recession », The World Bank Economic Review, 2015 (${src("https://doi.org/10.1093/wber/lhv039", "lire")}).</li>
<li>Miles Corak, « Income Inequality, Equality of Opportunity, and Intergenerational Mobility », Journal of Economic Perspectives, 2013 (${src("https://doi.org/10.1257/jep.27.3.79", "lire")}) ; Alan Krueger, discours de janvier 2012 (${src("https://obamawhitehouse.archives.gov/sites/default/files/krueger_cap_speech_final_remarks.pdf", "lire")}).</li>
<li>Jonathan Ostry, Andrew Berg et Charalambos Tsangarides, « Redistribution, Inequality, and Growth », Fonds monétaire international, 2014 (${src("https://doi.org/10.5089/9781484352076.006", "lire")}).</li>
<li>Daron Acemoglu et James Robinson, « The Rise and Decline of General Laws of Capitalism », Journal of Economic Perspectives, 2015 (${src("https://doi.org/10.1257/jep.29.1.3", "lire")}) ; Matthew Rognlie, « Deciphering the Fall and Rise in the Net Capital Share », Brookings Papers on Economic Activity (${src("https://doi.org/10.1353/eca.2016.0002", "lire")}).</li>
<li>Reto Föllmi et Isabel Martínez, « Volatile Top Income Shares in Switzerland? », The Review of Economics and Statistics, 2017 (${src("https://doi.org/10.1162/rest_a_00644", "lire")}) ; World Inequality Database, page sur la Suisse (${src("https://wid.world/country/switzerland/", "lire")}).</li>
<li>Swissvotes, votations du 24 novembre 2013 sur l’initiative 1:12 (${src("https://swissvotes.ch/vote/575.00", "résultats, en allemand")}), du 18 mai 2014 sur le salaire minimum (${src("https://swissvotes.ch/vote/583.00", "résultats, en allemand")}) et du 3 mars 2024 sur la 13e rente (${src("https://swissvotes.ch/vote/665.00", "résultats, en allemand")}).</li>
</ul>

${retenir([
  "Pour les classiques, la répartition est le problème central de l’économie ; elle a pourtant été longtemps négligée ensuite.",
  "On mesure les inégalités avec la courbe de Lorenz, le coefficient de Gini ou la part des plus riches, en prenant soin de distinguer revenus et patrimoines.",
  "L’idée que la croissance réduit naturellement les inégalités (Kuznets) a été contredite par leur remontée depuis 1980.",
  "Le débat est autant moral qu’économique. Faut-il juger les résultats, les règles ou les libertés réelles ?"
], `<a href="#c-courbe-kuznets">courbe de Kuznets</a>, <a href="#c-r-g">r > g</a>, <a href="#c-capabilites">capabilités</a>, <a href="#c-optimum-pareto">optimum de Pareto</a>, <a href="#c-rente">rente</a>, et les portraits de <a href="#eco-piketty">Piketty</a>, <a href="#eco-sen">Sen</a> et <a href="#eco-hayek">Hayek</a>.`)}`);

  /* =====================================================================
     L’ÉTAT
     ===================================================================== */
  const figDepenses = fig(290, (() => {
    const d = [[1870, 10.7], [1913, 13.1], [1920, 19.6], [1937, 23.8], [1960, 28.0], [1980, 43.1], [1990, 44.8], [1996, 45.6]];
    const X = (a) => 80 + (a - 1870) * 4.0, Y = (v) => 240 - v * 4.0;
    let s = `<text x="20" y="24" ${T}>Les dépenses publiques en % du PIB, moyenne des pays industrialisés</text>`;
    s += `<line x1="70" y1="40" x2="70" y2="240" style="stroke:var(--line); stroke-width:1.5"/><line x1="70" y1="240" x2="600" y2="240" style="stroke:var(--line); stroke-width:1.5"/>`;
    [10, 20, 30, 40].forEach((v) => { s += `<line x1="70" y1="${Y(v)}" x2="600" y2="${Y(v)}" style="stroke:var(--line); stroke-width:0.6; stroke-dasharray:3 4"/><text x="62" y="${Y(v) + 4}" text-anchor="end" ${M}>${v} %</text>`; });
    [1870, 1913, 1937, 1960, 1980, 1996].forEach((a) => { s += `<text x="${X(a)}" y="258" text-anchor="middle" ${M}>${a}</text>`; });
    s += `<polyline points="${d.map(([a, v]) => `${X(a)},${Y(v)}`).join(" ")}" style="fill:none; stroke:var(--plum); stroke-width:2.5"/>`;
    d.forEach(([a, v]) => { s += `<circle cx="${X(a)}" cy="${Y(v)}" r="4" style="fill:var(--plum)"/>`; });
    s += `<text x="${X(1870) + 6}" y="${Y(10.7) - 12}" style="fill:var(--plum); font:700 12px Geist, sans-serif">11 %</text>`;
    s += `<text x="${X(1996) - 4}" y="${Y(45.6) - 12}" text-anchor="end" style="fill:var(--plum); font:700 12px Geist, sans-serif">46 %</text>`;
    s += `<text x="${X(1925)}" y="${Y(36)}" ${S}>guerres, crise de 1929,</text><text x="${X(1925)}" y="${Y(36) + 16}" ${S}>État-providence après 1945</text>`;
    return s;
  })(), "D’après Vito Tanzi et Ludger Schuknecht, Public Spending in the 20th Century (2000), moyenne de dix-sept pays industrialisés. En un siècle, la part des dépenses publiques a plus que quadruplé, surtout à cause des retraites, de la santé, de l’éducation et des transferts sociaux. Elle varie aujourd’hui d’environ un tiers du PIB en Suisse à plus de la moitié en France.", "Graphique de la hausse des dépenses publiques de 1870 à 1996");

  const figDefaillances = fig(270, (() => {
    let s = `<text x="20" y="24" ${T}>Trois diagnostics, trois réponses</text>`;
    s += cards([
      ["Défaillances du marché", "Externalités, biens publics, monopoles, information inégale, chômage de masse. Réponse : taxes, régulation, services publics, relance.", "var(--note)"],
      ["Défaillances de l’État", "Information dispersée, intérêts particuliers, groupes de pression, bureaucratie. Réponse : règles simples, concurrence, décentralisation.", "var(--serial)"],
      ["Ni l’un ni l’autre", "Communautés d’usagers, coopératives, gouvernance à plusieurs niveaux. Réponse : laisser les usagers s’organiser.", "var(--gold)"]
    ], 190, 200, 44);
    return s;
  })(), "Les économistes ne débattent plus vraiment entre marché pur et État total, mais sur le diagnostic de chaque situation : qui échoue le moins, et à quel coût ? Le choix dépend du bien en question, de l’information disponible et de la qualité des institutions.", "Trois cartes : défaillances du marché, de l’État, et troisième voie");

  set("etat", `
${essentiel([
  "Depuis Smith, presque tous les économistes reconnaissent à l’État quelques grandes fonctions : défense, justice, infrastructures, éducation. C’est sur tout le reste que porte le désaccord.",
  "Au XXe siècle, on a d’abord identifié les <b>défaillances du marché</b> (externalités, biens publics, chômage), qui justifient l’intervention publique, puis les <b>défaillances de l’État</b> (manque d’information, intérêts particuliers), qui la limitent.",
  "Les dépenses publiques sont passées d’environ 10 % du PIB en 1870 à plus de 40 % dans les pays riches. Elinor Ostrom a cependant montré qu’il existe aussi des solutions qui ne relèvent ni du marché ni de l’État."
])}
<h3>Laisser faire, mais pas tout</h3>
<p>La formule « laissez faire, laissez passer », attribuée à l’intendant du commerce Vincent de Gournay, est popularisée par les physiocrates de <a href="#eco-quesnay">Quesnay</a>, qui réclament la liberté du commerce des grains contre les réglementations héritées de Colbert. On imagine souvent <a href="#eco-smith">Smith</a> sur la même ligne, sans nuance. Il assigne pourtant au souverain trois devoirs : la défense, la justice, et les ouvrages publics que nul intérêt privé ne financerait, comme les routes, les ponts ou l’instruction du peuple. Il se méfie d’ailleurs autant des marchands qui cherchent des monopoles que de l’État qui les leur accorde.</p>
<p>En 1848, <a href="#eco-mill">Mill</a> allonge la liste des exceptions, avec l’éducation des enfants, la protection des industries naissantes, la limitation du temps de travail et l’aide aux pauvres. Il pose certes le principe que le laisser-faire doit rester la règle, et que toute dérogation doit être justifiée par un bien important. L’État social, lui, naît quelques décennies plus tard. Dans les années 1880, l’Allemagne de Bismarck crée les premières assurances sociales obligatoires, contre la maladie en 1883, les accidents du travail en 1884, puis la vieillesse et l’invalidité en 1889.</p>
<h3>Les défaillances du marché</h3>
<p>Prenons la fumée d’une usine. Elle gêne tout le voisinage, et pourtant personne ne la paie. En 1920, Arthur Pigou, successeur de Marshall à Cambridge, montre que de telles <dfn data-g="externalite">externalités</dfn> justifient taxes et subventions. Le XXe siècle va ainsi formaliser, une à une, les raisons pour lesquelles le marché peut échouer.</p>
<p>En 1954, <a href="#eco-samuelson">Samuelson</a> définit les <dfn data-g="bien-public">biens publics</dfn>, comme la défense ou l’éclairage public, dont personne ne peut être exclu et que le marché ne peut pas fournir correctement. <a href="#eco-arrow">Kenneth Arrow</a> et George Akerlof montrent, eux, que l’<a href="#c-asymetrie-information">information inégale</a> entre acheteurs et vendeurs peut empêcher des marchés de fonctionner, celui de l’assurance santé par exemple.</p>
<p>Reste le chômage. <a href="#eco-keynes">Keynes</a> confie à l’État la stabilisation de l’activité, par la dépense publique et le <a href="#c-multiplicateur">multiplicateur</a>, et le rapport Beveridge de 1942 pose les bases de l’État-providence britannique, qui veut protéger chacun « du berceau à la tombe ». En 1958, <a href="#eco-galbraith">Galbraith</a> dénonce une société d’opulence privée et de misère publique, où les ménages s’offrent des voitures puissantes, mais roulent sur des routes mal entretenues.</p>
${figDepenses}
<h3>Les défaillances de l’État</h3>
<p>Mais l’État fait-il vraiment mieux que le marché ? Dès 1920, <a href="#eco-mises">Mises</a> soutient qu’une économie planifiée ne peut calculer rationnellement faute de prix. <a href="#eco-hayek">Hayek</a> élargit l’argument : la connaissance nécessaire est dispersée et ne peut être centralisée, et chaque intervention en appelle une autre. Dans La Route de la servitude (1944), il avertit que la planification économique menace les libertés politiques (<a href="#controverses" data-debat="keynes-hayek">voir son débat avec Keynes</a>).</p>
<p><a href="#eco-friedman">Friedman</a> défend, lui, des solutions de marché à des problèmes publics. L’impôt négatif remplacerait de nombreuses aides par une allocation versée aux bas revenus, et le chèque éducation permettrait aux familles de choisir leur école.</p>
<p>L’école du <a href="#c-choix-public">choix public</a> de James Buchanan, Nobel en 1986, applique aux hommes politiques et aux fonctionnaires l’hypothèse d’intérêt personnel qu’on applique aux entreprises. Vu sous cet angle, l’État n’a plus rien d’un planificateur bienveillant. Les élus cherchent à être réélus, les administrations à grandir, et les groupes de pression organisés obtiennent des avantages payés par tous. George Stigler ajoute que les régulateurs finissent souvent par être « capturés » par les entreprises qu’ils sont censés surveiller.</p>
<p>À partir des années 1980, ces idées inspirent les politiques de Margaret Thatcher et de Ronald Reagan, faites de privatisations, de déréglementation et de baisses d’impôts. La chute des économies planifiées d’Europe de l’Est en 1989-1991 semble confirmer les critiques de Mises et Hayek. Le balancier repart pourtant dans l’autre sens avec la crise de 2008 et la pandémie de 2020, quand les États interviennent à nouveau massivement.</p>
<h3>Ni le marché ni l’État</h3>
<p>Faut-il d’ailleurs toujours choisir entre les deux ? En 1968, Garrett Hardin affirme qu’une ressource commune est condamnée à la surexploitation, sauf à la privatiser ou à la confier à l’État. <a href="#eco-ostrom">Elinor Ostrom</a> lui oppose des centaines de cas où des usagers ont su s’organiser eux-mêmes pendant des siècles, des alpages de Törbel en Valais aux canaux d’irrigation de Valence (<a href="#controverses" data-debat="ostrom-hardin">voir leur débat</a>, <a href="#labo" data-lab="4">tenter l’expérience</a>). La gestion des <dfn data-g="biens-communs">biens communs</dfn> devient ainsi un troisième terme entre marché et État.</p>
${figDefaillances}
<p><a href="#eco-acemoglu">Daron Acemoglu</a> et James Robinson proposent en 2019 une autre manière de poser la question. Selon eux, la liberté et la prospérité s’épanouissent dans un « corridor étroit », où un État assez fort pour faire respecter la loi reste contrôlé par une société assez forte pour l’empêcher d’abuser de son pouvoir. Il ne s’agit alors plus seulement de savoir jusqu’où va l’État, mais qui le contrôle.</p>
<h3>Les débats d’aujourd’hui</h3>
<p>Plusieurs questions restent ouvertes, à commencer par celle de l’argent. Jusqu’où l’État peut-il s’endetter ? La dette d’aujourd’hui pèse-t-elle sur les générations futures, ou peut-elle financer des investissements utiles à tous (<a href="#c-equivalence-ricardienne">voir équivalence ricardienne</a>) ?</p>
<p>Faut-il par ailleurs une politique industrielle pour la transition énergétique et les technologies stratégiques, comme les États-Unis et l’Europe en ont relancé depuis 2020 ? L’économiste Mariana Mazzucato souligne le rôle de l’« État entrepreneur » dans des innovations comme Internet ou le GPS, financées d’abord par la recherche publique. Ses critiques lui rétorquent que l’État choisit souvent mal les gagnants.</p>
<p>Le vieillissement de la population pose enfin la question du financement des retraites et de la santé, qui représentent une part croissante des dépenses publiques dans tous les pays riches.</p>
<h3>Les positions en présence</h3>
${table([
  ["Libéralisme classique", "L’État assure la défense, la justice et quelques ouvrages publics ; le reste revient au marché.", `<a href="#eco-smith">Smith</a>, <a href="#eco-mill">Mill</a>`],
  ["Économie du bien-être et keynésianisme", "L’État corrige les défaillances du marché et stabilise l’activité.", `Pigou, <a href="#eco-keynes">Keynes</a>, <a href="#eco-samuelson">Samuelson</a>`],
  ["Critique de l’État", "L’État manque d’information et sert des intérêts particuliers ; il faut le limiter.", `<a href="#eco-hayek">Hayek</a>, <a href="#eco-friedman">Friedman</a>, Buchanan`],
  ["Institutionnalisme", "Les solutions dépendent des institutions ; les usagers peuvent gérer eux-mêmes certaines ressources.", `<a href="#eco-ostrom">Ostrom</a>, <a href="#eco-acemoglu">Acemoglu</a>`],
  ["État stratège", "L’État doit orienter l’innovation et la transition écologique.", `<a href="#eco-galbraith">Galbraith</a>, Mazzucato`]
])}
${suisse("Un État plus léger, partagé et contrôlé par les citoyens", `
<p>Les dépenses publiques de la Suisse, Confédération, cantons, communes et assurances sociales comprises, représentent environ un tiers du PIB, nettement moins que la moyenne de l’Union européenne. Comment l’expliquer ? Par le fédéralisme d’abord, qui répartit les tâches entre la Confédération, vingt-six cantons et plus de deux mille communes, lesquels fixent une grande partie de leurs impôts et se font concurrence. Par la démocratie directe ensuite, qui permet aux citoyens de refuser des dépenses ou des impôts nouveaux par référendum.</p>
<p>En 2001, 85 % des votants acceptent le « frein à l’endettement », qui oblige la Confédération à équilibrer son budget sur l’ensemble du cycle conjoncturel, en clair à compenser les déficits des mauvaises années par les excédents des bonnes. Appliqué depuis 2003, il a accompagné une forte baisse de la dette fédérale jusqu’à la pandémie de 2020.</p>
<p>Certaines tâches sociales sont aussi confiées à des acteurs privés, sous contrainte légale. L’assurance maladie, obligatoire depuis 1996, est gérée par des caisses privées, et la prévoyance professionnelle, le deuxième pilier, par des caisses de pension. La Suisse illustre ainsi une voie intermédiaire, avec un État moins dépensier, mais des obligations légales fortes et un contrôle citoyen étroit.</p>`)}
<h3>Sources</h3>
<ul class="sources-dossier">
<li>Adam Smith, An Inquiry into the Nature and Causes of the Wealth of Nations, livre V, 1776 (${src("https://www.gutenberg.org/ebooks/3300", "lire")}) ; John Stuart Mill, Principles of Political Economy, livre V, 1848 (${src("https://www.gutenberg.org/ebooks/30107", "lire")}).</li>
<li>Arthur Cecil Pigou, The Economics of Welfare, 1920 ; William Beveridge, Social Insurance and Allied Services, 1942 ; John Kenneth Galbraith, The Affluent Society, 1958.</li>
<li>Paul Samuelson, « The Pure Theory of Public Expenditure », The Review of Economics and Statistics, 1954 (${src("https://doi.org/10.2307/1925895", "lire")}).</li>
<li>Kenneth Arrow, « Uncertainty and the Welfare Economics of Medical Care », American Economic Review, 1963 ; George Akerlof, « The Market for “Lemons” », The Quarterly Journal of Economics, 1970 (${src("https://doi.org/10.2307/1879431", "lire")}).</li>
<li>Friedrich Hayek, The Road to Serfdom, 1944 ; Milton Friedman, Capitalism and Freedom, 1962.</li>
<li>George Stigler, « The Theory of Economic Regulation », The Bell Journal of Economics and Management Science, 1971 (${src("https://doi.org/10.2307/3003160", "lire")}) ; Fondation Nobel, communiqué du prix d’économie 1986, James Buchanan (${src("https://www.nobelprize.org/prizes/economic-sciences/1986/press-release/", "lire")}).</li>
<li>Garrett Hardin, « The Tragedy of the Commons », Science, 1968 (${src("https://doi.org/10.1126/science.162.3859.1243", "lire")}) ; Elinor Ostrom, Governing the Commons, 1990, et conférence Nobel, 2009 (${src("https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/lecture/", "lire")}).</li>
<li>Daron Acemoglu et James Robinson, The Narrow Corridor, 2019 ; Mariana Mazzucato, The Entrepreneurial State, 2013.</li>
<li>Administration fédérale des finances, Compte d’État 2025, tome 1A (${src("https://www.efv.admin.ch/dam/fr/sd-web/0mttV95c1rEl/SR%20-%20Band%20Ia%20Message%20FR.pdf", "lire")}) ; Our World in Data, « Government Spending » (${src("https://ourworldindata.org/government-spending", "lire")}).</li>
<li>Assemblée fédérale, « Instruments de gestion budgétaire », dont le frein à l’endettement (${src("https://www.parlament.ch/fr/%C3%BCber-das-parlament/portrait-du-parlement/attributions-assemblee-federale/finances/instruments-de-gestion-budg%C3%A9taire", "lire")}) ; Swissvotes, votation du 2 décembre 2001 (${src("https://swissvotes.ch/vote/480.00", "résultats, en allemand")}).</li>
</ul>

${retenir([
  "Depuis Smith, l’État a des fonctions reconnues. Le débat porte sur leur étendue.",
  "Les défaillances du marché justifient l’intervention publique ; les défaillances de l’État en montrent les limites.",
  "La part des dépenses publiques a été multipliée par quatre en un siècle dans les pays riches.",
  "Entre marché et État, Ostrom a montré que des communautés peuvent gérer elles-mêmes certaines ressources."
], `<a href="#c-externalite">externalités</a>, <a href="#c-bien-public">biens publics</a>, <a href="#c-biens-communs">biens communs</a>, <a href="#c-choix-public">choix public</a>, <a href="#c-asymetrie-information">asymétrie d’information</a>, et les portraits de <a href="#eco-keynes">Keynes</a>, <a href="#eco-hayek">Hayek</a> et <a href="#eco-ostrom">Ostrom</a>.`)}`);
})();
