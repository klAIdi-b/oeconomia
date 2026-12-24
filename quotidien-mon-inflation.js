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
<p>Le matin, à la radio, on annonce que les prix n’ont augmenté que de 0,2 % en 2025. On écoute cela en ouvrant son courrier, où le propriétaire annonce une hausse de loyer et la caisse maladie une nouvelle prime, puis on descend boire un café qui coûte 20 centimes de plus que l’année dernière. Difficile, dans ces conditions, de ne pas se dire que quelqu’un se moque de nous.</p>
<p>Le chiffre officiel est pourtant juste, dans la plupart des cas. Le problème, c’est qu’il ne parle pas de nous. Il décrit un ménage moyen, et ce ménage-là, personne ne l’a jamais rencontré.</p>

<h3>Un très grand chariot de courses</h3>
<p>Pour mesurer la hausse des prix, les statisticiens remplissent chaque mois une sorte d’immense chariot, avec plus d’un millier de biens et de services : du lait, un loyer, un billet de train, une coupe de cheveux. Ils notent combien il coûte, comparent avec le mois précédent, et recommencent. Ce chariot s’appelle le <b>panier-type</b>, et le résultat donne l’indice des prix à la consommation, ou IPC.</p>
<p>Encore faut-il que chaque chose y prenne la bonne place. Comme nous dépensons beaucoup plus pour nous loger que pour aller chez le coiffeur, l’Office fédéral de la statistique interroge des ménages sur leurs dépenses et donne plus de poids aux plus importantes. Une hausse de 3 % des loyers fait donc bouger l’indice, alors que la même hausse chez les coiffeurs passe presque inaperçue (la fiche <a href="#methode-indices">sur les indices</a> détaille le calcul).</p>
${table(["Poste du panier suisse", "Poids en 2026"], [["Logement et énergie", "25,6 %"], ["Santé", "17,4 %"], ["Transports", "10,7 %"], ["Alimentation et boissons sans alcool", "10,3 %"], ["Loisirs, sport et culture", "7,5 %"], ["Autres postes", "28,5 %"]])}
<p>Ces poids sont revus chaque année, parce que nos habitudes changent et que la méthode s’affine. En 2026, la santé a pris de l’importance (17,4 % contre 15,6 % un an plus tôt), surtout parce que l’on compte désormais les longs séjours en établissement médico-social, alors que le logement a légèrement reculé (25,6 % contre 27,0 %). La zone euro et presque tous les pays du monde calculent un indice du même genre.</p>

<h3>Chacun son panier</h3>
<p>Une étudiante sans voiture, une famille propriétaire à la campagne et un retraité qui voyage beaucoup ne font pas les mêmes courses. Ils ne subissent donc pas les mêmes hausses, et un exemple imaginaire suffit pour s’en convaincre. Prenons une année où les loyers augmentent de 3 %, où les transports baissent de 4 % et où rien d’autre ne bouge.</p>
<p>Vous êtes locataire, vous vous déplacez à vélo, et le logement avale 35 % de votre budget, contre 3 % pour les transports. Votre inflation est alors de 35 % × 3 % − 3 % × 4 %, soit environ 0,9 %. Votre voisine de palier passe au contraire sa vie sur la route : le logement ne représente que 20 % de ses dépenses, et les transports 18 %. Chez elle, le calcul donne 20 % × 3 % − 18 % × 4 %, soit environ −0,1 %. La même année, dans le même immeuble, la vie a donc renchéri pour l’un et légèrement baissé pour l’autre. Et ils ont tous les deux raison.</p>
<div class="vq-calc" data-calc="panier"><p>Le calculateur demande JavaScript. Inflation personnelle = somme des (part du budget × hausse des prix du poste).</p></div>

<h3>La grande absente : la prime maladie</h3>
<p>En Suisse, beaucoup de gens tombent des nues en l’apprenant : les primes d’assurance maladie ne figurent pas dans l’indice. Ce n’est pas un oubli. L’indice suit le <b>prix</b> des soins, celui d’une consultation, d’un médicament ou d’une journée d’hôpital, alors que les primes montent surtout parce que nous utilisons davantage de soins. Or, pour un statisticien, consommer plus et payer plus cher sont deux choses différentes.</p>
<p>Pour celui qui reçoit la facture, la nuance est maigre, il faut bien l’admettre. C’est pourquoi l’Office fédéral de la statistique publie un indice des primes à part. En 2026, il a progressé de 3,3 %, et même de 4,3 % pour la seule assurance de base.</p>

<h3>Un téléphone meilleur, un bœuf trop cher</h3>
<p>Deux autres subtilités éloignent encore l’indice du ticket de caisse. La première concerne la qualité. Si votre nouveau téléphone coûte le même prix que l’ancien, mais qu’il fait beaucoup plus de choses, les statisticiens considèrent que son prix a baissé. Le raisonnement se défend, même si la somme payée au magasin, elle, n’a pas diminué d’un centime.</p>
<p>La seconde tient à notre bon sens. Quand le bœuf devient trop cher, on se rabat volontiers sur le poulet, et un panier qui contiendrait toujours autant de bœuf exagérerait donc la hausse de nos dépenses. Les économistes parlent d’<b>effet de substitution</b>, et c’est aussi pour en tenir compte que les poids sont mis à jour chaque année.</p>

<h3>Pourquoi cela paraît toujours pire</h3>
<p>Il reste à expliquer cette impression tenace que tout augmente. Nous achetons du pain et de l’essence toutes les semaines, si bien que la moindre hausse nous saute aux yeux. Un ordinateur, lui, ne s’achète que tous les cinq ans, et l’on a oublié depuis longtemps que le précédent coûtait plus cher. Dans beaucoup de pays, les gens estiment ainsi que les prix montent plus vite que ne le dit le chiffre officiel.</p>
<p>Notre mémoire n’est d’ailleurs pas très équitable. <a href="#eco-kahneman">Daniel Kahneman</a> et Amos Tversky ont montré qu’une perte nous touche davantage qu’un gain de même taille (voir <a href="#c-aversion-pertes">l’aversion aux pertes</a>). Un café plus cher de 20 centimes nous agace toute la matinée ; un café moins cher de 20 centimes, on le remarque à peine.</p>

<h3>À quoi sert un chiffre qui ne parle de personne ?</h3>
<p>À beaucoup de choses, en réalité, car il a l’avantage d’être le même pour tous. La Banque nationale s’en sert pour prendre ses décisions, puisqu’elle souhaite que les prix augmentent de 0 à 2 % par an (voir <a href="#c-politique-monetaire">la politique monétaire</a>). Il permet aussi d’adapter les rentes AVS, avec l’évolution des salaires, et on le retrouve dans les négociations salariales ainsi que dans certains baux. Enfin, il aide chacun à savoir si son salaire a vraiment augmenté, ou ce que coûte réellement <a href="#vq-credit">un crédit</a>.</p>
<p>Votre inflation dépend donc de ce que vous achetez. Mais pourquoi arrive-t-il que tous les prix montent en même temps ? C’est une autre question, dont les économistes discutent encore (voir <a href="#c-inflation">l’inflation</a>, <a href="#c-theorie-quantitative">la théorie quantitative de la monnaie</a> et le parcours <a href="#parcours-inflation">Comprendre l’inflation</a>). Les séries de la Suisse et d’autres pays se trouvent quant à elles dans la page <a href="#chiffres">des chiffres</a>.</p>

<h3>Sources</h3>
<ul>
<li>Office fédéral de la statistique, indice suisse des prix à la consommation, pondérations 2026 (${src("https://dam-api.bfs.admin.ch/hub/api/dam/assets/36435326/master", "lire")}) et moyenne annuelle 2025.</li>
<li>Office fédéral de la statistique, indice des primes d’assurance-maladie (IPAM) 2026.</li>
<li>Banque nationale suisse, définition de la stabilité des prix (${src("https://www.snb.ch/fr/", "lire")}).</li>
<li>Daniel Kahneman et Amos Tversky, « Prospect Theory: An Analysis of Decision under Risk », <i>Econometrica</i>, 47 (2), 1979.</li>
</ul>

${retenir([
  "L’indice des prix mesure la hausse d’un panier moyen. Les grosses dépenses, comme le logement, y comptent plus que les petites.",
  "Chacun a sa propre inflation, qui dépend de ce qu’il achète.",
  "En Suisse, les primes d’assurance maladie ne sont pas dans l’indice, car il suit le prix des soins.",
  "L’indice tient compte de la qualité des produits et de nos changements d’habitudes. Il ne ressemble donc pas toujours à votre ticket de caisse.",
  "Nous remarquons surtout les hausses des produits que nous achetons souvent. C’est pourquoi l’inflation nous paraît souvent plus forte."
], `les notions <a href="#c-theorie-quantitative">théorie quantitative</a>, <a href="#c-aversion-pertes">aversion aux pertes</a> et <a href="#c-politique-monetaire">politique monétaire</a>, les fiches de méthode <a href="#methode-indices">sur les indices</a> et <a href="#methode-reel">sur le passage du nominal au réel</a>, et le parcours <a href="#parcours-inflation">Comprendre l’inflation</a>.`)}
`
  };
})();
