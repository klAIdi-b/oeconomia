/* Œconomia, l’économie du quotidien : l’abonnement qu’on oublie de résilier (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemple chiffré fictif. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => x.toLocaleString("fr-CH", { minimumFractionDigits: Number.isInteger(x) ? 0 : 2, maximumFractionDigits: 2 }) + " fr.";

  OEC.calculs = OEC.calculs || {};
  /* Abonnement mensuel contre entrées à l’unité, selon le nombre de visites prévues et réelles. */
  OEC.calculs.abonnement = (el) => {
    el.innerHTML = `<p class="vq-t">Abonnement ou entrées à l’unité ? (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqaP">Abonnement par mois<output id="vqaP-o"></output></label><input type="range" id="vqaP" min="20" max="120" step="5" value="70"></div>
        <div class="ctrl"><label for="vqaU">Prix d’une entrée à l’unité<output id="vqaU-o"></output></label><input type="range" id="vqaU" min="5" max="30" step="1" value="15"></div>
        <div class="ctrl"><label for="vqaV">Visites prévues par mois<output id="vqaV-o"></output></label><input type="range" id="vqaV" min="1" max="20" step="1" value="10"></div>
        <div class="ctrl"><label for="vqaR">Visites réelles par mois<output id="vqaR-o"></output></label><input type="range" id="vqaR" min="0" max="20" step="1" value="4"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Prix par visite prévu</small><b id="vqaR1"></b></div>
        <div><small>Prix par visite réel</small><b id="vqaR2"></b></div>
        <div><small>Surcoût sur un an par rapport aux entrées à l’unité</small><b id="vqaR3"></b></div>
      </div>
      <p class="vq-msg" id="vqaMsg"></p>`;
    const q = (s) => el.querySelector(s), P = q("#vqaP"), U = q("#vqaU"), V = q("#vqaV"), R = q("#vqaR");
    const maj = () => {
      const p = +P.value, u = +U.value, v = +V.value, r = +R.value;
      q("#vqaP-o").textContent = chf(p); q("#vqaU-o").textContent = chf(u); q("#vqaV-o").textContent = String(v); q("#vqaR-o").textContent = String(r);
      q("#vqaR1").textContent = chf(Math.round(p / v * 100) / 100);
      q("#vqaR2").textContent = r === 0 ? "aucune visite" : chf(Math.round(p / r * 100) / 100);
      const ecart = (p - r * u) * 12;
      q("#vqaR3").textContent = ecart > 0 ? chf(ecart) + " de trop" : chf(-ecart) + " d’économie";
      q("#vqaMsg").textContent = ecart > 0
        ? (p / v < u ? "Au moment de signer, l’abonnement semblait avantageux. " : "Même avec les visites prévues, l’abonnement revenait déjà plus cher que les entrées à l’unité. ") + `Avec ${r} visite${r > 1 ? "s" : ""} par mois, les entrées à l’unité auraient coûté ${chf(r * u)} par mois au lieu de ${chf(p)}.`
        : "Avec ce nombre de visites, l’abonnement revient moins cher que les entrées à l’unité.";
    };
    [P, U, V, R].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["abonnement"] = {
    auteurs: ["kahneman"],
    notions: ["cout-opportunite", "aversion-pertes", "concurrence-imparfaite"],
    liens: { situations: ["epargner", "occasion"] },
    quiz: { theme: "marche", quiz: [
      { q: "Dans l’étude de DellaVigna et Malmendier sur des salles de sport américaines, que payaient en moyenne les abonnés mensuels par visite ?", o: ["Moins, car ils venaient plus souvent que prévu", "À peu près le prix d’une visite avec un carnet de dix entrées", "Plus que le prix d’une visite avec un carnet de dix entrées", "Moins de la moitié du prix d’une visite avec un carnet"], c: 2,
        e: "Les abonnés payaient plus de 70 dollars par mois et venaient en moyenne un peu plus de quatre fois. Chaque visite leur revenait à plus de 17 dollars, alors qu’un carnet de dix entrées revenait à 10 dollars la visite. Au moment de signer, ils surestimaient leur assiduité future." },
      { q: "Pourquoi beaucoup d’entreprises proposent-elles un essai gratuit qui se transforme automatiquement en abonnement payant ?", o: ["Parce qu’une partie des clients oublie de résilier à temps", "Parce que la loi leur interdit de vendre sans essai gratuit", "Parce que l’essai gratuit est financé par la publicité diffusée pendant l’essai", "Parce que les clients préfèrent payer plus cher après l’essai"], c: 0,
        e: "Passer à l’abonnement payant ne demande aucun geste, alors que résilier en demande un. Une partie des clients laisse filer la date, par inattention ou par inertie. L’entreprise compte aussi sur l’attachement qui naît une fois qu’on a pris l’habitude du service." },
      { q: "Qu’appelle-t-on un coût de changement, ou coût de sortie ?", o: ["Le prix payé pour un abonnement plus haut de gamme", "La taxe que l’État prélève sur chaque abonnement résilié", "La réduction offerte aux nouveaux clients d’un concurrent", "L’effort, le temps ou l’argent nécessaires pour quitter un fournisseur"], c: 3,
        e: "Chercher le bouton de résiliation, respecter un préavis, transférer ses données ou réapprendre un autre service coûtent du temps et de l’effort. Ces coûts retiennent des clients même quand une meilleure offre existe ailleurs, ce qui affaiblit la concurrence." },
      { q: "Pourquoi un abonnement qu’on n’utilise plus est-il souvent gardé des mois ?", o: ["Parce que la loi impose une durée minimale d’un an", "Parce que la dépense mensuelle est faible et passe inaperçue", "Parce que le prix baisse automatiquement avec le temps", "Parce que la banque refuse d’arrêter un prélèvement automatique"], c: 1,
        e: "Une petite somme prélevée automatiquement chaque mois attire peu l’attention. Elle ne demande aucune décision, alors que résilier en demande une. La durée et le préavis dépendent du contrat, pas d’une règle générale." },
      { q: "Pourquoi garder un abonnement inutile pour « ne pas perdre » les mois déjà payés est-il une erreur de raisonnement ?", o: ["Parce que les mois déjà payés sont remboursés à la résiliation", "Parce que le prix de l’abonnement baisse avec l’ancienneté", "Parce que l’argent déjà versé est perdu dans tous les cas", "Parce que la résiliation entraîne une pénalité fixée par la loi"], c: 2,
        e: "C’est un coût irrécupérable. Les mois déjà payés ne reviendront pas, qu’on garde l’abonnement ou non. La seule question utile est de savoir si les prochains mois vaudront leur prix. Ce piège est proche de l’aversion aux pertes, qui fait peser une perte plus lourd qu’un gain de même montant." }
    ] },
    html: `
<h3>La bonne résolution de janvier</h3>
<p>En janvier, une salle de sport propose un abonnement à 70 francs par mois, ou des entrées à 15 francs l’unité. Avec dix séances prévues chaque mois, l’abonnement semble une évidence, à 7 francs la séance. En mars, les bonnes résolutions ont fondu, et les séances sont tombées à quatre par mois. Chacune revient désormais à 17,50 francs, plus cher que l’entrée à l’unité. Et pendant ce temps, l’abonnement continue d’être prélevé.</p>
<p>Cette histoire est si fréquente qu’elle a fait l’objet d’études économiques sérieuses. Elle montre comment les entreprises fixent leurs prix, et pourquoi les consommateurs se trompent de façon prévisible.</p>

<h3>Payer pour ne pas y aller</h3>
<p>En 2006, les économistes Stefano DellaVigna et Ulrike Malmendier ont publié une étude au titre parlant, « Payer pour ne pas aller à la salle de sport ». Ils y suivaient des milliers de membres de trois clubs américains. Les abonnés mensuels payaient plus de 70 dollars par mois, mais venaient en moyenne un peu plus de quatre fois. Chaque visite leur revenait donc à plus de 17 dollars, alors qu’un carnet de dix entrées leur aurait coûté 10 dollars la visite. Beaucoup continuaient en outre à payer plusieurs mois après leur dernière visite.</p>
<p>Le problème ne vient pas d’un manque d’information. Au moment de signer, les clients surestiment leur assiduité future. La personne qui s’abonne en janvier imagine une version d’elle-même plus disciplinée que celle qui, en mars, préfère rester au chaud. Les économistes du comportement parlent d’un <b>biais pour le présent</b>, qui fait peser le plaisir et l’effort d’aujourd’hui plus lourd que ceux de demain. À l’inverse, d’autres clients savent qu’ils risquent de se relâcher et prennent l’abonnement justement pour s’obliger à y aller.</p>
<div class="vq-calc" data-calc="abonnement"><p>Le calculateur demande JavaScript. Prix par visite = abonnement mensuel ÷ nombre de visites. On le compare au prix d’une entrée à l’unité.</p></div>

<h3>Ce que les entreprises ont compris</h3>
<p>Pour une entreprise, l’abonnement présente plusieurs avantages. Il assure des recettes régulières et prévisibles, et il rapporte aussi grâce aux clients qui paient sans utiliser le service. Plusieurs techniques jouent sur les mêmes ressorts.</p>
<ul>
<li><b>L’essai gratuit</b> qui devient payant sans autre démarche. Continuer ne demande rien, résilier demande un geste, et une partie des clients laisse passer la date.</li>
<li><b>Le renouvellement automatique</b>, qui transforme une décision unique en paiement sans fin. Une petite somme prélevée chaque mois attire peu l’attention.</li>
<li><b>La résiliation compliquée</b>, avec un préavis, un formulaire, un appel téléphonique ou un bouton difficile à trouver. Ces <b>coûts de changement</b> retiennent des clients qui partiraient sinon. Ils affaiblissent aussi la concurrence, car une meilleure offre ailleurs attire alors moins de monde. C’est une forme de <a href="#c-concurrence-imparfaite">concurrence imparfaite</a>.</li>
<li><b>L’offre de retenue</b>, une réduction proposée au moment de partir. Elle montre que le prix normal n’était pas le seul possible.</li>
</ul>
<p>Garder un abonnement inutile pour ne pas « perdre » l’argent déjà versé est une autre erreur fréquente. Or cet argent est perdu de toute façon, et seules les dépenses à venir devraient compter dans la décision. Les économistes parlent du biais des <b>coûts irrécupérables</b>. Il est proche de l’<a href="#c-aversion-pertes">aversion aux pertes</a>, étudiée par <a href="#eco-kahneman">Daniel Kahneman</a> et Amos Tversky, qui fait peser une perte plus lourd qu’un gain de même montant. Ce qui compte vraiment est le <a href="#c-cout-opportunite">coût d’opportunité</a>, c’est-à-dire ce que les 70 francs mensuels pourraient financer d’autre.</p>

<h3>Ce que dit le droit</h3>
<p>En Suisse, il n’existe pas de droit général de rétractation pour les achats en ligne. Le Code des obligations ne prévoit un droit de révocation de quatorze jours, appelé rétractation dans l’Union européenne, que pour certains contrats conclus à domicile, dans la rue ou par téléphone. Ce droit sert à revenir sur un contrat tout juste conclu, pas à mettre fin à un abonnement en cours. Pour un abonnement, la durée, le renouvellement et le préavis de résiliation dépendent donc surtout du contrat et de ses conditions générales. La loi contre la concurrence déloyale interdit toutefois les conditions générales qui désavantagent fortement le consommateur de façon contraire à la bonne foi.</p>
<p>D’autres pays sont allés plus loin. Depuis 2022, l’Allemagne exige un bouton de résiliation sur les sites qui vendent des contrats en ligne, et limite le préavis après la première période. Dans l’Union européenne, une directive de 2023 impose depuis le 19 juin 2026 un bouton de rétractation bien visible pour les contrats conclus en ligne. Ce second bouton n’a pas le même rôle que le premier. Il permet de renoncer au contrat pendant le délai légal de quatorze jours, mais ne sert pas à résilier un abonnement en cours. Plusieurs pays ont d’ailleurs intégré cette directive à leur loi avec retard.</p>

<h3>Sources</h3>
<ul>
<li>Stefano DellaVigna et Ulrike Malmendier, « Paying Not to Go to the Gym », <i>American Economic Review</i>, 96 (3), 2006.</li>
<li>Code des obligations, art. 40a à 40f (droit de révocation).</li>
<li>Loi fédérale contre la concurrence déloyale, art. 8 (conditions commerciales abusives).</li>
<li>Directive (UE) 2023/2673 sur les contrats de services financiers conclus à distance, qui ajoute à la directive 2011/83/UE la fonction de rétractation, valable pour tous les contrats conclus en ligne.</li>
</ul>

${retenir([
  "Au moment de s’abonner, beaucoup de gens surestiment l’usage qu’ils feront du service.",
  "L’essai gratuit qui devient payant, le renouvellement automatique et la résiliation compliquée tirent parti de l’inertie des clients.",
  "Les coûts de changement retiennent les clients et affaiblissent la concurrence.",
  "L’argent déjà versé est perdu de toute façon. Seules les dépenses à venir devraient compter.",
  "En Suisse, l’abonnement dépend surtout du contrat. L’Allemagne impose un bouton de résiliation en ligne, et l’Union européenne un bouton de rétractation."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-aversion-pertes">aversion aux pertes</a> et <a href="#c-concurrence-imparfaite">concurrence imparfaite</a>, et les situations <a href="#vq-epargner">sur l’épargne</a> et <a href="#vq-occasion">sur la voiture d’occasion</a>.`)}
`
  };
})();
