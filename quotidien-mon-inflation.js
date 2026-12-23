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
      <p class="vq-msg">Vous voyez au départ les parts du panier officiel de 2026 et les hausses de prix de l’exemple. Changez les deux colonnes pour décrire votre budget.</p>
      <div class="vq-panier"><label class="tete"><span>Poste</span><span>Part du budget (%)</span><span>Hausse des prix (%)</span></label>
      ${P.map(([n, w, h], k) => `<label><span>${n}</span><input type="number" step="0.1" min="0" max="100" value="${w}" data-w="${k}" aria-label="Part du budget, ${n}"><input type="number" step="0.5" min="-50" max="50" value="${h}" data-h="${k}" aria-label="Hausse des prix, ${n}"></label>`).join("")}</div>
      <div class="res" aria-live="polite"><div><small>Panier officiel, mêmes hausses</small><b id="vqiO"></b></div><div><small>Avec ce budget</small><b id="vqiM"></b></div></div>
      <p class="vq-msg" id="vqiMsg"></p>`;
    const maj = () => {
      const w = P.map((x, k) => Math.max(0, +el.querySelector(`[data-w="${k}"]`).value || 0)), h = P.map((x, k) => +el.querySelector(`[data-h="${k}"]`).value || 0);
      const sw = w.reduce((a, b) => a + b, 0), off = P.reduce((a, x, k) => a + x[1] * h[k], 0) / 100, moi = sw ? w.reduce((a, x, k) => a + x * h[k], 0) / sw : 0;
      el.querySelector("#vqiO").textContent = off.toFixed(2).replace(".", ",") + " %"; el.querySelector("#vqiM").textContent = moi.toFixed(2).replace(".", ",") + " %";
      el.querySelector("#vqiMsg").textContent = (Math.abs(sw - 100) > 0.5 ? `Vos parts font ${sw.toFixed(1).replace(".", ",")} % en tout. Le calcul les ramène à 100. ` : "") +
        (Math.abs(moi - off) < 0.1 ? "Ce budget ressemble au panier moyen. Votre inflation est presque la même que le chiffre officiel." : moi > off ? "Votre inflation est plus forte que la moyenne, parce que vous dépensez davantage pour ce qui augmente le plus." : "Votre inflation est plus faible que la moyenne, parce que vous dépensez moins pour ce qui augmente le plus.");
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
        e: "Plus les ménages dépensent pour une chose, plus elle compte dans l’indice. On le sait grâce à une enquête sur leur budget. En 2026, le logement et l’énergie pèsent environ 25,6 % de l’indice, la santé 17,4 % et l’alimentation 10,3 %." },
      { q: "Les loyers montent de 3 % et les autres prix ne bougent pas. Quelle est l’inflation d’un ménage qui consacre 30 % de son budget au loyer ?", o: ["3 %", "0,3 %", "0,9 %", "30 %"], c: 2,
        e: "On multiplie la part du budget par la hausse du prix. Ici, 30 % × 3 % = 0,9 %. Avec un loyer qui ne prend que 15 % du budget, on arriverait à 0,45 %." },
      { q: "Pourquoi la hausse des primes d’assurance maladie n’apparaît-elle pas directement dans l’indice suisse des prix à la consommation ?", o: ["Parce que les primes sont payées par l’employeur", "Parce que l’indice suit le prix des soins, pas les primes", "Parce que les primes n’augmentent pas depuis 2020", "Parce que l’indice ne s’occupe que des biens importés"], c: 1,
        e: "L’indice mesure l’évolution des prix des biens et des services, comme une consultation ou un médicament. Les primes montent surtout parce que nous utilisons davantage de soins. Pour l’indice, consommer plus n’est pas la même chose que payer plus cher. L’Office fédéral de la statistique publie un indice des primes à part." },
      { q: "Pourquoi beaucoup de gens ont-ils l’impression que l’inflation est plus forte que le chiffre officiel ?", o: ["Parce que le chiffre officiel est volontairement sous-estimé par l’État", "Parce que l’indice ne suit que les achats des ménages aisés", "Parce que l’indice ne compte pas les produits alimentaires", "Parce qu’on remarque surtout les hausses des achats fréquents"], c: 3,
        e: "On achète du pain ou de l’essence chaque semaine, mais un ordinateur tous les cinq ans. On remarque donc surtout les hausses des produits que l’on achète souvent. Daniel Kahneman et Amos Tversky ont aussi montré que nous réagissons plus fortement à une perte qu’à un gain de même taille." },
      { q: "Que signifie l’effet de substitution pour la mesure de l’inflation ?", o: ["Les ménages achètent moins d’un produit devenu cher et plus d’un autre", "La banque centrale remplace l’ancien indice par un nouveau chaque mois", "Les salaires remplacent automatiquement la hausse des prix", "Les produits importés remplacent les produits suisses dans le panier"], c: 0,
        e: "Quand le prix du bœuf monte, beaucoup de ménages achètent davantage de poulet. Un panier qui ne change jamais exagère donc un peu la hausse des dépenses. C’est l’une des raisons pour lesquelles l’Office fédéral de la statistique met les poids à jour chaque année." }
    ] },
    html: `
<h3>« Tout augmente »</h3>
<p>À la radio, vous entendez que les prix n’ont augmenté que de 0,2 % en 2025. Vous n’y croyez pas. Votre loyer vient de monter, votre prime d’assurance maladie aussi, et votre café du matin coûte 20 centimes de plus.</p>
<p>Le chiffre officiel est-il faux ? En général, non. Mais il ne parle pas de vous. Il décrit un ménage moyen, et ce ménage n’existe pas.</p>

<h3>Comment mesure-t-on la hausse des prix ?</h3>
<p>Imaginez un très grand chariot de courses. On y met plus d’un millier de choses, comme du lait, un loyer, un billet de train ou une coupe de cheveux. Chaque mois, les statisticiens regardent combien coûte ce chariot. Ils l’appellent le <b>panier-type</b>.</p>
<p>Tout n’a pas la même importance dans ce panier. Nous dépensons bien plus pour nous loger que pour aller chez le coiffeur. L’Office fédéral de la statistique demande donc à des ménages combien ils dépensent pour chaque chose, et il donne plus de poids aux grosses dépenses. Si les loyers montent de 3 %, le résultat change beaucoup. Si les coupes de cheveux montent de 3 %, il ne bouge presque pas.</p>
<p>Le chiffre obtenu s’appelle l’indice des prix à la consommation, ou IPC. La fiche <a href="#methode-indices">sur les indices</a> explique le calcul.</p>
${table(["Poste du panier suisse", "Poids en 2026"], [["Logement et énergie", "25,6 %"], ["Santé", "17,4 %"], ["Transports", "10,7 %"], ["Alimentation et boissons sans alcool", "10,3 %"], ["Loisirs, sport et culture", "7,5 %"], ["Autres postes", "28,5 %"]])}
<p>Ces poids changent chaque année, parce que nos habitudes changent. En 2026, la santé compte davantage qu’avant (17,4 % contre 15,6 %). Cela vient surtout du fait que l’on compte maintenant aussi les longs séjours en établissement médico-social. Le logement compte un peu moins (25,6 % contre 27,0 %). La zone euro et presque tous les pays du monde calculent un indice semblable.</p>

<h3>Et vous, qu’y a-t-il dans votre panier ?</h3>
<p>Une étudiante sans voiture, une famille qui possède sa maison à la campagne et un retraité qui voyage beaucoup n’achètent pas les mêmes choses. Ils ne ressentent donc pas les mêmes hausses.</p>
<p>Prenons une année imaginaire. Les loyers montent de 3 %, les transports baissent de 4 %, et le reste ne bouge pas.</p>
<ul>
<li>Vous êtes locataire et vous n’avez pas de voiture. Le logement prend 35 % de votre budget et les transports 3 %. Votre inflation est de 35 % × 3 % − 3 % × 4 %, soit environ 0,9 %.</li>
<li>Votre voisine roule beaucoup. Le logement prend 20 % de son budget et les transports 18 %. Son inflation est de 20 % × 3 % − 18 % × 4 %, soit environ −0,1 %.</li>
</ul>
<p>La même année, dans le même immeuble, la vie devient plus chère pour vous et un peu moins chère pour elle. Vous pouvez faire le calcul avec votre budget.</p>
<div class="vq-calc" data-calc="panier"><p>Le calculateur demande JavaScript. Inflation personnelle = somme des (part du budget × hausse des prix du poste).</p></div>

<h3>Pourquoi les primes d’assurance maladie ne sont-elles pas dans l’indice ?</h3>
<p>Cela surprend beaucoup de gens en Suisse. L’indice suit le <b>prix</b> des soins, par exemple celui d’une consultation, d’un médicament ou d’une journée d’hôpital. Or votre prime monte surtout parce que nous utilisons davantage de soins. Pour les statisticiens, consommer plus n’est pas la même chose que payer plus cher.</p>
<p>Pour votre portefeuille, le résultat est pourtant le même. L’Office fédéral de la statistique publie donc un indice des primes à part. Il a augmenté de 3,3 % en 2026, et de 4,3 % pour la seule assurance de base.</p>

<h3>Deux autres différences avec votre ticket de caisse</h3>
<p>La première concerne la <b>qualité</b>. Votre nouveau téléphone coûte le même prix que l’ancien, mais il fait beaucoup plus de choses. Les statisticiens considèrent alors que son prix a baissé. C’est logique, mais vous avez payé la même somme à la caisse.</p>
<p>La seconde concerne nos choix. Si le bœuf devient trop cher, vous achetez peut-être du poulet. Un panier qui contiendrait toujours autant de bœuf exagérerait donc la hausse de vos dépenses. Les économistes parlent d’<b>effet de substitution</b>. C’est aussi pour cela que l’on met les poids à jour chaque année.</p>

<h3>Pourquoi avons-nous l’impression que tout augmente ?</h3>
<p>Vous achetez du pain ou de l’essence chaque semaine, et vous remarquez tout de suite quand le prix monte. Vous achetez un ordinateur tous les cinq ans, et vous oubliez vite qu’il coûte moins cher que l’ancien. Dans beaucoup de pays, les gens pensent donc que les prix montent plus vite que ne le dit le chiffre officiel.</p>
<p>Nous réagissons aussi plus fortement aux mauvaises nouvelles. <a href="#eco-kahneman">Daniel Kahneman</a> et Amos Tversky ont montré qu’une perte nous touche plus qu’un gain de même taille (voir <a href="#c-aversion-pertes">l’aversion aux pertes</a>). Un café plus cher de 20 centimes nous énerve plus qu’un café moins cher de 20 centimes ne nous réjouit.</p>

<h3>Alors, à quoi sert le chiffre officiel ?</h3>
<p>Il ne raconte pas votre vie, mais tout le monde peut l’utiliser. La Banque nationale veut que les prix montent de 0 à 2 % par an, et elle prend ses décisions en regardant cet indice (voir <a href="#c-politique-monetaire">la politique monétaire</a>). Il sert aussi à adapter les rentes AVS, avec l’évolution des salaires. On le retrouve dans les discussions sur les salaires et dans certains contrats de bail.</p>
<p>Vous pouvez aussi vous en servir pour savoir si votre salaire augmente vraiment, ou combien vous coûte <a href="#vq-credit">un crédit</a> une fois la hausse des prix retirée.</p>
<p>Votre inflation dépend donc de ce que vous achetez. Mais pourquoi les prix montent-ils parfois tous en même temps ? Les économistes en discutent encore (voir <a href="#c-inflation">l’inflation</a>, <a href="#c-theorie-quantitative">la théorie quantitative de la monnaie</a> et le parcours <a href="#parcours-inflation">Comprendre l’inflation</a>). Vous trouverez les chiffres de la Suisse et d’autres pays dans la page <a href="#chiffres">des chiffres</a>.</p>

<h3>Sources</h3>
<ul>
<li>Office fédéral de la statistique, indice suisse des prix à la consommation, pondérations 2026 (${src("https://dam-api.bfs.admin.ch/hub/api/dam/assets/36435326/master", "lire")}) et moyenne annuelle 2025.</li>
<li>Office fédéral de la statistique, indice des primes d’assurance-maladie (IPAM) 2026.</li>
<li>Banque nationale suisse, définition de la stabilité des prix (${src("https://www.snb.ch/fr/", "lire")}).</li>
<li>Daniel Kahneman et Amos Tversky, « Prospect Theory: An Analysis of Decision under Risk », <i>Econometrica</i>, 47 (2), 1979.</li>
</ul>

${retenir([
  "L’indice des prix mesure la hausse d’un panier moyen. Les grosses dépenses, comme le logement, y comptent plus que les petites.",
  "Vous avez votre propre inflation. Elle dépend de ce que vous achetez.",
  "En Suisse, les primes d’assurance maladie ne sont pas dans l’indice, car il suit le prix des soins.",
  "L’indice tient compte de la qualité des produits et de nos changements d’habitudes. Il ne ressemble donc pas toujours à votre ticket de caisse.",
  "Nous remarquons surtout les hausses des produits que nous achetons souvent. C’est pourquoi l’inflation nous paraît souvent plus forte."
], `les notions <a href="#c-theorie-quantitative">théorie quantitative</a>, <a href="#c-aversion-pertes">aversion aux pertes</a> et <a href="#c-politique-monetaire">politique monétaire</a>, les fiches de méthode <a href="#methode-indices">sur les indices</a> et <a href="#methode-reel">sur le passage du nominal au réel</a>, et le parcours <a href="#parcours-inflation">Comprendre l’inflation</a>.`)}
`
  };
})();
