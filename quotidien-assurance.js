/* Œconomia, l’économie du quotidien : l’assurance maladie, la franchise et l’aléa moral (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »).
   Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (prime moyenne LAMal, franchises et quote-part). */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";

  OEC.calculs = OEC.calculs || {};
  /* Coût annuel pour un adulte selon la franchise : primes + franchise utilisée + quote-part de 10 % plafonnée à 700 francs.
     Prime fictive de 450 francs par mois avec la franchise de 300 francs ; rabais maximal autorisé de 70 % du risque supplémentaire. */
  OEC.calculs.franchise = (el) => {
    const F = [300, 500, 1000, 1500, 2000, 2500], P0 = 450;
    el.innerHTML = `<p class="vq-t">Comparer les franchises (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqaC">Frais médicaux de l’année<output id="vqaC-o"></output></label><input type="range" id="vqaC" min="0" max="10000" step="100" value="1000"></div>
      </div>
      <div class="tablewrap"><table class="positions"><thead><tr><th>Franchise</th><th>Primes de l’année</th><th>Franchise et quote-part</th><th>Total</th></tr></thead><tbody id="vqaT"></tbody></table></div>
      <p class="vq-msg" id="vqaMsg"></p>`;
    const c = el.querySelector("#vqaC");
    const maj = () => {
      const C = +c.value;
      el.querySelector("#vqaC-o").textContent = chf(C);
      const L = F.map((f) => { const prime = 12 * P0 - 0.7 * (f - 300), part = Math.min(C, f) + Math.min(0.1 * Math.max(0, C - f), 700); return { f, prime, part, tot: prime + part }; });
      const best = L.reduce((a, b) => (b.tot < a.tot ? b : a));
      el.querySelector("#vqaT").innerHTML = L.map((x) => `<tr${x === best ? ' style="font-weight:700"' : ""}><td>${chf(x.f)}</td><td>${chf(x.prime)}</td><td>${chf(x.part)}</td><td>${chf(x.tot)}${x === best ? " ✓" : ""}</td></tr>`).join("");
      el.querySelector("#vqaMsg").textContent = `Avec ${chf(C)} de frais dans l’année, la franchise la moins coûteuse de cet exemple est celle de ${chf(best.f)}. Les frais d’une année ne se connaissent pas à l’avance, et le choix d’une franchise reste un pari. Les primes réelles varient selon l’assureur, le canton et le modèle d’assurance.`;
    };
    c.addEventListener("input", maj);
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["assurance"] = {
    auteurs: ["stiglitz"],
    notions: ["alea-moral", "asymetrie-information"],
    liens: { situations: ["occasion", "impots"] },
    quiz: { theme: "etat", quiz: [
      { q: "Pourquoi l’assurance maladie de base est-elle obligatoire en Suisse ?", o: ["Pour éviter que seuls les malades s’assurent et que les primes s’envolent", "Pour permettre à l’État de fixer lui-même le salaire des médecins", "Pour que chaque assureur puisse refuser les personnes malades", "Pour supprimer toute participation des assurés à leurs frais"], c: 0,
        e: "Si l’assurance était facultative, les personnes en bonne santé seraient tentées de ne pas s’assurer. Il resterait surtout des malades, les primes monteraient, d’autres partiraient, et ainsi de suite. C’est la sélection adverse. L’obligation garde tout le monde dans le même ensemble et permet de mutualiser les risques." },
      { q: "Qu’appelle-t-on l’aléa moral dans l’assurance ?", o: ["Le risque qu’un assureur fasse faillite et ne rembourse plus", "Le fait d’être moins prudent ou de consommer plus parce qu’on est couvert", "Le choix d’un assureur selon ses valeurs morales plutôt que son prix", "Le risque de tomber malade sans l’avoir mérité"], c: 1,
        e: "Une fois assuré, on supporte une partie seulement du coût de ses choix. On peut alors être tenté de consulter plus souvent ou de prendre moins de précautions. La franchise et la quote-part laissent une partie des frais à la charge de l’assuré, pour qu’il garde une raison de réfléchir à la dépense." },
      { q: "Avec une prime fixée à 450 francs par mois pour la franchise de 300 francs, pourquoi la franchise de 2 500 francs coûte-t-elle plus cher à une personne qui a 4 000 francs de frais par an ?", o: ["Parce que la quote-part est supprimée avec la franchise la plus basse", "Parce que les primes sont plus élevées avec la franchise de 2 500 francs", "Parce que le rabais sur la prime est plus petit que la franchise supplémentaire", "Parce que l’assureur ne rembourse rien au-delà de 2 500 francs"], c: 2,
        e: "Avec la franchise de 300 francs, l’année coûte 5 400 francs de primes et 670 francs de participation, soit 6 070 francs. Avec celle de 2 500 francs, elle coûte 3 860 francs de primes et 2 650 francs de participation, soit 6 510 francs. L’écart est d’environ 440 francs, parce que le rabais sur la prime (1 540 francs au plus) ne compense pas la franchise supplémentaire." },
      { q: "Pourquoi un assureur complémentaire peut-il poser des questions sur la santé avant d’accepter un client ?", o: ["Parce que la loi lui impose d’assurer tout le monde au même prix", "Parce qu’il doit transmettre ces réponses à l’Office fédéral de la santé", "Parce que la prime de base dépend de l’état de santé de chacun", "Parce que l’assurance complémentaire relève du droit privé des contrats"], c: 3,
        e: "L’assurance de base relève de la LAMal, qui oblige chaque assureur à accepter tout le monde avec une prime qui ne dépend pas de l’état de santé. Les assurances complémentaires relèvent de la loi sur le contrat d’assurance. L’assureur peut y refuser un client ou exclure une maladie déjà connue, pour se protéger de l’asymétrie d’information." },
      { q: "Pourquoi les personnes en bonne santé choisissent-elles plus souvent une franchise élevée ?", o: ["Parce qu’elles connaissent mieux que l’assureur leurs frais probables", "Parce que la loi leur interdit la franchise de 300 francs", "Parce que la franchise élevée rembourse mieux les urgences", "Parce que leur prime de base est calculée selon leur dossier médical"], c: 0,
        e: "Chacun connaît mieux que l’assureur sa propre santé. Ceux qui prévoient peu de frais gagnent à prendre une franchise élevée, ceux qui en prévoient beaucoup gardent la plus basse. C’est une forme d’autosélection. Pour qu’elle ne vide pas les caisses, la loi limite le rabais accordé sur les franchises élevées." }
    ] },
    html: `
<h3>Une facture de 1 200 francs</h3>
<p>Une entorse, une radiographie, trois séances de physiothérapie, et voici une facture de 1 200 francs. L’assurance maladie n’en rembourse qu’une partie. L’assuré paie d’abord une franchise de 300 francs, puis 10 % du reste, soit 90 francs. Au total, 390 francs restent à sa charge. Pourquoi une assurance que l’on paie chaque mois laisse-t-elle une partie des frais à l’assuré ? La réponse tient à deux problèmes que les économistes étudient depuis les années 1960, l’aléa moral et la sélection adverse.</p>

<h3>Le principe de l’assurance, mettre les risques en commun</h3>
<p>Personne ne sait s’il tombera malade cette année. Mais sur des millions de personnes, la dépense totale devient assez prévisible. C’est sur cette loi des grands nombres que repose toute assurance. Chacun paie une prime modeste et régulière, et ceux qui tombent malades reçoivent ce dont ils ont besoin. Les primes des personnes en bonne santé paient ainsi les soins des malades, et chacun passe d’un groupe à l’autre au cours de sa vie.</p>
<p>En Suisse, l’assurance de base est régie depuis 1996 par la loi fédérale sur l’assurance-maladie (LAMal). Elle est obligatoire pour toute personne domiciliée dans le pays. Selon l’Office fédéral de la santé publique, la prime moyenne s’élève en 2026 à 393,30 francs par mois, et à 465,30 francs pour un adulte. Pour 2027, l’Office a annoncé une hausse de 5,0 %, à 412 francs par mois en moyenne.</p>

<h3>L’aléa moral, ou le risque de moins faire attention</h3>
<p>Une personne assurée ne paie qu’une partie du coût de ses décisions. Elle peut donc être tentée de consulter pour un rien, de demander un examen de plus ou de prendre moins de précautions. Les économistes appellent ce comportement l’<a href="#c-alea-moral">aléa moral</a>. Le terme vient des assureurs du XIXe siècle, et <a href="#eco-arrow">Kenneth Arrow</a> l’a fait entrer dans l’analyse de la santé en 1963.</p>
<p>La <b>participation aux coûts</b> répond à ce problème. En Suisse, chaque adulte paie d’abord ses frais jusqu’au montant de sa franchise, au minimum 300 francs par an. Au-delà, il verse une quote-part, en général 10 % des frais, plafonnée à 700 francs par an. D’autres règles existent, par exemple pour les enfants, les séjours à l’hôpital ou les médicaments originaux. Le système garde ainsi une raison de comparer et de réfléchir, tout en limitant la charge maximale.</p>
<p>La participation a pourtant un revers. Une personne aux revenus modestes peut renoncer à une consultation utile pour économiser la franchise, au risque de voir son problème de santé s’aggraver et coûter plus cher ensuite. Le bon niveau de participation fait donc débat. Les uns veulent freiner la consommation de soins, les autres craignent qu’elle retarde des soins nécessaires.</p>

<h3>La sélection adverse, ou pourquoi l’assurance est obligatoire</h3>
<p>Chacun connaît sa propre santé mieux que l’assureur. C’est une <a href="#c-asymetrie-information">asymétrie d’information</a>. Imaginons une assurance facultative, avec la même prime pour tous. Les personnes en bonne santé la trouveraient trop chère et partiraient. Il resterait surtout des malades, la prime monterait, d’autres partiraient à leur tour, et la spirale continuerait.</p>
<p>George Akerlof a montré en 1970 comment ce mécanisme peut faire disparaître un marché entier. En 1976, Michael Rothschild et <a href="#eco-stiglitz">Joseph Stiglitz</a> ont montré que, sur un marché libre, les personnes peu risquées finissent souvent mal assurées.</p>
<p>La LAMal bloque cette spirale par quatre règles. D’abord, l’assurance est obligatoire. Ensuite, chaque assureur doit accepter toute personne qui le demande. Troisième règle, la prime ne dépend pas de l’état de santé, seulement de l’assureur, de la région de prime, du modèle choisi, de la franchise, de l’inclusion ou non de la couverture accident et de trois classes d’âge (enfants, jeunes adultes de 19 à 25 ans, adultes). Enfin, une <b>compensation des risques</b> fait passer de l’argent des assureurs qui comptent beaucoup d’assurés en bonne santé vers ceux qui ont beaucoup de malades. Sans elle, les assureurs chercheraient à attirer les jeunes en bonne santé plutôt qu’à bien gérer les soins.</p>
<p>Les assurances complémentaires, qui couvrent par exemple une chambre privée ou des médecines alternatives, obéissent à une autre loi, la loi sur le contrat d’assurance. Elles sont facultatives, et l’assureur peut y poser des questions sur la santé, refuser un client ou exclure une maladie déjà connue. On retrouve là la logique d’un marché privé de l’assurance, avec ses avantages et ses exclusions.</p>

<h3>Choisir sa franchise, un calcul et un pari</h3>
<p>Plus la franchise est élevée, plus la prime baisse. L’assuré prend une part plus grande du risque, et l’assureur lui rend en échange une partie de la prime. La loi limite ce rabais à 70 % du risque supplémentaire pris par l’assuré. Concrètement, passer de 300 à 2 500 francs de franchise, c’est accepter jusqu’à 2 200 francs de plus à sa charge, pour un rabais annuel qui ne dépasse pas 1 540 francs.</p>
<p>Le calcul suivant compare les six franchises possibles pour un adulte, avec une prime fictive de 450 francs par mois et le rabais maximal autorisé. Il montre le mécanisme, pas un choix à faire, car les primes réelles dépendent de l’assureur, du canton et du modèle.</p>
<div class="vq-calc" data-calc="franchise"><p>Le calculateur demande JavaScript. Total de l’année = primes + frais jusqu’à la franchise + 10 % des frais au-delà, plafonnés à 700 francs.</p></div>
<p>Dans cet exemple, la franchise la plus haute est la moins coûteuse tant que les frais restent sous 2 000 francs environ. Au-delà, la franchise de 300 francs reprend l’avantage. Comme les assureurs accordent souvent moins que le rabais maximal, ce seuil est en pratique souvent plus bas.</p>
<p>Ce choix illustre ce que les économistes appellent l’autosélection. Ceux qui prévoient peu de frais prennent la franchise haute, ceux qui en prévoient beaucoup gardent la plus basse. Le plafond du rabais sert justement à éviter que cette autosélection ne vide les caisses.</p>

<h3>Ailleurs, d’autres réponses au même problème</h3>
<p>Les Pays-Bas ont un système proche du suisse, avec une assurance obligatoire auprès d’assureurs privés et une franchise annuelle. Le Royaume-Uni a fait un autre choix. Il finance la santé par l’impôt et offre des soins gratuits au moment de la consultation, ce qui supprime la sélection adverse, mais la demande y est régulée par les listes d’attente. Aux États-Unis, une grande partie de la population est assurée par son employeur. Chacun à sa manière, tous ces systèmes cherchent un équilibre entre la mise en commun des risques, la maîtrise des dépenses et l’accès aux soins.</p>

<h3>Sources</h3>
<ul>
<li>Loi fédérale sur l’assurance-maladie (LAMal, RS 832.10) et ordonnance sur l’assurance-maladie (OAMal, RS 832.102), articles sur la participation aux coûts, les franchises à option et la compensation des risques.</li>
<li>Office fédéral de la santé publique, communiqué sur les primes 2026, 23 septembre 2025 (${src("https://www.bag.admin.ch/fr/newnsb/d2okh_kUK_OFhmMDfpyiy", "lire")}), et sur les primes 2027, 29 septembre 2026 (${src("https://www.bag.admin.ch/fr/newnsb/BfuGvedj0OOX", "lire")}).</li>
<li>Kenneth J. Arrow, « Uncertainty and the Welfare Economics of Medical Care », <i>American Economic Review</i>, 53 (5), 1963.</li>
<li>George A. Akerlof, « The Market for “Lemons”: Quality Uncertainty and the Market Mechanism », <i>Quarterly Journal of Economics</i>, 84 (3), 1970.</li>
<li>Michael Rothschild et Joseph E. Stiglitz, « Equilibrium in Competitive Insurance Markets », <i>Quarterly Journal of Economics</i>, 90 (4), 1976.</li>
</ul>

${retenir([
  "L’assurance met les risques en commun. Les primes des personnes en bonne santé paient les soins des malades.",
  "L’aléa moral désigne le risque de consommer plus ou de faire moins attention quand on est couvert. La franchise et la quote-part y répondent.",
  "La sélection adverse menace un marché d’assurance où seuls les plus risqués s’assurent. L’obligation de s’assurer et la compensation des risques la bloquent.",
  "En Suisse, la franchise va de 300 à 2 500 francs pour un adulte, la quote-part est de 10 % jusqu’à 700 francs par an.",
  "Le rabais sur les franchises élevées est plafonné, pour limiter l’autosélection des personnes en bonne santé."
], `les notions <a href="#c-alea-moral">aléa moral</a> et <a href="#c-asymetrie-information">asymétrie d’information</a>, et le portrait de <a href="#eco-stiglitz">Joseph Stiglitz</a>.`)}
`
  };
})();
