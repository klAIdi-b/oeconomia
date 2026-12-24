/* Œconomia, l’économie du quotidien : payer ses impôts, taux marginal et taux moyen (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »).
   Chiffres datés inscrits dans DONNEES-A-RAFRAICHIR.txt (TVA, plafond de l’impôt fédéral direct). */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const src = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";
  const table = (head, rows) => `<div class="tablewrap"><table class="positions"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  /* Barème fictif par tranches, à visée pédagogique : [seuil, taux de la tranche] */
  const BAREME = [[0, 0], [20000, 0.08], [50000, 0.16], [90000, 0.24], [150000, 0.3]];
  const impot = (R) => BAREME.reduce((a, [s, t], k) => { const fin = k + 1 < BAREME.length ? BAREME[k + 1][0] : Infinity; return a + Math.max(0, Math.min(R, fin) - s) * t; }, 0);
  const marginal = (R) => BAREME.filter(([s]) => R >= s).pop()[1];

  OEC.calculs = OEC.calculs || {};
  OEC.calculs.impots = (el) => {
    el.innerHTML = `<p class="vq-t">Taux moyen et taux marginal (barème fictif)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vqtR">Revenu imposable annuel<output id="vqtR-o"></output></label><input type="range" id="vqtR" min="0" max="250000" step="1000" value="80000"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Impôt de l’année</small><b id="vqtR1"></b></div>
        <div><small>Taux moyen</small><b id="vqtR2"></b></div>
        <div><small>Taux marginal</small><b id="vqtR3"></b></div>
      </div>
      <p class="vq-msg" id="vqtMsg"></p>`;
    const r = el.querySelector("#vqtR");
    const maj = () => {
      const R = +r.value, I = impot(R), m = marginal(R);
      el.querySelector("#vqtR-o").textContent = chf(R);
      el.querySelector("#vqtR1").textContent = chf(I);
      el.querySelector("#vqtR2").textContent = (R ? (I / R) * 100 : 0).toFixed(1).replace(".", ",") + " %";
      el.querySelector("#vqtR3").textContent = Math.round(m * 100) + " %";
      el.querySelector("#vqtMsg").textContent = `Si vous gagnez 1 000 francs de plus, ${chf(1000 * m)} partent en impôts et ${chf(1000 * (1 - m))} vous restent. Votre taux moyen (${(R ? (I / R) * 100 : 0).toFixed(1).replace(".", ",")} %) n’est jamais plus élevé que votre taux marginal.`;
    };
    r.addEventListener("input", maj);
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["impots"] = {
    auteurs: ["smith", "piketty"],
    notions: ["bien-public", "externalite", "choix-public", "elasticite"],
    liens: { questions: ["etat", "inegalites"], situations: ["assurance", "loyer", "temps-partiel"] },
    quiz: { theme: "etat", quiz: [
      { q: "Avec un barème progressif, que se passe-t-il quand un revenu passe dans la tranche supérieure ?", o: ["Tout le revenu est désormais imposé au taux le plus élevé", "Le contribuable doit remplir une nouvelle déclaration", "Seuls les francs au-dessus du seuil sont imposés au taux plus élevé", "Le contribuable change de commune d’imposition"], c: 2,
        e: "Chaque tranche a son propre taux. Quand on passe dans la suivante, rien ne change pour les francs d’avant, et seuls ceux qui dépassent la limite sont plus imposés. Il reste donc toujours plus d’argent après impôt quand on gagne plus. On peut en revanche perdre certaines aides, ce qui est un autre problème." },
      { q: "Quels sont les trois niveaux qui prélèvent l’impôt sur le revenu en Suisse ?", o: ["La Confédération, le canton et la commune", "La Confédération, la Banque nationale et le canton", "Le canton, la commune et la paroisse seulement", "La Confédération seule, qui reverse aux cantons"], c: 0,
        e: "La Confédération prélève l’impôt fédéral direct, avec le même barème dans tout le pays. Chaque canton a sa propre loi et son propre barème, et les communes ajoutent leur part, souvent par un coefficient appliqué à l’impôt cantonal. Les membres d’une Église reconnue paient en outre un impôt ecclésiastique dans la plupart des cantons." },
      { q: "Qu’est-ce que le taux marginal d’imposition ?", o: ["La part de l’impôt payé dans le revenu total", "La part prélevée sur le dernier franc gagné", "Le taux de l’impôt pour les plus bas revenus", "La différence entre l’impôt cantonal et l’impôt fédéral"], c: 1,
        e: "Le taux marginal est la part prélevée sur un franc de revenu supplémentaire. Le taux moyen est l’impôt total divisé par le revenu. Avec un barème progressif, le taux marginal est toujours plus élevé que le taux moyen, sauf tout en bas du barème. C’est lui qu’il faut regarder pour savoir combien rapporte une heure de travail en plus." },
      { q: "Pourquoi la Confédération corrige-t-elle chaque année son barème pour l’inflation ?", o: ["Pour augmenter discrètement ses recettes fiscales chaque année", "Pour suivre les décisions de la Banque nationale sur les taux", "Pour que les cantons puissent garder le même barème", "Pour qu’un salaire qui suit les prix ne paie pas plus d’impôt"], c: 3,
        e: "Supposons qu’un salaire augmente seulement comme les prix. On ne peut pas acheter plus de choses, mais on monte dans les tranches et l’on paie plus d’impôt. C’est la progression à froid. La Confédération la corrige chaque année pour l’impôt fédéral direct, et beaucoup de cantons le font aussi." },
      { q: "Quel argument avancent les défenseurs de la concurrence fiscale entre cantons ?", o: ["Elle pousse les cantons à bien gérer l’argent public", "Elle garantit que les cantons ont les mêmes recettes", "Elle oblige la Confédération à financer les écoles", "Elle supprime la nécessité de la péréquation financière"], c: 0,
        e: "Pour ses défenseurs, les habitants peuvent déménager si leur canton gère mal l’argent, et les autorités font donc attention. Charles Tiebout a développé cette idée en 1956, et Geoffrey Brennan et James Buchanan y ont ajouté en 1980 qu’elle freine la tendance des États à trop prélever. Selon ses critiques, elle avantage surtout les personnes aisées, qui déménagent plus facilement. La péréquation financière réduit une partie des différences entre cantons." }
    ] },
    html: `
<h3>Le week-end des papiers</h3>
<p>Il existe en Suisse un week-end de printemps que personne n’attend avec impatience, celui où l’on étale ses papiers sur la table pour remplir sa déclaration d’impôt. On cherche une attestation que l’on était certain d’avoir rangée, on se promet de mieux s’organiser l’année prochaine, et quelques mois plus tard arrive une facture, souvent un peu plus élevée que prévu.</p>
<p>Dans beaucoup de pays, l’impôt est retiré du salaire avant même qu’on l’ait vu passer. Ici, sauf pour certains travailleurs étrangers imposés à la source, on reçoit d’abord son salaire et l’on paie ensuite, ce qui rend l’opération plus transparente et nettement plus douloureuse. Autant savoir où va cet argent, et comment on le calcule.</p>

<h3>Qui paierait le lampadaire ?</h3>
<p>Imaginons que l’éclairage de votre rue dépende de dons. Vous profiteriez de la lumière même sans rien donner, votre voisin aussi, et chacun attendrait sagement que l’autre commence. La rue resterait dans le noir. Voilà, en résumé, pourquoi la contribution est obligatoire pour ce que les économistes appellent des <a href="#c-bien-public">biens publics</a>.</p>
<p>Les impôts financent aussi une grande partie des écoles, des hôpitaux et de la recherche. Ils permettent en outre de <b>redistribuer</b> une partie des revenus vers ceux qui en ont le moins, et parfois de modifier nos habitudes, comme une taxe sur le CO<sub>2</sub> qui fait payer une pollution dont tout le monde souffre (voir <a href="#c-externalite">les externalités</a>).</p>
<p>Quant à savoir ce qu’est un bon impôt, <a href="#eco-smith">Adam Smith</a> y répondait en 1776 déjà. Chacun doit contribuer selon ses moyens, savoir à l’avance ce qu’il paiera et pouvoir le faire au moment le plus commode ; et il ne faut pas que l’on dépense une fortune pour le récolter. Deux siècles et demi plus tard, on n’a guère trouvé mieux.</p>

<h3>Moins cher dans la commune d’à côté</h3>
<p>En Suisse, la facture se partage entre trois destinataires. La Confédération prélève l’impôt fédéral direct, identique dans tout le pays, et la Constitution lui interdit de dépasser 11,5 %, même pour les très hauts revenus. Chacun des 26 cantons a ensuite ses propres règles, et la commune ajoute sa part, souvent calculée à partir de l’impôt cantonal. Avec exactement le même revenu, on peut donc payer deux fois plus dans une commune que dans une autre, et parfois davantage.</p>
<p>Faut-il s’en réjouir ? L’économiste Charles Tiebout pensait plutôt que oui. Il expliquait en 1956 que les habitants choisissent leur commune selon les impôts et les services qu’elle propose ; ils votent en quelque sorte avec leurs pieds, ce qui pousse les autorités à bien utiliser l’argent. D’autres font remarquer que ce sont surtout les personnes aisées qui déménagent pour payer moins, et que les cantons finissent par baisser leurs impôts pour les attirer, au risque de manquer d’argent pour les services. Afin de limiter les écarts, la Confédération et les cantons riches soutiennent les cantons plus pauvres, un système appelé <b>péréquation financière</b>. Quant à la manière dont les électeurs et les élus prennent ces décisions, elle est étudiée par la théorie des <a href="#c-choix-public">choix publics</a>.</p>

<h3>Le collègue qui vous veut du bien</h3>
<p>On vous propose une augmentation. À la pause, un collègue prend un air grave : « Attention, tu vas passer dans la tranche supérieure, et il te restera moins qu’avant. » Beaucoup de gens y croient dur comme fer. Avec un barème par tranches, c’est pourtant impossible.</p>
<p>Il est vrai que l’impôt sur le revenu est <b>progressif</b>, c’est-à-dire que son taux augmente avec le revenu. Mais on ne change pas de taux pour l’ensemble. Il faut plutôt imaginer une série de seaux que l’on remplit l’un après l’autre, chacun avec son propre taux. Quand le premier est plein, on passe au suivant, et ce qui se trouve déjà dans les précédents n’est pas touché. Voici un barème imaginaire, qui réunit la Confédération, le canton et la commune, et qui s’applique au <b>revenu imposable</b>, autrement dit à ce qu’il reste après les déductions, comme certains frais professionnels.</p>
${table(["Tranche de revenu imposable", "Taux de la tranche"], [["Jusqu’à 20 000 fr.", "0 %"], ["De 20 000 à 50 000 fr.", "8 %"], ["De 50 000 à 90 000 fr.", "16 %"], ["De 90 000 à 150 000 fr.", "24 %"], ["Au-delà de 150 000 fr.", "30 %"]])}
<p>Remplissons ces seaux avec un revenu imposable de 80 000 francs. Les premiers 20 000 francs ne paient rien. Les 30 000 suivants sont imposés à 8 %, ce qui fait 2400 francs, et les 30 000 derniers à 16 %, soit 4800 francs. On arrive à 7200 francs, c’est-à-dire 9 % du revenu : c’est le <b>taux moyen</b>. Mais si l’on gagne 100 francs de plus, 16 partent en impôts, et c’est ce que l’on appelle le <b>taux marginal</b>. Il reste donc 84 francs, et non une perte.</p>
<div class="vq-calc" data-calc="impots"><p>Le calculateur demande JavaScript. L’impôt est la somme, pour chaque tranche, de la part du revenu comprise dans la tranche multipliée par son taux.</p></div>
<p>Le collègue n’a cependant pas complètement tort. En gagnant davantage, on perd parfois une aide, un subside pour la caisse maladie par exemple, et dans ce cas, une petite augmentation peut réellement coûter de l’argent. Seulement, les tranches n’y sont pour rien.</p>

<h3>Encore une heure, est-ce que ça vaut la peine ?</h3>
<p>Quand on nous propose des heures supplémentaires, personne ne sort une calculatrice pour connaître son taux moyen. On se demande ce qu’il restera de ces heures-là, et c’est donc le taux marginal qui compte. S’il est très élevé, on préférera peut-être rentrer chez soi.</p>
<p>Dans quelle mesure ? Les économistes en débattent avec ardeur (voir <a href="#c-elasticite">l’élasticité</a>). Pour <a href="#eco-piketty">Thomas Piketty</a>, des taux élevés sur les très hauts revenus ne changent pas grand-chose à l’activité. Martin Feldstein constatait au contraire que les revenus déclarés baissent nettement quand les taux augmentent, soit parce que l’on travaille moins, soit parce que l’on trouve un moyen de payer moins.</p>

<h3>Une hausse d’impôt que personne n’a votée</h3>
<p>Il reste un piège plus discret. Supposons que tous les prix augmentent de 3 %, et votre salaire aussi. Vous n’êtes pas plus riche, puisque vous ne pouvez rien acheter de plus. Pourtant, votre salaire plus élevé vous fait grimper un peu dans les tranches, et une plus grande part s’en va en impôts. Vous voilà donc légèrement plus pauvre, sans que le moindre élu ait décidé quoi que ce soit.</p>
<p>Cet effet s’appelle la <b>progression à froid</b>, et la Confédération le corrige chaque année en relevant les tranches de l’impôt fédéral direct. Beaucoup de cantons font de même, tout comme le Parlement français, qui s’en charge presque chaque année.</p>

<h3>Les impôts que l’on ne voit pas</h3>
<p>Tous les impôts n’arrivent pas par la poste. En achetant une chaise, on paie aussi la TVA, comprise dans le prix, dont le taux normal est de 8,1 % depuis 2024. Le Parlement souhaite le porter à 8,5 % pour financer la 13e rente AVS, mais le peuple doit encore voter, et rien ne changerait avant 2028. Les cantons prélèvent enfin un impôt sur la fortune, c’est-à-dire sur ce que l’on possède, ce que peu de pays font encore.</p>
<p>Tout cela ne rendra sans doute pas plus joyeux le prochain week-end des papiers. Mais si un collègue vous conseille de refuser une augmentation à cause des tranches, vous saurez quoi lui répondre.</p>

<h3>Sources</h3>
<ul>
<li>Administration fédérale des contributions, « Le système fiscal suisse » et barèmes de l’impôt fédéral direct (${src("https://www.estv.admin.ch/fr", "lire")}).</li>
<li>Loi fédérale sur l’impôt fédéral direct (LIFD, RS 642.11) et loi sur l’harmonisation des impôts directs des cantons et des communes (LHID, RS 642.14).</li>
<li>Loi fédérale régissant la taxe sur la valeur ajoutée (LTVA, RS 641.20), taux en vigueur depuis le 1er janvier 2024 ; décision du Parlement de juin 2026 sur le financement de la 13e rente AVS.</li>
<li>Adam Smith, <i>Recherches sur la nature et les causes de la richesse des nations</i>, 1776, livre V, chapitre II.</li>
<li>Geoffrey Brennan et James M. Buchanan, <i>The Power to Tax</i>, Cambridge University Press, 1980.</li>
<li>Martin Feldstein, « The Effect of Marginal Tax Rates on Taxable Income », <i>Journal of Political Economy</i>, 103 (3), 1995.</li>
<li>Constitution fédérale, art. 128 (impôts directs de la Confédération).</li>
<li>Charles M. Tiebout, « A Pure Theory of Local Expenditures », <i>Journal of Political Economy</i>, 64 (5), 1956.</li>
<li>Thomas Piketty, Emmanuel Saez et Stefanie Stantcheva, « Optimal Taxation of Top Labor Incomes: A Tale of Three Elasticities », <i>American Economic Journal: Economic Policy</i>, 6 (1), 2014.</li>
</ul>

${retenir([
  "Les impôts paient des services dont tout le monde profite, comme l’éclairage des rues ou les écoles. Ils réduisent aussi une partie des inégalités.",
  "En Suisse, vous payez à la Confédération, au canton et à la commune. Pour un même revenu, la facture change beaucoup selon l’endroit.",
  "Passer dans la tranche supérieure ne vous fait pas perdre d’argent. Seuls les francs au-dessus de la limite sont plus imposés.",
  "Le taux moyen est la part de tout votre revenu qui part en impôts. Le taux marginal est la part de vos derniers francs.",
  "Quand votre salaire suit seulement les prix, vous pouvez payer plus d’impôts sans être plus riche. La Confédération corrige cet effet chaque année."
], `les notions <a href="#c-bien-public">bien public</a>, <a href="#c-externalite">externalité</a>, <a href="#c-choix-public">choix public</a> et <a href="#c-elasticite">élasticité</a>, et les dossiers <a href="#q-etat">sur l’État</a> et <a href="#q-inegalites">sur les inégalités</a>.`)}
`
  };
})();
