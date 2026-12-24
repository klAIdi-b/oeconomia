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
      q("#vq3Msg").textContent = `Avec un taux marginal de ${Math.round(t * 100)} %, chaque versement de ${chf(v)} vous fait économiser ${chf(eco)} d’impôts. ${t > 0.1 ? `Avec un taux de 10 %, vous n’économiseriez que ${chf(v * 0.1)} par an. ` : ""}En reprenant votre argent, vous paieriez ici ${chf(imp)} d’impôt. Pendant toutes ces années, vous en auriez économisé ${chf(eco * n)} au total.`;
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
        e: "On retire le versement de son revenu, et ce sont les derniers francs gagnés, les plus imposés, qui disparaissent. Avec un taux marginal de 30 %, un versement de 7 000 francs fait économiser 2 100 francs. Avec un taux de 10 %, il n’en fait économiser que 700. Les hauts revenus y gagnent donc plus, et ils ont aussi plus d’argent à verser." },
      { q: "Quelle est la contrepartie de l’avantage fiscal du pilier 3a ?", o: ["L’argent est bloqué, en principe jusqu’à cinq ans avant la retraite", "Les intérêts du compte sont plafonnés à 1 % par an par la loi", "Les versements doivent être identiques chaque année jusqu’à la retraite", "Le compte doit être ouvert auprès de la Banque nationale suisse"], c: 0,
        e: "L’argent versé au 3a ne peut en principe être retiré qu’à partir de cinq ans avant l’âge de la retraite. Il existe des exceptions, comme l’achat d’un logement pour y habiter, le passage à une activité indépendante ou le départ définitif à l’étranger. Renoncer à disposer de cet argent a un coût d’opportunité." },
      { q: "Pourquoi l’État encourage-t-il l’épargne retraite par une déduction fiscale ?", o: ["Parce que l’épargne retraite lui rapporte davantage d’impôts tout de suite", "Parce que les banques qui gèrent le 3a financent en partie l’AVS", "Pour compléter l’AVS et le 2e pilier, et limiter la pauvreté des retraités", "Pour réduire le nombre de comptes d’épargne ordinaires dans les banques"], c: 2,
        e: "Le 3a complète le premier pilier, l’AVS, et le deuxième, la prévoyance professionnelle. Beaucoup de gens aimeraient épargner davantage, mais la retraite leur paraît lointaine. En payant moins d’impôts, ils ont une raison de le faire tout de suite. En échange, l’État reçoit moins d’argent." },
      { q: "Selon les travaux de Daniel Kahneman et Amos Tversky, pourquoi beaucoup d’épargnants laissent-ils leur 3a sur un compte peu rémunéré plutôt qu’en titres ?", o: ["Parce que la loi interdit de placer le 3a en actions ou en fonds", "Parce qu’un gain lointain compte plus à leurs yeux qu’un gain immédiat", "Parce qu’ils jugent un gain sûr et un gain incertain parfaitement équivalents", "Parce qu’une perte fait plus mal qu’un gain du même montant ne fait plaisir"], c: 3,
        e: "Selon Kahneman et Tversky, une perte nous fait environ deux fois plus d’effet qu’un gain du même montant. La valeur des titres baisse parfois, et beaucoup de gens veulent éviter cela, même s’ils ont rapporté plus dans le passé. Le choix dépend aussi du temps qu’il reste et du risque que l’on supporte. Cette fiche décrit le mécanisme et ne donne aucun conseil." },
      { q: "Comment le capital du pilier 3a est-il imposé au moment du retrait ?", o: ["Comme un revenu ordinaire de l’année, au taux plein", "Il n’est pas imposé du tout", "À part du revenu, à un taux réduit", "Uniquement par la commune"], c: 2,
        e: "Au retrait, le capital n’est pas ajouté au revenu de l’année. Il est imposé séparément, à un taux réduit. Pour l’impôt fédéral direct, ce taux vaut un cinquième du barème ordinaire. Les cantons ont leurs propres règles. L’impôt payé au retrait est souvent inférieur aux économies réalisées lors des versements, selon le canton et le montant retiré." }
    ] },
    html: `
<h3>« Plus que quelques jours »</h3>
<p>Décembre a ses traditions : les biscuits, les cadeaux achetés trop tard et le message de la banque, qui rappelle aimablement qu’il ne reste que quelques jours pour verser de l’argent sur son pilier 3a. L’argument est toujours le même, et il est efficace : en versant avant le 31 décembre, on paiera moins d’impôts. En 2026, un salarié qui a une caisse de pension peut ainsi mettre de côté jusqu’à 7258 francs.</p>
<p>Est-ce une bonne affaire ? Souvent, mais pas pour tout le monde de la même façon. Avant de répondre à la banque, voyons ce qui se cache derrière cette formule.</p>

<h3>Le dernier étage de la maison</h3>
<p>La retraite suisse ressemble à une maison de trois étages (voir <a href="#vq-epargner">épargner</a>). Au rez-de-chaussée, l’AVS verse une rente de base. Au-dessus, la caisse de pension est obligatoire pour la plupart des salariés. Le troisième étage, enfin, est celui que l’on construit soi-même, si l’on en a l’envie et surtout les moyens.</p>
<p>Il se divise en deux pièces. Le <b>3b</b> est une épargne libre, dont on fait ce que l’on veut. Le <b>3a</b> donne droit à un avantage fiscal, en échange de règles strictes, à commencer par un plafond. Avec une caisse de pension, on peut y verser au maximum 7258 francs en 2026, puis 7373 francs dès 2027. Sans caisse de pension, par exemple quand on est à son compte, la limite est fixée à 20 % du revenu, jusqu’à 36 288 francs en 2026 et 36 864 francs dès 2027.</p>
<p>Et si l’on a oublié une année ? Pendant longtemps, elle était perdue. Depuis 2026, on peut rattraper les années manquées, mais seulement à partir de 2025, durant dix ans et sous certaines conditions.</p>

<h3>Un cadeau plus gros pour les plus gros salaires</h3>
<p>Supposons que deux collègues versent chacun 7000 francs. Tous deux les déduisent de leur revenu et paient des impôts comme s’ils avaient gagné 7000 francs de moins. On s’attendrait à ce qu’ils économisent la même somme. Pas du tout, car l’économie dépend de leur <b>taux marginal</b>, c’est-à-dire de la part d’impôt prélevée sur leurs derniers francs (voir <a href="#vq-impots">payer ses impôts</a>). Celui dont le taux est de 10 % économise 700 francs. L’autre, mieux payé, dont le taux est de 30 %, en économise 2100. Pour le même effort, il reçoit donc un cadeau trois fois plus gros.</p>
<div class="vq-calc" data-calc="pilier3a"><p>Le calculateur demande JavaScript. Économie d’impôt = versement × taux marginal. Capital = somme des versements capitalisés au rendement annuel. Impôt au retrait calculé ici à un taux fictif de 6 % du capital.</p></div>
<p>Il faut cependant garder en tête que l’impôt n’a pas disparu ; il a seulement été reporté. Le jour où l’on reprend son argent, l’État prend sa part, à un taux heureusement plus doux que sur un salaire : pour l’impôt fédéral, il est cinq fois plus petit, et chaque canton a ses propres règles. Au bout du compte, on paie souvent moins que ce que l’on a économisé. Le Conseil fédéral aurait voulu augmenter cet impôt, mais le Parlement a refusé en mars 2026.</p>

<h3>Une porte qui se referme</h3>
<p>L’avantage a une contrepartie, et elle est de taille : l’argent est bloqué. En principe, on ne peut y toucher que dans les cinq ans qui précèdent l’âge de la retraite. Quelques exceptions existent, notamment pour acheter le logement où l’on habite, se mettre à son compte ou quitter définitivement la Suisse. Pour le reste, si la voiture lâche ou si l’on rêve d’une formation, il faudra trouver l’argent ailleurs. Et quelqu’un qui rembourse en même temps un petit crédit à 9 % ferait parfois mieux de s’en débarrasser d’abord (voir <a href="#c-cout-opportunite">le coût d’opportunité</a>).</p>
<p>Curieusement, ce blocage est aussi un atout. Beaucoup de gens aimeraient épargner davantage et finissent par dépenser ce qu’ils avaient mis de côté. Si la porte est fermée à clé, la question ne se pose plus. Les économistes parlent de <b>dispositif d’engagement</b>. Richard Thaler et Shlomo Benartzi ont exploité une idée voisine avec beaucoup de succès, en proposant à des salariés de réserver d’avance à l’épargne une partie de leurs prochaines augmentations.</p>

<h3>Dormir tranquille ou viser plus haut</h3>
<p>Reste à décider où placer cet argent. Un simple compte rapporte peu, mais la somme ne baisse jamais, ce qui aide à dormir. Un fonds, qui investit dans des entreprises et des obligations, a rapporté davantage par le passé sur de longues périodes. Rien ne garantit toutefois que cela continue, et sa valeur peut chuter fortement pendant plusieurs années.</p>
<p>Beaucoup de gens préfèrent le compte, et ce n’est pas seulement par prudence. <a href="#eco-kahneman">Daniel Kahneman</a> et Amos Tversky ont montré que la perte de 100 francs nous fait environ deux fois plus d’effet qu’un gain de la même somme. Voir son épargne fondre, même pour quelques mois, est donc franchement désagréable (voir <a href="#c-aversion-pertes">l’aversion aux pertes</a>). Le bon choix dépend des années qu’il reste, des frais et du risque que chacun supporte, et cette page ne donne pas de conseil personnel.</p>

<h3>Prévoyance ou privilège ?</h3>
<p>Pour profiter du 3a, encore faut-il avoir de l’argent à y mettre. Une étude de l’Administration fédérale des contributions, qui porte sur l’année 2021, montre qu’environ un tiers des personnes actives aux petits revenus y versent quelque chose, contre près de deux tiers autour de 200 000 francs de revenu imposable.</p>
<p>Ses défenseurs estiment qu’il est sain d’encourager chacun à préparer sa retraite, d’autant que ces personnes auront moins besoin d’aide plus tard. Ses adversaires y voient surtout un cadeau fait à ceux qui en ont le moins besoin, puisque l’État reçoit moins d’impôts et que les autres doivent compenser. Il n’est donc pas étonnant que le sujet revienne régulièrement au Parlement (voir <a href="#c-choix-public">les choix publics</a>).</p>
<p>Les États-Unis ont leurs comptes 401(k) et IRA, la France son plan d’épargne retraite. Le Royaume-Uni, lui, a parié sur notre paresse. Les salariés y sont inscrits automatiquement à une caisse de pension, et libres d’en sortir ; comme il faudrait faire une démarche pour partir, beaucoup restent. Une manière d’épargner sans attendre le message de décembre.</p>

<h3>Sources</h3>
<ul>
<li>Ordonnance sur les déductions admises fiscalement pour les cotisations versées à des formes reconnues de prévoyance (OPP 3), RS 831.461.3.</li>
<li>Office fédéral des assurances sociales (OFAS), montants limites du pilier 3a 2026 et 2027.</li>
<li>Administration fédérale des contributions, imposition des prestations en capital (art. 38 LIFD).</li>
<li>Parlement suisse, session de printemps 2026, refus d’augmenter l’impôt sur les retraits en capital des 2e et 3e piliers.</li>
<li>Daniel Kahneman et Amos Tversky, « Prospect Theory: An Analysis of Decision under Risk », <i>Econometrica</i>, 1979.</li>
<li>Amos Tversky et Daniel Kahneman, « Advances in Prospect Theory », <i>Journal of Risk and Uncertainty</i>, 1992.</li>
<li>Administration fédérale des contributions, <i>Cotisations au pilier 3a</i>, 2025.</li>
<li>Richard Thaler et Shlomo Benartzi, « Save More Tomorrow », <i>Journal of Political Economy</i>, 2004.</li>
</ul>

${retenir([
  "Le pilier 3a est une épargne pour la retraite. Vos versements sont limités, et vous les déduisez de votre revenu imposable.",
  "Plus votre taux marginal est élevé, plus vous économisez d’impôts. Le 3a avantage donc surtout les hauts revenus.",
  "Votre argent est bloqué jusqu’à cinq ans avant la retraite, sauf exceptions.",
  "Vous payez un impôt quand vous reprenez votre argent, mais à un taux plus bas.",
  "Un compte est sûr, mais rapporte peu. Un fonds peut rapporter plus, mais aussi perdre de la valeur."
], `les notions <a href="#c-cout-opportunite">coût d’opportunité</a>, <a href="#c-aversion-pertes">aversion aux pertes</a> et <a href="#c-choix-public">choix public</a>, et les situations <a href="#vq-epargner">sur l’épargne</a>, <a href="#vq-impots">sur les impôts</a> et <a href="#vq-temps-partiel">sur le temps partiel</a>.`)}
`
  };
})();
