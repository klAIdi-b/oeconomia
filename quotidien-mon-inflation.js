/* Œconomia, l’économie du quotidien : mon inflation à moi, l’indice officiel et mon propre panier (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »).
   Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (pondérations de l’IPC 2026, inflation 2025, indice des primes). */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  OEC.calculs = OEC.calculs || {};
  /* Inflation personnelle = moyenne des hausses de prix pondérée par les parts du budget.
     Pondérations officielles : panier de l’IPC 2026 (OFS), regroupé en six postes. Hausses de prix : exemple fictif. */
  OEC.calculs.panier = (el) => {
    const P = [["Logement et énergie", 25.6, 3], ["Santé", 17.4, 0], ["Transports", 10.7, -4], ["Alimentation et boissons", 10.3, 0], ["Loisirs et culture", 7.5, 0], ["Tout le reste", 28.5, 0]];
    el.innerHTML = `<p class="vq-t">Calculer son inflation personnelle</p>
      <p class="vq-msg">Les parts de départ sont celles du panier officiel 2026. Les hausses de prix sont celles de l’exemple fictif du texte. Modifier les deux colonnes pour décrire un autre ménage.</p>
      <div class="vq-panier"><label class="tete"><span>Poste</span><span>Part du budget (%)</span><span>Hausse des prix (%)</span></label>
      ${P.map(([n, w, h], k) => `<label><span>${n}</span><input type="number" step="0.1" min="0" max="100" value="${w}" data-w="${k}" aria-label="Part du budget, ${n}"><input type="number" step="0.5" min="-50" max="50" value="${h}" data-h="${k}" aria-label="Hausse des prix, ${n}"></label>`).join("")}</div>
      <div class="res" aria-live="polite"><div><small>Panier officiel, mêmes hausses</small><b id="vqiO"></b></div><div><small>Avec ce budget</small><b id="vqiM"></b></div></div>
      <p class="vq-msg" id="vqiMsg"></p>`;
    const maj = () => {
      const w = P.map((x, k) => Math.max(0, +el.querySelector(`[data-w="${k}"]`).value || 0)), h = P.map((x, k) => +el.querySelector(`[data-h="${k}"]`).value || 0);
      const sw = w.reduce((a, b) => a + b, 0), off = P.reduce((a, x, k) => a + x[1] * h[k], 0) / 100, moi = sw ? w.reduce((a, x, k) => a + x * h[k], 0) / sw : 0;
      el.querySelector("#vqiO").textContent = off.toFixed(2).replace(".", ",") + " %"; el.querySelector("#vqiM").textContent = moi.toFixed(2).replace(".", ",") + " %";
      el.querySelector("#vqiMsg").textContent = (Math.abs(sw - 100) > 0.5 ? `Les parts totalisent ${sw.toFixed(1).replace(".", ",")} %. Le calcul les ramène à 100. ` : "") +
        (Math.abs(moi - off) < 0.1 ? "Ce budget ressemble au panier moyen. Son inflation est presque la même que l’inflation officielle." : moi > off ? "Ce ménage subit une inflation plus forte que la moyenne, parce qu’il dépense davantage pour les postes dont les prix montent le plus." : "Ce ménage subit une inflation plus faible que la moyenne, parce que les postes dont les prix montent pèsent moins dans son budget.");
    };
    el.querySelectorAll("input").forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["mon-inflation"] = {
    auteurs: ["kahneman"],
    notions: ["inflation", "theorie-quantitative", "aversion-pertes", "politique-monetaire"],
    liens: { situations: ["credit", "loyer"] },
    quiz: { theme: "monnaie", quiz: [
      { q: "Comment l’Office fédéral de la statistique fixe-t-il le poids de chaque poste dans l’indice des prix ?", o: ["Selon la part de ce poste dans le budget moyen des ménages", "Selon le nombre de produits différents vendus dans ce poste", "Selon la hausse de prix observée l’année précédente", "Selon le choix du Conseil fédéral au début de chaque année"], c: 0,
        e: "Le poids de chaque poste reflète sa part dans les dépenses moyennes des ménages, mesurée par l’enquête sur le budget des ménages. En 2026, le logement et l’énergie pèsent environ 25,6 % de l’indice, la santé 17,4 % et l’alimentation 10,3 %." },
      { q: "Les loyers montent de 3 % et les autres prix ne bougent pas. Quelle est l’inflation d’un ménage qui consacre 30 % de son budget au loyer ?", o: ["3 %", "0,3 %", "0,9 %", "30 %"], c: 2,
        e: "L’inflation personnelle est la moyenne des hausses pondérée par les parts du budget. Ici, 30 % × 3 % = 0,9 %. Un ménage qui ne consacre que 15 % de son budget au loyer ne subirait que 0,45 %." },
      { q: "Pourquoi la hausse des primes d’assurance maladie n’apparaît-elle pas directement dans l’indice suisse des prix à la consommation ?", o: ["Parce que les primes sont payées par l’employeur", "Parce que l’indice suit le prix des soins, pas les primes", "Parce que les primes n’augmentent pas depuis 2020", "Parce que l’indice ne s’occupe que des biens importés"], c: 1,
        e: "L’indice mesure l’évolution des prix des biens et des services, comme une consultation ou un médicament. Les primes montent surtout parce que l’on consomme davantage de soins. Cette hausse des quantités n’est pas une hausse de prix au sens de l’indice. L’Office fédéral de la statistique publie un indice des primes à part." },
      { q: "Pourquoi beaucoup de gens ont-ils l’impression que l’inflation est plus forte que le chiffre officiel ?", o: ["Parce que le chiffre officiel est volontairement sous-estimé par l’État", "Parce que l’indice ne suit que les achats des ménages aisés", "Parce que l’indice ne compte pas les produits alimentaires", "Parce qu’on remarque surtout les hausses des achats fréquents"], c: 3,
        e: "On achète du pain ou de l’essence chaque semaine, mais un ordinateur tous les cinq ans. Les hausses des achats fréquents marquent donc davantage la mémoire. Les travaux de Daniel Kahneman et Amos Tversky sur l’aversion aux pertes montrent aussi qu’une hausse de prix pèse plus dans nos jugements qu’une baisse de même taille." },
      { q: "Que signifie l’effet de substitution pour la mesure de l’inflation ?", o: ["Les ménages achètent moins d’un produit devenu cher et plus d’un autre", "La banque centrale remplace l’ancien indice par un nouveau chaque mois", "Les salaires remplacent automatiquement la hausse des prix", "Les produits importés remplacent les produits suisses dans le panier"], c: 0,
        e: "Quand le prix du bœuf monte, beaucoup de ménages achètent davantage de poulet. Un panier figé surestime donc un peu la hausse du coût de la vie. C’est l’une des raisons pour lesquelles l’Office fédéral de la statistique met à jour les pondérations chaque année." }
    ] },
    html: `
<h3>« Tout augmente »</h3>
<p>L’Office fédéral de la statistique annonce une inflation de 0,2 % en moyenne pour 2025. Au même moment pourtant, un locataire voit son loyer augmenter, une famille reçoit une prime d’assurance maladie plus chère, et le café du matin coûte 20 centimes de plus. Le chiffre officiel serait-il faux ? Le plus souvent, il est juste, mais il mesure autre chose que l’expérience de chacun. Il décrit un ménage moyen qui n’existe nulle part.</p>

<h3>Un panier pour mesurer les prix</h3>
<p>Pour mesurer l’inflation, les statisticiens relèvent chaque mois les prix de plus d’un millier de biens et de services, du litre de lait au loyer, en passant par le billet de train ou la coupe de cheveux. Ce <b>panier-type</b> représente ce qu’achète un ménage moyen. Chaque poste y reçoit un poids selon sa part dans le budget des ménages, mesurée par l’enquête sur le budget des ménages. L’indice des prix à la consommation (IPC) est alors la moyenne des hausses de prix, pondérée par ces poids (la fiche de méthode <a href="#methode-indices">sur les indices</a> en détaille le calcul). Un poste lourd comme le logement tire donc l’indice bien plus qu’un poste léger.</p>
${table(["Poste du panier suisse", "Poids en 2026"], [["Logement et énergie", "25,6 %"], ["Santé", "17,4 %"], ["Transports", "10,7 %"], ["Alimentation et boissons sans alcool", "10,3 %"], ["Loisirs, sport et culture", "7,5 %"], ["Autres postes", "28,5 %"]])}
<p>Les poids sont mis à jour chaque année, parce que les habitudes changent et que la méthode s’affine. En 2026, la santé pèse davantage (17,4 % contre 15,6 %), surtout parce que l’Office compte désormais les séjours de longue durée en établissement médico-social. Le logement pèse un peu moins (25,6 % contre 27,0 %). La Suisse n’est pas une exception. La zone euro publie un indice harmonisé, et presque chaque pays du monde calcule son propre indice selon des normes internationales.</p>

<h3>Personne n’achète le panier moyen</h3>
<p>Le panier officiel est une moyenne, et personne ne vit dans une moyenne. Un étudiant sans voiture, une famille propriétaire de sa maison à la campagne et un retraité qui voyage beaucoup ont des budgets très différents. Comme les prix de chaque poste n’évoluent pas au même rythme, leur inflation personnelle diffère aussi.</p>
<p>Prenons deux ménages fictifs, une année où les loyers montent de 3 %, où les prix des transports baissent de 4 % et où le reste ne bouge pas. Le premier, locataire sans voiture, consacre 35 % de son budget au logement et 3 % aux transports. Son inflation est de 35 % × 3 % − 3 % × 4 %, soit environ 0,9 %. Le second roule beaucoup et consacre 20 % au logement et 18 % aux transports. Son inflation est de 20 % × 3 % − 18 % × 4 %, soit environ −0,1 %. Pour l’un, la vie a renchéri. Pour l’autre, elle a même un peu baissé.</p>
<div class="vq-calc" data-calc="panier"><p>Le calculateur demande JavaScript. Inflation personnelle = somme des (part du budget × hausse des prix du poste).</p></div>

<h3>Ce que l’indice ne mesure pas</h3>
<p>L’indice suit des <b>prix</b>, pas des dépenses. Cette nuance explique une surprise fréquente en Suisse, puisque les primes d’assurance maladie ne figurent pas dans l’IPC. L’indice suit en effet le prix des soins, comme une consultation, un médicament ou une journée d’hôpital. Or les primes montent surtout parce que l’on consomme davantage de soins, ce qui n’est pas une hausse de prix au sens de l’indice. L’Office fédéral de la statistique publie un indice des primes à part, qui a progressé de 3,3 % en 2026, et de 4,3 % pour la seule assurance de base. Pour un ménage, la charge des primes pèse pourtant autant qu’une hausse de prix.</p>
<p>L’indice tient aussi compte de la qualité. Si un téléphone coûte le même prix qu’il y a trois ans mais fait beaucoup plus de choses, les statisticiens considèrent que son prix réel a baissé. Ces corrections sont justifiées, mais elles éloignent l’indice du ticket de caisse.</p>
<p>Dernier écart, l’<b>effet de substitution</b>. Quand le prix du bœuf monte, beaucoup de ménages se rabattent sur le poulet. Un panier figé, qui compterait toujours autant de bœuf, surestime alors la hausse du coût de la vie. La mise à jour annuelle des poids limite ce biais.</p>

<h3>L’inflation ressentie</h3>
<p>Dans beaucoup de pays, les enquêtes montrent que l’inflation perçue dépasse souvent l’inflation mesurée. Les achats fréquents, comme le pain, le café ou l’essence, marquent davantage la mémoire que les achats rares, comme un ordinateur ou un meuble, dont le prix baisse parfois. La psychologie s’en mêle aussi. Les travaux de <a href="#eco-kahneman">Daniel Kahneman</a> et Amos Tversky sur l’<a href="#c-aversion-pertes">aversion aux pertes</a> montrent qu’une hausse de prix pèse plus dans nos jugements qu’une baisse de même taille.</p>

<h3>Pourquoi le chiffre officiel compte quand même</h3>
<p>Même imparfait, l’indice sert de référence commune, et on le retrouve à plusieurs endroits. Il guide la Banque nationale, qui vise une hausse des prix comprise entre 0 et 2 % par an (voir la notion de <a href="#c-politique-monetaire">politique monétaire</a>). Il sert à adapter les rentes AVS, qui suivent un indice mixte mêlant prix et salaires. Il pèse dans les négociations salariales et dans certains contrats de bail indexés. Il permet enfin de passer du nominal au réel, par exemple pour calculer le vrai coût d’un crédit (voir la situation <a href="#vq-credit">sur le crédit</a>).</p>
<p>Une distinction reste à faire. Les écarts entre ménages viennent des prix relatifs, c’est-à-dire du fait que certains prix montent plus vite que d’autres. Les causes de l’inflation générale, elles, font débat entre économistes (voir la <a href="#c-theorie-quantitative">théorie quantitative de la monnaie</a> et le parcours <a href="#parcours-inflation">Comprendre l’inflation</a>).</p>
<p>Les séries d’inflation de la Suisse et d’autres pays se trouvent dans la page <a href="#chiffres">des chiffres</a>.</p>

<h3>Sources</h3>
<ul>
<li>Office fédéral de la statistique, indice suisse des prix à la consommation, pondérations 2026 (${src("https://dam-api.bfs.admin.ch/hub/api/dam/assets/36435326/master", "lire")}) et moyenne annuelle 2025.</li>
<li>Office fédéral de la statistique, indice des primes d’assurance-maladie (IPAM) 2026.</li>
<li>Banque nationale suisse, définition de la stabilité des prix (${src("https://www.snb.ch/fr/", "lire")}).</li>
<li>Daniel Kahneman et Amos Tversky, « Prospect Theory: An Analysis of Decision under Risk », <i>Econometrica</i>, 47 (2), 1979.</li>
</ul>

${retenir([
  "L’indice des prix mesure la hausse des prix d’un panier moyen, pondéré selon le budget moyen des ménages.",
  "Chaque ménage a sa propre inflation, qui dépend de la part de son budget consacrée aux postes dont les prix montent.",
  "En Suisse, les primes d’assurance maladie ne sont pas dans l’IPC, qui suit le prix des soins et non les primes.",
  "La qualité et la substitution sont prises en compte, ce qui éloigne l’indice du ticket de caisse sans le rendre faux.",
  "L’inflation ressentie dépasse souvent l’inflation mesurée, parce que les hausses des achats fréquents marquent davantage."
], `les notions <a href="#c-theorie-quantitative">théorie quantitative</a>, <a href="#c-aversion-pertes">aversion aux pertes</a> et <a href="#c-politique-monetaire">politique monétaire</a>, les fiches de méthode <a href="#methode-indices">sur les indices</a> et <a href="#methode-reel">sur le passage du nominal au réel</a>, et le parcours <a href="#parcours-inflation">Comprendre l’inflation</a>.`)}
`
  };
})();
