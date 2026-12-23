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
        ? `Avec moins de ${chf(SEUIL)} par an, le 2e pilier n’est pas obligatoire. Vous n’épargnez rien, sauf si votre employeur ou votre caisse font mieux que la loi.`
        : t === 1
          ? "À plein temps, le salaire assuré est le salaire moins la déduction de coordination. Réduisez le temps de travail pour voir ce qui change."
          : !ad
          ? `Le salaire baisse à ${Math.round(t * 100)} %, mais le salaire assuré tombe à ${Math.round(a / a100 * 100)} % de celui du plein temps, parce que l’on retire la même somme d’un salaire plus petit.`
          : "Ici, la caisse réduit la déduction quand vous travaillez moins. Votre salaire assuré baisse donc comme votre salaire. Beaucoup de caisses le font, mais la loi ne les y oblige pas.";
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
        e: "Le salaire assuré correspond au salaire moins une déduction de coordination de 26 880 francs. À plein temps, il reste 63 120 francs. À 60 %, il ne reste que 27 120 francs, soit 43 % du montant à plein temps. Le salaire assuré a donc baissé de 57 %, alors que le salaire n’a baissé que de 40 %. Beaucoup de caisses adaptent cette déduction au taux d’activité, mais la loi ne l’impose pas." },
      { q: "Une personne cumule deux emplois à temps partiel de 15 000 francs par an chacun. Que prévoit la loi pour son 2e pilier ?", o: ["Aucune affiliation obligatoire, chaque salaire étant sous le seuil", "Une affiliation obligatoire, car le total dépasse le seuil", "Une rente AVS augmentée pour compenser l’absence de 2e pilier", "Une affiliation obligatoire auprès de la caisse de pension du canton"], c: 0,
        e: "Il faut gagner au moins 23 040 francs chez le même employeur. Ici, chaque salaire est trop petit, même si le total dépasse cette somme. La personne peut demander à s’assurer, mais elle ne l’est pas automatiquement." },
      { q: "Comment l’AVS tient-elle compte des années consacrées à élever des enfants ?", o: ["Elle verse une rente complète aux parents dès leurs 50 ans", "Elle dispense les parents de toute cotisation", "Elle double les cotisations versées par l’autre parent du couple", "Elle ajoute des bonifications au revenu pris en compte"], c: 3,
        e: "Pour chaque année où un parent a un enfant de moins de 16 ans, l’AVS ajoute une bonification pour tâches éducatives au revenu qui sert au calcul de la rente. Pour les couples mariés, les revenus et les bonifications sont en outre partagés à parts égales, c’est le splitting." },
      { q: "Que soulignait Marilyn Waring dans son livre de 1988 sur la comptabilité nationale ?", o: ["Que le PIB compte deux fois le travail à temps partiel", "Que le travail domestique et de soin non payé n’entre pas dans le PIB", "Que le PIB surestime les salaires des femmes", "Que le travail domestique est taxé plus lourdement que le travail salarié"], c: 1,
        e: "Le PIB compte surtout les activités payées ou fournies par l’État. Les services rendus dans le ménage sans être payés, comme les soins aux enfants ou aux proches, n’y apparaissent pas. En Suisse, l’Office fédéral de la statistique estime pourtant que le travail non rémunéré représente plus d’heures que le travail payé." },
      { q: "Pourquoi le revenu disponible d’un ménage baisse-t-il souvent moins que le salaire quand une personne réduit son taux d’activité ?", o: ["Parce que les cotisations au 2e pilier augmentent quand le taux baisse", "Parce que l’employeur verse une compensation fixée par la loi", "Parce que l’impôt progressif baisse, en proportion, plus que le revenu", "Parce que les cotisations AVS deviennent facultatives"], c: 2,
        e: "Les derniers francs gagnés sont les plus imposés. Quand le revenu baisse, l’impôt baisse donc plus fortement, en proportion. On paie souvent aussi moins de crèche. Le budget baisse donc moins que le salaire, mais la retraite sera plus petite." }
    ] },
    html: `
<h3>De 100 % à 60 %</h3>
<p>Après la naissance de son enfant, Sophie, qui travaille dans un bureau, décide de passer de 100 % à 60 %. Son salaire baisse de 90 000 à 54 000 francs par an. Au bout de quelques mois, elle est plutôt soulagée, car la famille s’en sort mieux que prévu. Mais comme beaucoup de gens, elle a oublié de regarder ce que deviendra sa retraite.</p>
<p>Son choix est très courant. En Suisse, plus d’un tiers des personnes actives travaillent à temps partiel, et presque six femmes sur dix. Peu de pays d’Europe ont des chiffres aussi élevés.</p>

<h3>Un budget qui baisse moins que le salaire</h3>
<p>Le salaire de Sophie a diminué de 40 %, mais l’argent qu’il lui reste à la fin du mois a baissé moins que cela. Une partie de l’explication vient des impôts. Plus on gagne, plus les derniers francs sont imposés, et ce sont justement ces francs-là que Sophie ne gagne plus. En proportion, ses impôts baissent donc plus que son salaire (voir <a href="#vq-impots">payer ses impôts</a>). Elle a aussi moins besoin de la crèche, qui coûte souvent cher en Suisse.</p>
<p>Le même mécanisme joue dans l’autre sens. Si Sophie veut un jour travailler davantage, elle paiera plus d’impôts et plus de crèche, et il ne lui restera parfois presque rien du salaire supplémentaire. C’est l’un des arguments en faveur de l’imposition individuelle des couples, que 54 % des votants ont acceptée le 8 mars 2026. Ses opposants trouvaient qu’elle coûterait cher et qu’elle désavantagerait les couples où une seule personne travaille. Il faudra encore attendre quelques années avant qu’elle s’applique.</p>

<h3>Une rente AVS un peu plus petite</h3>
<p>La rente de l’<b>AVS</b>, le premier pilier, dépend du revenu moyen et du nombre d’années où l’on a cotisé. Quand il n’en manque aucune, elle se situe entre 1280 et 2560 francs par mois dès 2027, et on la reçoit treize fois par an depuis décembre 2026. Avec un revenu plus faible, Sophie aura peut-être une rente un peu plus petite, mais ce minimum et ce maximum limitent la différence.</p>
<p>L’AVS aide aussi les parents. Tant que l’enfant a moins de 16 ans, elle fait comme si le parent avait gagné davantage, grâce à une <b>bonification pour tâches éducatives</b>. Pour les couples mariés, elle additionne les revenus gagnés pendant le mariage et en attribue la moitié à chacun, ce que l’on appelle le <b>splitting</b>.</p>

<h3>La mauvaise surprise de la caisse de pension</h3>
<p>C’est dans le <b>deuxième pilier</b> que la différence est la plus forte. On n’y épargne pas sur tout le salaire. On retire d’abord 26 880 francs, parce que l’AVS couvre déjà cette partie, et l’épargne se calcule sur ce qui reste, le salaire assuré. Ce montant s’appelle la <b>déduction de coordination</b>. Or la loi ne demande pas de l’adapter au temps de travail, si bien que l’on retire la même somme à Sophie, qu’elle travaille à 100 % ou à 60 %.</p>
${table(["", "Plein temps", "60 %"], [["Salaire annuel", "90 000 fr.", "54 000 fr."], ["Déduction de coordination", "26 880 fr.", "26 880 fr."], ["Salaire assuré au 2e pilier", "63 120 fr.", "27 120 fr."], ["Par rapport au plein temps", "100 %", "43 %"]])}
<p>Son salaire a baissé de 40 %, mais son salaire assuré de 57 %. Son épargne pour la retraite diminue donc beaucoup plus que son salaire.</p>
<p>Heureusement, beaucoup de caisses font mieux que la loi, et certaines réduisent la déduction quand on travaille à temps partiel. Dans cette situation, il vaut la peine de regarder son certificat de prévoyance ou de poser la question à sa caisse.</p>
<div class="vq-calc" data-calc="tempspartiel"><p>Le calculateur demande JavaScript. Salaire assuré = salaire annuel − 26 880 francs, avec un minimum de 3 840 francs. En dessous d’un salaire de 23 040 francs, la prévoyance professionnelle n’est pas obligatoire.</p></div>

<h3>Avec plusieurs petits emplois, c’est plus délicat encore</h3>
<p>Le deuxième pilier n’est obligatoire qu’à partir de 23 040 francs par an chez le même employeur. Prenons une personne qui fait des ménages le matin et de la vente l’après-midi, et qui gagne 15 000 francs dans chaque emploi. Avec 30 000 francs en tout, elle dépasse cette somme, mais aucun de ses patrons n’est obligé de l’assurer. Une réforme devait baisser ce seuil et la déduction de coordination. Elle a été refusée en votation le 22 septembre 2024.</p>
<p>Ces règles expliquent en partie pourquoi les femmes ont de plus petites rentes. En 2020, elles recevaient environ un tiers de moins que les hommes, surtout à cause du deuxième pilier.</p>

<h3>Pourquoi est-ce souvent la mère qui réduit son temps de travail ?</h3>
<p>En 1981, l’économiste Gary Becker a proposé une explication. Dans un couple, chacun ferait ce qu’il fait relativement le mieux, et tout le monde y gagnerait (voir <a href="#c-division-travail">la division du travail</a> et <a href="#c-avantage-comparatif">l’avantage comparatif</a>). Ses critiques répondent que le choix n’est pas si libre, car les habitudes, la différence de salaire et le prix de la crèche poussent souvent dans la même direction. Et en cas de séparation, la personne qui a réduit son travail se retrouve avec un petit salaire et une petite retraite.</p>
<p>Sophie ne se repose d’ailleurs pas pendant ses deux jours sans bureau. Elle s’occupe de son enfant, fait les courses et prépare les repas. Ce <a href="#c-travail-non-remunere">travail non rémunéré</a> n’est pas compté dans le PIB, ce que <a href="#eco-waring">Marilyn Waring</a> a critiqué dans un livre paru en 1988. En Suisse, il représente pourtant plus d’heures que le travail payé.</p>

<h3>Ce que la fiche de salaire ne montre pas</h3>
<p>Dans certains métiers, les personnes toujours disponibles sont beaucoup mieux payées, au point que travailler deux fois plus rapporte plus du double. Claudia Goldin, prix Nobel en 2023, l’a montré dans ses recherches. En passant à temps partiel, on peut donc aussi perdre des chances de promotion (voir <a href="#c-cout-opportunite">le coût d’opportunité</a>).</p>
<p>Le temps passé avec son enfant a lui aussi une valeur, et aucun calcul ne peut décider à la place de Sophie. Elle peut en revanche choisir en sachant ce qu’elle gagne et ce qu’elle perd. Pour une situation personnelle, le mieux est de demander un calcul à sa caisse de pension et à l’AVS.</p>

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
  "Quand on travaille moins, l’argent disponible baisse moins que le salaire, car on paie moins d’impôts et souvent moins de crèche.",
  "La rente AVS baisse peu, car il y a un minimum et un maximum. Les parents reçoivent aussi une bonification.",
  "Au deuxième pilier, l’épargne peut baisser beaucoup plus que le salaire. Certaines caisses corrigent cet effet, mais pas toutes.",
  "Avec plusieurs petits emplois, on peut n’avoir aucun deuxième pilier. Il faut gagner 23 040 francs chez le même employeur.",
  "S’occuper d’un enfant ou de la maison est un travail, même s’il n’est pas payé et ne compte pas dans le PIB."
], `les notions <a href="#c-travail-non-remunere">travail non rémunéré</a>, <a href="#c-division-travail">division du travail</a> et <a href="#c-cout-opportunite">coût d’opportunité</a>, et les situations <a href="#vq-impots">sur les impôts</a> et <a href="#vq-epargner">sur l’épargne</a>.`)}
`
  };
})();
