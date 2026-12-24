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
        e: "Pour continuer, il n’y a rien à faire, alors que pour arrêter, il faut y penser et agir. Une partie des clients oublie donc la date ou remet la démarche à plus tard, et d’autres ont pris l’habitude du service et ne veulent plus s’en passer." },
      { q: "Qu’appelle-t-on un coût de changement, ou coût de sortie ?", o: ["Le prix payé pour un abonnement plus haut de gamme", "La taxe que l’État prélève sur chaque abonnement résilié", "La réduction offerte aux nouveaux clients d’un concurrent", "L’effort, le temps ou l’argent nécessaires pour quitter un fournisseur"], c: 3,
        e: "Il faut chercher le bouton pour résilier, respecter un délai, transférer ses données et apprendre à utiliser un autre service. Tout cela prend du temps. Des clients restent donc, même quand ils pourraient payer moins cher ailleurs." },
      { q: "Pourquoi un abonnement qu’on n’utilise plus est-il souvent gardé des mois ?", o: ["Parce que la loi impose une durée minimale d’un an", "Parce que la dépense mensuelle est faible et passe inaperçue", "Parce que le prix baisse automatiquement avec le temps", "Parce que la banque refuse d’arrêter un prélèvement automatique"], c: 1,
        e: "Une petite somme payée automatiquement se remarque à peine. Il n’y a rien à faire pour continuer, alors qu’il faut agir pour arrêter. La durée et le délai de résiliation dépendent du contrat, et non d’une règle générale." },
      { q: "Pourquoi garder un abonnement inutile pour « ne pas perdre » les mois déjà payés est-il une erreur de raisonnement ?", o: ["Parce que les mois déjà payés sont remboursés à la résiliation", "Parce que le prix de l’abonnement baisse avec l’ancienneté", "Parce que l’argent déjà versé est perdu dans tous les cas", "Parce que la résiliation entraîne une pénalité fixée par la loi"], c: 2,
        e: "L’argent des mois passés ne reviendra pas, que vous gardiez l’abonnement ou non. C’est un coût irrécupérable. Demandez-vous plutôt si les prochains mois valent leur prix. Nous tombons facilement dans ce piège, parce que nous détestons perdre." }
    ] },
    html: `
<h3>La bonne résolution de janvier</h3>
<p>Tout commence en général après les fêtes. On a un peu trop mangé, on se promet de se remettre au sport, et la salle du quartier propose justement un abonnement à 70 francs par mois, alors qu’une entrée coûte 15 francs. En y allant dix fois par mois, chaque séance ne reviendrait qu’à 7 francs. Le calcul est vite fait, et l’on signe avec la satisfaction de prendre enfin les choses en main.</p>
<p>Puis arrive le mois de mars. Il fait froid, les journées de travail sont longues, et l’on n’y va plus que quatre fois par mois. Chaque séance coûte désormais 17,50 francs, soit plus que l’entrée que l’on avait trouvée trop chère. Et pendant ce temps, les 70 francs continuent de quitter le compte tous les mois, avec une régularité que nous n’avons pas eue.</p>

<h3>Payer pour ne pas y aller</h3>
<p>Cette petite histoire est si répandue que deux économistes, Stefano DellaVigna et Ulrike Malmendier, lui ont consacré une étude en 2006, sous un titre délicieux : « Payer pour ne pas aller à la salle de sport ». Ils ont suivi des milliers de membres de trois clubs américains. Les abonnés payaient plus de 70 dollars par mois et venaient en moyenne un peu plus de quatre fois, si bien que chaque visite leur coûtait plus de 17 dollars. Avec un carnet de dix entrées, ils n’en auraient payé que 10. Beaucoup ont même continué à payer plusieurs mois après leur dernière visite.</p>
<p>Ces gens savaient pourtant compter. S’ils se sont trompés, c’est surtout sur eux-mêmes. En janvier, on s’imagine sans peine en train de courir trois fois par semaine, parce que l’effort est encore loin. Le soir venu, c’est une autre affaire, et le canapé a de solides arguments. Les économistes parlent de <b>biais pour le présent</b> : nous donnons beaucoup de poids à ce qui se passe aujourd’hui, et nous comptons un peu trop sur la bonne volonté de celui ou celle que nous serons demain.</p>
<p>Certains le savent d’ailleurs très bien, et prennent un abonnement justement pour s’obliger à y aller. Reste à savoir si cela marche. Le calculateur ci-dessous permet de voir à partir de combien de visites l’abonnement en vaut la peine.</p>
<div class="vq-calc" data-calc="abonnement"><p>Le calculateur demande JavaScript. Prix par visite = abonnement mensuel ÷ nombre de visites. On le compare au prix d’une entrée à l’unité.</p></div>

<h3>L’art de garder un client</h3>
<p>Pour une entreprise, un abonné est un client idéal. Elle sait à l’avance ce qu’elle encaissera, et elle gagne aussi de l’argent avec ceux qui paient sans jamais venir. On comprend qu’elle fasse tout pour le garder, et les moyens ne manquent pas.</p>
<p>Il y a d’abord l’<b>essai gratuit</b>, qui se transforme en abonnement payant si l’on oublie de l’annuler à temps, ce qui arrive à beaucoup de monde. Vient ensuite le <b>renouvellement automatique</b> : on a dit oui une fois, et l’on paie jusqu’au jour où l’on pense à dire non. Comme la somme est petite, elle passe facilement inaperçue sur un relevé de compte.</p>
<p>Quand le client finit malgré tout par vouloir partir, il découvre parfois que sortir est bien plus compliqué qu’entrer. Il faut écrire une lettre, téléphoner aux heures de bureau ou chercher un bouton que quelqu’un a manifestement pris soin de cacher. Ces efforts sont ce que les économistes appellent des <b>coûts de changement</b>, et ils ont un effet bien réel : des clients restent alors qu’ils ont trouvé moins cher ailleurs, ce qui affaiblit la concurrence (voir <a href="#c-concurrence-imparfaite">la concurrence imparfaite</a>). Et au tout dernier moment, l’entreprise propose soudain un rabais, preuve qu’elle aurait très bien pu demander moins depuis le début.</p>

<h3>« Maintenant que j’ai payé… »</h3>
<p>Il existe un autre piège, que nous nous tendons à nous-mêmes. On ne va plus à la salle depuis des mois, mais on garde l’abonnement, parce que résilier reviendrait à admettre que l’on a payé pour rien. Or cet argent est parti, et il ne reviendra pas, quoi que l’on décide. Les économistes parlent de <b>coûts irrécupérables</b>, et leur conseil est simple à comprendre, même s’il est difficile à suivre : il ne faut plus en tenir compte.</p>
<p>Si nous avons tant de mal, c’est que nous détestons perdre. <a href="#eco-kahneman">Daniel Kahneman</a> et Amos Tversky ont montré qu’une perte nous touche davantage qu’un gain du même montant (voir <a href="#c-aversion-pertes">l’aversion aux pertes</a>). Pour s’en sortir, mieux vaut regarder devant soi et se demander ce que l’on ferait d’autre avec 70 francs par mois. En un an, cela représente tout de même 840 francs, soit un joli week-end. C’est ce que l’on appelle le <a href="#c-cout-opportunite">coût d’opportunité</a>.</p>

<h3>Peut-on changer d’avis ?</h3>
<p>Beaucoup de gens sont persuadés qu’en Suisse, on a toujours quatorze jours pour annuler un achat en ligne. C’est malheureusement faux. La loi n’accorde ce délai que pour certains contrats, conclus par exemple à domicile, dans la rue ou par téléphone, et il sert à revenir sur une signature toute récente, non à mettre fin à un abonnement en cours. Pour le reste, tout dépend du contrat, qui fixe la durée, le renouvellement et le délai de résiliation. La loi interdit seulement les conditions générales très déséquilibrées et contraires à la bonne foi.</p>
<p>D’autres pays protègent mieux leurs consommateurs. En Allemagne, les sites qui vendent des contrats en ligne doivent afficher un bouton de résiliation depuis 2022, et le délai de résiliation est limité après la première période. L’Union européenne impose quant à elle, depuis le 19 juin 2026, un bouton pour annuler un contrat en ligne durant les quatorze premiers jours. Celui-ci ne permet toutefois pas de résilier un abonnement plus ancien, et plusieurs pays ont pris du retard pour l’introduire dans leur loi.</p>
<p>En attendant, il existe une solution qui ne coûte rien : le jour où l’on s’abonne, noter tout de suite dans son agenda la date à laquelle il faudra se décider.</p>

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
  "L’argent déjà payé ne reviendra pas, si bien qu’il vaut mieux ne penser qu’aux mois à venir au moment de décider.",
  "Quand il est difficile de partir, les entreprises se font moins concurrence.",
  "En Suisse, il n’y a pas de délai général de quatorze jours pour annuler un achat en ligne. Tout dépend surtout du contrat."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-aversion-pertes">aversion aux pertes</a> et <a href="#c-concurrence-imparfaite">concurrence imparfaite</a>, et les situations <a href="#vq-epargner">sur l’épargne</a> et <a href="#vq-occasion">sur la voiture d’occasion</a>.`)}
`
  };
})();
