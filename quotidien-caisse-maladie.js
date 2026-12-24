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
        ? `Les primes montent plus vite que les salaires. Aujourd’hui, elles prennent ${pc(a)} du revenu. Dans dix ans, elles en prendraient ${pc(b)}. ${a >= 10 ? "La prime dépasse déjà aujourd’hui 10 % du revenu, le seuil que visait l’initiative refusée en 2024." : b >= 10 ? "La prime dépasse alors 10 % du revenu, le seuil que visait l’initiative refusée en 2024." : "La hausse paraît petite chaque année, mais elle finit par compter."}`
        : b < a - 0.05
          ? `Ici, les salaires montent plus vite que les primes. Elles passent de ${pc(a)} à ${pc(b)} du revenu. Ce n’est pas ce qui s’est produit ces dernières années.`
          : `Les primes et les salaires montent au même rythme. La prime représente toujours environ ${pc(a)} du revenu.`;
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
        e: "Dans une usine, les machines permettent de fabriquer plus avec le même nombre d’employés, alors qu’une infirmière ne peut pas soigner deux fois plus de patients dans la même journée. Il faut pourtant augmenter son salaire comme celui des autres. Avec le temps, les soins deviennent donc plus chers que le reste." },
      { q: "Que signifie la « demande induite par l’offre » dans la santé ?", o: ["Les patients réclament plus de soins quand les primes baissent", "Les caisses fixent elles-mêmes les tarifs des médecins", "Les cantons imposent un nombre minimal de consultations", "Le médecin, mieux informé que le patient, influence la quantité de soins"], c: 3,
        e: "Le patient ne sait pas toujours de quels examens il a besoin, et il fait confiance à son médecin, qui en sait plus. C’est une asymétrie d’information. Si chaque examen rapporte de l’argent, le médecin peut en proposer davantage. Là où il y a beaucoup de médecins ou d’équipements, on observe souvent davantage de soins, sans que la population soit plus malade. L’ampleur de cet effet fait débat." },
      { q: "Pourquoi la concurrence entre caisses maladie a-t-elle peu d’effet sur les coûts de la santé ?", o: ["Parce qu’il n’existe qu’une seule caisse par canton", "Parce que les caisses remboursent les mêmes prestations, fixées par la loi", "Parce que les primes sont fixées par la Confédération pour toutes les caisses", "Parce que les caisses n’ont pas le droit de faire de publicité"], c: 1,
        e: "Toutes les caisses doivent rembourser le même catalogue de prestations de base, aux tarifs négociés ou fixés pour tous. Elles se différencient surtout par leurs frais d’administration, qui ne sont qu’une petite partie des dépenses. Quand un assuré change de caisse, ses frais de santé partent avec lui, et le total reste le même." }
    ] },
    html: `
<h3>La lettre de l’automne</h3>
<p>Il y a des rituels dont on se passerait. Fin septembre, la hausse des primes fait l’ouverture du journal télévisé, chacun soupire, et quelques semaines plus tard, une enveloppe de la caisse maladie attend dans la boîte aux lettres. On l’ouvre sans grand espoir, et en général, on a bien fait de ne pas en avoir.</p>
<p>En 1996, la prime moyenne était de 128 francs par mois. Elle atteint 393 francs en 2026, soit environ trois fois plus, et passera à 412 francs en 2027. Pour un adulte, il faudra même compter 487,60 francs, car la moyenne comprend les enfants et les jeunes, qui paient moins. Les salaires, eux, n’ont pas suivi, et la prime est devenue pour beaucoup de familles la plus grosse dépense après le loyer. Pourquoi ne s’arrête-t-elle jamais ?</p>

<h3>Le vendeur et la directrice</h3>
<p>Dans le même magasin, le vendeur et la directrice n’ont ni le même bureau ni le même salaire. S’ils ont le même âge, la même caisse, la même franchise et la même adresse, ils paient pourtant exactement la même prime (voir <a href="#vq-assurance">l’assurance maladie et la franchise</a>). C’est ce que l’on appelle une <b>prime par tête</b>, une rareté en Europe, où la plupart des pays financent la santé par les impôts ou par une part du salaire.</p>
<p>La même somme ne pèse évidemment pas le même poids. Une prime de 400 francs représente 10 % du revenu de quelqu’un qui gagne 4000 francs, mais seulement 4 % pour une personne qui en gagne 10 000. Pour corriger cette différence, la Confédération et les cantons prennent en charge une partie de la prime des petits revenus. Près de trois assurés sur dix ont reçu ces <b>subsides</b> en 2024, avec des règles qui changent beaucoup d’un canton à l’autre. Il vaut donc la peine de se renseigner, car on peut y avoir droit sans le savoir.</p>
<div class="vq-calc" data-calc="primes"><p>Le calculateur demande JavaScript. Part du revenu = prime ÷ revenu. Dans dix ans, la prime est multipliée par (1 + hausse des primes) puissance 10, le revenu par (1 + hausse des salaires) puissance 10.</p></div>

<h3>Les caisses s’en mettent-elles plein les poches ?</h3>
<p>C’est l’explication que l’on entend le plus souvent, et elle est fausse, du moins pour l’assurance de base, sur laquelle les caisses n’ont pas le droit de faire de bénéfices. Les primes servent à payer les soins, l’administration et une réserve pour les années difficiles. Si elles augmentent, c’est donc surtout parce que nous dépensons davantage pour notre santé.</p>
<p>Il y a d’abord de bonnes raisons à cela. Nous vivons plus longtemps, et l’on a besoin de plus de soins à 80 ans qu’à 30. La médecine sait aussi guérir des maladies contre lesquelles elle ne pouvait rien autrefois, avec des traitements souvent coûteux. L’Office fédéral de la santé publique constate en outre que le nombre de traitements augmente, alors que les maladies ne sont pas beaucoup plus fréquentes.</p>
<p>La dernière raison est plus surprenante, et on la doit à l’économiste William Baumol. Dans une usine, les machines permettent de produire toujours plus avec le même nombre d’employés. À l’hôpital, une infirmière ne peut pas faire deux fois plus de pansements en une journée, et personne n’aimerait qu’elle essaie. Son salaire doit pourtant suivre celui des autres métiers, sans quoi elle finirait par en changer. Les soins deviennent ainsi, année après année, plus chers que le reste. C’est l’<b>effet Baumol</b>.</p>

<h3>Oserait-on refuser une radiographie ?</h3>
<p>Quand un médecin propose un examen, on répond rarement que l’on va y réfléchir et comparer les prix. On lui fait confiance, tout simplement parce qu’il en sait bien plus que nous. Les économistes reconnaissent là une <a href="#c-asymetrie-information">asymétrie d’information</a>.</p>
<p>La plupart des médecins veulent avant tout bien soigner. Mais si chaque acte leur rapporte de l’argent, ils peuvent en proposer un peu plus que nécessaire, parfois sans même s’en rendre compte. On observe d’ailleurs que l’on reçoit souvent davantage de soins là où il y a plus de médecins et d’appareils, sans être plus malade pour autant. L’ampleur de cette <b>demande induite par l’offre</b> reste discutée.</p>
<p>La manière de payer les médecins n’est donc pas un détail. Depuis le 1er janvier 2026, la Suisse applique un nouveau tarif, le Tardoc, qui a remplacé l’ancien Tarmed pour les soins sans nuit à l’hôpital, et certains traitements ont désormais un prix fixe, le forfait. Ailleurs, il arrive qu’un médecin reçoive une somme par patient, quel que soit le nombre de visites.</p>

<h3>Changer de caisse, oui, mais pour qui ?</h3>
<p>Pour soi, l’opération peut valoir la peine. Toutes les caisses remboursent les mêmes soins de base, et aucune ne peut refuser un nouvel assuré. Il suffit que la lettre de résiliation arrive avant la fin de novembre pour payer moins cher l’année suivante.</p>
<p>Pour le pays, en revanche, cela ne change pas grand-chose. Les caisses se distinguent surtout par leurs frais d’administration, qui ne représentent qu’une petite partie des dépenses, et quand vous partez, votre mal de dos part avec vous. La facture se déplace, mais elle ne diminue pas. Certaines caisses pourraient bien sûr être tentées de n’attirer que des jeunes en pleine forme ; pour l’éviter, un système de <b>compensation des risques</b> oblige celles qui en ont beaucoup à verser de l’argent aux autres.</p>

<h3>Un sujet qui revient toujours</h3>
<p>Rares sont les thèmes sur lesquels les Suisses ont autant voté (voir <a href="#c-choix-public">les choix publics</a>). Ils ont refusé une caisse publique unique en 2014. Le 9 juin 2024, 55 % d’entre eux ont dit non à une initiative qui voulait limiter les primes à 10 % du revenu, et un frein aux coûts de la santé a été rejeté le même jour. Le Parlement avait toutefois préparé des solutions de remplacement. Chaque canton doit ainsi consacrer une somme minimale aux subsides depuis 2026, et le Conseil fédéral peut fixer des objectifs de dépenses, dont les premiers sont prévus pour les années 2028 à 2031.</p>
<p>Derrière ces chiffres se cache une question plus profonde. L’économiste <a href="#eco-sen">Amartya Sen</a> considère que la santé fait partie de ce qui nous permet de choisir notre vie (voir <a href="#c-capabilites">les capabilités</a>), et que l’argent ne devrait donc pas décider seul de qui est soigné. Mais jusqu’où faut-il partager les frais, et que doit-on laisser à la charge de chacun ? La Suisse a répondu à sa manière, par un compromis : une prime égale pour tous, des subsides pour certains et une franchise pour chacun. À en juger par le nombre de votations, le sujet n’est pas près d’être clos.</p>

<h3>Sources</h3>
<ul>
<li>Office fédéral de la santé publique (OFSP), primes moyennes de l’assurance obligatoire des soins, statistique de l’assurance-maladie et communiqué du 29 septembre 2026 sur les primes 2027.</li>
<li>Loi fédérale sur l’assurance-maladie (LAMal), RS 832.10.</li>
<li>William J. Baumol et William G. Bowen, <i>Performing Arts, The Economic Dilemma</i>, 1966 ; William J. Baumol, <i>The Cost Disease</i>, Yale University Press, 2012.</li>
<li>Office fédéral de la statistique et OFSP, bénéficiaires de la réduction individuelle des primes, 2024.</li>
<li>Chancellerie fédérale, votations populaires du 28 septembre 2014 et du 9 juin 2024.</li>
<li>Amartya Sen, <i>Un nouveau modèle économique</i>, Odile Jacob, 2000.</li>
</ul>

${retenir([
  "En Suisse, la prime ne dépend pas du revenu. Les subsides aident les personnes qui ont un petit revenu.",
  "Les caisses ne font pas de bénéfices avec l’assurance de base. Les primes montent parce que nous dépensons plus pour la santé.",
  "Nous vivons plus longtemps, la médecine progresse, et les soins demandent beaucoup de travail humain.",
  "Le médecin en sait plus que son patient. La façon de le payer peut donc changer le nombre de soins.",
  "Changer de caisse peut vous faire économiser, mais ne fait pas baisser les dépenses du pays."
], `les notions <a href="#c-asymetrie-information">asymétrie d’information</a>, <a href="#c-choix-public">choix public</a> et <a href="#c-capabilites">capabilités</a>, et les situations <a href="#vq-assurance">sur l’assurance maladie</a>, <a href="#vq-impots">sur les impôts</a> et <a href="#vq-mon-inflation">sur l’inflation</a>.`)}
`
  };
})();
