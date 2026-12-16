/* Œconomia, l’économie du quotidien : le 3e pilier (16.12.2026).
   Situation complète, chargée à la demande (table TOURNANTS de chargement.js, rubrique « quotidien »). Contexte suisse ; mécanismes seulement, aucun conseil personnel ; exemple chiffré fictif. */
(function () {
  const retenir = (pts, liens) => `<div class="essentiel retenir"><span>À retenir</span><ul>${pts.map((p) => `<li>${p}</li>`).join("")}</ul><p class="plusloin"><b>Pour aller plus loin :</b> ${liens}</p></div>`;
  const chf = (x) => Math.round(x).toLocaleString("fr-CH") + " fr.";

  OEC.calculs = OEC.calculs || {};
  /* Versements annuels au pilier 3a : économie d’impôt selon le taux marginal, capital final, impôt au retrait (taux fictif de 6 %). */
  OEC.calculs.pilier3a = (el) => {
    el.innerHTML = `<p class="vq-t">Un pilier 3a (exemple fictif, montants arrondis)</p>
      <div class="ctrls">
        <div class="ctrl"><label for="vq3V">Versement annuel<output id="vq3V-o"></output></label><input type="range" id="vq3V" min="1000" max="7250" step="250" value="7000"></div>
        <div class="ctrl"><label for="vq3T">Taux marginal d’imposition<output id="vq3T-o"></output></label><input type="range" id="vq3T" min="10" max="40" step="5" value="25"></div>
        <div class="ctrl"><label for="vq3A">Durée des versements<output id="vq3A-o"></output></label><input type="range" id="vq3A" min="5" max="40" step="5" value="30"></div>
        <div class="ctrl"><label for="vq3R">Rendement annuel<output id="vq3R-o"></output></label><input type="range" id="vq3R" min="0" max="5" step="0.5" value="1"></div>
      </div>
      <div class="res" aria-live="polite">
        <div><small>Économie d’impôt par an</small><b id="vq3R1"></b></div>
        <div><small>Capital au moment du retrait</small><b id="vq3R2"></b></div>
        <div><small>Impôt au retrait (6 %, fictif)</small><b id="vq3R3"></b></div>
        <div><small>Économies d’impôt cumulées</small><b id="vq3R4"></b></div>
      </div>
      <p class="vq-msg" id="vq3Msg"></p>`;
    const q = (s) => el.querySelector(s), V = q("#vq3V"), T = q("#vq3T"), A = q("#vq3A"), R = q("#vq3R");
    const maj = () => {
      const v = +V.value, t = +T.value / 100, n = +A.value, r = +R.value / 100;
      const cap = r === 0 ? v * n : v * ((Math.pow(1 + r, n) - 1) / r) * (1 + r), eco = v * t, imp = cap * 0.06;
      q("#vq3V-o").textContent = chf(v); q("#vq3T-o").textContent = Math.round(t * 100) + " %"; q("#vq3A-o").textContent = n + " ans"; q("#vq3R-o").textContent = (+R.value).toLocaleString("fr-CH") + " %";
      q("#vq3R1").textContent = chf(eco); q("#vq3R2").textContent = chf(cap); q("#vq3R3").textContent = chf(imp); q("#vq3R4").textContent = chf(eco * n);
      q("#vq3Msg").textContent = `Chaque versement de ${chf(v)} réduit l’impôt de ${chf(eco)}, parce que le taux marginal est de ${Math.round(t * 100)} %. ${t > 0.1 ? `Avec un taux marginal de 10 %, l’économie ne serait que de ${chf(v * 0.1)}. La déduction profite donc davantage aux revenus élevés. ` : ""}Au retrait, le capital est imposé à part, ici ${chf(imp)}, contre ${chf(eco * n)} d’impôt économisé pendant les versements.`;
    };
    [V, T, A, R].forEach((x) => x.addEventListener("input", maj));
    maj();
  };

  OEC.tournants = OEC.tournants || {};
  OEC.tournants["pilier-3a"] = {
    auteurs: ["kahneman"],
    notions: ["cout-opportunite", "aversion-pertes", "choix-public"],
    liens: { questions: ["etat", "inegalites"], situations: ["epargner", "impots", "temps-partiel"] },
    quiz: { theme: "finance", quiz: [
      { q: "Pourquoi un versement au pilier 3a fait-il économiser plus d’impôt à une personne aisée ?", o: ["Parce que la loi lui accorde un plafond de versement plus élevé", "Parce que la déduction réduit l’impôt à son taux marginal, plus haut", "Parce que les banques lui offrent un meilleur taux d’intérêt sur le 3a", "Parce qu’elle a le droit de retirer son argent plusieurs années plus tôt"], c: 1,
        e: "Le versement est déduit du revenu imposable. Il fait donc disparaître la tranche de revenu la plus haute, imposée au taux marginal. Avec un taux marginal de 30 %, 7 000 francs versés réduisent l’impôt de 2 100 francs. Avec un taux de 10 %, de 700 francs seulement. La déduction profite donc davantage aux revenus élevés, qui ont aussi plus de moyens de verser." },
      { q: "Quelle est la contrepartie de l’avantage fiscal du pilier 3a ?", o: ["L’argent est bloqué, en principe jusqu’à cinq ans avant la retraite", "Les intérêts du compte sont plafonnés à 1 % par an par la loi", "Les versements doivent être identiques chaque année jusqu’à la retraite", "Le compte doit être ouvert auprès de la Banque nationale suisse"], c: 0,
        e: "L’argent versé au 3a ne peut en principe être retiré qu’à partir de cinq ans avant l’âge de la retraite. Il existe des exceptions, comme l’achat d’un logement pour y habiter, le passage à une activité indépendante ou le départ définitif à l’étranger. Renoncer à disposer de cet argent a un coût d’opportunité." },
      { q: "Pourquoi l’État encourage-t-il l’épargne retraite par une déduction fiscale ?", o: ["Parce que l’épargne retraite lui rapporte davantage d’impôts tout de suite", "Parce que les banques qui gèrent le 3a financent en partie l’AVS", "Pour compléter l’AVS et le 2e pilier, et limiter la pauvreté des retraités", "Pour réduire le nombre de comptes d’épargne ordinaires dans les banques"], c: 2,
        e: "Le 3a complète le premier pilier, l’AVS, et le deuxième, la prévoyance professionnelle. Beaucoup de gens épargnent moins qu’ils ne le souhaiteraient pour plus tard, car un plaisir immédiat pèse plus lourd qu’un besoin lointain. L’avantage fiscal et le blocage de l’argent aident à s’engager. Le coût pour l’État est une perte de recettes fiscales." },
      { q: "Selon les travaux de Daniel Kahneman et Amos Tversky, pourquoi beaucoup d’épargnants laissent-ils leur 3a sur un compte peu rémunéré plutôt qu’en titres ?", o: ["Parce que la loi interdit de placer le 3a en actions ou en fonds", "Parce qu’un gain lointain compte plus à leurs yeux qu’un gain immédiat", "Parce qu’ils jugent un gain sûr et un gain incertain parfaitement équivalents", "Parce qu’une perte fait plus mal qu’un gain du même montant ne fait plaisir"], c: 3,
        e: "Kahneman et Tversky ont montré que les pertes pèsent environ deux fois plus lourd que les gains équivalents. Les titres connaissent des baisses temporaires, que beaucoup d’épargnants veulent éviter, même si leur rendement moyen a été plus élevé à long terme par le passé. Le choix dépend aussi de la durée de placement et de la tolérance au risque. Cette fiche décrit le mécanisme et ne donne aucun conseil." },
      { q: "Comment le capital du pilier 3a est-il imposé au moment du retrait ?", o: ["Comme un revenu ordinaire de l’année, au taux plein", "Il n’est pas imposé du tout", "À part du revenu, à un taux réduit", "Uniquement par la commune"], c: 2,
        e: "Au retrait, le capital n’est pas ajouté au revenu de l’année. Il est imposé séparément, à un taux réduit. Pour l’impôt fédéral direct, ce taux vaut un cinquième du barème ordinaire. Les cantons ont leurs propres règles. L’impôt payé au retrait est souvent inférieur aux économies réalisées lors des versements, selon le canton et le montant retiré." }
    ] },
    html: `
<h3>Le rush de décembre</h3>
<p>Chaque fin d’année, les banques et les assurances suisses rappellent à leurs clients qu’il est encore temps de verser au pilier 3a avant le 31 décembre. Le message, d’une année à l’autre, reste le même. Verser permet d’économiser des impôts. En 2026, un salarié affilié à une caisse de pension peut verser jusqu’à 7 258 francs, et déduire cette somme de son revenu imposable. Comment fonctionne cet avantage, et à qui profite-t-il ?</p>

<h3>Le troisième des trois piliers</h3>
<p>La prévoyance vieillesse suisse repose sur trois piliers (voir la situation <a href="#vq-epargner">sur l’épargne</a>). Le premier, l’AVS, garantit une rente de base à tous. Le deuxième, la prévoyance professionnelle, est une épargne obligatoire pour la plupart des salariés, gérée par les caisses de pension. Ensemble, ces deux piliers doivent permettre de garder à peu près le niveau de vie d’avant la retraite. Le troisième pilier, lui, est facultatif, et il se divise en deux. Le <b>pilier 3b</b> regroupe l’épargne libre. Le <b>pilier 3a</b>, ou prévoyance liée, bénéficie d’avantages fiscaux en échange de règles strictes.</p>
<p>Le plafond de versement dépend de la situation. Pour un salarié affilié à une caisse de pension, il est de 7 258 francs en 2026 et de 7 373 francs dès 2027. Pour une personne sans caisse de pension, souvent indépendante, il atteint 20 % du revenu, dans une limite de 36 288 francs en 2026 et de 36 864 francs dès 2027. Depuis 2026, il est possible de rattraper, sous conditions, les versements manqués à partir de 2025.</p>

<h3>Une déduction au taux marginal</h3>
<p>Le versement est déduit du revenu imposable, c’est-à-dire de ce qui reste du revenu après les déductions admises. Il fait donc disparaître la tranche la plus haute du revenu, celle qui est imposée au <b>taux marginal</b> (voir la situation <a href="#vq-impots">sur les impôts</a>). Ce taux est la part d’impôt prélevée sur le dernier franc gagné, et c’est lui qui fixe l’économie réalisée. Avec un taux marginal de 30 %, un versement de 7 000 francs réduit l’impôt de 2 100 francs. Avec un taux marginal de 10 %, il ne le réduit que de 700 francs.</p>
<div class="vq-calc" data-calc="pilier3a"><p>Le calculateur demande JavaScript. Économie d’impôt = versement × taux marginal. Capital = somme des versements capitalisés au rendement annuel. Impôt au retrait calculé ici à un taux fictif de 6 % du capital.</p></div>
<p>L’impôt n’est pas pour autant oublié, il est reporté. Au retrait, le capital est imposé séparément du revenu, à un taux réduit. Pour l’impôt fédéral direct, ce taux vaut un cinquième du barème ordinaire, celui qui s’applique au revenu. Les cantons, eux, ont leurs propres règles. Selon le canton et le montant retiré, l’impôt payé au retrait est souvent inférieur aux économies réalisées lors des versements.</p>
<p>L’avantage fiscal est donc réel, mais il n’est pas gratuit pour la collectivité. Chaque franc déduit est un franc de recettes fiscales en moins.</p>

<h3>Un argent bloqué</h3>
<p>En échange de l’avantage fiscal, l’argent est bloqué. Il ne peut en principe être retiré qu’à partir de cinq ans avant l’âge de la retraite. Les exceptions sont limitées, comme l’achat d’un logement pour y habiter, le passage à une activité indépendante ou le départ définitif de Suisse. Renoncer à disposer de cet argent a un prix, que les économistes appellent <a href="#c-cout-opportunite">coût d’opportunité</a>. Ce qui dort sur le 3a ne peut pas servir à faire face à un imprévu, à payer une formation ou à rembourser une dette plus chère.</p>
<p>Ce blocage n’est pourtant pas seulement une contrainte. Beaucoup de gens épargnent moins qu’ils ne le souhaiteraient pour plus tard, car un plaisir immédiat pèse plus lourd qu’un besoin lointain. Mettre l’argent hors d’atteinte aide alors à tenir un engagement que l’on a du mal à respecter seul. Les économistes comportementaux parlent de <b>dispositif d’engagement</b>. Richard Thaler et Shlomo Benartzi ont ainsi proposé aux salariés de s’engager à épargner une part de leurs futures hausses de salaire, avec un net succès.</p>

<h3>Compte ou titres</h3>
<p>Le 3a peut être placé de deux manières. La première est un compte d’épargne, à taux fixe et sans risque de perte. La seconde passe par des titres, surtout des fonds, c’est-à-dire des paniers d’actions (parts d’entreprises) et d’obligations (prêts à des États ou à des entreprises). Par le passé, les titres ont rapporté davantage en moyenne sur de longues périodes, sans garantie pour l’avenir, mais leur valeur peut aussi baisser fortement pendant plusieurs années.</p>
<p>Beaucoup d’épargnants restent pourtant sur un compte peu rémunéré. Les psychologues <a href="#eco-kahneman">Daniel Kahneman</a> et Amos Tversky en ont donné une explication. Une perte fait environ deux fois plus mal qu’un gain du même montant ne fait plaisir, c’est l’<a href="#c-aversion-pertes">aversion aux pertes</a>. Le choix dépend en réalité de la durée de placement, de la tolérance au risque et des frais. Cette fiche décrit les mécanismes et ne donne aucun conseil personnel.</p>

<h3>Un avantage pour qui ?</h3>
<p>Le 3a profite surtout à ceux qui peuvent verser et qui ont un taux marginal élevé. Selon l’Administration fédérale des contributions, environ un tiers des actifs aux revenus modestes versent au 3a, contre près de deux tiers vers 200 000 francs de revenu imposable.</p>
<p>Le jugement porté sur le 3a divise. Ses défenseurs y voient une incitation utile à prévoir sa retraite, qui soulage à terme l’AVS et l’aide sociale. Ses critiques y voient plutôt une niche fiscale, un allègement d’impôt réservé à certains, qui coûte des recettes à l’État et accroît les inégalités. Le niveau du plafond, les rachats (les versements de rattrapage) et l’imposition des retraits en capital reviennent ainsi régulièrement dans le débat politique, un terrain du <a href="#c-choix-public">choix public</a>.</p>
<p>D’autres pays ont fait des choix proches. Les États-Unis ont les comptes 401(k) et IRA, la France le plan d’épargne retraite. Certains, comme le Royaume-Uni, misent plutôt sur l’inertie. Ils inscrivent d’office les salariés à une caisse de pension, et chacun reste libre d’en sortir.</p>

<h3>Sources</h3>
<ul>
<li>Ordonnance sur les déductions admises fiscalement pour les cotisations versées à des formes reconnues de prévoyance (OPP 3), RS 831.461.3.</li>
<li>Office fédéral des assurances sociales (OFAS), montants limites du pilier 3a 2026 et 2027.</li>
<li>Administration fédérale des contributions, imposition des prestations en capital (art. 38 LIFD).</li>
<li>Daniel Kahneman et Amos Tversky, « Prospect Theory: An Analysis of Decision under Risk », <i>Econometrica</i>, 1979.</li>
<li>Amos Tversky et Daniel Kahneman, « Advances in Prospect Theory », <i>Journal of Risk and Uncertainty</i>, 1992.</li>
<li>Administration fédérale des contributions, <i>Cotisations au pilier 3a</i>, 2025.</li>
<li>Richard Thaler et Shlomo Benartzi, « Save More Tomorrow », <i>Journal of Political Economy</i>, 2004.</li>
</ul>

${retenir([
  "Le pilier 3a est une épargne retraite facultative. Les versements, plafonnés, sont déduits du revenu imposable.",
  "La déduction réduit l’impôt au taux marginal. Elle profite donc davantage aux revenus élevés.",
  "L’argent est bloqué jusqu’à cinq ans avant la retraite, sauf exceptions. Ce blocage a un coût d’opportunité, mais aide aussi à tenir un engagement.",
  "Au retrait, le capital est imposé séparément, à un taux réduit.",
  "Placer en compte ou en titres dépend de la durée, du risque et des frais. L’aversion aux pertes pousse beaucoup d’épargnants vers le compte."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-aversion-pertes">aversion aux pertes</a> et <a href="#c-choix-public">choix public</a>, et les situations <a href="#vq-epargner">sur l’épargne</a>, <a href="#vq-impots">sur les impôts</a> et <a href="#vq-temps-partiel">sur le temps partiel</a>.`)}
`
  };
})();
