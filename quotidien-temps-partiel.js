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
        e: "Les derniers francs gagnés sont les plus imposés. Quand le revenu baisse, l’impôt baisse donc plus fortement, en proportion. Comme on paie souvent aussi moins de crèche, le budget baisse moins que le salaire, mais la retraite sera plus petite." }
    ] },
    html: `
<h3>Sophie réduit son temps de travail</h3>
<p>Sophie travaille dans un bureau et vient d’avoir un enfant. Après quelques nuits blanches et beaucoup de calculs sur un coin de table, elle décide de passer de 100 % à 60 %. Son salaire annuel tombe de 90 000 à 54 000 francs, ce qui a de quoi inquiéter. Quelques mois plus tard, elle respire : la famille s’en sort bien mieux qu’elle ne le craignait.</p>
<p>Son choix n’a rien d’exceptionnel. En Suisse, plus d’un tiers des personnes actives travaillent à temps partiel, et chez les femmes, on approche des six sur dix ; peu de pays d’Europe font autant. Mais dans tous ces calculs sur un coin de table, il en manque presque toujours un, celui de la retraite.</p>

<h3>Pourquoi le budget résiste</h3>
<p>Commençons par la bonne nouvelle. Le salaire de Sophie baisse de 40 %, mais l’argent qui lui reste à la fin du mois diminue nettement moins. Les impôts y sont pour beaucoup. Plus on gagne, plus les derniers francs sont imposés, et ce sont précisément ceux-là qu’elle ne gagne plus, si bien que sa facture d’impôts baisse, en proportion, davantage que son salaire (voir <a href="#vq-impots">payer ses impôts</a>). À cela s’ajoute la crèche, souvent chère en Suisse, dont elle a désormais moins besoin.</p>
<p>L’ennui, c’est que le mécanisme fonctionne aussi dans l’autre sens. Le jour où Sophie voudra augmenter son taux, elle paiera plus d’impôts et plus de crèche, et il lui arrivera de se demander où est passé son salaire supplémentaire. C’est l’un des arguments avancés en faveur de l’imposition individuelle des couples, que 54 % des votants ont acceptée le 8 mars 2026. Ses opposants la jugeaient coûteuse et défavorable aux couples où une seule personne travaille. Elle ne s’appliquera que dans quelques années.</p>

<h3>L’AVS amortit le choc</h3>
<p>Passons maintenant à ce qui se verra beaucoup plus tard. La rente de l’<b>AVS</b>, le premier pilier, dépend du revenu moyen et du nombre d’années de cotisation. Pour une personne à qui il ne manque aucune année, elle se situe entre 1280 et 2560 francs par mois dès 2027, et elle est versée treize fois par an depuis décembre 2026. Avec un revenu plus faible, Sophie touchera peut-être un peu moins, mais la différence reste contenue entre ce minimum et ce maximum.</p>
<p>L’AVS tient également compte de la vie de famille. Tant qu’un enfant a moins de 16 ans, elle fait comme si le parent avait gagné davantage, grâce à une <b>bonification pour tâches éducatives</b>. Pour les couples mariés, elle additionne en outre les revenus gagnés durant le mariage et en attribue la moitié à chacun, ce que l’on appelle le <b>splitting</b>.</p>

<h3>La mauvaise surprise du deuxième pilier</h3>
<p>Avec la caisse de pension, l’histoire est moins aimable. On pourrait croire qu’avec un salaire réduit de 40 %, l’épargne pour la retraite baisse elle aussi de 40 %. Or on n’épargne pas sur tout son salaire. Comme l’AVS en couvre déjà une partie, on en retire d’abord 26 880 francs, la <b>déduction de coordination</b>, et l’épargne se calcule sur ce qui reste, le salaire assuré.</p>
<p>Le problème, c’est que la loi ne demande pas d’adapter cette déduction au temps de travail. On retire donc à Sophie exactement la même somme, qu’elle travaille cinq jours par semaine ou trois.</p>
${table(["", "Plein temps", "60 %"], [["Salaire annuel", "90 000 fr.", "54 000 fr."], ["Déduction de coordination", "26 880 fr.", "26 880 fr."], ["Salaire assuré au 2e pilier", "63 120 fr.", "27 120 fr."], ["Par rapport au plein temps", "100 %", "43 %"]])}
<p>Le résultat est sans appel. Son salaire a baissé de 40 %, mais son salaire assuré a fondu de 57 %, et son épargne pour la retraite avec lui. Heureusement, beaucoup de caisses font mieux que ce que la loi exige et réduisent la déduction pour les temps partiels. Encore faut-il savoir si la sienne en fait partie : le certificat de prévoyance, ce papier que l’on range chaque année sans le lire, donne la réponse.</p>
<div class="vq-calc" data-calc="tempspartiel"><p>Le calculateur demande JavaScript. Salaire assuré = salaire annuel − 26 880 francs, avec un minimum de 3 840 francs. En dessous d’un salaire de 23 040 francs, la prévoyance professionnelle n’est pas obligatoire.</p></div>

<h3>Deux emplois, et pas de deuxième pilier</h3>
<p>D’autres sont encore moins bien lotis. Le deuxième pilier n’est obligatoire qu’à partir de 23 040 francs par an chez un même employeur. Prenons une personne qui fait des ménages le matin et de la vente l’après-midi, pour 15 000 francs de chaque côté. Elle gagne 30 000 francs en tout, bien plus que le seuil, et pourtant aucun de ses deux patrons n’est tenu de l’assurer. Une réforme qui abaissait ce seuil ainsi que la déduction de coordination a été refusée en votation le 22 septembre 2024.</p>
<p>Ces règles paraissent techniques, mais elles laissent des traces bien visibles. En 2020, les femmes touchaient des rentes inférieures d’environ un tiers à celles des hommes, et l’écart venait surtout du deuxième pilier.</p>

<h3>Pourquoi est-ce si souvent elle ?</h3>
<p>Dans cette histoire, il aurait très bien pu s’agir du père. L’économiste Gary Becker a proposé en 1981 une explication restée célèbre : dans un couple, chacun se consacre à ce qu’il fait relativement le mieux, et tout le monde y gagne (voir <a href="#c-division-travail">la division du travail</a> et <a href="#c-avantage-comparatif">l’avantage comparatif</a>). Ses critiques trouvent ce tableau un peu trop harmonieux. Ils font remarquer que les habitudes, les écarts de salaire et le prix de la crèche poussent presque toujours dans la même direction, et qu’en cas de séparation, la personne qui a réduit son activité se retrouve avec un petit salaire, puis une petite retraite.</p>
<p>Il ne faudrait d’ailleurs pas croire que Sophie se repose pendant ses deux jours de « congé ». Entre l’enfant, les courses, le linge et les repas, ce sont peut-être ses journées les plus longues. Ce <a href="#c-travail-non-remunere">travail non rémunéré</a> n’apparaît pas dans le PIB, ce que <a href="#eco-waring">Marilyn Waring</a> a vivement critiqué dans un livre paru en 1988. En Suisse, il représente pourtant plus d’heures que le travail payé.</p>

<h3>Choisir en connaissance de cause</h3>
<p>Il reste un dernier coût, plus difficile à voir sur une fiche de salaire. Claudia Goldin, prix Nobel en 2023, a montré que certains métiers récompensent surtout la disponibilité : travailler deux fois plus d’heures y rapporte plus de deux fois plus. En réduisant son temps de travail, on renonce donc parfois aussi à des promotions (voir <a href="#c-cout-opportunite">le coût d’opportunité</a>).</p>
<p>Fallait-il pour autant que Sophie reste à 100 % ? Aucun calcul ne peut le dire à sa place, car le temps passé avec un enfant a lui aussi une valeur, qui n’entre dans aucun tableau. L’important est de choisir en sachant ce que l’on gagne et ce que l’on perd. Pour cela, un appel à sa caisse de pension et une demande de calcul à l’AVS valent mieux que toutes les pages du monde, y compris celle-ci.</p>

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
  "Avec plusieurs petits emplois, on peut n’avoir aucun deuxième pilier, car il faut gagner 23 040 francs chez le même employeur.",
  "S’occuper d’un enfant ou de la maison est un travail, même s’il n’est pas payé et ne compte pas dans le PIB."
], `les notions <a href="#c-travail-non-remunere">travail non rémunéré</a>, <a href="#c-division-travail">division du travail</a> et <a href="#c-cout-opportunite">coût d’opportunité</a>, et les situations <a href="#vq-impots">sur les impôts</a> et <a href="#vq-epargner">sur l’épargne</a>.`)}
`
  };
})();
