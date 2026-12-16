/* Œconomia, l’économie du quotidien : la voiture d’occasion et le marché des « citrons » (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemple chiffré fictif. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  OEC.calculs = OEC.calculs || {};
  /* Modèle d’Akerlof à deux qualités (chiffres fictifs). Bonne voiture : 12 000 fr. pour l’acheteur, 10 000 fr. au moins pour le vendeur.
     Citron : 5 000 fr. pour l’acheteur, 4 000 fr. pour le vendeur. Sans information, l’acheteur paie la valeur moyenne attendue. */
  OEC.calculs.citrons = (el) => {
    el.innerHTML = `<p class="vq-t">Le marché des citrons (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqoS">Part de citrons parmi les voitures à vendre<output id="vqoS-o"></output></label><input type="range" id="vqoS" min="0" max="100" step="5" value="20"></div>
        <div class="ctrl"><label for="vqoE"><span>Une expertise révèle l’état de chaque voiture</span></label><select id="vqoE"><option value="0">Non</option><option value="1">Oui</option></select></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Prix qu’un acheteur accepte</small><b id="vqoR1"></b></div>
        <div><small>Bonnes voitures en vente</small><b id="vqoR2"></b></div>
      </div>
      <p class="vq-msg" id="vqoMsg"></p>`;
    const sl = el.querySelector("#vqoS"), ex = el.querySelector("#vqoE");
    const maj = () => {
      const s = +sl.value / 100, info = ex.value === "1";
      el.querySelector("#vqoS-o").textContent = Math.round(s * 100) + " %";
      let prix, restent, msg;
      if (info) { prix = "12 000 ou 5 000 fr."; restent = "Oui"; msg = "L’acheteur sait ce qu’il achète. Chaque voiture se vend à son prix, et les bons vendeurs restent sur le marché."; }
      else {
        const p = s * 5000 + (1 - s) * 12000;
        if (s === 0) { prix = chf(12000); restent = "Oui"; msg = "Sans citron, il n’y a pas de doute sur la qualité. Les bonnes voitures se vendent normalement."; }
        else if (p >= 10000) { prix = chf(p); restent = "Oui"; msg = `L’acheteur, qui ne sait pas distinguer les voitures, accepte de payer la valeur moyenne, ${chf(p)}. Les vendeurs de bonnes voitures acceptent, même s’ils touchent moins que les 12 000 francs que vaut leur voiture. L’acheteur qui tombe sur un citron, lui, paie bien plus que sa valeur.`; }
        else { prix = chf(5000); restent = "Non"; msg = `La valeur moyenne (${chf(p)}) est inférieure aux 10 000 francs qu’exigent les vendeurs de bonnes voitures. Ils se retirent, il ne reste que des citrons, et le prix tombe à 5 000 francs. Le marché des bonnes voitures disparaît.`; }
      }
      el.querySelector("#vqoR1").textContent = prix; el.querySelector("#vqoR2").textContent = restent; el.querySelector("#vqoMsg").textContent = msg;
    };
    sl.addEventListener("input", maj); ex.addEventListener("change", maj);
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["occasion"] = {
    auteurs: ["stiglitz"],
    notions: ["asymetrie-information", "jeux-repetes", "alea-moral"],
    liens: { situations: ["assurance", "credit"] },
    quiz: { theme: "marche", quiz: [
      { q: "Dans le modèle d’Akerlof, pourquoi les vendeurs de bonnes voitures quittent-ils le marché ?", o: ["Parce que la loi leur interdit de vendre entre particuliers", "Parce que le prix moyen proposé est trop bas pour une bonne voiture", "Parce que les acheteurs préfèrent les voitures neuves", "Parce que les garagistes rachètent les bonnes voitures"], c: 1,
        e: "L’acheteur ne sait pas distinguer une bonne voiture d’un citron. Il n’accepte donc de payer que la valeur moyenne, un prix trop bas pour qui possède une bonne voiture et préfère alors la garder. La qualité moyenne baisse alors, le prix aussi, et le marché peut finir par ne plus échanger que des citrons." },
      { q: "Quelle solution réduit le plus directement l’asymétrie d’information lors de l’achat d’une voiture d’occasion ?", o: ["Demander au vendeur si la voiture a eu des problèmes", "Comparer le prix avec d’autres annonces", "Faire contrôler la voiture par un expert", "Acheter la voiture la plus chère de l’annonce"], c: 2,
        e: "Une expertise indépendante donne à l’acheteur une information que seul le vendeur avait. Elle rapproche le prix de la vraie qualité de la voiture. Le vendeur, lui, peut taire un défaut, et comparer les annonces renseigne sur le prix moyen, pas sur cette voiture. Un prix élevé n’est pas une garantie non plus, puisqu’un vendeur de citron peut aussi demander cher." },
      { q: "Pourquoi un garage qui vend des voitures d’occasion depuis vingt ans offre-t-il souvent une garantie ?", o: ["Parce que sa réputation compte pour ses ventes futures", "Parce que la loi oblige les garages à garantir dix ans", "Parce que ses clients connaissent mieux que lui l’état des voitures", "Parce qu’une garantie le dispense de faire contrôler les voitures"], c: 0,
        e: "Un garage revend des voitures toute l’année. S’il trompait ses clients, sa réputation en souffrirait, et ses ventes futures avec elle. C’est la logique des jeux répétés. La garantie est aussi un signal, puisqu’un vendeur qui sait sa voiture en mauvais état aurait du mal à offrir une garantie." },
      { q: "En Suisse, qu’arrive-t-il souvent à la garantie légale lors d’une vente de voiture d’occasion entre particuliers ?", o: ["Elle est automatiquement prolongée à cinq ans", "Elle est reprise par l’assurance du véhicule", "Elle ne peut jamais être modifiée par contrat", "Elle est exclue par une clause « en l’état »"], c: 3,
        e: "Le Code des obligations prévoit une garantie contre les défauts, mais les parties peuvent l’exclure par contrat. Beaucoup de ventes entre particuliers se font « en l’état », sans garantie. L’exclusion ne protège pas le vendeur qui cache volontairement un défaut qu’il connaît. L’acheteur porte donc davantage le risque, d’où l’intérêt d’une expertise." },
      { q: "Quel autre marché souffre du même problème que celui des voitures d’occasion ?", o: ["Les voitures neuves avec garantie d’usine", "L’assurance maladie facultative", "Les fruits et légumes vendus au poids", "Les billets de train à prix fixe"], c: 1,
        e: "Dans une assurance facultative où chacun connaît mieux que l’assureur sa propre santé, les personnes en bonne santé risquent de partir, comme les vendeurs de bonnes voitures. Il ne reste alors que les plus risqués. C’est la sélection adverse, décrite par Akerlof dans le même article de 1970." }
    ] },
    html: `
<h3>Une affaire trop belle</h3>
<p>Une annonce en ligne propose une voiture de huit ans, peu de kilomètres, « jamais accidentée », pour un prix nettement sous la moyenne. Bonne affaire ou piège ? L’acheteur ne peut pas savoir si le moteur a été bien entretenu, ni si la boîte de vitesses va lâcher dans six mois. Le vendeur, lui, le sait. Cette situation banale a valu à George Akerlof une part du prix Nobel. Elle explique pourquoi certains marchés fonctionnent mal, et pourquoi les garanties, les expertises et les avis en ligne existent.</p>

<h3>Le marché des citrons</h3>
<p>En 1970, l’économiste américain George Akerlof publie un article au titre intrigant, « Le marché des citrons ». Aux États-Unis, un « lemon », un citron, désigne une voiture en mauvais état, de celles qui laissent un goût amer à leur acheteur. Le raisonnement d’Akerlof tient en quelques lignes. Sur le marché de l’occasion, le vendeur connaît la qualité de sa voiture, l’acheteur non. Les économistes parlent d’<a href="#c-asymetrie-information">asymétrie d’information</a>.</p>
<p>Faute de pouvoir distinguer les bonnes voitures des citrons, l’acheteur ne propose que le prix d’une voiture moyenne. Ce prix est trop bas pour le propriétaire d’une bonne voiture, qui préfère la garder. Les bonnes voitures quittent donc le marché, la qualité moyenne baisse, et le prix proposé baisse encore. C’est un cercle vicieux, au bout duquel il peut ne rester que des citrons. Le marché peut ainsi disparaître, alors que des échanges utiles aux deux parties auraient été possibles.</p>
<p>Un exemple fictif permet de voir où se situe le point de rupture. Une bonne voiture vaut 12 000 francs pour un acheteur, et son propriétaire ne la cède pas à moins de 10 000 francs. Un citron vaut 5 000 francs pour un acheteur et 4 000 francs pour son vendeur.</p>
${table(["", "Valeur pour l’acheteur", "Prix minimum du vendeur"], [["Bonne voiture", "12 000 fr.", "10 000 fr."], ["Citron", "5 000 fr.", "4 000 fr."]])}
<p>Si un cinquième des voitures sont des citrons, un acheteur incapable de les distinguer accepte de payer la moyenne, 0,2 × 5 000 + 0,8 × 12 000, soit 10 600 francs. C’est assez pour que les bons vendeurs restent. Mais chaque point de citrons en plus retire 70 francs à cette moyenne. Il faut donc environ 28,6 points pour la faire passer de 12 000 à 10 000 francs. Si la part des citrons dépasse ce seuil, la moyenne tombe sous 10 000 francs, les bons vendeurs se retirent, et seuls les citrons restent en vente.</p>
<div class="vq-calc" data-calc="citrons"><p>Le calculateur demande JavaScript. Prix accepté = part de citrons × 5 000 + part de bonnes voitures × 12 000. Si ce prix est inférieur à 10 000 francs, les bonnes voitures quittent le marché.</p></div>

<h3>Les solutions que le marché invente</h3>
<p>Dans la réalité, le marché de l’occasion n’a pas disparu, loin de là. Il a inventé trois parades pour réduire l’asymétrie d’information, et le droit vient s’y ajouter.</p>
<p>La première est l’<b>expertise</b>. Avant l’achat, un garagiste indépendant ou un club automobile peut contrôler la voiture. En Suisse, les véhicules passent en outre un contrôle technique périodique auprès du service cantonal des automobiles, et la date du dernier contrôle renseigne déjà l’acheteur.</p>
<p>La deuxième est la <b>garantie</b>. Un vendeur qui en offre une montre qu’il croit en sa voiture, ce que celui qui vend un citron aurait du mal à faire. Akerlof citait déjà la garantie parmi les parades. En 1973, Michael Spence a montré, avec l’exemple des diplômes sur le marché du travail, comment de tels <b>signaux</b> permettent aux meilleurs de se distinguer. Il a partagé le prix Nobel 2001 avec Akerlof et <a href="#eco-stiglitz">Joseph Stiglitz</a>, pour leurs travaux sur les marchés où l’information est inégale.</p>
<p>La troisième est la <b>réputation</b>. Un garage qui vend des voitures depuis vingt ans a beaucoup à perdre s’il trompe ses clients, car ses ventes futures dépendent de sa réputation. C’est la logique des <a href="#c-jeux-repetes">jeux répétés</a>, où la tentation de tricher recule quand on sait qu’on se reverra. Les plateformes en ligne ont repris cette idée avec les notes et les avis.</p>
<p>Le droit joue aussi un rôle. En Suisse, le Code des obligations protège l’acheteur contre les défauts d’une chose vendue. Entre particuliers, pourtant, beaucoup de ventes se font « en l’état », avec une clause qui exclut cette garantie. Cette clause ne protège pas le vendeur qui aurait volontairement caché un défaut qu’il connaissait. Pour le reste, l’acheteur d’un véhicule « en l’état » porte donc une plus grande part du risque.</p>

<h3>Bien au-delà des voitures</h3>
<p>Le raisonnement d’Akerlof éclaire bien d’autres marchés. Dans l’assurance, celui qui s’assure connaît mieux que l’assureur son propre risque, ce qui peut faire fuir les bons risques (voir la situation <a href="#vq-assurance">sur l’assurance maladie</a>). Dans le crédit, l’emprunteur connaît mieux que le prêteur ses chances de rembourser (voir la situation <a href="#vq-credit">sur le crédit</a>). Sur le marché du travail, l’employeur connaît mal les compétences réelles d’un candidat, d’où le poids des diplômes et des références. Et une fois le contrat signé, un autre problème peut surgir, l’<a href="#c-alea-moral">aléa moral</a>. L’une des parties change alors de comportement, parce que l’autre ne peut pas la surveiller.</p>

<h3>Sources</h3>
<ul>
<li>George A. Akerlof, « The Market for “Lemons”: Quality Uncertainty and the Market Mechanism », <i>Quarterly Journal of Economics</i>, 84 (3), 1970.</li>
<li>Michael Spence, « Job Market Signaling », <i>Quarterly Journal of Economics</i>, 87 (3), 1973.</li>
<li>Académie royale des sciences de Suède, prix de la Banque de Suède en sciences économiques en mémoire d’Alfred Nobel 2001, présentation des travaux d’Akerlof, Spence et Stiglitz.</li>
<li>Code des obligations, art. 197 à 210 (garantie en raison des défauts de la chose vendue).</li>
</ul>

${retenir([
  "Sur le marché de l’occasion, le vendeur connaît mieux que l’acheteur la qualité du bien. C’est une asymétrie d’information.",
  "Faute de pouvoir distinguer, l’acheteur ne paie que la qualité moyenne. Les bons vendeurs peuvent alors quitter le marché, comme l’a montré Akerlof en 1970.",
  "L’expertise, la garantie, la réputation et les avis en ligne réduisent l’asymétrie et permettent au marché de fonctionner.",
  "En Suisse, la garantie légale peut être exclue entre particuliers, ce qui laisse davantage de risque à l’acheteur.",
  "Le même mécanisme touche l’assurance, le crédit et le marché du travail."
], `les notions <a href="#c-asymetrie-information">asymétrie d’information</a>, <a href="#c-jeux-repetes">jeux répétés</a> et <a href="#c-alea-moral">aléa moral</a>, et les situations <a href="#vq-assurance">sur l’assurance maladie</a> et <a href="#vq-credit">sur le crédit</a>.`)}
`
  };
})();
