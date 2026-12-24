/* Œconomia, l’économie du quotidien : comprendre un crédit et son vrai coût (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »).
   Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (taux maximal du crédit à la consommation). */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";

  OEC.calculs = OEC.calculs || {};
  /* Mensualité d’un prêt remboursé par mensualités constantes : M = C × i / (1 − (1 + i)^−n), avec i le taux mensuel */
  OEC.calculs.credit = (el) => {
    el.innerHTML = `<p class="vq-t">Calculer le coût d’un crédit</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqcM">Montant emprunté<output id="vqcM-o"></output></label><input type="range" id="vqcM" min="1000" max="40000" step="500" value="10000"></div>
        <div class="ctrl"><label for="vqcT">Taux annuel<output id="vqcT-o"></output></label><input type="range" id="vqcT" min="0" max="10" step="0.1" value="9.5"></div>
        <div class="ctrl"><label for="vqcD">Durée<output id="vqcD-o"></output></label><input type="range" id="vqcD" min="6" max="84" step="6" value="36"></div>
        <div class="ctrl"><label for="vqcI">Inflation annuelle prévue<output id="vqcI-o"></output></label><input type="range" id="vqcI" min="-1" max="8" step="0.1" value="0.5"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Mensualité</small><b id="vqcR1"></b></div>
        <div><small>Total remboursé</small><b id="vqcR2"></b></div>
        <div><small>Coût des intérêts</small><b id="vqcR3"></b></div>
        <div><small>Taux réel approché</small><b id="vqcR4"></b></div>
      </div>
      <p class="vq-msg" id="vqcMsg"></p>`;
    const q = (id) => el.querySelector("#" + id);
    const maj = () => {
      const C = +q("vqcM").value, t = +q("vqcT").value, n = +q("vqcD").value, inf = +q("vqcI").value, i = t / 1200;
      const M = i ? C * i / (1 - Math.pow(1 + i, -n)) : C / n, tot = M * n;
      q("vqcM-o").textContent = chf(C); q("vqcT-o").textContent = t.toFixed(1).replace(".", ",") + " %"; q("vqcD-o").textContent = n + " mois"; q("vqcI-o").textContent = inf.toFixed(1).replace(".", ",") + " %";
      q("vqcR1").textContent = chf(M); q("vqcR2").textContent = chf(tot); q("vqcR3").textContent = chf(tot - C);
      q("vqcR4").textContent = (t - inf).toFixed(1).replace(".", ",").replace("-0,0", "0,0") + " %";
      q("vqcMsg").textContent = `Les intérêts représentent ${Math.round((tot - C) / C * 100)} % de la somme empruntée. ` +
        (t - inf < 0 ? "Le taux réel est négatif. L’inflation prévue réduit la valeur de la dette plus vite que les intérêts ne la font grossir." : "Si vous remboursez plus lentement, vous payez moins chaque mois, mais plus d’intérêts en tout.");
    };
    el.querySelectorAll("input").forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["credit"] = {
    auteurs: ["stiglitz"],
    notions: ["taux-interet", "cout-opportunite", "asymetrie-information", "alea-moral", "politique-monetaire"],
    liens: { situations: ["epargner", "mon-inflation"] },
    quiz: { theme: "monnaie", quiz: [
      { q: "Pour un même montant et un même taux, que se passe-t-il quand on allonge la durée du crédit ?", o: ["La mensualité et le coût total baissent tous les deux", "La mensualité baisse, mais le coût total des intérêts augmente", "La mensualité augmente, mais le coût total des intérêts baisse", "La mensualité et le coût total restent inchangés"], c: 1,
        e: "Avec plus de mois pour rembourser, chaque mensualité est plus petite, mais vous devez de l’argent plus longtemps et vous payez des intérêts pendant tout ce temps. Pour 10 000 francs à 9,5 %, les intérêts passent d’environ 1 500 francs sur trois ans à environ 2 600 francs sur cinq ans." },
      { q: "Pourquoi la loi suisse exige-t-elle d’indiquer le taux annuel effectif global plutôt que le seul taux d’intérêt ?", o: ["Parce que le taux effectif exclut les frais, ce qui simplifie la lecture", "Parce qu’il ne dépend pas de la durée du crédit choisi", "Parce qu’il compte aussi les frais, et permet de comparer les offres", "Parce que la Banque nationale fixe ce taux pour toutes les banques"], c: 2,
        e: "Un prêteur peut afficher un taux bas, puis ajouter des frais de dossier ou d’assurance. Le taux annuel effectif global réunit tous ces coûts en un seul pourcentage. C’est donc lui qu’il faut regarder pour comparer deux offres. La limite fixée par la loi s’applique aussi à ce taux." },
      { q: "Un ménage emprunte à 4 % alors que les prix montent de 6 % par an. Que vaut à peu près son taux réel ?", o: ["Moins 2 %", "Plus 2 %", "Plus 10 %", "Plus 4 %"], c: 0,
        e: "Le taux réel est à peu près le taux nominal moins l’inflation, soit 4 − 6 = −2 %. L’argent remboursé vaut moins que l’argent emprunté, même avec les intérêts. Beaucoup d’emprunteurs en ont profité dans les années 1970, et leurs prêteurs y ont perdu." },
      { q: "Pourquoi les taux des petits crédits sont-ils bien plus élevés que ceux des prêts hypothécaires ?", o: ["Parce que les petits crédits durent plus longtemps que les hypothèques", "Parce que la Banque nationale fixe un taux plus élevé pour la consommation", "Parce que les petits crédits financent des achats jugés moins utiles", "Parce que le prêteur n’a aucun bien en garantie et connaît mal le risque"], c: 3,
        e: "Un prêt hypothécaire dure souvent plus longtemps qu’un petit crédit, et la Banque nationale ne fixe qu’un seul taux directeur. La différence vient de la garantie. Si une famille ne paie plus son hypothèque, la banque peut faire vendre le logement. Avec un petit crédit, elle n’a que la promesse du client, et elle connaît mal sa situation. Elle demande donc un taux plus élevé, qui couvre aussi les crédits jamais remboursés." },
      { q: "Que vérifie le prêteur lors de l’examen de la capacité de contracter un crédit ?", o: ["Que l’emprunteur a déjà un compte dans cette banque depuis trois ans", "Que le crédit peut être remboursé sans entamer le minimum vital", "Que l’emprunteur n’a jamais changé d’employeur", "Que le montant ne dépasse pas trois mois de salaire"], c: 1,
        e: "La loi oblige le prêteur à vérifier que son client pourra rembourser en gardant assez d’argent pour vivre. Le calcul se fait comme si le crédit était remboursé en 36 mois. Le prêteur consulte aussi un registre central des crédits en cours. S’il néglige cet examen, il peut perdre les intérêts, voire le capital." }
    ] },
    html: `
<h3>Le canapé en 24 fois</h3>
<p>Il y a des achats qui arrivent toujours un peu trop tôt. On entre dans un magasin de meubles pour « juste regarder », on s’assied dans un canapé, on y reste, et l’on découvre en se relevant qu’il coûte 3000 francs. Le vendeur a tout de suite la solution : vingt-quatre mensualités « faciles », et le canapé est livré la semaine suivante. Le même soir, comme par hasard, une banque en ligne promet 10 000 francs sur votre compte en quarante-huit heures.</p>
<p>Ces deux offres sont des <b>crédits à la consommation</b>, et elles reposent sur le même tour de passe-passe. L’argent ou le canapé arrive immédiatement, alors que le coût se dilue dans de petites sommes à venir. Pour savoir ce que l’on paiera réellement, il faut donc regarder derrière la mensualité, du côté du taux, de la durée et de l’inflation.</p>

<h3>Pourquoi rendre plus que ce que l’on a reçu ?</h3>
<p>Pendant que vous êtes assis sur votre nouveau canapé, la banque, elle, ne peut plus utiliser les 3000 francs qu’elle vous a avancés. Elle renonce à les placer ailleurs, ce que les économistes appellent un <a href="#c-cout-opportunite">coût d’opportunité</a>, et elle prend le risque de ne jamais les revoir. L’intérêt rémunère à la fois cette attente et ce risque (voir <a href="#c-taux-interet">le taux d’intérêt</a>).</p>
<p>Son niveau ne dépend pas seulement de la banque. En Suisse, la Banque nationale fixe un taux directeur qui sert de repère à tous les autres : quand elle le baisse, les crédits deviennent en général meilleur marché, et quand elle le relève, ils renchérissent (voir <a href="#c-politique-monetaire">la politique monétaire</a>).</p>

<h3>Le seul chiffre qui permet de comparer</h3>
<p>Un taux affiché en grand ne dit pas toujours la vérité. Rien n’empêche un prêteur d’annoncer un taux très bas, puis d’ajouter des frais de dossier ou une assurance obligatoire que l’on découvre à la page suivante. Pour éviter ce piège, la loi suisse exige que le contrat indique le <b>taux annuel effectif global</b>, qui réunit tous les coûts du crédit en un seul pourcentage. Si l’on hésite entre deux offres, c’est celui-là qu’il faut comparer, et aucun autre.</p>
<p>La loi fixe également un plafond. Depuis le 1er janvier 2026, ce taux ne peut pas dépasser 10 % pour un prêt en espèces ou un leasing, et 12 % pour une carte de crédit ou un compte à découvert. Il est recalculé chaque année, sans jamais descendre sous ces deux valeurs, et la sanction est sévère : si le contrat dépasse la limite, il est nul, et l’on ne doit rendre que la somme empruntée, sans intérêts ni frais. En France, l’État publie de son côté chaque trimestre un « taux d’usure » pour chaque type de prêt, tandis qu’aux États-Unis, les cartes de crédit dépassent souvent les 20 %.</p>

<h3>Ce que coûte vraiment le canapé</h3>
<p>Faisons le calcul que le vendeur n’a pas fait. Avec un taux de 9,5 %, le canapé se paie environ 138 francs par mois pendant 24 mois, soit à peu près 3300 francs en tout. Il a donc coûté un peu plus de 300 francs de plus que son prix. Pour les 10 000 francs de la banque en ligne, empruntés au même taux sur 36 mois, la mensualité est d’environ 320 francs, et l’on rend près de 11 500 francs, dont plus de 1500 francs d’intérêts. À un taux de 5 %, on paierait 300 francs par mois et moins de 800 francs d’intérêts, presque deux fois moins.</p>
<p>Chaque mensualité contient en réalité deux morceaux, l’un qui paie les intérêts et l’autre qui rembourse la dette. Au début, comme on doit encore beaucoup, les intérêts prennent une bonne place ; puis leur part diminue mois après mois (la fiche <a href="#methode-interets">sur les intérêts composés</a> détaille ce calcul).</p>
<div class="vq-calc" data-calc="credit"><p>Le calculateur demande JavaScript. La mensualité M d’un capital C, au taux mensuel i sur n mois, vaut C × i / (1 − (1 + i)<sup>−n</sup>).</p></div>

<h3>L’illusion de la petite mensualité</h3>
<p>C’est ici que beaucoup de gens se font avoir. Si la mensualité paraît trop lourde, le vendeur propose volontiers d’étaler le paiement sur cinq ans plutôt que sur trois. La somme à payer chaque mois diminue, et l’on a l’impression d’avoir fait une meilleure affaire. C’est exactement le contraire : on doit de l’argent plus longtemps, et l’on paie donc plus d’intérêts.</p>
<p>L’économiste Richard Thaler a montré que nous avons tendance à ranger nos dépenses dans de petites cases séparées, sans jamais regarder le total. Dans la case du mois, 138 francs ne font pas peur. La bonne question serait plutôt de savoir si l’on aurait acheté ce canapé avec une étiquette à 3300 francs.</p>

<h3>Quand la hausse des prix aide à rembourser</h3>
<p>Il existe pourtant des situations où l’emprunteur a de la chance. Comme la somme à rendre est fixée d’avance, elle devient plus facile à rembourser si les prix et les salaires augmentent entre-temps. <a href="#eco-fisher">Irving Fisher</a> l’expliquait déjà en 1896 : pour connaître le coût réel d’un crédit, il faut prendre le taux du contrat et en retirer à peu près l’inflation. On obtient alors le <b>taux réel</b> (voir la fiche <a href="#methode-reel">passer du nominal au réel</a>).</p>
<p>Avec un crédit à 9,5 % et des prix qui montent de 0,5 %, ce taux réel est d’environ 9 %, et l’inflation n’est d’aucun secours. Dans les années 1970, en revanche, les prix augmentaient de 8 à 10 % par an dans beaucoup de pays. Ceux qui avaient emprunté à un taux fixe ont vu leur dette fondre toute seule, au grand désespoir de leurs prêteurs. Ces derniers ont retenu la leçon, et ils demandent désormais davantage dès qu’ils craignent une hausse des prix.</p>

<h3>Pourquoi l’hypothèque est-elle si bon marché, à côté ?</h3>
<p>En 2026, on pouvait emprunter pour un logement à un taux fixe d’environ 1,5 à 2 %, alors qu’il fallait souvent payer entre 5 et 10 % pour un petit crédit. L’écart peut sembler injuste, mais il a une explication simple. Si une famille ne paie plus son hypothèque, la banque peut faire vendre le logement. Pour un canapé ou des vacances, elle n’a qu’une promesse, et elle sait bien moins de choses que le client sur sa situation réelle. C’est ce que l’on appelle une <a href="#c-asymetrie-information">asymétrie d’information</a>.</p>
<p>On pourrait croire qu’il suffit d’augmenter encore le taux pour couvrir ce risque. <a href="#eco-stiglitz">Joseph Stiglitz</a> et Andrew Weiss ont montré en 1981 que ce serait une très mauvaise idée. À force de monter, le taux finit par décourager les personnes prudentes, et il ne reste que celles qui prennent de gros risques ou qui n’ont pas l’intention de rembourser. La banque préfère donc refuser certains clients, d’autant plus qu’un emprunteur peut faire moins attention une fois l’argent reçu (voir <a href="#c-alea-moral">l’aléa moral</a>).</p>

<h3>Ce que la loi prévoit</h3>
<p>Avant d’accorder un crédit, le prêteur suisse doit vérifier que son client pourra le rembourser en 36 mois tout en gardant de quoi vivre, et consulter un registre où figurent ses autres crédits. S’il ne fait pas ce travail sérieusement, il peut perdre les intérêts, voire la somme prêtée. Le client dispose quant à lui de 14 jours pour changer d’avis, sans avoir à se justifier. Ces règles ne sont pas là pour compliquer les choses : elles cherchent à éviter que des ménages, souvent ceux dont le revenu est faible ou irrégulier, se retrouvent avec des dettes dont ils ne sortiront plus.</p>
<p>Cette page ne dira pas s’il faut acheter le canapé. Elle propose seulement un petit réflexe, qui prend moins d’une minute : multiplier la mensualité par le nombre de mois, et regarder si l’on en a toujours envie.</p>

<h3>Sources</h3>
<ul>
<li>Loi fédérale sur le crédit à la consommation (LCC, RS 221.214.1), en particulier les articles sur le taux annuel effectif global, le taux maximal, la révocation et l’examen de la capacité de contracter.</li>
<li>Ordonnance relative à la loi sur le crédit à la consommation (OLCC, RS 221.214.11), formule du taux maximal, et ordonnance du DFJP sur le taux d’intérêt maximal (RS 221.214.111).</li>
<li>Conseil fédéral et Département fédéral de justice et police, communiqué sur la baisse du taux maximal au 1er janvier 2026 (${src("https://www.admin.ch/fr/newnsb/DDMAgqQLfpn8NHgjWIIrt", "lire")}).</li>
<li>Irving Fisher, <i>Appreciation and Interest</i>, 1896, et <i>The Theory of Interest</i>, Macmillan, 1930.</li>
<li>Richard H. Thaler, « Mental Accounting and Consumer Choice », <i>Marketing Science</i>, 4 (3), 1985.</li>
<li>Joseph E. Stiglitz et Andrew Weiss, « Credit Rationing in Markets with Imperfect Information », <i>American Economic Review</i>, 71 (3), 1981.</li>
<li>Banque nationale suisse, taux directeur et SARON (${src("https://www.snb.ch/fr/", "lire")}).</li>
</ul>

${retenir([
  "L’intérêt paie le prêteur parce qu’il attend et parce qu’il prend un risque.",
  "Pour comparer deux crédits, regardez le taux annuel effectif global, qui comprend les frais. En Suisse, il ne peut pas dépasser 10 % pour un prêt en espèces en 2026.",
  "Si vous remboursez plus lentement, vous payez moins chaque mois, mais plus en tout.",
  "Quand les prix montent vite, une dette à taux fixe devient plus facile à rembourser.",
  "Un petit crédit coûte plus cher qu’une hypothèque, car la banque ne peut rien vendre si vous ne payez plus."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-asymetrie-information">asymétrie d’information</a> et <a href="#c-politique-monetaire">politique monétaire</a>, et les fiches de méthode <a href="#methode-interets">sur les intérêts composés</a> et <a href="#methode-reel">sur le passage du nominal au réel</a>.`)}
`
  };
})();
