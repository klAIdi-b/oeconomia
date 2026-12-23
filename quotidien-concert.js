/* Œconomia, l’économie du quotidien : les billets de concert épuisés en quelques minutes (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemple chiffré fictif. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";
  const nb = (x) => Math.round(x).toLocaleString("fr-CH");

  OEC.calculs = OEC.calculs || {};
  /* Demande fictive : nombre de personnes prêtes à payer au moins p = 110 000 − 500 p. */
  OEC.calculs.concert = (el) => {
    el.innerHTML = `<p class="vq-t">Un stade, trop de fans (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqkP">Prix du billet fixé par l’organisateur<output id="vqkP-o"></output></label><input type="range" id="vqkP" min="40" max="200" step="10" value="80"></div>
        <div class="ctrl"><label for="vqkC">Places dans le stade<output id="vqkC-o"></output></label><input type="range" id="vqkC" min="20000" max="80000" step="5000" value="50000"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Personnes prêtes à payer ce prix</small><b id="vqkR1"></b></div>
        <div><small>Fans sans billet</small><b id="vqkR2"></b></div>
        <div><small>Prix qui remplirait juste le stade</small><b id="vqkR3"></b></div>
      </div>
      <p class="vq-msg" id="vqkMsg"></p>`;
    const q = (s) => el.querySelector(s), P = q("#vqkP"), C = q("#vqkC");
    const maj = () => {
      const p = +P.value, c = +C.value, d = Math.max(0, 110000 - 500 * p), pe = Math.max(0, (110000 - c) / 500);
      q("#vqkP-o").textContent = chf(p); q("#vqkC-o").textContent = nb(c);
      q("#vqkR1").textContent = nb(d); q("#vqkR2").textContent = nb(Math.max(0, d - c)); q("#vqkR3").textContent = chf(pe);
      q("#vqkMsg").textContent = d > c
        ? `À ${chf(p)}, ${nb(d)} personnes veulent un billet pour ${nb(c)} places. Les billets partent en quelques minutes. Un revendeur qui achète au prix officiel et revend à ${chf(pe)} gagne environ ${chf(pe - p)} par billet.`
        : d === c
          ? "À ce prix, il y a exactement un fan par place. Le stade est plein, et personne n’a intérêt à revendre son billet plus cher."
          : `À ${chf(p)}, seules ${nb(d)} personnes sont prêtes à payer. Il reste ${nb(c - d)} places vides.`;
    };
    [P, C].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["concert"] = {
    auteurs: ["kahneman"],
    notions: ["offre-demande", "surplus", "encheres"],
    liens: { situations: ["soldes", "pourboire"] },
    quiz: { theme: "marche", quiz: [
      { q: "Pourquoi les billets d’un concert très attendu s’épuisent-ils en quelques minutes ?", o: ["Parce que les organisateurs vendent volontairement moins de billets que de places", "Parce que, au prix fixé, bien plus de personnes veulent un billet qu’il n’y a de places", "Parce que les sites de vente ne peuvent pas vendre plus de mille billets par minute", "Parce que les billets sont réservés d’abord aux habitants de la ville"], c: 1,
        e: "L’organisateur fixe le prix à l’avance, et ce prix est souvent assez bas. Beaucoup plus de gens veulent venir qu’il n’y a de places. Les billets vont alors aux plus rapides ou aux plus chanceux, et pas forcément aux plus grands fans." },
      { q: "Dans l’exemple fictif, 50 000 places sont vendues à 80 francs, et le prix qui remplirait juste le stade serait de 120 francs. Combien un revendeur gagne-t-il environ par billet revendu à ce prix ?", o: ["80 francs", "120 francs", "200 francs", "40 francs"], c: 3,
        e: "Le revendeur achète le billet 80 francs et le revend 120 francs. Il gagne 40 francs, dont il faut encore retirer ses frais. C’est possible parce que des fans sont prêts à payer plus que le prix officiel." },
      { q: "Selon une étude de Kahneman, Knetsch et Thaler (1986), pourquoi une entreprise peut-elle hésiter à monter ses prix quand la demande explose ?", o: ["Parce que les clients jugent injuste d’en profiter", "Parce que la loi plafonne le prix des billets de concert", "Parce que ses coûts baissent quand la demande augmente fortement", "Parce que ses concurrents baissent alors leurs prix"], c: 0,
        e: "L’étude montrait que beaucoup de gens jugent injuste qu’un vendeur augmente ses prix pour la seule raison que la demande est forte, comme un magasin qui monte le prix des pelles au lendemain d’une tempête de neige. Un artiste qui fait payer trop cher risque de fâcher ses fans, dont il dépend sur la durée." },
      { q: "Que reproche-t-on souvent à la tarification dynamique des billets, qui fait monter le prix en temps réel selon la demande ?", o: ["Elle rend les billets moins chers pour les derniers acheteurs", "Elle supprime le marché de la revente en ligne", "Le prix grimpe pendant que les fans attendent en ligne", "Elle oblige les stades à réduire leur nombre de places assises"], c: 2,
        e: "En 2024, lors de la vente des billets d’Oasis au Royaume-Uni, une pratique proche a fait scandale. Des fans ont vu le prix plus que doubler pendant leur attente en ligne. Le vendeur ouvrait des catégories de plus en plus chères sans l’avoir annoncé. En 2025, l’autorité britannique de la concurrence a obtenu qu’il prévienne les fans à l’avance. Avec cette méthode, l’argent va à l’organisateur plutôt qu’aux revendeurs, mais beaucoup de fans la trouvent injuste." },
      { q: "Quel mode de vente attribue les billets aux personnes prêtes à payer le plus ?", o: ["Le tirage au sort parmi les inscrits", "La vente au premier arrivé à prix fixe", "La vente réservée aux membres du fan-club", "La vente aux enchères"], c: 3,
        e: "Dans une enchère, chacun propose un prix, et les places vont aux offres les plus élevées. Avec un tirage au sort, c’est la chance qui décide. Avec une file d’attente, ce sont les plus rapides ou les plus patients qui obtiennent une place. Le choix dépend de ce que l’on trouve juste." }
    ] },
    html: `
<h3>Épuisé en vingt minutes</h3>
<p>Votre artiste préféré annonce un concert dans un stade de 50 000 places. Le jour de la vente, vous vous connectez à l’heure exacte, comme des centaines de milliers d’autres personnes. Vous patientez longtemps dans une file d’attente en ligne. Puis un mot s’affiche, « épuisé ».</p>
<p>Quelques minutes plus tard, vous trouvez des billets sur un site de revente, deux ou trois fois plus chers. C’est agaçant, et cela se répète à chaque grande tournée. Comment est-ce possible ?</p>

<h3>Il y a plus de fans que de places</h3>
<p>Quand un produit a du succès, le vendeur peut en général en fabriquer davantage ou augmenter son prix. Pour un concert, c’est différent. On ne peut pas ajouter 20 000 places dans un stade, et l’organisateur fixe le prix plusieurs mois à l’avance.</p>
<p>Prenons un exemple imaginaire. Le billet coûte 80 francs. À ce prix, 70 000 personnes veulent venir, mais il n’y a que 50 000 places. Il y aura donc 20 000 déçus. Pour qu’il y ait exactement un fan par place, il faudrait vendre le billet 120 francs. À ce prix, 20 000 personnes renonceraient d’elles-mêmes (voir <a href="#c-offre-demande">l’offre et la demande</a>).</p>
<p>À 80 francs, il faut choisir autrement. Les billets vont aux plus rapides ou aux plus chanceux. Ce ne sont pas forcément les plus grands fans.</p>
<div class="vq-calc" data-calc="concert"><p>Le calculateur demande JavaScript. Dans l’exemple, le nombre de personnes prêtes à payer un prix p vaut 110 000 − 500 × p. Le prix qui remplit juste le stade est celui pour lequel ce nombre égale le nombre de places.</p></div>

<h3>D’où viennent les billets revendus plus cher ?</h3>
<p>Si un billet coûte 80 francs et que d’autres fans sont prêts à en payer 120, on peut gagner 40 francs en le revendant. Certains en ont fait un métier. Ils utilisent parfois des logiciels qui achètent des centaines de billets en quelques secondes, avant même que votre page soit chargée.</p>
<p>Avec des milliers de billets, cela représente beaucoup d’argent. L’artiste n’en reçoit rien, et les fans paient plus cher.</p>
<p>Les organisateurs essaient de se défendre. Ils impriment le nom de l’acheteur sur le billet, limitent le nombre de billets par personne ou ouvrent un site officiel où l’on revend au prix d’achat. En France, il est interdit de revendre régulièrement des billets sans l’accord de l’organisateur. En Suisse, il n’y a pas d’interdiction générale. Tout dépend surtout des conditions de vente, même si la loi interdit aux sites de revente de tromper les acheteurs.</p>

<h3>Pourquoi l’artiste ne demande-t-il pas 120 francs ?</h3>
<p>Il laisse apparemment de l’argent aux revendeurs. Il a pourtant de bonnes raisons de le faire.</p>
<p>D’abord, beaucoup de fans trouveraient cela injuste. En 1986, le psychologue <a href="#eco-kahneman">Daniel Kahneman</a> et les économistes Jack Knetsch et Richard Thaler ont posé la question suivante. Un magasin peut-il augmenter le prix de ses pelles le lendemain d’une tempête de neige ? La plupart des gens interrogés répondaient que non. On accepte qu’un prix monte quand les coûts montent, mais beaucoup moins quand le vendeur profite de la situation. Un artiste a besoin de ses fans pendant toute sa carrière, et il ne veut pas les fâcher.</p>
<p>Ensuite, un stade plein et une longue file d’attente donnent une bonne image. Enfin, un fan qui n’a pas trop dépensé pour son billet achète plus facilement une boisson, un t-shirt ou le prochain album. L’économiste Alan Krueger a étudié ces choix dans un livre sur l’économie de la musique, paru en 2019.</p>

<h3>Quand le prix monte pendant que vous attendez</h3>
<p>Certains organisateurs vendent leurs billets comme des billets d’avion. Le prix monte quand la demande est forte. On parle de <b>tarification dynamique</b>. L’argent va alors à l’organisateur plutôt qu’aux revendeurs, mais beaucoup de fans détestent cette méthode.</p>
<p>En 2024, le groupe Oasis annonce son retour au Royaume-Uni. Après une longue attente en ligne, des fans découvrent que certains billets coûtent plus du double du prix prévu. Dès que les billets les moins chers étaient partis, le vendeur en proposait d’autres, plus chers, sans l’avoir annoncé. L’autorité britannique de la concurrence a ouvert une enquête. En 2025, le vendeur a promis de prévenir les fans à l’avance et de mieux afficher les prix.</p>

<h3>Existe-t-il une meilleure solution ?</h3>
<p>Quand il n’y a pas assez de places pour tout le monde, il faut bien choisir. Chaque méthode a ses gagnants et ses perdants.</p>
<ul>
<li><b>La file d’attente</b> avantage les personnes qui ont du temps et une bonne connexion.</li>
<li><b>Le tirage au sort</b> donne la même chance à tous, mais un grand fan peut repartir sans rien.</li>
<li><b>Les enchères</b> rapportent le plus d’argent à l’organisateur, mais elles réservent les meilleures places aux plus riches (voir <a href="#c-encheres">les enchères</a>).</li>
</ul>
<p>Prenons une personne qui aurait payé jusqu’à 150 francs et qui obtient un billet à 80 francs. Elle a gagné 70 francs, que les économistes appellent le <a href="#c-surplus">surplus</a>. Selon la méthode choisie, ce gain va aux fans, à l’organisateur ou aux revendeurs. Laquelle vous paraît la plus juste ?</p>

<h3>Sources</h3>
<ul>
<li>Daniel Kahneman, Jack L. Knetsch et Richard H. Thaler, « Fairness as a Constraint on Profit Seeking: Entitlements in the Market », <i>American Economic Review</i>, 76 (4), 1986.</li>
<li>Alan B. Krueger, <i>Rockonomics: A Backstage Tour of What the Music Industry Can Teach Us about Economics and Life</i>, Currency, 2019.</li>
<li>Competition and Markets Authority (Royaume-Uni), enquête sur la vente des billets d’Oasis, 2024 et 2025.</li>
<li>Code pénal français, art. 313-6-2 (revente de billets sans autorisation de l’organisateur).</li>
</ul>

${retenir([
  "Un stade a un nombre de places fixe. Si le billet est bon marché, il y a plus de fans que de places.",
  "Il faut alors choisir qui pourra venir, avec une file d’attente, un tirage au sort ou des enchères.",
  "Les revendeurs gagnent de l’argent quand le billet coûte moins que ce que d’autres fans sont prêts à payer.",
  "Beaucoup d’artistes gardent un prix raisonnable pour ne pas fâcher leurs fans.",
  "Avec la tarification dynamique, le prix monte quand la demande est forte. L’organisateur gagne plus, mais beaucoup de fans trouvent cela injuste."
], `les notions <a href="#c-offre-demande">offre et demande</a>, <a href="#c-surplus">surplus</a> et <a href="#c-encheres">enchères</a>, et les situations <a href="#vq-soldes">sur les soldes</a> et <a href="#vq-pourboire">sur le pourboire</a>.`)}
`
  };
})();
