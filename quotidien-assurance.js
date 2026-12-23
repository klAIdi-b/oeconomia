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
      el.querySelector("#vqaMsg").textContent = `Avec ${chf(C)} de frais dans l’année, la franchise de ${chf(best.f)} vous coûterait le moins cher dans cet exemple. Mais vous ne connaissez pas vos frais à l’avance. Les vraies primes dépendent aussi de la caisse, du canton et du modèle choisi.`;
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
        e: "Si l’assurance n’était pas obligatoire, beaucoup de personnes en bonne santé n’en prendraient pas. Il resterait surtout des malades, les primes monteraient, et d’autres personnes partiraient. On appelle cela la sélection adverse. Avec l’obligation, tout le monde participe." },
      { q: "Qu’appelle-t-on l’aléa moral dans l’assurance ?", o: ["Le risque qu’un assureur fasse faillite et ne rembourse plus", "Le fait d’être moins prudent ou de consommer plus parce qu’on est couvert", "Le choix d’un assureur selon ses valeurs morales plutôt que son prix", "Le risque de tomber malade sans l’avoir mérité"], c: 1,
        e: "Quand on est assuré, on ne paie qu’une partie des frais. On peut donc aller plus souvent chez le médecin ou faire moins attention. Avec la franchise et la quote-part, l’assuré paie aussi quelque chose, et il a une raison de réfléchir." },
      { q: "Avec une prime fixée à 450 francs par mois pour la franchise de 300 francs, pourquoi la franchise de 2 500 francs coûte-t-elle plus cher à une personne qui a 4 000 francs de frais par an ?", o: ["Parce que la quote-part est supprimée avec la franchise la plus basse", "Parce que les primes sont plus élevées avec la franchise de 2 500 francs", "Parce que le rabais sur la prime est plus petit que la franchise supplémentaire", "Parce que l’assureur ne rembourse rien au-delà de 2 500 francs"], c: 2,
        e: "Avec la franchise de 300 francs, l’année coûte 5 400 francs de primes et 670 francs de participation, soit 6 070 francs. Avec celle de 2 500 francs, elle coûte 3 860 francs de primes et 2 650 francs de participation, soit 6 510 francs. Elle paie donc 440 francs de plus. Elle gagne 1 540 francs sur ses primes, mais elle paie bien plus de frais elle-même." },
      { q: "Pourquoi un assureur complémentaire peut-il poser des questions sur la santé avant d’accepter un client ?", o: ["Parce que la loi lui impose d’assurer tout le monde au même prix", "Parce qu’il doit transmettre ces réponses à l’Office fédéral de la santé", "Parce que la prime de base dépend de l’état de santé de chacun", "Parce que l’assurance complémentaire relève du droit privé des contrats"], c: 3,
        e: "L’assurance de base relève de la LAMal, qui oblige chaque assureur à accepter tout le monde avec une prime qui ne dépend pas de l’état de santé. Les assurances complémentaires relèvent de la loi sur le contrat d’assurance. L’assureur peut y refuser un client ou exclure une maladie déjà connue, pour se protéger de l’asymétrie d’information." },
      { q: "Pourquoi les personnes en bonne santé choisissent-elles plus souvent une franchise élevée ?", o: ["Parce qu’elles connaissent mieux que l’assureur leurs frais probables", "Parce que la loi leur interdit la franchise de 300 francs", "Parce que la franchise élevée rembourse mieux les urgences", "Parce que leur prime de base est calculée selon leur dossier médical"], c: 0,
        e: "Nous connaissons notre santé mieux que notre assureur. Si nous pensons avoir peu de frais, une franchise élevée nous coûte moins cher. Si nous en prévoyons beaucoup, nous gardons la plus basse. La loi limite le rabais, pour que les caisses aient encore assez d’argent." }
    ] },
    html: `
<h3>Vous avez une assurance, et vous devez quand même payer</h3>
<p>Après des semaines de mal de dos, il a fallu une radiographie et plusieurs séances de physiothérapie, et la facture s’élève à 1200 francs. Comme vous payez votre assurance tous les mois, vous pensiez être tranquille. Pourtant, votre caisse n’en rembourse qu’une partie. Avec une franchise de 300 francs, vous payez d’abord cette somme, puis 10 % des 900 francs restants, soit 90 francs. Au total, cela vous coûte 390 francs, si vous n’avez pas eu d’autres frais cette année.</p>
<p>Avec un accident, c’est souvent différent, car la plupart des salariés ont une assurance-accidents par leur employeur, sans franchise. Mais pour une maladie, tout le monde passe par là, et les économistes y voient deux bonnes raisons.</p>

<h3>Le principe d’une assurance</h3>
<p>Personne ne sait s’il tombera malade cette année. Sur des millions de personnes, en revanche, on peut prévoir à peu près combien coûteront les soins. Chacun paie donc une somme tous les mois, et cet argent sert à soigner les malades. Une année, on paie pour les autres, et une autre année, ce sont les autres qui paient pour nous.</p>
<p>En Suisse, toutes les personnes qui habitent le pays doivent avoir une assurance de base, dont la loi sur l’assurance-maladie, la LAMal, fixe les règles depuis 1996. Un adulte paie en moyenne 465,30 francs par mois en 2026, et ce sera 487,60 francs en 2027.</p>

<h3>Quand quelqu’un d’autre paie, on fait moins attention</h3>
<p>Dans un restaurant où tout serait gratuit, on prendrait facilement un dessert de plus. Avec la santé, c’est un peu pareil. Si les soins ne coûtent rien, on peut aller chez le médecin pour un simple rhume ou demander un examen dont on n’a pas vraiment besoin. Les économistes appellent cela l’<a href="#c-alea-moral">aléa moral</a>, un mot qui vient des assureurs du XIXe siècle et que <a href="#eco-arrow">Kenneth Arrow</a> a utilisé en 1963 pour étudier la santé.</p>
<p>C’est la raison pour laquelle on vous laisse une partie des frais. La <b>franchise</b> correspond aux premiers francs de l’année, que l’on paie soi-même, avec un minimum de 300 francs pour un adulte. La <b>quote-part</b> représente ensuite 10 % des frais, en général jusqu’à 700 francs par an, même si certains médicaments font exception. Avec la franchise la plus basse, on paie donc au maximum 1000 francs par an, en plus des primes. Un séjour à l’hôpital coûte encore 15 francs par jour. Les enfants n’ont pas de franchise, et leur quote-part ne dépasse pas 350 francs.</p>

<h3>Faut-il augmenter la franchise ?</h3>
<p>Le minimum de 300 francs n’a pas changé depuis 2004. Le 4 décembre 2026, le Conseil fédéral a proposé de le faire passer à 400 francs, et le Parlement doit encore en discuter. Les partisans de cette hausse pensent que nous ferions plus attention, et que les primes monteraient moins vite. Ses adversaires s’inquiètent pour les malades chroniques et pour les personnes qui ont peu d’argent, car elles pourraient renoncer à une visite utile. Or une maladie soignée trop tard coûte parfois plus cher.</p>

<h3>Pourquoi tout le monde doit s’assurer</h3>
<p>Imaginons une assurance facultative, au même prix pour tous. À 25 ans, quand on n’est jamais malade, on la trouve trop chère et l’on s’en va. D’autres font de même, il reste surtout des personnes malades, et l’assurance doit augmenter ses prix, ce qui fait partir encore plus de monde.</p>
<p>Le problème vient du fait que chacun connaît sa santé mieux que son assureur (voir <a href="#c-asymetrie-information">l’asymétrie d’information</a>). En 1970, George Akerlof a montré que ce mécanisme peut faire disparaître un marché. En 1976, Michael Rothschild et <a href="#eco-stiglitz">Joseph Stiglitz</a> l’ont étudié pour les assurances, et ont constaté que même les personnes peu risquées finissent souvent mal assurées.</p>
<p>La loi suisse l’évite en obligeant tout le monde à s’assurer et en interdisant aux caisses de refuser quelqu’un. La prime ne dépend pas de la santé, mais de la caisse, du lieu où l’on habite, de l’âge, du modèle et de la franchise. Elle est aussi un peu plus basse quand l’employeur assure déjà contre les accidents. Enfin, les caisses qui ont beaucoup d’assurés en bonne santé versent de l’argent à celles qui ont beaucoup de malades. Sans cette <b>compensation des risques</b>, chacune chercherait surtout à attirer des jeunes en bonne santé.</p>
<p>Ces règles ne valent pas pour une assurance complémentaire, par exemple pour une chambre privée à l’hôpital. La caisse peut alors poser des questions sur votre santé et vous refuser.</p>

<h3>Quelle franchise coûte le moins cher ?</h3>
<p>Un adulte peut choisir une franchise de 300, 500, 1000, 1500, 2000 ou 2500 francs. Plus elle est élevée, plus la prime baisse, mais plus on prend de risques. La loi limite toutefois ce rabais. En passant de 300 à 2500 francs, on risque de payer 2200 francs de plus, et le rabais ne peut pas dépasser 70 % de cette somme, soit 1540 francs par an. Voici un calcul avec une prime imaginaire de 450 francs par mois et le rabais le plus élevé possible.</p>
<div class="vq-calc" data-calc="franchise"><p>Le calculateur demande JavaScript. Total de l’année = primes + frais jusqu’à la franchise + 10 % des frais au-delà, plafonnés à 700 francs.</p></div>
<p>Dans cet exemple, la franchise de 2500 francs coûte moins cher tant que les frais restent sous 2000 francs environ. Au-dessus, celle de 300 francs est meilleure, et les franchises du milieu sont rarement les plus avantageuses. Dans la réalité, les rabais sont souvent plus petits, ce qui abaisse encore cette limite.</p>
<p>Mais personne ne connaît ses frais à l’avance, et avec une franchise élevée, il faut pouvoir sortir 2500 francs, plus la quote-part, si un problème arrive. En 2025, 45 % des adultes ont gardé la franchise la plus basse. Les personnes en bonne santé choisissent plus souvent la plus haute, et c’est aussi pour cela que la loi limite le rabais. Sinon, il ne resterait pas assez d’argent pour soigner les autres.</p>

<h3>Comment font les autres pays ?</h3>
<p>Aux Pays-Bas, le système ressemble au nôtre, avec une assurance obligatoire et une franchise. Au Royaume-Uni, la santé est payée par les impôts. On ne paie pas en allant chez le médecin, mais il faut souvent attendre longtemps. Aux États-Unis, beaucoup de gens sont assurés par leur employeur. Chaque pays cherche à sa façon à soigner tout le monde sans que les dépenses augmentent trop vite.</p>

<h3>Sources</h3>
<ul>
<li>Loi fédérale sur l’assurance-maladie (LAMal, RS 832.10) et ordonnance sur l’assurance-maladie (OAMal, RS 832.102), articles sur la participation aux coûts, les franchises à option et la compensation des risques.</li>
<li>Office fédéral de la santé publique, communiqué sur les primes 2026, 23 septembre 2025 (${src("https://www.bag.admin.ch/fr/newnsb/d2okh_kUK_OFhmMDfpyiy", "lire")}), et sur les primes 2027, 29 septembre 2026 (${src("https://www.bag.admin.ch/fr/newnsb/BfuGvedj0OOX", "lire")}).</li>
<li>Office fédéral de la santé publique, communiqué sur l’adaptation de la franchise minimale, 4 décembre 2026 (${src("https://www.bag.admin.ch/fr/newnsb/W1xCVeRHX8ZR", "lire")}).</li>
<li>Kenneth J. Arrow, « Uncertainty and the Welfare Economics of Medical Care », <i>American Economic Review</i>, 53 (5), 1963.</li>
<li>George A. Akerlof, « The Market for “Lemons”: Quality Uncertainty and the Market Mechanism », <i>Quarterly Journal of Economics</i>, 84 (3), 1970.</li>
<li>Michael Rothschild et Joseph E. Stiglitz, « Equilibrium in Competitive Insurance Markets », <i>Quarterly Journal of Economics</i>, 90 (4), 1976.</li>
</ul>

${retenir([
  "Avec une assurance, tout le monde paie un peu pour soigner les personnes malades. Ce sera peut-être votre tour un jour.",
  "Quand quelqu’un d’autre paie, nous faisons moins attention. La franchise et la quote-part répondent à ce problème, que l’on appelle l’aléa moral.",
  "L’assurance est obligatoire pour que les personnes en bonne santé ne partent pas.",
  "En Suisse, un adulte choisit une franchise entre 300 et 2500 francs, puis paie 10 % des frais, en général jusqu’à 700 francs par an.",
  "Une franchise élevée est avantageuse si vous avez peu de frais. Mais il faut pouvoir la payer en cas de problème."
], `les notions <a href="#c-alea-moral">aléa moral</a> et <a href="#c-asymetrie-information">asymétrie d’information</a>, et le portrait de <a href="#eco-stiglitz">Joseph Stiglitz</a>.`)}
`
  };
})();
