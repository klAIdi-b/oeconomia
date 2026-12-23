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
<p>Vous avez trouvé le canapé de vos rêves, mais il coûte 3000 francs. Le vendeur vous rassure en proposant 24 mensualités « faciles ». Le même soir, une banque en ligne vous promet 10 000 francs sur votre compte en quarante-huit heures.</p>
<p>Ces deux offres sont des <b>crédits à la consommation</b>. Elles ont en commun de donner tout de suite l’argent ou le canapé, alors que le coût se dilue dans de petits montants mensuels. Pour savoir ce que l’on paiera vraiment, il faut regarder le taux, la durée et l’inflation.</p>

<h3>Pourquoi rendre plus que ce que l’on a reçu ?</h3>
<p>Pendant que vous utilisez son argent, la banque renonce à le placer ailleurs, ce qui représente pour elle un <a href="#c-cout-opportunite">coût d’opportunité</a>. Elle court aussi le risque de ne pas être remboursée. L’intérêt paie à la fois cette attente et ce risque (voir <a href="#c-taux-interet">le taux d’intérêt</a>).</p>
<p>Son niveau dépend également de la banque centrale. En Suisse, la Banque nationale fixe un taux directeur qui sert de repère aux autres. Quand elle le baisse, les crédits deviennent en général moins chers, et quand elle l’augmente, ils coûtent davantage (voir <a href="#c-politique-monetaire">la politique monétaire</a>).</p>

<h3>Le chiffre à regarder dans le contrat</h3>
<p>Une banque peut annoncer un taux bas, puis ajouter des frais de dossier ou une assurance obligatoire. Pour éviter ce piège, la loi suisse l’oblige à indiquer le <b>taux annuel effectif global</b>, qui réunit tous les coûts du crédit. C’est lui qu’il faut comparer quand on hésite entre deux offres.</p>
<p>La loi fixe aussi une limite. Depuis le 1er janvier 2026, ce taux ne peut pas dépasser 10 % pour un prêt en espèces ou un leasing, et 12 % pour une carte de crédit ou un compte à découvert. Cette limite est recalculée chaque année, sans jamais descendre sous ces deux chiffres. Un contrat qui la dépasse est nul, et il suffit alors de rendre la somme empruntée, sans intérêts ni frais. La France procède autrement, avec un « taux d’usure » publié chaque trimestre pour chaque type de prêt. Aux États-Unis, les cartes de crédit dépassent souvent 20 %.</p>

<h3>Le vrai prix du canapé</h3>
<p>Avec un taux de 9,5 % sur 24 mois, vous payez environ 138 francs par mois, et environ 3300 francs au total. Le canapé vous revient donc à un peu plus de 300 francs de plus que son prix.</p>
<p>Pour les 10 000 francs de la banque en ligne, au même taux et sur 36 mois, il faut compter environ 320 francs par mois. À la fin, on a rendu environ 11 500 francs, dont plus de 1500 francs d’intérêts. Avec un taux de 5 %, la mensualité tomberait à 300 francs et les intérêts à moins de 800 francs.</p>
<p>Chaque mensualité paie une partie des intérêts et rembourse une partie de la dette. Au début, on doit encore beaucoup d’argent, et la part des intérêts est importante. Elle diminue ensuite chaque mois. La fiche <a href="#methode-interets">sur les intérêts composés</a> détaille le calcul.</p>
<div class="vq-calc" data-calc="credit"><p>Le calculateur demande JavaScript. La mensualité M d’un capital C, au taux mensuel i sur n mois, vaut C × i / (1 − (1 + i)<sup>−n</sup>).</p></div>

<h3>Une petite mensualité peut coûter plus cher</h3>
<p>Le vendeur vous proposera peut-être d’étaler le paiement sur cinq ans plutôt que sur trois. La mensualité diminue et l’offre semble plus intéressante, alors que l’on doit de l’argent plus longtemps et que l’on paie donc plus d’intérêts.</p>
<p>Le piège fonctionne bien, parce que nous regardons surtout ce qui sort du compte chaque mois. L’économiste Richard Thaler a montré que nous rangeons nos dépenses dans des cases au lieu de penser au total. Une dépense de 138 francs par mois paraît petite, mais la bonne question est de savoir si l’on achèterait ce canapé à 3300 francs.</p>

<h3>Quand les prix montent, la dette s’allège</h3>
<p>La somme à rembourser est fixée d’avance. Si les prix et les salaires augmentent, elle devient donc plus facile à payer, comme l’économiste <a href="#eco-fisher">Irving Fisher</a> l’a expliqué dès 1896. Pour connaître le <b>taux réel</b>, il suffit à peu près de retirer l’inflation du taux inscrit dans le contrat (voir la fiche <a href="#methode-reel">passer du nominal au réel</a>).</p>
<p>Avec un crédit à 9,5 % et des prix qui montent de 0,5 %, le taux réel est d’environ 9 %, et l’inflation n’aide presque pas. Dans les années 1970, la situation était très différente. Les prix montaient de 8 à 10 % par an dans beaucoup de pays, si bien que les personnes endettées à un taux fixe ont fait une bonne affaire, aux frais de leurs prêteurs. Depuis, ceux-ci demandent un taux plus élevé dès qu’ils craignent une hausse des prix.</p>

<h3>Pourquoi un petit crédit coûte-t-il plus cher qu’une hypothèque ?</h3>
<p>En Suisse, en 2026, on pouvait emprunter pour un logement à un taux fixe d’environ 1,5 à 2 %, alors qu’un petit crédit coûtait souvent entre 5 et 10 %. La différence vient de la garantie. Si une hypothèque n’est plus payée, la banque peut faire vendre le logement et récupérer son argent. Avec un petit crédit, elle n’a que votre promesse, et elle en sait moins que vous sur votre situation. Les économistes parlent d’<a href="#c-asymetrie-information">asymétrie d’information</a>.</p>
<p>Elle pourrait être tentée d’augmenter encore ses taux pour couvrir ce risque. <a href="#eco-stiglitz">Joseph Stiglitz</a> et Andrew Weiss ont montré en 1981 pourquoi ce serait une erreur. Quand le taux devient trop élevé, les personnes prudentes n’empruntent plus, et il ne reste que celles qui prennent de gros risques ou qui n’ont pas l’intention de rembourser. La banque préfère donc refuser certains clients, d’autant qu’un emprunteur peut faire moins attention une fois l’argent reçu (voir <a href="#c-alea-moral">l’aléa moral</a>).</p>

<h3>Vos droits en Suisse</h3>
<p>Avant de prêter, la banque doit vérifier que vous pourrez rembourser en 36 mois tout en gardant assez pour vivre, et consulter un registre où figurent vos autres crédits. Si elle ne fait pas ce travail, elle peut perdre les intérêts, et même la somme prêtée. De votre côté, vous avez 14 jours pour changer d’avis sans donner de raison. Ces règles cherchent à éviter que des familles se retrouvent avec des dettes impossibles à payer, ce qui touche surtout les personnes dont le revenu est faible ou change d’un mois à l’autre.</p>
<p>Cette page ne dit pas s’il faut prendre un crédit. Elle invite seulement à calculer son prix total en francs avant de signer.</p>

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
