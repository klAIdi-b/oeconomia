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
        (t - inf < 0 ? "Le taux réel est négatif. L’inflation prévue réduit la valeur de la dette plus vite que les intérêts ne la font grossir." : "Plus la durée s’allonge, plus la mensualité baisse, mais plus le coût total des intérêts monte.");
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
        e: "Avec plus de mois pour rembourser, chaque mensualité est plus petite. Mais le capital reste dû plus longtemps, et les intérêts courent pendant tout ce temps. Pour 10 000 francs à 9,5 %, les intérêts passent d’environ 1 500 francs sur trois ans à environ 2 600 francs sur cinq ans." },
      { q: "Pourquoi la loi suisse exige-t-elle d’indiquer le taux annuel effectif global plutôt que le seul taux d’intérêt ?", o: ["Parce que le taux effectif exclut les frais, ce qui simplifie la lecture", "Parce qu’il ne dépend pas de la durée du crédit choisi", "Parce qu’il compte aussi les frais, et permet de comparer les offres", "Parce que la Banque nationale fixe ce taux pour toutes les banques"], c: 2,
        e: "Un prêteur peut afficher un taux bas, puis ajouter des frais de dossier ou d’assurance. Le taux annuel effectif global intègre tous ces coûts dans un seul pourcentage. C’est donc lui qui permet de comparer deux offres, et c’est à lui que s’applique le taux maximal légal." },
      { q: "Un ménage emprunte à 4 % alors que les prix montent de 6 % par an. Que vaut à peu près son taux réel ?", o: ["Moins 2 %", "Plus 2 %", "Plus 10 %", "Plus 4 %"], c: 0,
        e: "Le taux réel est à peu près le taux nominal moins l’inflation, soit 4 − 6 = −2 %. La dette perd de sa valeur plus vite qu’elle ne coûte d’intérêts. C’est ce qui est arrivé, aux dépens des prêteurs, à beaucoup d’emprunteurs pendant l’inflation forte des années 1970." },
      { q: "Pourquoi les taux des petits crédits sont-ils bien plus élevés que ceux des prêts hypothécaires ?", o: ["Parce que les petits crédits durent plus longtemps que les hypothèques", "Parce que la Banque nationale fixe un taux plus élevé pour la consommation", "Parce que les petits crédits financent des achats jugés moins utiles", "Parce que le prêteur n’a aucun bien en garantie et connaît mal le risque"], c: 3,
        e: "Un prêt hypothécaire dure souvent plus longtemps qu’un petit crédit, et la Banque nationale ne fixe qu’un seul taux directeur. La différence vient de la garantie. Un prêt hypothécaire est adossé à un logement que la banque peut saisir, alors qu’un petit crédit ne repose que sur la promesse de l’emprunteur, dont le prêteur connaît mal la situation réelle. Le prêteur facture donc une prime de risque, qui couvre aussi les crédits jamais remboursés." },
      { q: "Que vérifie le prêteur lors de l’examen de la capacité de contracter un crédit ?", o: ["Que l’emprunteur a déjà un compte dans cette banque depuis trois ans", "Que le crédit peut être remboursé sans entamer le minimum vital", "Que l’emprunteur n’a jamais changé d’employeur", "Que le montant ne dépasse pas trois mois de salaire"], c: 1,
        e: "La loi fédérale sur le crédit à la consommation oblige le prêteur à vérifier que l’emprunteur peut rembourser sans entamer la part de son revenu nécessaire pour vivre. Le calcul suppose un remboursement en 36 mois. Le prêteur consulte aussi un registre central des crédits en cours. S’il néglige cet examen, il peut perdre les intérêts, voire le capital." }
    ] },
    html: `
<h3>Un canapé à 3 000 francs, payable en mensualités</h3>
<p>Le magasin propose de payer un canapé en 24 mensualités « faciles ». Une banque en ligne promet 10 000 francs sur le compte en quarante-huit heures. Ces deux offres sont des <b>crédits à la consommation</b>, et elles jouent sur le même ressort. L’argent arrive tout de suite, tandis que le coût n’apparaît que plus tard, dilué dans des mensualités. Pour savoir ce que coûte vraiment un crédit, trois chiffres comptent, le taux, la durée et l’inflation.</p>

<h3>Le prix du temps</h3>
<p>Un intérêt est le prix payé pour disposer de l’argent maintenant plutôt que plus tard. Pendant toute la durée du prêt, le prêteur renonce à utiliser cette somme autrement. C’est son <a href="#c-cout-opportunite">coût d’opportunité</a>. Il court aussi un risque, celui de ne jamais revoir son argent. Le taux d’intérêt rémunère à la fois cette attente et ce risque.</p>
<p>Le niveau général des taux dépend en partie de la banque centrale. En Suisse, la Banque nationale fixe un taux directeur, qui sert de repère à tous les autres. Les taux auxquels les banques se prêtent entre elles, comme le SARON, le suivent de près (voir la notion de <a href="#c-politique-monetaire">politique monétaire</a>). Quand ce taux baisse, les crédits deviennent moins chers, et quand il monte, ils renchérissent.</p>

<h3>Le taux annuel effectif global</h3>
<p>Un prêteur peut annoncer un taux bas, puis ajouter des frais de dossier, de gestion ou une assurance obligatoire. Pour déjouer ce piège, la loi fédérale sur le crédit à la consommation impose d’indiquer dans le contrat le <b>taux annuel effectif global</b>. Ce chiffre réunit tous les coûts du crédit en un seul pourcentage annuel, et c’est le seul qui permet de comparer deux offres à armes égales.</p>
<p>La loi fixe aussi un plafond. Depuis le 1er janvier 2026, le taux annuel effectif global ne peut pas dépasser 10 % pour un prêt en espèces ou un leasing, et 12 % pour un découvert ou une carte de crédit. Ce plafond suit les taux du marché. Il est recalculé chaque année, sans jamais descendre sous ces deux seuils. La sanction est lourde, puisqu’un contrat qui le dépasse est nul et que l’emprunteur ne doit alors rendre que le capital, sans intérêts ni frais.</p>
<p>D’autres pays procèdent autrement. La France fixe chaque trimestre un « taux d’usure » pour chaque catégorie de prêt, tandis qu’aux États-Unis les taux des cartes de crédit dépassent souvent 20 %.</p>

<h3>Le calcul d’une mensualité</h3>
<p>La plupart des crédits se remboursent par mensualités constantes. Chaque mois, une partie de la somme versée paie les intérêts dus sur le capital restant, et le reste rembourse le capital. Au début, les intérêts pèsent donc lourd. À la fin, presque toute la mensualité sert à rembourser le capital.</p>
<p>Revenons au canapé. À 9,5 % par an sur 24 mois, ses 3 000 francs se paient en mensualités d’environ 138 francs. Il revient ainsi à environ 3 300 francs, soit un peu plus de 300 francs d’intérêts, ou environ un dixième de son prix. Prenons maintenant 10 000 francs empruntés au même taux, sans frais, sur 36 mois. La mensualité est d’environ 320 francs, et l’emprunteur rend au total environ 11 500 francs, soit un peu plus de 1 500 francs d’intérêts.</p>
<p>Au taux de 5 %, la mensualité tomberait à 300 francs, et les intérêts à moins de 800 francs, presque deux fois moins. Le calcul suivant permet de faire varier ces chiffres (la fiche de méthode <a href="#methode-interets">sur les intérêts composés</a> en détaille la logique). Ses deux derniers réglages, l’inflation et le taux réel, sont expliqués dans la section suivante.</p>
<div class="vq-calc" data-calc="credit"><p>Le calculateur demande JavaScript. La mensualité M d’un capital C, au taux mensuel i sur n mois, vaut C × i / (1 − (1 + i)<sup>−n</sup>).</p></div>
<p>Le calcul met en lumière un piège classique. Allonger la durée allège la mensualité, ce qui donne l’impression que le crédit coûte moins cher. En réalité, le coût total des intérêts augmente. Les recherches d’économie comportementale, comme celles de Richard Thaler sur la comptabilité mentale, expliquent pourquoi l’illusion fonctionne si bien. On juge souvent une dépense sur le montant mensuel plutôt que sur le total.</p>

<h3>Le taux réel, ou ce que l’inflation change</h3>
<p>Une dette est une somme fixée en francs. Si les prix montent, ces francs valent moins au moment de rembourser, et la dette pèse moins lourd. L’économiste <a href="#eco-fisher">Irving Fisher</a> a formalisé cette idée dès 1896, puis dans <i>The Theory of Interest</i> en 1930. Le taux réel est à peu près égal au taux affiché, dit nominal, moins l’inflation (voir la fiche <a href="#methode-reel">passer du nominal au réel</a>).</p>
<p>Avec un crédit à 9,5 % et une inflation de 0,5 %, le taux réel est d’environ 9 %, et l’inflation ne change presque rien. Le tableau était tout autre dans les années 1970. Les prix montaient alors de 8 à 10 % par an dans beaucoup de pays, et des emprunteurs à taux fixe ont vu leur dette fondre en valeur réelle, aux dépens de leurs prêteurs. L’inflation transfère ainsi du pouvoir d’achat des prêteurs (les créanciers) vers les emprunteurs (les débiteurs). C’est pourquoi les prêteurs demandent des taux plus élevés quand ils craignent la hausse des prix.</p>

<h3>Pourquoi les petits crédits coûtent cher</h3>
<p>En Suisse, un prêt hypothécaire à taux fixe se négociait autour de 1,5 à 2 % en 2026, un petit crédit souvent entre 5 et 10 %, soit plusieurs fois plus. La différence tient à deux choses, la garantie et l’information. La banque qui prête pour un logement peut le saisir si l’emprunteur ne paie plus. Celle qui accorde un petit crédit n’a que sa promesse.</p>
<p>Le prêteur connaît mal, de plus, le risque de chaque client. C’est une <a href="#c-asymetrie-information">asymétrie d’information</a>. <a href="#eco-stiglitz">Joseph Stiglitz</a> et Andrew Weiss ont montré en 1981 qu’un prêteur ne peut pas simplement monter ses taux pour couvrir ce risque. Un taux très élevé fait fuir les emprunteurs prudents et attire ceux qui prennent des risques ou n’ont pas l’intention de rembourser. Plutôt que de faire grimper leurs taux sans fin, les prêteurs préfèrent donc trier les clients et refuser certains crédits. Ce mécanisme rejoint l’<a href="#c-alea-moral">aléa moral</a>, puisqu’un emprunteur qui ne risque pas grand-chose peut être tenté de moins bien gérer sa dette.</p>

<h3>Ce que la loi protège en Suisse</h3>
<p>Avant d’accorder un crédit, le prêteur doit vérifier la <b>capacité de contracter</b> de l’emprunteur. Concrètement, il calcule si le crédit peut être remboursé en 36 mois sans toucher au minimum vital, et il consulte le registre central des crédits en cours. S’il néglige cet examen, il peut perdre les intérêts, voire le capital prêté. L’emprunteur dispose de son côté de 14 jours pour révoquer le contrat sans justification. Ces règles visent le surendettement, qui touche surtout des ménages aux revenus modestes et irréguliers.</p>
<p>Cette fiche ne donne pas de conseil. Elle rappelle un principe économique simple. Un crédit avance un achat dans le temps, et ce service a un prix, qu’il faut connaître en francs et pas seulement en mensualités.</p>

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
  "Un intérêt est le prix du temps et du risque. Il rémunère le prêteur qui renonce à son argent et risque de ne pas être remboursé.",
  "Le taux annuel effectif global réunit tous les coûts d’un crédit. En Suisse, il ne peut pas dépasser 10 % pour un prêt en espèces depuis 2026.",
  "Allonger la durée allège la mensualité mais augmente le coût total des intérêts.",
  "Le taux réel est à peu près le taux nominal moins l’inflation. Une inflation forte allège les dettes à taux fixe.",
  "Les petits crédits coûtent cher parce qu’ils sont sans garantie et que le prêteur connaît mal le risque de chaque emprunteur."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-asymetrie-information">asymétrie d’information</a> et <a href="#c-politique-monetaire">politique monétaire</a>, et les fiches de méthode <a href="#methode-interets">sur les intérêts composés</a> et <a href="#methode-reel">sur le passage du nominal au réel</a>.`)}
`
  };
})();
