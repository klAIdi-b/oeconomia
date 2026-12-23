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
<h3>« Plus que quelques jours pour verser »</h3>
<p>Nous sommes en décembre, et votre banque vous envoie un message. Si vous versez de l’argent sur votre pilier 3a avant le 31 décembre, vous paierez moins d’impôts. L’année dernière, elle vous avait écrit la même chose.</p>
<p>En 2026, un salarié qui a une caisse de pension peut verser jusqu’à 7258 francs. Est-ce une bonne idée ? Cela dépend de votre situation. Voyons comment cela fonctionne.</p>

<h3>Qu’est-ce que le pilier 3a ?</h3>
<p>En Suisse, la retraite repose sur trois piliers (voir <a href="#vq-epargner">épargner</a>). Le premier est l’AVS, qui verse une rente de base. Le deuxième est la caisse de pension, obligatoire pour la plupart des salariés. Le troisième, c’est l’argent que vous mettez vous-même de côté, si vous le voulez et si vous le pouvez.</p>
<p>Ce troisième pilier a deux formes. Le <b>3b</b> est une épargne libre. Le <b>3a</b> vous fait économiser des impôts, mais il a des règles strictes.</p>
<ul>
<li>Si vous avez une caisse de pension, vous pouvez verser au maximum 7258 francs en 2026, puis 7373 francs dès 2027.</li>
<li>Si vous n’en avez pas, par exemple parce que vous êtes à votre compte, vous pouvez verser 20 % de votre revenu. La limite est de 36 288 francs en 2026 et de 36 864 francs dès 2027.</li>
</ul>
<p>Vous avez oublié de verser une année ? Depuis 2026, vous pouvez rattraper les années manquées à partir de 2025, pendant dix ans et sous certaines conditions. Les années plus anciennes sont perdues.</p>

<h3>Combien d’impôts économisez-vous ?</h3>
<p>Supposons que vous versiez 7000 francs. Vous pouvez les retirer de votre revenu quand vous remplissez votre déclaration. Vous payez donc des impôts comme si vous aviez gagné 7000 francs de moins.</p>
<p>Ce que vous économisez dépend de votre <b>taux marginal</b>, c’est-à-dire de la part d’impôt que vous payez sur vos derniers francs (voir <a href="#vq-impots">payer ses impôts</a>). S’il est de 10 %, vous économisez 700 francs. S’il est de 30 %, vous économisez 2100 francs. Deux personnes versent la même somme, mais celle qui gagne le plus reçoit le plus grand cadeau.</p>
<div class="vq-calc" data-calc="pilier3a"><p>Le calculateur demande JavaScript. Économie d’impôt = versement × taux marginal. Capital = somme des versements capitalisés au rendement annuel. Impôt au retrait calculé ici à un taux fictif de 6 % du capital.</p></div>
<p>Attention, vous paierez quand même un impôt plus tard. Quand vous reprendrez votre argent, l’État en prendra une partie. Mais le taux est plus bas que sur un salaire. Pour l’impôt fédéral, il est cinq fois plus petit. Chaque canton a aussi ses propres règles. À la fin, on paie souvent moins que ce que l’on a économisé.</p>
<p>Le Conseil fédéral voulait augmenter cet impôt, mais le Parlement a refusé en mars 2026.</p>

<h3>Quand pouvez-vous reprendre votre argent ?</h3>
<p>En principe, il faut attendre les cinq dernières années avant l’âge de la retraite. Il y a quelques exceptions. Vous pouvez par exemple reprendre votre argent pour acheter le logement où vous habitez, pour vous mettre à votre compte ou si vous quittez définitivement la Suisse.</p>
<p>Cette règle a un prix. Si votre voiture tombe en panne ou si vous voulez suivre une formation, vous ne pourrez pas utiliser cet argent. C’est encore plus gênant si vous avez un petit crédit à 9 %. Il vaut parfois mieux le rembourser d’abord (voir <a href="#c-cout-opportunite">le coût d’opportunité</a>).</p>
<p>Elle a aussi un avantage. Beaucoup de gens voudraient épargner davantage, mais ils finissent par dépenser l’argent. S’ils ne peuvent pas y toucher, le problème est réglé. Les économistes parlent de <b>dispositif d’engagement</b>. Richard Thaler et Shlomo Benartzi ont utilisé une idée proche. Ils ont proposé à des salariés de promettre une partie de leurs prochaines augmentations à leur épargne, et cela a très bien marché.</p>

<h3>Un compte ou des actions ?</h3>
<p>Vous pouvez laisser votre 3a sur un compte. Il rapporte peu, mais la somme ne baisse pas. Vous pouvez aussi acheter des parts d’un fonds, qui place votre argent dans des entreprises et des obligations. Dans le passé, les fonds ont rapporté plus sur de longues périodes. Rien ne garantit que cela continuera, et leur valeur peut beaucoup baisser pendant plusieurs années.</p>
<p>Beaucoup de gens choisissent le compte. <a href="#eco-kahneman">Daniel Kahneman</a> et Amos Tversky ont montré que perdre 100 francs nous fait environ deux fois plus d’effet qu’en gagner 100. Voir son épargne baisser est donc très désagréable, même pour quelques mois (voir <a href="#c-aversion-pertes">l’aversion aux pertes</a>).</p>
<p>Le bon choix dépend du temps qu’il vous reste, des frais et du risque que vous supportez. Cette page ne vous donne pas de conseil personnel.</p>

<h3>Est-ce juste ?</h3>
<p>Pour profiter du 3a, il faut avoir de l’argent à mettre de côté. Selon une étude de l’Administration fédérale des contributions, qui porte sur l’année 2021, environ un tiers des personnes qui travaillent et ont un petit revenu versent au 3a. Vers 200 000 francs de revenu imposable, elles sont près de deux tiers.</p>
<p>Ses défenseurs pensent qu’il est utile d’encourager les gens à préparer leur retraite. Ils auront ainsi moins besoin d’aide plus tard. Ses adversaires y voient surtout un cadeau aux personnes aisées. L’État reçoit moins d’impôts, et les autres doivent compenser. Le sujet revient donc souvent au Parlement (voir <a href="#c-choix-public">les choix publics</a>).</p>
<p>D’autres pays ont des systèmes semblables, comme les comptes 401(k) et IRA aux États-Unis ou le plan d’épargne retraite en France. Le Royaume-Uni a choisi une autre méthode. Les salariés sont inscrits automatiquement à une caisse de pension, et ils peuvent en sortir s’ils le souhaitent. Comme il ne faut rien faire pour épargner, beaucoup de gens y restent.</p>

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
