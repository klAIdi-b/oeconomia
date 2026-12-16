/* Œconomia, l’économie du quotidien : travailler à temps partiel, ce que cela change pour le revenu et la retraite (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Montants LPP et AVS 2027 inscrits dans DONNEES-A-RAFRAICHIR.txt. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  /* Montants limites de la prévoyance professionnelle obligatoire dès le 1.1.2027 (2025-2026 : 23 040, 26 880, 3 840). */
  const SEUIL = 23040, COORD = 26880, COORD_MIN = 3840;

  OEC.calculs = OEC.calculs || {};
  OEC.calculs.tempspartiel = (el) => {
    el.innerHTML = `<p class="vq-t">Salaire et salaire assuré au 2e pilier (exemple fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqpS">Salaire annuel à plein temps<output id="vqpS-o"></output></label><input type="range" id="vqpS" min="40000" max="150000" step="5000" value="90000"></div>
        <div class="ctrl"><label for="vqpT">Taux d’activité<output id="vqpT-o"></output></label><input type="range" id="vqpT" min="20" max="100" step="10" value="60"></div>
        <div class="ctrl"><label for="vqpC"><span>Déduction de coordination</span></label><select id="vqpC"><option value="0">Règle de la loi, déduction entière</option><option value="1">Adaptée au taux d’activité, selon la caisse</option></select></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Salaire annuel</small><b id="vqpR1"></b></div>
        <div><small>Salaire assuré au 2e pilier</small><b id="vqpR2"></b></div>
        <div><small>Par rapport au plein temps</small><b id="vqpR3"></b></div>
      </div>
      <p class="vq-msg" id="vqpMsg"></p>`;
    const q = (s) => el.querySelector(s), S = q("#vqpS"), T = q("#vqpT"), C = q("#vqpC");
    const assure = (sal, taux, adapte) => { if (sal < SEUIL) return 0; const d = adapte ? COORD * taux : COORD; return Math.max(COORD_MIN, sal - d); };
    const maj = () => {
      const s = +S.value, t = +T.value / 100, ad = C.value === "1", sal = s * t;
      q("#vqpS-o").textContent = chf(s); q("#vqpT-o").textContent = Math.round(t * 100) + " %";
      const a = assure(sal, t, ad), a100 = assure(s, 1, ad);
      q("#vqpR1").textContent = chf(sal); q("#vqpR2").textContent = chf(a);
      q("#vqpR3").textContent = a100 ? Math.round(a / a100 * 100) + " %" : "sans objet";
      q("#vqpMsg").textContent = a === 0
        ? `Ce salaire est inférieur au seuil de ${chf(SEUIL)}. La prévoyance professionnelle n’est donc pas obligatoire, et rien n’est épargné au 2e pilier, sauf si l’employeur ou la caisse prévoient mieux.`
        : t === 1
          ? "À plein temps, le salaire assuré est le salaire moins la déduction de coordination. En réduisant le taux d’activité, on voit l’effet de cette déduction."
          : !ad
          ? `Le salaire baisse à ${Math.round(t * 100)} %, mais le salaire assuré tombe à ${Math.round(a / a100 * 100)} % de celui du plein temps, parce que la même déduction est retirée d’un salaire plus petit.`
          : "Quand la caisse adapte la déduction au taux d’activité, le salaire assuré suit mieux le salaire. Beaucoup de caisses le font, mais la loi ne l’impose pas.";
    };
    [S, T].forEach((x) => x.addEventListener("input", maj)); C.addEventListener("change", maj);
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["temps-partiel"] = {
    auteurs: ["waring"],
    notions: ["travail-non-remunere", "cout-opportunite", "division-travail", "avantage-comparatif"],
    liens: { questions: ["inegalites"], situations: ["impots", "epargner"] },
    quiz: { theme: "emploi", quiz: [
      { q: "Une personne passe de 100 % à 60 % avec un salaire de 90 000 francs à plein temps. Pourquoi son salaire assuré au 2e pilier baisse-t-il davantage que son salaire ?", o: ["Parce que la caisse de pension applique un taux d’intérêt plus bas", "Parce que la loi réduit de moitié les cotisations à temps partiel", "Parce que la même déduction de coordination est retirée d’un salaire plus petit", "Parce que l’employeur cesse de cotiser en dessous de 80 %"], c: 2,
        e: "Le salaire assuré correspond au salaire moins une déduction de coordination de 26 880 francs. À plein temps, il reste 63 120 francs. À 60 %, il ne reste que 27 120 francs, soit 43 % du montant à plein temps. Le salaire assuré a donc perdu 57 %, alors que le salaire, lui, n’a baissé que de 40 %. Beaucoup de caisses adaptent cette déduction au taux d’activité, mais la loi ne l’impose pas." },
      { q: "Une personne cumule deux emplois à temps partiel de 15 000 francs par an chacun. Que prévoit la loi pour son 2e pilier ?", o: ["Aucune affiliation obligatoire, chaque salaire étant sous le seuil", "Une affiliation obligatoire, car le total dépasse le seuil", "Une rente AVS augmentée pour compenser l’absence de 2e pilier", "Une affiliation obligatoire auprès de la caisse de pension du canton"], c: 0,
        e: "Le seuil d’accès de 23 040 francs s’apprécie pour chaque employeur séparément. Deux salaires de 15 000 francs restent chacun sous le seuil, même si leur total le dépasse. La personne peut s’assurer de façon facultative, mais n’est pas assurée d’office." },
      { q: "Comment l’AVS tient-elle compte des années consacrées à élever des enfants ?", o: ["Elle verse une rente complète aux parents dès leurs 50 ans", "Elle dispense les parents de toute cotisation", "Elle double les cotisations versées par l’autre parent du couple", "Elle ajoute des bonifications au revenu pris en compte"], c: 3,
        e: "Pour chaque année où un parent a un enfant de moins de 16 ans, l’AVS ajoute une bonification pour tâches éducatives au revenu qui sert au calcul de la rente. Pour les couples mariés, les revenus et les bonifications sont en outre partagés à parts égales, c’est le splitting." },
      { q: "Que soulignait Marilyn Waring dans son livre de 1988 sur la comptabilité nationale ?", o: ["Que le PIB compte deux fois le travail à temps partiel", "Que le travail domestique et de soin non payé n’entre pas dans le PIB", "Que le PIB surestime les salaires des femmes", "Que le travail domestique est taxé plus lourdement que le travail salarié"], c: 1,
        e: "Le PIB compte surtout les activités payées ou fournies par l’État. Les services rendus dans le ménage sans être payés, comme les soins aux enfants ou aux proches, n’y apparaissent pas. En Suisse, l’Office fédéral de la statistique estime pourtant que le travail non rémunéré représente plus d’heures que le travail payé." },
      { q: "Pourquoi le revenu disponible d’un ménage baisse-t-il souvent moins que le salaire quand une personne réduit son taux d’activité ?", o: ["Parce que les cotisations au 2e pilier augmentent quand le taux baisse", "Parce que l’employeur verse une compensation fixée par la loi", "Parce que l’impôt progressif baisse, en proportion, plus que le revenu", "Parce que les cotisations AVS deviennent facultatives"], c: 2,
        e: "Avec un barème progressif, les derniers francs gagnés sont les plus imposés. Quand le revenu baisse, l’impôt baisse donc, en proportion, plus que le revenu. D’autres frais peuvent aussi diminuer, comme la garde des enfants. La perte immédiate est donc plus faible que la baisse du salaire, mais la retraite, elle, en garde la trace." }
    ] },
    html: `
<h3>Un choix courant</h3>
<p>Après la naissance d’un enfant, Sophie, employée de bureau, réduit son temps de travail de 100 % à 60 %. Son salaire annuel passe de 90 000 à 54 000 francs. Bonne surprise, le budget du ménage baisse moins qu’elle ne le craignait. Un calcul, pourtant, passe souvent à la trappe, celui de sa future retraite.</p>
<p>Sophie est loin d’être un cas isolé. La Suisse est l’un des pays d’Europe où le temps partiel est le plus répandu. Selon l’Office fédéral de la statistique, plus d’un tiers des personnes actives travaillent à temps partiel, et près de six femmes actives sur dix. Comprendre ce que ce choix change aide à le faire en connaissance de cause.</p>

<h3>Aujourd’hui, une perte moins forte qu’il n’y paraît</h3>
<p>Le salaire de Sophie baisse de 40 %. Son revenu disponible, ce qui reste après impôts et cotisations, baisse moins. Pourquoi ? Avec un barème progressif, les francs qui disparaissent du salaire sont ceux qui étaient le plus imposés. L’impôt baisse donc, en proportion, plus que le salaire (voir la situation <a href="#vq-impots">sur les impôts</a>). À cela s’ajoutent les frais de garde d’enfants, souvent élevés en Suisse, qui diminuent aussi.</p>
<p>Le même raisonnement, à l’envers, explique pourquoi reprendre un emploi à un taux plus élevé rapporte parfois peu. Quand l’impôt supplémentaire et les frais de garde avalent une grande part du salaire en plus, le gain net devient mince. Les économistes parlent d’un taux marginal effectif élevé.</p>
<p>C’est l’un des arguments avancés en faveur de l’imposition individuelle des couples, acceptée en votation le 8 mars 2026 par 54 % des votants. Ses opposants mettaient en avant son coût et la charge plus lourde pour les couples à un seul revenu. La réforme n’entrera en vigueur que dans quelques années.</p>

<h3>Demain, une retraite plus petite</h3>
<p>Le premier pilier, l’<b>AVS</b>, verse une rente qui dépend du revenu moyen et du nombre d’années de cotisation. Dès 2027, la rente individuelle complète, versée à qui a cotisé toutes les années requises, va de 1 280 à 2 560 francs par mois, le maximum valant donc le double du minimum. Un revenu plus faible conduit à une rente plus faible, mais l’écart reste limité par ce plancher et ce plafond. Depuis décembre 2026, la rente est en outre versée treize fois par an.</p>
<p>L’AVS protège aussi les parents. Pour chaque année où ils ont un enfant de moins de 16 ans, elle ajoute à leur revenu une <b>bonification pour tâches éducatives</b>. Pour les couples mariés, les revenus réalisés pendant le mariage sont en outre partagés à parts égales, c’est le <b>splitting</b>.</p>
<p>Le deuxième pilier, la <b>prévoyance professionnelle</b>, est plus sensible au temps partiel. Il n’est obligatoire qu’à partir d’un salaire annuel de 23 040 francs chez un même employeur. Au-delà, seule une partie du salaire est assurée, car on en retire une <b>déduction de coordination</b> de 26 880 francs, censée correspondre à la part déjà couverte par l’AVS. Les cotisations de retraite, et donc l’épargne accumulée, sont calculées sur ce salaire assuré.</p>
<p>Or la loi ne prévoit pas d’adapter cette déduction au taux d’activité. À 60 % comme à plein temps, on retire le même montant, et l’effet sur un salaire plus petit est d’autant plus fort.</p>
${table(["", "Plein temps", "60 %"], [["Salaire annuel", "90 000 fr.", "54 000 fr."], ["Déduction de coordination", "26 880 fr.", "26 880 fr."], ["Salaire assuré au 2e pilier", "63 120 fr.", "27 120 fr."], ["Par rapport au plein temps", "100 %", "43 %"]])}
<p>Le salaire de Sophie a baissé de 40 %, mais son salaire assuré a fondu de 57 %. Son épargne pour la retraite baisse donc encore plus que son salaire. Beaucoup de caisses de pension adaptent toutefois la déduction au taux d’activité, ou assurent davantage que le minimum légal. Le règlement de la caisse et le certificat de prévoyance indiquent ce qu’il en est.</p>
<div class="vq-calc" data-calc="tempspartiel"><p>Le calculateur demande JavaScript. Salaire assuré = salaire annuel − 26 880 francs, avec un minimum de 3 840 francs. En dessous d’un salaire de 23 040 francs, la prévoyance professionnelle n’est pas obligatoire.</p></div>
<p>La situation est plus délicate encore pour les personnes qui cumulent plusieurs petits emplois, car le seuil s’apprécie chez chaque employeur séparément. Deux emplois de 15 000 francs par an ne donnent ainsi droit à aucune affiliation obligatoire, même si leur total, 30 000 francs, dépasse le seuil. Une réforme qui abaissait le seuil et la déduction de coordination a été refusée en votation le 22 septembre 2024.</p>
<p>Ces règles expliquent en partie l’écart de rentes entre femmes et hommes. Selon l’Office fédéral des assurances sociales, les femmes touchaient en 2020 des rentes de vieillesse inférieures d’environ un tiers à celles des hommes, et cet écart venait surtout du 2e pilier.</p>

<h3>Ce que les économistes en disent</h3>
<p>Le temps partiel est souvent le résultat d’une répartition des tâches au sein du ménage. L’économiste Gary Becker l’a analysée en 1981 comme une <a href="#c-division-travail">division du travail</a>, où chacun se spécialise là où il a un <a href="#c-avantage-comparatif">avantage comparatif</a>. Ses critiques répondent que cette spécialisation dépend aussi des normes sociales, des écarts de salaire et du coût de la garde. Ils ajoutent qu’elle rend vulnérable la personne qui réduit son activité, par exemple en cas de séparation.</p>
<p>Le temps libéré n’a rien d’un temps oisif. Il sert souvent au ménage et aux soins, un <a href="#c-travail-non-remunere">travail non rémunéré</a> que le PIB ignore, comme <a href="#eco-waring">Marilyn Waring</a> l’a montré en 1988 dans un livre critique de la comptabilité nationale. En Suisse, l’Office fédéral de la statistique mesure ce travail à part du PIB, et il y représente plus d’heures que le travail payé.</p>
<p>Enfin, réduire son temps de travail a un <a href="#c-cout-opportunite">coût d’opportunité</a> qui dépasse le salaire du moment. Claudia Goldin, prix Nobel 2023, a montré que dans beaucoup de métiers, les heures longues et disponibles sont payées plus que proportionnellement. Autrement dit, deux fois plus d’heures y rapportent plus du double. Une personne qui travaille moins ne perd alors pas seulement une part de salaire, mais aussi des chances de promotion. Cette fiche décrit des mécanismes et ne remplace pas un calcul personnel auprès de sa caisse de pension ou de l’AVS.</p>

<h3>Sources</h3>
<ul>
<li>Loi fédérale sur la prévoyance professionnelle (LPP), art. 2, 7 et 8 ; montants limites 2027, Office fédéral des assurances sociales, communiqué du 2.10.2026.</li>
<li>Centrale de compensation et OFAS, rentes AVS 2027, bonifications pour tâches éducatives et splitting.</li>
<li>Office fédéral de la statistique, enquête suisse sur la population active (travail à temps partiel), compte satellite de production des ménages.</li>
<li>Office fédéral des assurances sociales, rapport sur la situation des femmes et des hommes en matière de rentes (écart de 2020).</li>
<li>Gary S. Becker, <i>A Treatise on the Family</i>, Harvard University Press, 1981.</li>
<li>Marilyn Waring, <i>If Women Counted: A New Feminist Economics</i>, 1988.</li>
<li>Claudia Goldin, « A Grand Gender Convergence: Its Last Chapter », <i>American Economic Review</i>, 104 (4), 2014.</li>
</ul>

${retenir([
  "Réduire son taux d’activité fait baisser le revenu disponible moins que le salaire, grâce surtout à l’impôt progressif.",
  "La rente AVS dépend du revenu moyen, mais elle est limitée par un plancher et un plafond. Les bonifications pour tâches éducatives et le splitting protègent les parents.",
  "Au 2e pilier, la déduction de coordination fait baisser le salaire assuré plus vite que le salaire. Beaucoup de caisses l’adaptent, mais pas toutes.",
  "Sous 23 040 francs de salaire chez un même employeur, le 2e pilier n’est pas obligatoire, même pour qui cumule plusieurs emplois.",
  "Le temps libéré sert souvent à un travail non rémunéré que le PIB ignore."
], `les notions <a href="#c-travail-non-remunere">travail non rémunéré</a>, <a href="#c-division-travail">division du travail</a> et <a href="#c-cout-opportunite">coût d’opportunité</a>, et les situations <a href="#vq-impots">sur les impôts</a> et <a href="#vq-epargner">sur l’épargne</a>.`)}
`
  };
})();
