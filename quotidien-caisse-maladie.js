/* Œconomia, l’économie du quotidien : pourquoi les primes de caisse maladie augmentent (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Contexte suisse ; exemple chiffré fictif ; chiffres datés dans DONNEES-A-RAFRAICHIR.txt. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";
  const pc = (x) => x.toLocaleString("fr-CH", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " %";

  OEC.calculs = OEC.calculs || {};
  /* Part de la prime dans le revenu aujourd’hui et dans dix ans, si les primes montent plus vite que les salaires. */
  OEC.calculs.primes = (el) => {
    el.innerHTML = `<p class="vq-t">La prime dans le budget (exemple fictif, un adulte, sans subsides)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqpP">Prime mensuelle aujourd’hui<output id="vqpP-o"></output></label><input type="range" id="vqpP" min="250" max="700" step="10" value="470"></div>
        <div class="ctrl"><label for="vqpR">Revenu net mensuel<output id="vqpR-o"></output></label><input type="range" id="vqpR" min="3000" max="12000" step="250" value="5500"></div>
        <div class="ctrl"><label for="vqpH">Hausse annuelle des primes<output id="vqpH-o"></output></label><input type="range" id="vqpH" min="0" max="8" step="0.5" value="4"></div>
        <div class="ctrl"><label for="vqpS">Hausse annuelle des salaires<output id="vqpS-o"></output></label><input type="range" id="vqpS" min="0" max="4" step="0.5" value="1.5"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Part du revenu aujourd’hui</small><b id="vqpR1"></b></div>
        <div><small>Prime dans dix ans</small><b id="vqpR2"></b></div>
        <div><small>Part du revenu dans dix ans</small><b id="vqpR3"></b></div>
      </div>
      <p class="vq-msg" id="vqpMsg"></p>`;
    const q = (s) => el.querySelector(s), P = q("#vqpP"), R = q("#vqpR"), H = q("#vqpH"), S = q("#vqpS");
    const maj = () => {
      const p = +P.value, r = +R.value, h = +H.value / 100, s = +S.value / 100, p10 = p * Math.pow(1 + h, 10), r10 = r * Math.pow(1 + s, 10), a = p / r * 100, b = p10 / r10 * 100;
      q("#vqpP-o").textContent = chf(p); q("#vqpR-o").textContent = chf(r); q("#vqpH-o").textContent = pc(h * 100); q("#vqpS-o").textContent = pc(s * 100);
      q("#vqpR1").textContent = pc(a); q("#vqpR2").textContent = chf(p10); q("#vqpR3").textContent = pc(b);
      q("#vqpMsg").textContent = b > a + 0.05
        ? `Comme les primes montent plus vite que les salaires, leur poids passe de ${pc(a)} à ${pc(b)} du revenu en dix ans. ${a >= 10 ? "La prime dépasse déjà aujourd’hui 10 % du revenu, le seuil que visait l’initiative refusée en 2024." : b >= 10 ? "La prime dépasse alors 10 % du revenu, le seuil que visait l’initiative refusée en 2024." : "La hausse paraît faible d’une année à l’autre, mais elle s’accumule."}`
        : b < a - 0.05
          ? `Si les salaires montent plus vite que les primes, leur poids baisse, de ${pc(a)} à ${pc(b)} du revenu. Ce n’est pas ce qui s’est produit ces dernières années.`
          : `Primes et salaires montent au même rythme, et le poids de la prime reste d’environ ${pc(a)} du revenu.`;
    };
    [P, R, H, S].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["caisse-maladie"] = {
    auteurs: ["sen"],
    notions: ["asymetrie-information", "choix-public", "capabilites"],
    liens: { questions: ["etat", "inegalites"], situations: ["assurance", "impots", "mon-inflation"] },
    quiz: { theme: "etat", quiz: [
      { q: "Pourquoi la prime de caisse maladie pèse-t-elle plus lourd dans un petit budget que dans un gros ?", o: ["Parce que les caisses font payer davantage les petits revenus", "Parce que la prime est la même quel que soit le revenu", "Parce que les petits revenus choisissent les caisses les plus chères", "Parce que la prime est déduite du salaire brut"], c: 1,
        e: "En Suisse, la prime de l’assurance de base est une prime par tête. Elle dépend de la caisse, du canton, de l’âge et de la franchise, mais pas du revenu. Une prime de 400 francs représente 10 % d’un revenu de 4 000 francs, mais seulement 4 % d’un revenu de 10 000 francs. Les subsides servent à corriger cet effet." },
      { q: "À quoi servent les subsides, ou réductions individuelles de primes ?", o: ["À rembourser les médecins qui soignent sans être payés", "À compenser les caisses qui ont beaucoup d’assurés âgés", "À alléger la prime des ménages aux revenus modestes", "À baisser la prime de ceux qui ne vont jamais chez le médecin"], c: 2,
        e: "La Confédération et les cantons paient une partie de la prime des ménages modestes. Les règles et les montants varient beaucoup d’un canton à l’autre. Plus d’un quart des assurés en bénéficient. C’est ce qui donne à un système de primes par tête une part de solidarité selon le revenu." },
      { q: "Selon l’effet décrit par l’économiste William Baumol, pourquoi les soins deviennent-ils relativement plus chers ?", o: ["Parce que les soins demandent beaucoup de travail humain, peu remplaçable par des machines", "Parce que la plupart des médicaments sont fabriqués à l’étranger et importés", "Parce que les hôpitaux sont gérés par les cantons et non par des entreprises", "Parce que les patients consultent moins souvent qu’avant, mais plus longtemps"], c: 0,
        e: "Dans l’industrie, les machines permettent de produire plus avec le même travail, et les prix baissent. Une infirmière, elle, ne peut pas soigner deux fois plus de patients dans la même journée sans nuire aux soins. Les salaires de la santé suivent pourtant ceux du reste de l’économie, si bien que le coût relatif des soins augmente avec le temps." },
      { q: "Que signifie la « demande induite par l’offre » dans la santé ?", o: ["Les patients réclament plus de soins quand les primes baissent", "Les caisses fixent elles-mêmes les tarifs des médecins", "Les cantons imposent un nombre minimal de consultations", "Le médecin, mieux informé que le patient, influence la quantité de soins"], c: 3,
        e: "Le patient sait rarement de quels examens ou traitements il a besoin. Il s’en remet au médecin, qui en sait plus que lui. C’est une asymétrie d’information. Si le médecin est payé à l’acte, il peut être tenté de proposer plus de soins. Là où il y a beaucoup de médecins ou d’équipements, on observe souvent davantage de soins, sans que la population soit plus malade. L’ampleur de cet effet fait débat." },
      { q: "Pourquoi la concurrence entre caisses maladie a-t-elle peu d’effet sur les coûts de la santé ?", o: ["Parce qu’il n’existe qu’une seule caisse par canton", "Parce que les caisses remboursent les mêmes prestations, fixées par la loi", "Parce que les primes sont fixées par la Confédération pour toutes les caisses", "Parce que les caisses n’ont pas le droit de faire de publicité"], c: 1,
        e: "Toutes les caisses doivent rembourser le même catalogue de prestations de base, aux tarifs négociés ou fixés pour tous. Elles se distinguent surtout par leurs frais administratifs, qui représentent une petite part des coûts, et par leur gestion. Un assuré peut changer de caisse chaque année, mais cela déplace les coûts plus qu’il ne les réduit." }
    ] },
    html: `
<h3>La lettre de l’automne</h3>
<p>Chaque année, fin septembre, la Confédération annonce les primes de l’assurance maladie de l’année suivante. Quelques jours plus tard, chaque assuré découvre sa nouvelle prime dans sa boîte aux lettres, et la nouvelle est rarement bonne. Depuis 1996 et l’entrée en vigueur de la loi sur l’assurance-maladie, la prime moyenne a environ triplé, bien plus vite que les salaires. En 2026, elle dépasse 390 francs par mois, et celle d’un adulte atteint 465 francs. L’écart s’explique simplement, car la moyenne inclut les enfants et les jeunes adultes, qui paient moins.</p>
<p>Pour beaucoup de ménages, la prime est devenue l’une des plus grosses dépenses après le loyer. Pourquoi augmente-t-elle si régulièrement ?</p>

<h3>Une prime par tête</h3>
<p>En Suisse, l’assurance de base est obligatoire et financée par des <b>primes par tête</b>. La prime dépend de la caisse, du canton de domicile, de l’âge et de la franchise choisie, mais pas du revenu (voir la situation <a href="#vq-assurance">sur l’assurance maladie et la franchise</a>). C’est un cas rare en Europe, où seuls les Pays-Bas ont un système en partie comparable. La plupart des pays financent la santé par l’impôt ou par des cotisations proportionnelles au salaire.</p>
<p>Une prime par tête pèse donc plus lourd dans un petit budget. Une prime de 400 francs représente 10 % d’un revenu de 4 000 francs, mais seulement 4 % d’un revenu de 10 000 francs. Pour corriger cet effet, la Confédération et les cantons versent des <b>subsides</b>, ou réductions individuelles de primes, aux ménages modestes. Près de trois assurés sur dix en reçoivent (2024). Les règles varient beaucoup d’un canton à l’autre, tout comme les primes elles-mêmes, plus élevées à Genève ou à Bâle-Ville qu’en Appenzell Rhodes-Intérieures.</p>
<div class="vq-calc" data-calc="primes"><p>Le calculateur demande JavaScript. Part du revenu = prime ÷ revenu. Dans dix ans, la prime est multipliée par (1 + hausse des primes) puissance 10, le revenu par (1 + hausse des salaires) puissance 10.</p></div>

<h3>Les primes suivent les coûts</h3>
<p>Les caisses n’ont pas le droit de faire des bénéfices sur l’assurance de base. Les primes doivent couvrir les coûts des soins remboursés, plus les frais administratifs et des réserves, sorte d’épargne de sécurité pour les années coûteuses. Si les primes montent, c’est donc d’abord parce que les dépenses de santé augmentent. Et trois causes s’additionnent.</p>
<p>D’abord, la population vieillit, et les personnes âgées ont besoin de plus de soins. Ensuite, les progrès de la médecine permettent de soigner davantage de maladies, souvent avec des traitements coûteux. Enfin, la santé subit ce que l’on appelle l’<b>effet Baumol</b>, du nom de l’économiste William Baumol. Dans l’industrie, les machines permettent de produire toujours plus avec le même travail. Une infirmière, elle, ne peut pas soigner deux fois plus de patients dans la même journée. Or les salaires de la santé suivent ceux du reste de l’économie, si bien que le coût relatif des soins augmente.</p>

<h3>Quand le médecin en sait plus que le patient</h3>
<p>Le patient sait rarement de quels examens ou traitements il a besoin. Il s’en remet donc au médecin, qui en sait plus que lui. C’est une <a href="#c-asymetrie-information">asymétrie d’information</a>. Si le médecin est payé à chaque consultation ou à chaque examen, il peut être tenté, consciemment ou non, de proposer plus de soins. Les économistes parlent de <b>demande induite par l’offre</b>.</p>
<p>Là où il y a beaucoup de médecins ou d’équipements, on observe d’ailleurs souvent davantage de soins, sans que la population soit plus malade. L’ampleur de cet effet reste toutefois discutée.</p>
<p>La manière de payer les soins compte donc. Pour les soins ambulatoires, ceux qui se font sans passer la nuit à l’hôpital, la Suisse a abandonné au 1er janvier 2026 son ancien tarif, le Tarmed. Il est remplacé par un nouveau système, le Tardoc, complété par des forfaits, c’est-à-dire un prix fixe par type de traitement. D’autres pays paient les médecins par patient suivi plutôt qu’à l’acte, ou fixent un budget global aux hôpitaux.</p>

<h3>La concurrence entre caisses</h3>
<p>Chaque assuré peut changer de caisse pour l’année suivante, en résiliant avant la fin novembre. Les caisses se font donc concurrence, mais sur un terrain étroit. Elles remboursent toutes les mêmes prestations de base, aux mêmes tarifs, et se distinguent surtout par leurs frais administratifs, qui ne représentent qu’une petite part des coûts. La concurrence déplace des assurés d’une caisse à l’autre, mais réduit peu le coût total des soins.</p>
<p>Reste un risque. Une caisse pourrait chercher à attirer surtout les assurés jeunes et en bonne santé, qui coûtent peu. Pour l’en dissuader, un mécanisme de <b>compensation des risques</b> fait payer les caisses qui ont beaucoup d’assurés à faible risque, au profit de celles qui ont beaucoup d’assurés malades ou âgés. Sans lui, choisir les « bons risques » rapporterait plus que bien gérer.</p>

<h3>Un débat politique permanent</h3>
<p>Les primes sont un sujet de votation régulier, un terrain classique du <a href="#c-choix-public">choix public</a>. Le 9 juin 2024, le peuple a refusé une initiative qui voulait limiter les primes à 10 % du revenu, et une autre qui voulait introduire un frein aux coûts de la santé. Le Parlement avait toutefois voté deux contre-projets, des réponses des autorités adoptées à la place des initiatives. Le premier oblige depuis 2026 les cantons à consacrer aux subsides une part minimale des coûts de la santé. Le second permet au Conseil fédéral de fixer des objectifs de coûts et de qualité, dès la période 2028-2031. D’autres idées reviennent périodiquement, comme une caisse publique unique, refusée en 2014, ou des primes liées au revenu.</p>
<p>Derrière ces débats se cache une question de principe. Pour l’économiste <a href="#eco-sen">Amartya Sen</a>, la santé fait partie des <a href="#c-capabilites">capabilités</a> de base, ce que chacun doit pouvoir être et faire pour mener sa vie. Selon ce point de vue, l’accès aux soins ne peut pas dépendre seulement du revenu. Le système suisse y répond par l’obligation d’assurance et les subsides, tout en laissant une grande place aux primes par tête et à la responsabilité individuelle, à travers la franchise.</p>

<h3>Sources</h3>
<ul>
<li>Office fédéral de la santé publique (OFSP), primes moyennes de l’assurance obligatoire des soins et statistique de l’assurance-maladie.</li>
<li>Loi fédérale sur l’assurance-maladie (LAMal), RS 832.10.</li>
<li>William J. Baumol et William G. Bowen, <i>Performing Arts, The Economic Dilemma</i>, 1966 ; William J. Baumol, <i>The Cost Disease</i>, Yale University Press, 2012.</li>
<li>Office fédéral de la statistique et OFSP, bénéficiaires de la réduction individuelle des primes, 2024.</li>
<li>Chancellerie fédérale, votations populaires du 28 septembre 2014 et du 9 juin 2024.</li>
<li>Amartya Sen, <i>Un nouveau modèle économique</i>, Odile Jacob, 2000.</li>
</ul>

${retenir([
  "En Suisse, l’assurance de base est financée par des primes par tête, qui ne dépendent pas du revenu. Les subsides allègent la prime des ménages modestes.",
  "Les caisses ne font pas de bénéfice sur l’assurance de base. Les primes montent parce que les coûts de la santé augmentent.",
  "Le vieillissement, les progrès de la médecine et l’effet Baumol expliquent une partie de la hausse des coûts.",
  "Le médecin en sait plus que le patient. Le mode de paiement des soins influence donc la quantité de soins.",
  "La concurrence entre caisses réduit peu les coûts, car toutes remboursent les mêmes prestations aux mêmes tarifs."
], `les notions <a href="#c-asymetrie-information">asymétrie d’information</a>, <a href="#c-choix-public">choix public</a> et <a href="#c-capabilites">capabilités</a>, et les situations <a href="#vq-assurance">sur l’assurance maladie</a>, <a href="#vq-impots">sur les impôts</a> et <a href="#vq-mon-inflation">sur l’inflation</a>.`)}
`
  };
})();
