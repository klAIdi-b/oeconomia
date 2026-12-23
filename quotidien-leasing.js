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
<p>Vous voyez une publicité pour une belle voiture neuve. Le prix n’est pas écrit en grand. On vous dit plutôt qu’elle est à vous « dès 299 francs par mois ». Il s’agit le plus souvent d’un leasing. En Suisse, une part importante des voitures neuves est payée de cette façon.</p>
<p>Vous n’avez pas besoin d’avoir beaucoup d’argent de côté, et vous roulez dans une voiture neuve. Mais que payez-vous vraiment ?</p>

<h3>La voiture est-elle à vous ?</h3>
<p>Non. Une société de leasing achète la voiture et vous la prête pendant trois ou quatre ans. Vous lui versez une somme chaque mois. À la fin, vous rendez la voiture. Vous pouvez aussi l’acheter, en général à un prix fixé dès le départ. On l’appelle la <b>valeur résiduelle</b>.</p>
<p>Vos mensualités paient deux choses. La première est la valeur que la voiture perd pendant que vous l’utilisez. La seconde, ce sont les intérêts sur l’argent que la société a avancé.</p>
<p>Prenons un exemple imaginaire. La voiture coûte 40 000 francs. Dans quatre ans, elle n’en vaudra plus que 16 000. Avec un taux de 4 %, vous payez environ 595 francs par mois, soit 28 571 francs en tout. Et vous n’avez plus de voiture à la fin.</p>
${table(["", "Montant"], [["Prix de la voiture neuve", "40 000 fr."], ["Valeur résiduelle après 4 ans (40 %)", "16 000 fr."], ["Perte de valeur financée", "24 000 fr."], ["Intérêts (taux de 4 %)", "4 571 fr."], ["Total des mensualités (48 × 595 fr.)", "28 571 fr."]])}
<p>Ce n’est pas tout. La société vous demande presque toujours une assurance casco complète. Vous payez aussi l’entretien et les pneus. Si vous rendez la voiture abîmée ou si vous avez trop roulé, il y a encore des frais.</p>
<div class="vq-calc" data-calc="leasing"><p>Le calculateur demande JavaScript. Mensualité = (prix − valeur résiduelle actualisée) × taux mensuel ÷ (1 − (1 + taux mensuel) puissance −durée).</p></div>

<h3>Aurait-il mieux valu l’acheter ?</h3>
<p>Une voiture neuve perd de la valeur très vite, et vous ne pouvez pas y échapper. Dans notre exemple, elle perd 24 000 francs en quatre ans, soit 500 francs par mois. C’est la plus grosse dépense, que vous choisissiez un leasing ou non.</p>
<ul>
<li><b>Si vous payez comptant,</b> vous n’avez pas d’intérêts. Mais vos 40 000 francs ne sont plus sur un compte où ils pourraient rapporter un peu (voir <a href="#c-cout-opportunite">le coût d’opportunité</a>). Quand l’épargne rapporte peu, cela coûte moins cher que des intérêts.</li>
<li><b>Si vous prenez un crédit,</b> vous payez des intérêts sur toute la somme. Mais la voiture est à vous, et vous pouvez la revendre (voir <a href="#vq-credit">le crédit</a>).</li>
<li><b>Si vous prenez un leasing,</b> vous roulez dans une voiture récente, encore sous garantie, et vous savez combien vous payez chaque mois. Cela peut convenir aux personnes qui changent souvent de voiture.</li>
</ul>
<p>Attention tout de même si vous signez un nouveau leasing tous les quatre ans. Une voiture perd le plus de valeur pendant ses premières années, et vous payez chaque fois cette période. Il coûte moins cher de garder la même voiture dix ans.</p>
<p>Une voiture d’occasion a déjà perdu une grande partie de sa valeur. Elle revient souvent bien moins cher, mais elle peut cacher des défauts (voir <a href="#vq-occasion">la voiture d’occasion</a>).</p>

<h3>« Pour seulement 50 francs de plus par mois »</h3>
<p>Si le vendeur vous parle de 40 000 francs, vous réfléchissez longtemps. S’il vous parle de 600 francs par mois, vous vous demandez seulement si vous pouvez les payer. Il ajoute alors que le modèle avec toit ouvrant et sièges chauffants ne coûte que 50 francs de plus par mois. Sur quatre ans, cela fait pourtant 2400 francs.</p>
<p>La mensualité nous fait oublier le prix, et nous choisissons plus facilement une voiture plus grande et plus chère.</p>
<p>Il faut dire qu’une voiture ne sert pas seulement à se déplacer. Elle montre aussi aux autres qui nous sommes, ou qui nous aimerions être. En 1899 déjà, <a href="#eco-veblen">Thorstein Veblen</a> parlait de <a href="#c-consommation-ostentatoire">consommation ostentatoire</a> pour les achats que l’on fait pour être vu. Avec un leasing, vous pouvez conduire une voiture que vous n’auriez pas pu acheter.</p>

<h3>Comment comparer deux offres ?</h3>
<p>C’est difficile. Il faut regarder la valeur résiduelle, le nombre de kilomètres, l’assurance et l’état de la voiture au retour. Le vendeur connaît tout cela mieux que vous (voir <a href="#c-asymetrie-information">l’asymétrie d’information</a>).</p>
<p>Le contrat doit indiquer un chiffre qui peut vous aider, le taux annuel effectif global. Il réunit les coûts du financement. Entre deux offres pour la même voiture, comparez aussi le total de toutes les mensualités, et pas seulement la première ligne de la publicité.</p>

<h3>Quels sont vos droits en Suisse ?</h3>
<p>Si vous signez un leasing pour votre usage privé, la loi sur le crédit à la consommation vous protège en général. Elle ne s’applique pas aux contrats de plus de 80 000 francs.</p>
<ul>
<li>La société doit vérifier que vous pouvez payer en gardant assez d’argent pour vivre.</li>
<li>Le taux ne peut pas dépasser 10 % en 2026.</li>
<li>Vous avez quatorze jours pour changer d’avis.</li>
<li>Vous pouvez arrêter le contrat avant la fin, mais vous devez alors payer une indemnité. Regardez comment elle est calculée avant de signer.</li>
</ul>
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
