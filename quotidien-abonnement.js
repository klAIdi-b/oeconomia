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
        ? (p / v < u ? "Au moment de signer, l’abonnement semblait être une bonne idée. " : "Même en venant aussi souvent que prévu, vous auriez payé moins cher avec des entrées. ") + `Avec ${r} visite${r > 1 ? "s" : ""} par mois, vous auriez payé ${chf(r * u)} d’entrées au lieu de ${chf(p)} d’abonnement.`
        : ecart === 0 ? "Avec ce nombre de visites, vous payez la même chose avec l’abonnement ou avec des entrées." : "Avec ce nombre de visites, l’abonnement vous coûte moins cher que des entrées.";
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
        e: "Les abonnés payaient plus de 70 dollars par mois et venaient en moyenne un peu plus de quatre fois. Chaque visite leur coûtait plus de 17 dollars, alors qu’elle en coûtait 10 avec un carnet. Au moment de signer, ils pensaient venir plus souvent." },
      { q: "Pourquoi beaucoup d’entreprises proposent-elles un essai gratuit qui se transforme automatiquement en abonnement payant ?", o: ["Parce qu’une partie des clients oublie de résilier à temps", "Parce que la loi leur interdit de vendre sans essai gratuit", "Parce que l’essai gratuit est financé par la publicité diffusée pendant l’essai", "Parce que les clients préfèrent payer plus cher après l’essai"], c: 0,
        e: "Pour continuer, vous n’avez rien à faire. Pour arrêter, vous devez y penser et agir. Une partie des clients oublie la date ou remet la démarche à plus tard. D’autres ont pris l’habitude du service et ne veulent plus s’en passer." },
      { q: "Qu’appelle-t-on un coût de changement, ou coût de sortie ?", o: ["Le prix payé pour un abonnement plus haut de gamme", "La taxe que l’État prélève sur chaque abonnement résilié", "La réduction offerte aux nouveaux clients d’un concurrent", "L’effort, le temps ou l’argent nécessaires pour quitter un fournisseur"], c: 3,
        e: "Il faut chercher le bouton pour résilier, respecter un délai, transférer ses données et apprendre à utiliser un autre service. Tout cela prend du temps. Des clients restent donc, même quand ils pourraient payer moins cher ailleurs." },
      { q: "Pourquoi un abonnement qu’on n’utilise plus est-il souvent gardé des mois ?", o: ["Parce que la loi impose une durée minimale d’un an", "Parce que la dépense mensuelle est faible et passe inaperçue", "Parce que le prix baisse automatiquement avec le temps", "Parce que la banque refuse d’arrêter un prélèvement automatique"], c: 1,
        e: "Une petite somme payée automatiquement se remarque à peine. Il n’y a rien à faire pour continuer, alors qu’il faut agir pour arrêter. La durée et le délai de résiliation dépendent du contrat, et non d’une règle générale." },
      { q: "Pourquoi garder un abonnement inutile pour « ne pas perdre » les mois déjà payés est-il une erreur de raisonnement ?", o: ["Parce que les mois déjà payés sont remboursés à la résiliation", "Parce que le prix de l’abonnement baisse avec l’ancienneté", "Parce que l’argent déjà versé est perdu dans tous les cas", "Parce que la résiliation entraîne une pénalité fixée par la loi"], c: 2,
        e: "L’argent des mois passés ne reviendra pas, que vous gardiez l’abonnement ou non. C’est un coût irrécupérable. Demandez-vous plutôt si les prochains mois valent leur prix. Nous tombons facilement dans ce piège, parce que nous détestons perdre." }
    ] },
    html: `
<h3>La bonne résolution de janvier</h3>
<p>En janvier, vous décidez de vous remettre au sport. La salle du quartier propose un abonnement à 70 francs par mois, ou des entrées à 15 francs. Vous comptez venir dix fois par mois. Le calcul est vite fait. Avec l’abonnement, chaque séance ne coûte que 7 francs.</p>
<p>En mars, il fait froid, le courage vous manque, et vous n’y allez plus que quatre fois par mois. Chaque séance vous revient maintenant à 17,50 francs. Vous auriez payé moins cher en achetant des entrées. Pourtant, les 70 francs continuent de quitter votre compte tous les mois.</p>
<p>Cela arrive à tant de monde que des économistes l’ont étudié.</p>

<h3>Payer pour ne pas y aller</h3>
<p>En 2006, Stefano DellaVigna et Ulrike Malmendier publient une étude sur trois clubs de sport américains. Son titre est déjà tout un programme, « Payer pour ne pas aller à la salle de sport ». Ils ont suivi des milliers de membres.</p>
<p>Les abonnés payaient plus de 70 dollars par mois et venaient en moyenne un peu plus de quatre fois. Chaque visite leur coûtait donc plus de 17 dollars. Avec un carnet de dix entrées, ils n’auraient payé que 10 dollars par visite. Beaucoup ont même continué à payer pendant plusieurs mois après leur dernière visite.</p>
<p>Ces gens savaient compter. Ils se sont surtout trompés sur eux-mêmes. En janvier, on s’imagine facilement en train de courir trois fois par semaine. Mais le soir venu, le canapé est plus confortable. Nous donnons beaucoup d’importance à l’effort d’aujourd’hui, et nous croyons toujours que celui de demain sera plus facile. Les économistes appellent cela le <b>biais pour le présent</b>.</p>
<p>Il existe aussi des personnes qui se connaissent bien. Elles savent qu’elles risquent d’abandonner, et elles prennent un abonnement justement pour s’obliger à venir.</p>
<p>Et vous, à partir de combien de visites votre abonnement vaut-il la peine ?</p>
<div class="vq-calc" data-calc="abonnement"><p>Le calculateur demande JavaScript. Prix par visite = abonnement mensuel ÷ nombre de visites. On le compare au prix d’une entrée à l’unité.</p></div>

<h3>Comment les entreprises en profitent-elles ?</h3>
<p>Une entreprise aime les abonnements, parce qu’elle sait à peu près combien elle va encaisser chaque mois. Elle gagne aussi de l’argent avec les clients qui paient sans venir. Plusieurs méthodes l’aident à garder ses clients.</p>
<ul>
<li><b>L’essai gratuit.</b> Le premier mois ne coûte rien, puis vous payez automatiquement. Il faut penser à annuler à temps, et beaucoup de gens oublient.</li>
<li><b>Le renouvellement automatique.</b> Vous avez dit oui une fois, et vous payez jusqu’à ce que vous disiez non. Une petite somme se remarque à peine sur un relevé de compte.</li>
<li><b>La résiliation compliquée.</b> Il faut envoyer une lettre, téléphoner ou chercher un bouton bien caché. Certains clients abandonnent en route, même quand ils ont trouvé moins cher ailleurs. Ces efforts s’appellent des <b>coûts de changement</b>. Ils affaiblissent la concurrence (voir <a href="#c-concurrence-imparfaite">la concurrence imparfaite</a>).</li>
<li><b>Le cadeau de dernière minute.</b> Au moment où vous voulez partir, on vous propose soudain un rabais. Vous découvrez alors que l’entreprise pouvait vous demander moins.</li>
</ul>

<h3>« J’ai déjà payé, autant continuer »</h3>
<p>Vous avez peut-être déjà pensé cela. Vous n’allez plus à la salle, mais vous gardez l’abonnement, car vous ne voulez pas avoir payé pour rien. Or l’argent des mois passés ne reviendra pas, que vous résiliiez ou non. Les économistes parlent de <b>coûts irrécupérables</b>.</p>
<p>Si nous avons du mal à l’accepter, c’est que nous détestons perdre. <a href="#eco-kahneman">Daniel Kahneman</a> et Amos Tversky ont montré qu’une perte nous touche plus qu’un gain du même montant (voir <a href="#c-aversion-pertes">l’aversion aux pertes</a>).</p>
<p>Il vaut mieux penser aux mois qui viennent. Que pourriez-vous faire d’autre avec 70 francs par mois ? En un an, cela représente 840 francs. C’est ce que les économistes appellent le <a href="#c-cout-opportunite">coût d’opportunité</a>.</p>

<h3>Pouvez-vous changer d’avis après avoir signé ?</h3>
<p>En Suisse, beaucoup de gens croient qu’ils ont toujours quatorze jours pour annuler un achat en ligne. C’est faux. La loi donne ce droit seulement pour certains contrats, par exemple ceux que vous signez chez vous, dans la rue ou par téléphone. Il permet d’annuler un contrat que vous venez de signer, et non d’arrêter un abonnement en cours.</p>
<p>Pour un abonnement, il faut donc lire le contrat. C’est lui qui fixe la durée, le renouvellement et le délai pour résilier. La loi protège tout de même les consommateurs contre les conditions générales très déséquilibrées et contraires à la bonne foi.</p>
<p>Certains pays aident davantage les clients. Depuis 2022, les sites allemands qui vendent des contrats en ligne doivent afficher un bouton pour résilier. Le délai de résiliation est aussi limité après la première période. Dans l’Union européenne, un autre bouton est obligatoire depuis le 19 juin 2026. Il permet d’annuler un contrat en ligne pendant les quatorze premiers jours, mais pas de résilier un abonnement plus ancien. Plusieurs pays ont adapté leur loi avec du retard.</p>
<p>Le plus simple reste de noter la date de fin dans votre agenda le jour où vous vous abonnez.</p>

<h3>Sources</h3>
<ul>
<li>Stefano DellaVigna et Ulrike Malmendier, « Paying Not to Go to the Gym », <i>American Economic Review</i>, 96 (3), 2006.</li>
<li>Code des obligations, art. 40a à 40f (droit de révocation).</li>
<li>Loi fédérale contre la concurrence déloyale, art. 8 (conditions commerciales abusives).</li>
<li>Directive (UE) 2023/2673 sur les contrats de services financiers conclus à distance, qui ajoute à la directive 2011/83/UE la fonction de rétractation, valable pour tous les contrats conclus en ligne.</li>
</ul>

${retenir([
  "Au moment de nous abonner, nous croyons souvent que nous utiliserons le service plus que nous ne le ferons vraiment.",
  "L’essai gratuit, le renouvellement automatique et la résiliation compliquée profitent aux entreprises, parce que beaucoup de clients oublient ou renoncent.",
  "L’argent déjà payé ne reviendra pas. Pour décider, pensez seulement aux mois à venir.",
  "Quand il est difficile de partir, les entreprises se font moins concurrence.",
  "En Suisse, il n’y a pas de délai général de quatorze jours pour annuler un achat en ligne. Tout dépend surtout du contrat."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-aversion-pertes">aversion aux pertes</a> et <a href="#c-concurrence-imparfaite">concurrence imparfaite</a>, et les situations <a href="#vq-epargner">sur l’épargne</a> et <a href="#vq-occasion">sur la voiture d’occasion</a>.`)}
`
  };
})();
