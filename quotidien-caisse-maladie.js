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
        e: "Dans une usine, les machines permettent de fabriquer plus avec le même nombre d’employés. Une infirmière ne peut pas soigner deux fois plus de patients dans la même journée. Il faut pourtant augmenter son salaire comme celui des autres. Avec le temps, les soins deviennent donc plus chers que le reste." },
      { q: "Que signifie la « demande induite par l’offre » dans la santé ?", o: ["Les patients réclament plus de soins quand les primes baissent", "Les caisses fixent elles-mêmes les tarifs des médecins", "Les cantons imposent un nombre minimal de consultations", "Le médecin, mieux informé que le patient, influence la quantité de soins"], c: 3,
        e: "Le patient ne sait pas toujours de quels examens il a besoin, et il fait confiance à son médecin, qui en sait plus. C’est une asymétrie d’information. Si chaque examen rapporte de l’argent, le médecin peut en proposer davantage. Là où il y a beaucoup de médecins ou d’équipements, on observe souvent davantage de soins, sans que la population soit plus malade. L’ampleur de cet effet fait débat." },
      { q: "Pourquoi la concurrence entre caisses maladie a-t-elle peu d’effet sur les coûts de la santé ?", o: ["Parce qu’il n’existe qu’une seule caisse par canton", "Parce que les caisses remboursent les mêmes prestations, fixées par la loi", "Parce que les primes sont fixées par la Confédération pour toutes les caisses", "Parce que les caisses n’ont pas le droit de faire de publicité"], c: 1,
        e: "Toutes les caisses doivent rembourser le même catalogue de prestations de base, aux tarifs négociés ou fixés pour tous. Elles se différencient surtout par leurs frais d’administration, qui ne sont qu’une petite partie des dépenses. Quand un assuré change de caisse, ses frais de santé partent avec lui, et le total reste le même." }
    ] },
    html: `
<h3>La lettre de l’automne</h3>
<p>Fin septembre, on annonce à la télévision que les primes vont encore augmenter. Quelques semaines plus tard, vous recevez la lettre de votre caisse maladie. Vous l’ouvrez sans grand espoir, et en général, vous avez raison.</p>
<p>En 1996, la prime moyenne était de 128 francs par mois. En 2026, elle est de 393 francs, soit environ trois fois plus. En 2027, elle passera à 412 francs. Pour un adulte, ce sera 487,60 francs, car la moyenne compte aussi les enfants et les jeunes, qui paient moins. Les salaires ont augmenté beaucoup moins vite.</p>
<p>Pour beaucoup de familles, c’est la plus grosse dépense après le loyer. Pourquoi ne s’arrête-t-elle jamais de monter ?</p>

<h3>Pourquoi un vendeur paie-t-il autant qu’une directrice ?</h3>
<p>En Suisse, votre prime ne dépend pas de votre salaire. Elle dépend de votre caisse, de l’endroit où vous habitez, de votre âge et de la franchise que vous choisissez (voir <a href="#vq-assurance">l’assurance maladie et la franchise</a>). On parle de <b>prime par tête</b>. En Europe, c’est rare. Dans la plupart des pays, on paie la santé avec les impôts ou avec une partie du salaire.</p>
<p>Prenons une prime de 400 francs. Pour une personne qui gagne 4000 francs, elle représente 10 % du revenu. Pour une personne qui en gagne 10 000, elle n’en représente que 4 %.</p>
<p>Pour corriger cette différence, la Confédération et les cantons paient une partie de la prime des personnes qui ont un petit revenu. Ce sont les <b>subsides</b>. En 2024, près de trois assurés sur dix en ont reçu. Les règles changent beaucoup d’un canton à l’autre. Vous y avez peut-être droit, et il vaut la peine de se renseigner auprès de votre canton.</p>
<div class="vq-calc" data-calc="primes"><p>Le calculateur demande JavaScript. Part du revenu = prime ÷ revenu. Dans dix ans, la prime est multipliée par (1 + hausse des primes) puissance 10, le revenu par (1 + hausse des salaires) puissance 10.</p></div>

<h3>Où va votre argent ?</h3>
<p>Beaucoup de gens pensent que les caisses s’enrichissent. Avec l’assurance de base, elles n’ont pas le droit de faire de bénéfices. Vos primes servent à payer les soins, l’administration et une réserve pour les années difficiles.</p>
<p>Si les primes montent, c’est donc surtout parce que nous dépensons plus pour la santé. Il y a plusieurs raisons.</p>
<ul>
<li><b>Nous vivons plus longtemps.</b> Une personne de 80 ans a besoin de plus de soins qu’une personne de 30 ans.</li>
<li><b>La médecine fait des progrès.</b> On soigne des maladies que l’on ne savait pas soigner avant, mais les nouveaux traitements coûtent souvent cher.</li>
<li><b>Nous recevons plus de soins.</b> L’Office fédéral de la santé publique constate que le nombre de traitements augmente, alors que les maladies ne sont pas beaucoup plus fréquentes.</li>
<li><b>Une infirmière ne peut pas travailler deux fois plus vite.</b> Dans une usine, les machines permettent de fabriquer toujours plus avec le même nombre d’employés. À l’hôpital, c’est très difficile. Pourtant, il faut augmenter les salaires, sinon tout le monde partirait travailler ailleurs. Les soins deviennent donc plus chers que le reste. L’économiste William Baumol a décrit cet effet, qui porte aujourd’hui son nom.</li>
</ul>

<h3>Avez-vous vraiment besoin de cet examen ?</h3>
<p>Votre médecin vous propose une radiographie. Allez-vous refuser ? Sans doute pas. Vous ne savez pas si elle est utile, alors que votre médecin le sait. Les économistes parlent d’<a href="#c-asymetrie-information">asymétrie d’information</a>.</p>
<p>La plupart des médecins veulent simplement bien vous soigner. Mais si chaque examen leur rapporte de l’argent, ils peuvent en proposer un peu plus, parfois sans s’en rendre compte. On remarque d’ailleurs que les gens reçoivent souvent plus de soins là où il y a plus de médecins et d’appareils, sans être plus malades. On parle de <b>demande induite par l’offre</b>. Les économistes ne sont pas d’accord sur l’importance de cet effet.</p>
<p>La façon de payer les médecins compte donc beaucoup. Depuis le 1er janvier 2026, la Suisse a un nouveau tarif pour les soins sans nuit à l’hôpital. Le Tardoc a remplacé l’ancien Tarmed. Certains traitements ont aussi un prix fixe, le forfait. Dans d’autres pays, un médecin reçoit une somme par patient, peu importe le nombre de visites.</p>

<h3>Changer de caisse, est-ce utile ?</h3>
<p>Pour vous, oui, peut-être. Toutes les caisses remboursent les mêmes soins de base. Si une autre est moins chère, vous pouvez y aller l’année suivante. Il faut envoyer votre résiliation assez tôt pour qu’elle arrive avant la fin de novembre. Aucune caisse ne peut vous refuser.</p>
<p>Pour le pays, cela change peu de choses. Les caisses se différencient surtout par leurs frais d’administration, qui ne représentent qu’une petite partie des dépenses. Quand vous partez, vos frais de santé partent avec vous. Le total reste le même.</p>
<p>Une caisse pourrait aussi essayer d’attirer seulement des jeunes en bonne santé. Pour l’éviter, celles qui en ont beaucoup doivent verser de l’argent aux autres. C’est la <b>compensation des risques</b>.</p>

<h3>Que peut-on faire ?</h3>
<p>Les Suisses votent souvent sur ce sujet (voir <a href="#c-choix-public">les choix publics</a>). En 2014, ils ont refusé une caisse publique unique. Le 9 juin 2024, on leur a demandé si les primes devaient être limitées à 10 % du revenu, et 55 % ont dit non. Le même jour, ils ont refusé un frein aux coûts de la santé.</p>
<p>Le Parlement avait préparé d’autres solutions. Depuis 2026, chaque canton doit consacrer une somme minimale aux subsides. Le Conseil fédéral peut aussi fixer des objectifs de dépenses, et les premiers sont prévus pour les années 2028 à 2031.</p>
<p>Derrière ces votations, il y a une question plus profonde. Pour l’économiste <a href="#eco-sen">Amartya Sen</a>, être en bonne santé fait partie des choses qui nous permettent de choisir notre vie (voir <a href="#c-capabilites">les capabilités</a>). Selon lui, l’argent ne devrait donc pas décider seul de qui est soigné. Mais jusqu’où faut-il partager les frais, et que chacun doit-il payer lui-même ? La Suisse a choisi un mélange, avec une prime égale pour tous, des subsides pour certains et une franchise pour chacun.</p>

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
