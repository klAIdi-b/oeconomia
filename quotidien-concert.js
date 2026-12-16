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
        ? `À ${chf(p)}, ${nb(d)} personnes veulent un billet pour ${nb(c)} places. Les billets partent en quelques minutes, au premier arrivé, premier servi. Un revendeur qui achète au prix officiel et revend vers ${chf(pe)} gagne environ ${chf(pe - p)} par billet.`
        : d === c
          ? "À ce prix, il y a autant de personnes prêtes à payer que de places. Le stade se remplit sans file d’attente ni revente."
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
        e: "Le prix est fixé à l’avance, souvent sous le niveau qui équilibrerait l’offre et la demande. À ce prix, la demande dépasse largement le nombre de places. Les billets vont alors aux plus rapides ou aux plus chanceux, pas forcément à ceux qui y tiennent le plus." },
      { q: "Dans l’exemple fictif, 50 000 places sont vendues à 80 francs, et le prix qui remplirait juste le stade serait de 120 francs. Combien un revendeur gagne-t-il environ par billet revendu à ce prix ?", o: ["80 francs", "120 francs", "200 francs", "40 francs"], c: 3,
        e: "Le revendeur achète à 80 francs et revend à 120 francs, soit environ 40 francs par billet, avant ses frais. Cet écart existe parce que le prix officiel reste inférieur au prix que le marché accepterait." },
      { q: "Selon une étude de Kahneman, Knetsch et Thaler (1986), pourquoi une entreprise peut-elle hésiter à monter ses prix quand la demande explose ?", o: ["Parce que les clients jugent injuste d’en profiter", "Parce que la loi plafonne le prix des billets de concert", "Parce que ses coûts baissent quand la demande augmente fortement", "Parce que ses concurrents baissent alors leurs prix"], c: 0,
        e: "L’étude montrait que beaucoup de gens jugent injuste qu’un vendeur augmente ses prix pour la seule raison que la demande est forte, comme un magasin qui monte le prix des pelles au lendemain d’une tempête de neige. Un artiste qui fait payer trop cher risque de fâcher ses fans, dont il dépend sur la durée." },
      { q: "Que reproche-t-on souvent à la tarification dynamique des billets, qui fait monter le prix en temps réel selon la demande ?", o: ["Elle rend les billets moins chers pour les derniers acheteurs", "Elle supprime le marché de la revente en ligne", "Le prix grimpe pendant que les fans attendent en ligne", "Elle oblige les stades à réduire leur nombre de places assises"], c: 2,
        e: "En 2024, lors de la vente des billets d’Oasis au Royaume-Uni, une pratique proche a fait scandale. Des fans ont vu le prix plus que doubler pendant leur attente en ligne. Le vendeur ouvrait des catégories de plus en plus chères sans l’avoir annoncé. En 2025, l’autorité britannique de la concurrence a obtenu qu’il prévienne les fans à l’avance. La tarification dynamique capte pour l’organisateur l’argent qui irait sinon aux revendeurs, mais elle choque beaucoup de fans." },
      { q: "Quel mode de vente attribue les billets aux personnes prêtes à payer le plus ?", o: ["Le tirage au sort parmi les inscrits", "La vente au premier arrivé à prix fixe", "La vente réservée aux membres du fan-club", "La vente aux enchères"], c: 3,
        e: "Dans une enchère, chacun propose un prix, et les places vont aux offres les plus élevées. Le tirage au sort et la file d’attente répartissent les places autrement, par la chance ou par le temps passé. Chaque méthode a ses avantages, et le choix dépend de ce qu’on juge juste." }
    ] },
    html: `
<h3>Épuisé en vingt minutes</h3>
<p>Une star annonce un concert dans un stade de 50 000 places. Le jour de la mise en vente, des centaines de milliers de personnes se connectent. Après des heures dans une file d’attente virtuelle, la plupart découvrent le mot « épuisé ». Quelques minutes plus tard, des billets réapparaissent sur des sites de revente, deux ou trois fois plus chers. La scène se répète à chaque tournée attendue, et elle pose une question économique toute simple. Qui obtient un bien quand il n’y en a pas assez pour tout le monde ?</p>

<h3>Un prix trop bas pour le marché</h3>
<p>Sur un marché ordinaire, le prix monte ou baisse jusqu’à ce que la quantité demandée égale la quantité offerte. C’est la loi de l’<a href="#c-offre-demande">offre et de la demande</a>. Un concert échappe en partie à cette règle. L’offre y est fixe, puisqu’elle se limite au nombre de places du stade, et le prix est décidé à l’avance par l’organisateur. Si ce prix est inférieur à celui qui équilibrerait le marché, la demande dépasse l’offre, et il faut trouver un autre moyen de choisir qui entre.</p>
<p>Prenons un exemple fictif, volontairement simple. Le billet est vendu 80 francs. À ce prix, 70 000 personnes en veulent un, pour 50 000 places. Pour remplir juste le stade, sans personne de trop, il faudrait le vendre 120 francs. C’est le prix de marché, celui qui équilibre l’offre et la demande. À 80 francs, les 20 000 fans en trop repartent les mains vides, et rien ne garantit que les heureux élus soient ceux qui y tenaient le plus.</p>
<div class="vq-calc" data-calc="concert"><p>Le calculateur demande JavaScript. Dans l’exemple, le nombre de personnes prêtes à payer un prix p vaut 110 000 − 500 × p. Le prix qui remplit juste le stade est celui pour lequel ce nombre égale le nombre de places.</p></div>

<h3>Le marché noir et la revente</h3>
<p>Quand un bien est vendu sous son prix de marché, un écart s’ouvre entre ce que paie l’acheteur et ce que d’autres accepteraient de payer. Cet écart attire les revendeurs, parfois équipés de logiciels qui achètent des centaines de billets en quelques secondes. Dans l’exemple, un billet acheté 80 francs peut se revendre vers 120 francs, soit environ 40 francs de gain. Multipliée par des milliers de billets, cette différence ne va ni à l’artiste ni aux fans, mais aux intermédiaires.</p>
<p>Pour freiner la revente, les organisateurs émettent des billets nominatifs, limitent le nombre de billets par personne ou ouvrent des plateformes de revente officielles au prix d’achat. Plusieurs pays encadrent aussi la revente. La France, par exemple, punit la revente habituelle de billets sans l’accord de l’organisateur. En Suisse, il n’existe pas d’interdiction générale, et les règles dépendent surtout des conditions de vente de l’organisateur, même si la loi contre la concurrence déloyale s’applique aux plateformes qui trompent les acheteurs.</p>

<h3>Pourquoi ne pas vendre plus cher ?</h3>
<p>Si les fans sont prêts à payer 120 francs, pourquoi l’organisateur se contente-t-il de 80 ? La première raison tient à l’équité. Le psychologue <a href="#eco-kahneman">Daniel Kahneman</a> et les économistes Jack Knetsch et Richard Thaler ont montré en 1986 que beaucoup de gens jugent injuste qu’un vendeur profite d’une forte demande pour monter ses prix. Un artiste qui ferait payer très cher risquerait de fâcher ses fans, dont il dépend sur toute sa carrière. Une salle comble et une longue file d’attente font d’ailleurs aussi partie de son image.</p>
<p>La seconde raison est commerciale. Un fan qui a payé son billet un prix raisonnable dépense plus volontiers pour les boissons, les t-shirts ou le prochain album. L’économiste Alan Krueger a étudié ces choix dans un livre consacré à l’économie de la musique, paru en 2019.</p>
<p>Certains organisateurs ont pourtant franchi le pas de la <b>tarification dynamique</b>, où le prix monte en temps réel avec la demande, comme pour les billets d’avion. Elle capte pour l’organisateur l’argent qui irait sinon aux revendeurs. Mais elle choque. En 2024, une pratique proche a fait scandale lors de la vente des billets de la tournée de reformation d’Oasis au Royaume-Uni. Des fans ont vu le prix de certains billets plus que doubler pendant leur attente. Le vendeur ouvrait en effet une catégorie plus chère dès que la précédente était épuisée, sans l’avoir annoncé. L’autorité britannique de la concurrence a enquêté, et en 2025, le vendeur s’est engagé à prévenir les fans à l’avance et à mieux afficher les prix.</p>

<h3>File d’attente, tirage au sort ou enchères</h3>
<p>Quand le prix ne fait pas le tri, d’autres méthodes s’en chargent. La <b>file d’attente</b> favorise ceux qui ont du temps ou une bonne connexion. Le <b>tirage au sort</b> parmi les inscrits donne à chacun la même chance. La <b>vente aux enchères</b> attribue les places à ceux qui offrent le plus, et elle maximise les recettes, mais elle réserve les meilleures places aux plus riches (voir la notion <a href="#c-encheres">enchères</a>). Aucune méthode n’est neutre, car chacune répartit autrement le <a href="#c-surplus">surplus</a>, cet écart entre ce que les fans sont prêts à payer et ce qu’ils paient vraiment.</p>

<h3>Sources</h3>
<ul>
<li>Daniel Kahneman, Jack L. Knetsch et Richard H. Thaler, « Fairness as a Constraint on Profit Seeking: Entitlements in the Market », <i>American Economic Review</i>, 76 (4), 1986.</li>
<li>Alan B. Krueger, <i>Rockonomics: A Backstage Tour of What the Music Industry Can Teach Us about Economics and Life</i>, Currency, 2019.</li>
<li>Competition and Markets Authority (Royaume-Uni), enquête sur la vente des billets d’Oasis, 2024 et 2025.</li>
<li>Code pénal français, art. 313-6-2 (revente de billets sans autorisation de l’organisateur).</li>
</ul>

${retenir([
  "Quand le prix d’un billet est fixé sous le prix du marché, la demande dépasse le nombre de places.",
  "Il faut alors un autre moyen de choisir qui entre, comme la file d’attente, le tirage au sort ou les enchères.",
  "L’écart entre le prix officiel et le prix de marché attire les revendeurs.",
  "Les artistes vendent souvent sous le prix de marché, par souci d’équité et pour garder leurs fans.",
  "La tarification dynamique capte cet écart pour l’organisateur, mais beaucoup de fans la jugent injuste."
], `les notions <a href="#c-offre-demande">offre et demande</a>, <a href="#c-surplus">surplus</a> et <a href="#c-encheres">enchères</a>, et les situations <a href="#vq-soldes">sur les soldes</a> et <a href="#vq-pourboire">sur le pourboire</a>.`)}
`
  };
})();
