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
      q("#vqlMsg").textContent = `Au bout de ${d} mois, la voiture est rendue. Sur ${chf(tot)} payés, ${chf(perte)} correspondent à sa perte de valeur, que tout propriétaire subirait aussi, et ${chf(tot - perte)} aux intérêts. S’y ajoute l’assurance casco complète, presque toujours exigée.`;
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
        e: "Le client n’achète pas la voiture. Il paie la différence entre le prix neuf et la valeur résiduelle prévue à la fin, plus des intérêts sur l’argent immobilisé. À la fin, il rend la voiture ou peut la racheter au prix de la valeur résiduelle." },
      { q: "Une voiture de 40 000 francs vaut 16 000 francs au bout de quatre ans. Quel coût subit aussi un acheteur qui l’a payée comptant ?", o: ["Aucun, puisqu’il n’a pas eu besoin d’emprunter", "La perte de valeur et le rendement perdu", "Les frais de restitution prévus à la fin du contrat", "Les intérêts du leasing, comme le client du leasing"], c: 1,
        e: "Payer comptant évite les intérêts, mais pas la perte de valeur, qui est le coût principal d’une voiture neuve. L’acheteur perd aussi ce que ses 40 000 francs auraient rapporté s’ils étaient restés placés, un coût d’opportunité." },
      { q: "En Suisse, quelle loi encadre la plupart des contrats de leasing conclus par des particuliers ?", o: ["La loi sur le crédit à la consommation", "La loi sur la circulation routière", "La loi sur le contrat d’assurance", "La loi sur la protection des données"], c: 0,
        e: "Le leasing d’un bien de consommation par un particulier est en général soumis à la loi sur le crédit à la consommation. Le donneur de leasing doit vérifier la capacité de contracter du client, le taux est plafonné, et le client peut révoquer le contrat dans les quatorze jours. Il peut aussi le résilier avant terme, moyennant une indemnité." },
      { q: "Pourquoi le leasing pousse-t-il souvent à choisir une voiture plus chère qu’un achat comptant ?", o: ["Parce que les voitures chères perdent moins de valeur", "Parce que la loi plafonne le prix des voitures en leasing", "Parce que les garages refusent le leasing des petites voitures", "Parce que la mensualité masque le prix total"], c: 3,
        e: "Une mensualité de quelques centaines de francs paraît supportable, même pour une voiture qui coûterait beaucoup plus cher à acheter. Le prix total et la perte de valeur passent alors au second plan. Les vendeurs présentent d’ailleurs souvent les voitures par leur mensualité plutôt que par leur prix." },
      { q: "Que désigne la valeur résiduelle d’un contrat de leasing ?", o: ["Le prix de la voiture neuve, options comprises", "La valeur prévue de la voiture à la fin", "Le montant de la première mensualité", "La franchise de l’assurance casco complète"], c: 1,
        e: "La valeur résiduelle est la valeur estimée de la voiture à la fin du contrat. Plus elle est élevée, plus les mensualités sont basses, car le client finance une perte de valeur plus petite. Si la voiture rendue est abîmée ou a dépassé le kilométrage prévu, des frais s’ajoutent." }
    ] },
    html: `
<h3>« Dès 299 francs par mois »</h3>
<p>Les publicités pour les voitures neuves affichent rarement un prix. Elles annoncent plutôt une mensualité, « dès 299 francs par mois », derrière laquelle se cache le plus souvent un leasing. En Suisse, une part importante des voitures neuves est financée ainsi. La formule paraît simple, une voiture neuve sans gros apport. Mais que paie-t-on vraiment ?</p>

<h3>Louer plutôt qu’acheter</h3>
<p>Dans un leasing, le client n’achète pas la voiture. Une société de leasing l’achète à sa place et la lui met à disposition pendant trois ou quatre ans, contre des mensualités. À la fin, il la rend, ou peut la racheter au prix fixé dès le départ, la <b>valeur résiduelle</b>. Les mensualités couvrent donc deux choses, la perte de valeur de la voiture pendant le contrat et les intérêts sur l’argent que la société a avancé.</p>
<p>Prenons un exemple fictif. Une voiture coûte 40 000 francs neuve, et on prévoit qu’elle n’en vaudra plus que 16 000 dans quatre ans. Avec un taux de 4 %, la mensualité atteint environ 595 francs, soit 28 571 francs sur 48 mois.</p>
${table(["", "Montant"], [["Prix de la voiture neuve", "40 000 fr."], ["Valeur résiduelle après 4 ans (40 %)", "16 000 fr."], ["Perte de valeur financée", "24 000 fr."], ["Intérêts (taux de 4 %)", "4 571 fr."], ["Total des mensualités (48 × 595 fr.)", "28 571 fr."]])}
<p>La facture ne s’arrête pas là. S’y ajoutent l’assurance casco complète, presque toujours exigée, l’entretien, les pneus et, à la restitution, des frais si la voiture est abîmée ou si le kilométrage prévu est dépassé.</p>
<div class="vq-calc" data-calc="leasing"><p>Le calculateur demande JavaScript. Mensualité = (prix − valeur résiduelle actualisée) × taux mensuel ÷ (1 − (1 + taux mensuel) puissance −durée).</p></div>

<h3>Leasing, crédit ou comptant</h3>
<p>Le principal coût d’une voiture neuve n’est pas le leasing, mais la <b>perte de valeur</b>. Dans l’exemple, la voiture perd 24 000 francs en quatre ans, que l’on soit client d’un leasing ou propriétaire, soit 500 francs par mois. Celui qui paie comptant évite les intérêts, mais il immobilise 40 000 francs qui auraient pu rapporter ailleurs. C’est un <a href="#c-cout-opportunite">coût d’opportunité</a>, plus faible que les intérêts quand les rendements de l’épargne sont bas. Enfin, celui qui emprunte pour acheter paie des intérêts sur toute la somme, mais garde la voiture et sa valeur à la fin (voir la situation <a href="#vq-credit">sur le crédit</a>).</p>
<p>Le leasing offre une voiture récente, sous garantie, et une mensualité prévisible. Il peut convenir à qui change souvent de voiture. Mais enchaîner les leasings coûte plus cher que garder une voiture dix ans, car chaque contrat fait payer les premières années, celles où la perte de valeur est la plus forte. À l’opposé, une voiture d’occasion de quelques années, qui a déjà subi l’essentiel de sa perte de valeur, coûte souvent bien moins cher au kilomètre, avec toutefois le risque des défauts cachés (voir la situation <a href="#vq-occasion">sur la voiture d’occasion</a>).</p>

<h3>L’effet de la mensualité</h3>
<p>Présenter une voiture par sa mensualité plutôt que par son prix change la décision. Une mensualité de 600 francs paraît supportable, alors qu’un prix de 40 000 francs ferait réfléchir. Les vendeurs le savent bien, et proposent souvent un modèle mieux équipé « pour seulement 50 francs de plus par mois ». Sur quatre ans, ces 50 francs représentent pourtant 2 400 francs. Le leasing facilite ainsi l’achat de voitures plus grandes et plus chères.</p>
<p>C’est que la voiture n’est pas seulement un moyen de transport, elle montre aussi un statut. L’économiste <a href="#eco-veblen">Thorstein Veblen</a> parlait dès 1899 de <a href="#c-consommation-ostentatoire">consommation ostentatoire</a> pour désigner les dépenses faites pour être vues. Le leasing permet de rouler dans une voiture qui suggère un niveau de vie plus élevé que celui qu’on aurait en payant comptant.</p>
<p>S’y ajoute la complexité du contrat. Entre la valeur résiduelle, le kilométrage, l’état de restitution et l’assurance, le client compare difficilement les offres, et le vendeur connaît mieux que lui les coûts réels. Les économistes parlent d’<a href="#c-asymetrie-information">asymétrie d’information</a>. Pour s’y retrouver, le taux annuel effectif global, que le contrat doit indiquer, permet de comparer le coût du financement d’une offre à l’autre.</p>

<h3>Ce que dit le droit suisse</h3>
<p>En Suisse, le leasing d’un bien de consommation par un particulier est en général soumis à la loi sur le crédit à la consommation, sauf pour les contrats de plus de 80 000 francs. Le donneur de leasing doit donc vérifier que le client peut payer les mensualités sans entamer son minimum vital. Le taux d’intérêt est plafonné, à 10 % en 2026. Le client dispose de quatorze jours pour révoquer le contrat, et il peut y mettre fin avant terme en payant une indemnité prévue par le contrat. Ces règles s’ajoutent aux conditions de l’assurance casco et du contrat lui-même. Cette fiche décrit des mécanismes et ne donne pas de conseil personnel.</p>

<h3>Sources</h3>
<ul>
<li>Loi fédérale sur le crédit à la consommation (LCC), RS 221.214.1, art. 1, 7, 11, 14, 16, 17 et 29 (leasing, exclusions, contenu du contrat, taux maximal, révocation, résiliation anticipée, capacité de contracter).</li>
<li>Thorstein Veblen, <i>Théorie de la classe de loisir</i>, 1899.</li>
<li>Association suisse des sociétés de leasing, statistiques du leasing automobile.</li>
</ul>

${retenir([
  "Dans un leasing, le client paie surtout la perte de valeur de la voiture pendant le contrat, plus des intérêts.",
  "La perte de valeur est le principal coût d’une voiture neuve, qu’on la paie comptant, à crédit ou en leasing.",
  "Présenter une voiture par sa mensualité fait paraître supportable un prix élevé et pousse vers des modèles plus chers.",
  "Le leasing peut convenir à qui change souvent de voiture. Enchaîner les leasings coûte plus cher que garder longtemps la même voiture.",
  "En Suisse, le leasing d’un particulier est en général soumis à la loi sur le crédit à la consommation."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-consommation-ostentatoire">consommation ostentatoire</a> et <a href="#c-asymetrie-information">asymétrie d’information</a>, et les situations <a href="#vq-credit">sur le crédit</a>, <a href="#vq-occasion">sur la voiture d’occasion</a> et <a href="#vq-essence">sur l’essence</a>.`)}
`
  };
})();
