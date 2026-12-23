/* Œconomia, l’économie du quotidien : le leasing de voiture (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Exemple chiffré fictif. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  /* Mensualité d’un leasing avec valeur résiduelle : on finance la perte de valeur et les intérêts sur tout le capital immobilisé. */
  const mensualite = (prix, apport, resid, taux, mois) => { const i = taux / 12, P = prix - apport; if (i === 0) return (P - resid) / mois; return (P - resid / Math.pow(1 + i, mois)) * i / (1 - Math.pow(1 + i, -mois)); };

  OEC.calculs = OEC.calculs || {};
  OEC.calculs.leasing = (el) => {
    el.innerHTML = `<p class="vq-t">Ce que coûte un leasing (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqlP">Prix de la voiture neuve<output id="vqlP-o"></output></label><input type="range" id="vqlP" min="15000" max="100000" step="5000" value="40000"></div>
        <div class="ctrl"><label for="vqlD">Durée<output id="vqlD-o"></output></label><input type="range" id="vqlD" min="24" max="60" step="12" value="48"></div>
        <div class="ctrl"><label for="vqlV">Valeur résiduelle à la fin<output id="vqlV-o"></output></label><input type="range" id="vqlV" min="20" max="60" step="5" value="40"></div>
        <div class="ctrl"><label for="vqlT">Taux d’intérêt annuel<output id="vqlT-o"></output></label><input type="range" id="vqlT" min="0" max="9" step="0.5" value="4"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Mensualité</small><b id="vqlR1"></b></div>
        <div><small>Total payé</small><b id="vqlR2"></b></div>
        <div><small>Dont perte de valeur</small><b id="vqlR3"></b></div>
        <div><small>Dont intérêts</small><b id="vqlR4"></b></div>
      </div>
      <p class="vq-msg" id="vqlMsg"></p>`;
    const q = (s) => el.querySelector(s), P = q("#vqlP"), D = q("#vqlD"), V = q("#vqlV"), T = q("#vqlT");
    const maj = () => {
      const p = +P.value, d = +D.value, v = +V.value / 100, t = +T.value / 100, resid = p * v, m = mensualite(p, 0, resid, t, d), tot = m * d, perte = p - resid;
      q("#vqlP-o").textContent = chf(p); q("#vqlD-o").textContent = d + " mois"; q("#vqlV-o").textContent = Math.round(v * 100) + " %"; q("#vqlT-o").textContent = (+T.value).toLocaleString("fr-CH") + " %";
      q("#vqlR1").textContent = chf(m); q("#vqlR2").textContent = chf(tot); q("#vqlR3").textContent = chf(perte); q("#vqlR4").textContent = chf(tot - perte);
      q("#vqlMsg").textContent = `Au bout de ${d} mois, vous rendez la voiture. Vous avez payé ${chf(tot)} en tout, dont ${chf(perte)} pour la valeur qu’elle a perdue et ${chf(tot - perte)} d’intérêts. Il faut encore ajouter l’assurance casco complète, presque toujours obligatoire.`;
    };
    [P, D, V, T].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["leasing"] = {
    auteurs: ["veblen"],
    notions: ["cout-opportunite", "consommation-ostentatoire", "asymetrie-information"],
    liens: { situations: ["credit", "occasion", "essence"] },
    quiz: { theme: "finance", quiz: [
      { q: "Dans un leasing de voiture, que paie surtout le client avec ses mensualités ?", o: ["L’achat complet de la voiture, qui lui appartient à la fin", "Les frais d’entretien et les révisions au garage", "La perte de valeur de la voiture et des intérêts", "Une assurance qui remplace la responsabilité civile"], c: 2,
        e: "Le client n’achète pas la voiture. Il paie la valeur qu’elle perd pendant le contrat, plus des intérêts sur l’argent avancé par la société. À la fin, il rend la voiture ou peut l’acheter au prix prévu dans le contrat." },
      { q: "Une voiture de 40 000 francs vaut 16 000 francs au bout de quatre ans. Quel coût subit aussi un acheteur qui l’a payée comptant ?", o: ["Aucun, puisqu’il n’a pas eu besoin d’emprunter", "La perte de valeur et le rendement perdu", "Les frais de restitution prévus à la fin du contrat", "Les intérêts du leasing, comme le client du leasing"], c: 1,
        e: "En payant comptant, on évite les intérêts. Mais la voiture perd quand même de la valeur, et c’est la plus grosse dépense. De plus, les 40 000 francs ne rapportent plus rien sur un compte. C’est un coût d’opportunité." },
      { q: "En Suisse, quelle loi encadre la plupart des contrats de leasing conclus par des particuliers ?", o: ["La loi sur le crédit à la consommation", "La loi sur la circulation routière", "La loi sur le contrat d’assurance", "La loi sur la protection des données"], c: 0,
        e: "Le leasing d’un bien de consommation par un particulier est en général soumis à la loi sur le crédit à la consommation. Le donneur de leasing doit vérifier la capacité de contracter du client, le taux est plafonné, et le client peut révoquer le contrat dans les quatorze jours. Il peut aussi le résilier avant terme, moyennant une indemnité." },
      { q: "Pourquoi le leasing pousse-t-il souvent à choisir une voiture plus chère qu’un achat comptant ?", o: ["Parce que les voitures chères perdent moins de valeur", "Parce que la loi plafonne le prix des voitures en leasing", "Parce que les garages refusent le leasing des petites voitures", "Parce que la mensualité masque le prix total"], c: 3,
        e: "Quelques centaines de francs par mois ne font pas peur, même pour une voiture très chère. On oublie alors le prix total. C’est pour cela que les publicités parlent souvent de la mensualité plutôt que du prix." },
      { q: "Que désigne la valeur résiduelle d’un contrat de leasing ?", o: ["Le prix de la voiture neuve, options comprises", "La valeur prévue de la voiture à la fin", "Le montant de la première mensualité", "La franchise de l’assurance casco complète"], c: 1,
        e: "La valeur résiduelle est la valeur estimée de la voiture à la fin du contrat. Plus elle est élevée, plus les mensualités sont basses, car la voiture perd moins de valeur pendant le contrat. Si la voiture rendue est abîmée ou a dépassé le kilométrage prévu, des frais s’ajoutent." }
    ] },
    html: `
<h3>« Dès 299 francs par mois »</h3>
<p>Dans les publicités pour les voitures neuves, le prix est rarement écrit en grand. On préfère vous annoncer que la voiture est à vous « dès 299 francs par mois », ce qui paraît tout de suite plus abordable. Derrière cette formule se cache le plus souvent un leasing, une solution très répandue en Suisse. Elle permet de rouler dans une voiture neuve sans avoir beaucoup d’argent de côté. Reste à savoir ce que l’on paie vraiment.</p>

<h3>La voiture n’est pas à vous</h3>
<p>C’est la première chose à comprendre. La voiture appartient à une société de leasing, qui vous la laisse pendant trois ou quatre ans en échange d’une somme payée chaque mois. À la fin du contrat, vous rendez les clés. Si vous voulez la garder, il faut encore l’acheter, en général à un prix fixé dès le départ, que l’on appelle la <b>valeur résiduelle</b>.</p>
<p>Prenons une voiture qui coûte 40 000 francs et qui n’en vaudra plus que 16 000 dans quatre ans. Pendant que vous l’utilisez, elle perd donc 24 000 francs, et c’est surtout cette perte que vous remboursez mois après mois. Il s’y ajoute des intérêts, puisque la société a avancé l’argent à votre place. Avec un taux de 4 %, cela donne environ 595 francs par mois, soit 28 571 francs en quatre ans.</p>
${table(["", "Montant"], [["Prix de la voiture neuve", "40 000 fr."], ["Valeur résiduelle après 4 ans (40 %)", "16 000 fr."], ["Perte de valeur financée", "24 000 fr."], ["Intérêts (taux de 4 %)", "4 571 fr."], ["Total des mensualités (48 × 595 fr.)", "28 571 fr."]])}
<p>À cela, il faut ajouter l’assurance casco complète, presque toujours exigée, ainsi que l’entretien et les pneus. Et si vous rendez la voiture abîmée, ou avec plus de kilomètres que prévu, vous recevrez encore une facture.</p>
<div class="vq-calc" data-calc="leasing"><p>Le calculateur demande JavaScript. Mensualité = (prix − valeur résiduelle actualisée) × taux mensuel ÷ (1 − (1 + taux mensuel) puissance −durée).</p></div>

<h3>Aurait-il mieux valu l’acheter ?</h3>
<p>Pas forcément, car une voiture neuve perd de la valeur, quelle que soit la façon de la payer. Dans notre exemple, cela représente 500 francs par mois, bien plus que les intérêts.</p>
<p>En payant comptant, vous évitez ces intérêts, mais vos 40 000 francs ne peuvent plus rien rapporter ailleurs. C’est ce que les économistes appellent le <a href="#c-cout-opportunite">coût d’opportunité</a>. Avec un <a href="#vq-credit">crédit</a>, vous payez des intérêts sur toute la somme, mais la voiture est à vous et vous pourrez la revendre. Le leasing, lui, convient plutôt aux personnes qui aiment changer souvent de voiture et savoir à l’avance ce qu’elles paieront.</p>
<p>Il devient cher quand on en signe un nouveau tous les quatre ans. C’est en effet pendant ses premières années qu’une voiture perd le plus de valeur, et vous payez alors toujours cette période-là. Garder la même voiture dix ans revient moins cher. <a href="#vq-occasion">Une occasion</a> aussi, le plus souvent, à condition de ne pas tomber sur un défaut caché.</p>

<h3>Pourquoi se laisse-t-on tenter ?</h3>
<p>Si un vendeur vous parle de 40 000 francs, vous prenez le temps de réfléchir. S’il vous parle de 600 francs par mois, vous vous demandez surtout si votre budget peut le supporter. Il peut alors vous proposer un modèle mieux équipé « pour seulement 50 francs de plus », sans préciser que cela fait 2400 francs sur quatre ans. C’est ainsi que l’on repart avec une voiture plus grande et plus chère que prévu.</p>
<p>Il faut dire qu’une voiture ne sert pas seulement à se déplacer. En 1899 déjà, l’économiste <a href="#eco-veblen">Thorstein Veblen</a> parlait de <a href="#c-consommation-ostentatoire">consommation ostentatoire</a> pour ces achats que l’on fait aussi pour être vu. Avec un leasing, on peut conduire une voiture que l’on n’aurait pas pu s’offrir.</p>

<h3>Avant de signer</h3>
<p>Comparer deux offres n’est pas facile, d’autant que le vendeur connaît ces contrats bien mieux que vous (voir <a href="#c-asymetrie-information">l’asymétrie d’information</a>). Le plus simple est de regarder le taux annuel effectif global, qui doit figurer dans le contrat, puis de calculer le total des mensualités.</p>
<p>En Suisse, la loi sur le crédit à la consommation protège en général les particuliers, sauf pour les contrats de plus de 80 000 francs. La société doit vérifier que vous pourrez payer tout en gardant de quoi vivre, et le taux ne peut pas dépasser 10 % en 2026. Vous avez aussi quatorze jours pour changer d’avis. Ensuite, vous pouvez toujours arrêter le contrat avant la fin, mais il faudra payer une indemnité, et mieux vaut savoir comment elle est calculée.</p>
<p>Cette page explique comment fonctionne un leasing. Elle ne remplace pas un conseil personnel.</p>

<h3>Sources</h3>
<ul>
<li>Loi fédérale sur le crédit à la consommation (LCC), RS 221.214.1, art. 1, 7, 11, 14, 16, 17 et 29 (leasing, exclusions, contenu du contrat, taux maximal, révocation, résiliation anticipée, capacité de contracter).</li>
<li>Thorstein Veblen, <i>Théorie de la classe de loisir</i>, 1899.</li>
<li>Association suisse des sociétés de leasing, statistiques du leasing automobile.</li>
</ul>

${retenir([
  "Avec un leasing, vous payez la valeur que la voiture perd, plus des intérêts. Elle ne vous appartient pas à la fin.",
  "Une voiture neuve perd vite de la valeur. C’est la plus grosse dépense, quelle que soit la façon de payer.",
  "Une mensualité nous fait oublier le prix total et nous pousse vers des voitures plus chères.",
  "Enchaîner les leasings coûte plus cher que garder longtemps la même voiture.",
  "En Suisse, la loi sur le crédit à la consommation protège en général les particuliers qui prennent un leasing."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-consommation-ostentatoire">consommation ostentatoire</a> et <a href="#c-asymetrie-information">asymétrie d’information</a>, et les situations <a href="#vq-credit">sur le crédit</a>, <a href="#vq-occasion">sur la voiture d’occasion</a> et <a href="#vq-essence">sur l’essence</a>.`)}
`
  };
})();
