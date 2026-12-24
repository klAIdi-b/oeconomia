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
        e: "En payant comptant, on évite les intérêts, mais la voiture perd quand même de la valeur, et c’est la plus grosse dépense. De plus, les 40 000 francs ne rapportent plus rien sur un compte, ce qui est un coût d’opportunité." },
      { q: "En Suisse, quelle loi encadre la plupart des contrats de leasing conclus par des particuliers ?", o: ["La loi sur le crédit à la consommation", "La loi sur la circulation routière", "La loi sur le contrat d’assurance", "La loi sur la protection des données"], c: 0,
        e: "Le leasing d’un bien de consommation par un particulier est en général soumis à la loi sur le crédit à la consommation. Le donneur de leasing doit vérifier la capacité de contracter du client, le taux est plafonné, et le client peut révoquer le contrat dans les quatorze jours. Il peut aussi le résilier avant terme, moyennant une indemnité." },
      { q: "Pourquoi le leasing pousse-t-il souvent à choisir une voiture plus chère qu’un achat comptant ?", o: ["Parce que les voitures chères perdent moins de valeur", "Parce que la loi plafonne le prix des voitures en leasing", "Parce que les garages refusent le leasing des petites voitures", "Parce que la mensualité masque le prix total"], c: 3,
        e: "Quelques centaines de francs par mois ne font pas peur, même pour une voiture très chère. On oublie alors le prix total. C’est pour cela que les publicités parlent souvent de la mensualité plutôt que du prix." },
      { q: "Que désigne la valeur résiduelle d’un contrat de leasing ?", o: ["Le prix de la voiture neuve, options comprises", "La valeur prévue de la voiture à la fin", "Le montant de la première mensualité", "La franchise de l’assurance casco complète"], c: 1,
        e: "La valeur résiduelle est la valeur estimée de la voiture à la fin du contrat. Plus elle est élevée, plus les mensualités sont basses, car la voiture perd moins de valeur pendant le contrat. Si la voiture rendue est abîmée ou a dépassé le kilométrage prévu, des frais s’ajoutent." }
    ] },
    html: `
<h3>« Dès 299 francs par mois »</h3>
<p>Les publicités pour les voitures neuves ont une drôle d’habitude : elles parlent de tout, de la couleur, de la puissance, du confort, mais très rarement du prix. À la place, elles annoncent en grand que la voiture de vos rêves est à vous « dès 299 francs par mois ». Derrière cette petite somme se cache le plus souvent un leasing, et c’est ainsi qu’une part importante des voitures neuves est financée en Suisse.</p>
<p>Il faut dire que la formule a de quoi séduire. Pas besoin d’avoir 40 000 francs de côté, ni de rouler encore cinq ans avec une vieille voiture en attendant de les réunir. Mais alors, que paie-t-on exactement ? Et à qui appartient la voiture ?</p>

<h3>Une voiture que l’on utilise sans la posséder</h3>
<p>C’est le point que beaucoup de gens découvrent un peu tard : même après quatre ans de paiements, la voiture n’est pas à vous. Une société de leasing l’a achetée à votre place, et elle vous laisse l’utiliser pendant trois ou quatre ans en échange d’une somme versée chaque mois. Quand le contrat se termine, vous rendez les clés. Si vous aimez cette voiture au point de vouloir la garder, c’est en général possible, mais il faut alors l’acheter, à un prix fixé dès le départ et que l’on appelle la <b>valeur résiduelle</b>.</p>
<p>Pour comprendre ce que couvrent les mensualités, prenons un exemple imaginaire. Une voiture coûte 40 000 francs, et l’on estime qu’elle n’en vaudra plus que 16 000 dans quatre ans. Pendant ce temps, elle aura donc perdu 24 000 francs de valeur, et c’est d’abord cette perte que vous payez, mois après mois. À cela s’ajoutent les intérêts, puisque la société a avancé l’argent à votre place. Avec un taux de 4 %, on arrive à environ 595 francs par mois, soit plus de 28 500 francs au bout du contrat.</p>
${table(["", "Montant"], [["Prix de la voiture neuve", "40 000 fr."], ["Valeur résiduelle après 4 ans (40 %)", "16 000 fr."], ["Perte de valeur financée", "24 000 fr."], ["Intérêts (taux de 4 %)", "4 571 fr."], ["Total des mensualités (48 × 595 fr.)", "28 571 fr."]])}
<p>Et la facture ne s’arrête pas là. La société exige presque toujours une assurance casco complète, et l’entretien comme les pneus restent à votre charge. Enfin, le jour où vous rendez la voiture, on la regarde de près : une portière abîmée ou trop de kilomètres au compteur, et il faut encore payer.</p>
<div class="vq-calc" data-calc="leasing"><p>Le calculateur demande JavaScript. Mensualité = (prix − valeur résiduelle actualisée) × taux mensuel ÷ (1 − (1 + taux mensuel) puissance −durée).</p></div>

<h3>Aurait-on mieux fait de l’acheter ?</h3>
<p>On entend souvent que le leasing est une mauvaise affaire et qu’il vaut toujours mieux payer comptant. La réalité est un peu plus nuancée, car le plus gros coût d’une voiture neuve n’est pas le leasing. C’est la valeur qu’elle perd. Dans notre exemple, elle perd 500 francs par mois, et elle les perd de la même façon chez la personne qui l’a payée d’un seul coup.</p>
<p>Celle-ci évite certes les intérêts, ce qui n’est pas rien. Cependant, ses 40 000 francs sont désormais dans son garage, alors qu’ils auraient pu lui rapporter quelque chose ailleurs. Les économistes parlent de <a href="#c-cout-opportunite">coût d’opportunité</a>, un coût bien réel, même s’il reste modeste quand l’épargne ne rapporte presque rien. Quant à la personne qui emprunte pour acheter, elle paie des intérêts sur toute la somme, mais la voiture lui appartient et elle pourra la revendre (voir <a href="#vq-credit">le crédit</a>).</p>
<p>Le leasing a donc de vrais avantages pour qui aime changer souvent de voiture : elle est récente, encore sous garantie, et l’on sait à l’avance ce que l’on paiera chaque mois. Le problème, c’est quand on les enchaîne. Une voiture perd surtout de la valeur durant ses premières années, et en signant un nouveau contrat tous les quatre ans, on repaie sans cesse la période la plus chère de sa vie. Garder la même voiture pendant dix ans revient nettement moins cher.</p>
<p>Reste une troisième voie, moins prestigieuse mais souvent bien plus économique : acheter une voiture de quelques années, dont un autre a déjà payé la plus forte perte de valeur. Il faut seulement accepter le risque d’un défaut caché, dont nous parlons dans <a href="#vq-occasion">la voiture d’occasion</a>.</p>

<h3>Le piège de la petite mensualité</h3>
<p>Imaginez la scène. Vous êtes chez le garagiste, vous avez presque choisi, et le vendeur vous glisse que le modèle au-dessus, avec le toit ouvrant et les sièges chauffants, ne coûte que 50 francs de plus par mois. Cinquante francs, c’est un repas au restaurant ; qui refuserait ? Sur quatre ans, pourtant, cela représente 2400 francs, et il y a fort à parier que vous auriez réfléchi plus longtemps s’il vous avait annoncé cette somme-là.</p>
<p>Voilà tout l’effet de la mensualité. Devant un prix de 40 000 francs, on hésite, on compare, on en discute à la maison. Devant 600 francs par mois, on se demande seulement si le budget peut le supporter. C’est ainsi que l’on repart parfois avec une voiture plus grande et plus chère que prévu.</p>
<p>Le regard des autres joue aussi son rôle. Une voiture sert à se déplacer, mais elle dit également quelque chose de nous, ou de ce que nous aimerions être. En 1899 déjà, l’économiste <a href="#eco-veblen">Thorstein Veblen</a> parlait de <a href="#c-consommation-ostentatoire">consommation ostentatoire</a> à propos de ces achats que l’on fait en partie pour être vu. Or le leasing permet justement de rouler dans une voiture que l’on n’aurait pas pu s’offrir en la payant comptant.</p>

<h3>Avant de signer</h3>
<p>Comparer deux offres de leasing n’a rien d’évident. La valeur résiduelle, le nombre de kilomètres autorisés, l’état dans lequel il faut rendre la voiture : tout cela change le prix final, et le vendeur s’y retrouve bien mieux que son client. C’est un cas typique d’<a href="#c-asymetrie-information">asymétrie d’information</a>. Un chiffre peut toutefois vous aider, le <b>taux annuel effectif global</b>, que le contrat doit obligatoirement indiquer et qui permet de comparer le coût du financement d’une offre à l’autre.</p>
<p>La loi suisse protège également les particuliers, puisque la plupart des leasings sont soumis à la loi sur le crédit à la consommation (les contrats de plus de 80 000 francs font exception). La société doit ainsi s’assurer que vous pourrez payer tout en gardant de quoi vivre, et le taux ne peut pas dépasser 10 % en 2026. Vous disposez en outre de quatorze jours pour changer d’avis. Passé ce délai, il est encore possible d’arrêter le contrat avant la fin, mais cela se paie, et mieux vaut savoir combien avant de signer qu’après.</p>
<p>Alors, faut-il prendre un leasing ? Cette page ne répondra pas à votre place, car tout dépend de votre budget et de votre rapport à la voiture. Mais la prochaine fois que vous lirez « dès 299 francs par mois », vous saurez au moins quelle question poser : et en tout, cela fait combien ?</p>

<h3>Sources</h3>
<ul>
<li>Loi fédérale sur le crédit à la consommation (LCC), RS 221.214.1, art. 1, 7, 11, 14, 16, 17 et 29 (leasing, exclusions, contenu du contrat, taux maximal, révocation, résiliation anticipée, capacité de contracter).</li>
<li>Thorstein Veblen, <i>Théorie de la classe de loisir</i>, 1899.</li>
<li>Association suisse des sociétés de leasing, statistiques du leasing automobile.</li>
</ul>

${retenir([
  "Avec un leasing, vous payez surtout la valeur que la voiture perd, plus des intérêts, et elle ne vous appartient pas à la fin.",
  "Une voiture neuve perd vite de la valeur, que vous la preniez en leasing, à crédit ou que vous la payiez comptant.",
  "Une petite mensualité fait oublier le prix total et pousse à choisir une voiture plus chère.",
  "Un leasing peut convenir si vous changez souvent de voiture, mais les enchaîner coûte plus cher que garder longtemps la même.",
  "En Suisse, la loi sur le crédit à la consommation protège en général les particuliers, avec notamment quatorze jours pour changer d’avis."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-consommation-ostentatoire">consommation ostentatoire</a> et <a href="#c-asymetrie-information">asymétrie d’information</a>, et les situations <a href="#vq-credit">sur le crédit</a>, <a href="#vq-occasion">sur la voiture d’occasion</a> et <a href="#vq-essence">sur l’essence</a>.`)}
`
  };
})();
