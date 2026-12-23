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
        e: "Avec plus de mois pour rembourser, chaque mensualité est plus petite. Mais vous devez de l’argent plus longtemps, et vous payez des intérêts pendant tout ce temps. Pour 10 000 francs à 9,5 %, les intérêts passent d’environ 1 500 francs sur trois ans à environ 2 600 francs sur cinq ans." },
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
<h3>Un canapé à 3000 francs, en 24 fois</h3>
<p>Vous avez trouvé le canapé de vos rêves, mais il coûte 3000 francs. Le vendeur vous rassure. Vous pouvez payer en 24 mensualités « faciles ». Le même soir, une banque en ligne vous promet 10 000 francs sur votre compte en quarante-huit heures.</p>
<p>Ces deux offres sont des <b>crédits à la consommation</b>. Elles se ressemblent sur un point. Vous avez l’argent ou le canapé tout de suite, alors que le coût se cache dans de petits montants à payer chaque mois. Pour savoir ce que vous paierez vraiment, il faut regarder trois choses, le taux, la durée et l’inflation.</p>

<h3>Pourquoi devez-vous rendre plus que ce que l’on vous prête ?</h3>
<p>Pendant que vous utilisez cet argent, la banque ne peut rien en faire d’autre. Elle renonce par exemple à le placer ailleurs. C’est son <a href="#c-cout-opportunite">coût d’opportunité</a>. Elle prend aussi un risque, car vous pourriez ne pas la rembourser. L’intérêt paie à la fois cette attente et ce risque (voir <a href="#c-taux-interet">le taux d’intérêt</a>).</p>
<p>Le taux dépend aussi de la banque centrale. En Suisse, la Banque nationale fixe un taux directeur, qui sert de repère aux autres. Quand elle le baisse, les crédits deviennent en général moins chers. Quand elle l’augmente, ils coûtent davantage (voir <a href="#c-politique-monetaire">la politique monétaire</a>).</p>

<h3>Quel chiffre faut-il regarder dans le contrat ?</h3>
<p>Une banque peut annoncer un taux bas, puis ajouter des frais de dossier ou une assurance obligatoire. Pour vous éviter ce piège, la loi suisse l’oblige à indiquer le <b>taux annuel effectif global</b>. Ce chiffre réunit tous les coûts du crédit. Si vous hésitez entre deux offres, c’est lui qu’il faut comparer.</p>
<p>La loi fixe aussi une limite. Depuis le 1er janvier 2026, ce taux ne peut pas dépasser 10 % pour un prêt en espèces ou un leasing, et 12 % pour une carte de crédit ou un compte à découvert. La limite est recalculée chaque année, mais elle ne descend jamais sous ces deux chiffres. Si le contrat la dépasse, il est nul. Vous devez alors rendre seulement la somme empruntée, sans intérêts ni frais.</p>
<p>En France, l’État publie chaque trimestre un « taux d’usure » pour chaque type de prêt. Aux États-Unis, les cartes de crédit dépassent souvent 20 %.</p>

<h3>Combien coûte vraiment le canapé ?</h3>
<p>Avec un taux de 9,5 % sur 24 mois, vous payez environ 138 francs par mois. À la fin, vous avez versé environ 3300 francs. Le canapé vous a donc coûté un peu plus de 300 francs de plus que son prix.</p>
<p>Prenons maintenant les 10 000 francs de la banque en ligne, au même taux et sur 36 mois. Vous payez environ 320 francs par mois et vous rendez environ 11 500 francs en tout. Les intérêts dépassent 1500 francs. Avec un taux de 5 %, vous paieriez 300 francs par mois, et moins de 800 francs d’intérêts.</p>
<p>Chaque mensualité contient deux parties. L’une paie les intérêts, et l’autre rembourse la dette. Au début, vous devez encore beaucoup d’argent, et la part des intérêts est donc importante. Elle diminue ensuite chaque mois. La fiche <a href="#methode-interets">sur les intérêts composés</a> explique le calcul.</p>
<div class="vq-calc" data-calc="credit"><p>Le calculateur demande JavaScript. La mensualité M d’un capital C, au taux mensuel i sur n mois, vaut C × i / (1 − (1 + i)<sup>−n</sup>).</p></div>

<h3>Une petite mensualité peut coûter plus cher</h3>
<p>Le vendeur vous propose peut-être d’étaler le paiement sur cinq ans plutôt que sur trois. La mensualité devient plus petite, et l’offre paraît plus intéressante. Pourtant, vous devez de l’argent plus longtemps, et vous payez donc plus d’intérêts.</p>
<p>Nous tombons facilement dans ce piège. L’économiste Richard Thaler a montré que nous rangeons nos dépenses dans des cases, au lieu de regarder le total. Une dépense de 138 francs par mois semble petite. Demandez-vous plutôt si vous achèteriez ce canapé à 3300 francs.</p>

<h3>Que change la hausse des prix ?</h3>
<p>Vous devez une somme fixée d’avance. Si les prix et votre salaire augmentent, il devient plus facile de la rembourser. L’économiste <a href="#eco-fisher">Irving Fisher</a> l’a expliqué dès 1896. Pour connaître le <b>taux réel</b>, on prend le taux du contrat et l’on retire à peu près l’inflation (voir la fiche <a href="#methode-reel">passer du nominal au réel</a>).</p>
<p>Avec un crédit à 9,5 % et des prix qui montent de 0,5 %, le taux réel est d’environ 9 %. L’inflation ne vous aide presque pas. Dans les années 1970, la situation était très différente. Dans beaucoup de pays, les prix montaient de 8 à 10 % par an. Les personnes qui avaient emprunté à un taux fixe ont fait une bonne affaire, et leurs prêteurs ont perdu de l’argent. Depuis, les prêteurs demandent un taux plus élevé quand ils craignent une hausse des prix.</p>

<h3>Pourquoi un petit crédit est-il plus cher qu’une hypothèque ?</h3>
<p>En Suisse, en 2026, on pouvait emprunter pour un logement à un taux fixe d’environ 1,5 à 2 %. Pour un petit crédit, il fallait souvent payer entre 5 et 10 %.</p>
<p>Si vous ne payez plus votre hypothèque, la banque peut faire vendre le logement et récupérer son argent. Avec un petit crédit, elle n’a que votre promesse. Elle sait aussi moins de choses que vous sur votre situation. Les économistes parlent d’<a href="#c-asymetrie-information">asymétrie d’information</a>.</p>
<p>Pourquoi ne pas augmenter encore les taux pour couvrir ce risque ? <a href="#eco-stiglitz">Joseph Stiglitz</a> et Andrew Weiss ont donné la réponse en 1981. À 25 % ou 30 %, les personnes prudentes n’empruntent plus. Il ne reste que celles qui prennent de gros risques ou qui n’ont pas l’intention de rembourser. La banque préfère donc refuser certains clients. Elle craint aussi que des emprunteurs fassent moins attention une fois l’argent reçu (voir <a href="#c-alea-moral">l’aléa moral</a>).</p>

<h3>Quels sont vos droits en Suisse ?</h3>
<p>Avant de vous prêter de l’argent, la banque doit vérifier que vous pourrez rembourser en 36 mois en gardant assez pour vivre. Elle consulte aussi un registre où sont inscrits vos autres crédits. Si elle ne fait pas ce travail, elle peut perdre les intérêts, et même la somme prêtée.</p>
<p>Vous avez de votre côté 14 jours pour changer d’avis, sans donner de raison. Ces règles cherchent à éviter que des familles se retrouvent avec des dettes qu’elles ne peuvent plus payer. Cela touche surtout les personnes dont le revenu est faible ou change d’un mois à l’autre.</p>
<p>Cette page ne vous dit pas s’il faut prendre un crédit. Elle vous invite seulement à calculer son prix total en francs avant de signer.</p>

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
